using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.IO.Compression;
using System.IO.Pipes;
using System.Security.AccessControl;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;

namespace DshUpdateGuard
{
    public class GuardState
    {
        public string Schema = "dsh-update-guard-state/v1";
        public bool Enabled;
        public string UpdatedUtc = "";
    }

    public class PendingTransaction
    {
        public string Schema = "dsh-update-guard-pending/v1";
        public string TxId = "";
        public string Token = "";
        public string Status = "awaiting_health";
        public string TargetSlot = "";
        public string TargetVersion = "";
        public string PreviousPointerBase64 = "";
        public string CreatedUtc = "";
        public string DeadlineUtc = "";
        public string RequestedBy = "";
    }

    public class UpdateSpec
    {
        public string Version;
        public string ArtifactSha256;
        public long ArtifactSize;
        public string EntryPoint;
        public int HealthTimeoutSeconds;
        public Dictionary<string, object> Abi;
    }

    public static class GuardCore
    {
        private static readonly object Gate = new object();
        private static readonly UTF8Encoding StrictUtf8 = new UTF8Encoding(false, true);

        private static string PendingPath(string dataDir) { return Path.Combine(dataDir, "pending.json"); }
        private static string StatePath(string dataDir) { return Path.Combine(dataDir, "state.json"); }
        private static string CurrentPath(GuardPolicy p) { return Path.Combine(p.InstallRoot, "current"); }
        private static string SlotsDir(GuardPolicy p) { return Path.Combine(p.InstallRoot, "slots"); }
        private static string StagingDir(GuardPolicy p) { return Path.Combine(p.InstallRoot, "staging"); }

        public static GuardState LoadState(string dataDir)
        {
            string path = StatePath(dataDir);
            if (!File.Exists(path)) return new GuardState();
            return Json.FromJson<GuardState>(FileUtil.ReadAllTextShared(path));
        }

        private static Dictionary<string, object> ModeFields(bool enabled)
        {
            Dictionary<string, object> d = new Dictionary<string, object>();
            d["mode"] = enabled ? "silent_trusted" : "ordinary_uac";
            return d;
        }

        private static Dictionary<string, object> CallerFields(CallerInfo caller)
        {
            Dictionary<string, object> d = new Dictionary<string, object>();
            if (caller != null) d["caller"] = caller.ToLog();
            return d;
        }

        public static void WriteLine(Stream stream, Dictionary<string, object> obj)
        {
            byte[] bytes = new UTF8Encoding(false).GetBytes(Json.ToJson(obj) + "\n");
            stream.Write(bytes, 0, bytes.Length);
            stream.Flush();
        }

        private static Dictionary<string, object> Error(string code)
        {
            Dictionary<string, object> d = new Dictionary<string, object>();
            d["ok"] = false;
            d["error"] = code;
            return d;
        }

        private static void ErrorLine(Stream stream, string code)
        {
            try { WriteLine(stream, Error(code)); } catch { }
        }

        private static string ReadLine(Stream stream, int maxBytes)
        {
            MemoryStream ms = new MemoryStream();
            while (true)
            {
                int b = stream.ReadByte();
                if (b < 0) { if (ms.Length == 0) return null; break; }
                if (b == 10) break;
                if (b == 13) continue;
                if (ms.Length >= maxBytes) throw new GuardException("request_too_large", "Request line too large");
                ms.WriteByte((byte)b);
            }
            return StrictUtf8.GetString(ms.ToArray());
        }

        private static Dictionary<string, object> StatusObject(GuardPolicy policy, string dataDir, GuardState state, Pointer current, PendingTransaction pending)
        {
            Dictionary<string, object> result = new Dictionary<string, object>();
            result["ok"] = true;
            result["registered"] = true;
            result["enabled"] = state.Enabled;
            result["mode"] = state.Enabled ? "silent_trusted" : "ordinary_uac";
            result["agentVersion"] = "1.0.0";
            result["pipeName"] = policy.PipeName;
            result["publisherCertificateSha256"] = policy.PublisherCertificateSha256;
            result["updatedUtc"] = state.UpdatedUtc;
            result["installRoot"] = policy.InstallRoot;
            result["scope"] = "DSH self-update only";
            if (current != null)
            {
                Dictionary<string, object> c = new Dictionary<string, object>();
                c["slot"] = current.Slot; c["version"] = current.Version; c["activatedUtc"] = current.ActivatedUtc;
                result["current"] = c;
            }
            if (pending != null)
            {
                Dictionary<string, object> p = new Dictionary<string, object>();
                p["txId"] = pending.TxId; p["status"] = pending.Status; p["version"] = pending.TargetVersion;
                p["deadlineUtc"] = pending.DeadlineUtc; p["targetSlot"] = pending.TargetSlot;
                result["pending"] = p;
            }
            return result;
        }

        public class Pointer
        {
            public string Slot = "";
            public string Version = "";
            public string ActivatedUtc = "";
            public string EntryPoint = "";
            public string ExecutableSha256 = "";
        }

        private static string ToJsonRaw(object o) { return Json.ToJson(o); }

        private static Pointer ReadPointer(GuardPolicy policy)
        {
            string path = CurrentPath(policy);
            if (!File.Exists(path)) return null;
            Dictionary<string, object> d = Json.Obj(FileUtil.ReadAllTextShared(path));
            Pointer p = new Pointer();
            p.Slot = Json.RequiredStr(d, "slot");
            p.Version = Json.RequiredStr(d, "version");
            p.ActivatedUtc = Json.Str(d, "activatedUtc") ?? "";
            p.EntryPoint = Json.Str(d, "entryPoint") ?? "";
            p.ExecutableSha256 = Json.Str(d, "executableSha256") ?? "";
            return p;
        }

        private static byte[] PointerBytes(Pointer p)
        {
            Dictionary<string, object> d = new Dictionary<string, object>();
            d["schema"] = "dsh-update-guard-current/v1";
            d["slot"] = p.Slot; d["version"] = p.Version; d["activatedUtc"] = p.ActivatedUtc;
            if (!string.IsNullOrEmpty(p.EntryPoint)) d["entryPoint"] = p.EntryPoint;
            if (!string.IsNullOrEmpty(p.ExecutableSha256)) d["executableSha256"] = p.ExecutableSha256;
            return new UTF8Encoding(false).GetBytes(Json.ToJson(d));
        }

        // A launcher reads the same pointer to choose the executable to start.
        public static string ResolveTrustedExecutable(GuardPolicy policy, out bool isSlot)
        {
            Pointer p = ReadPointer(policy);
            isSlot = p != null;
            if (p == null)
            {
                string baseline = Path.GetFullPath(policy.ClientExecutable);
                if (!File.Exists(baseline) || !CryptoUtil.FixedEquals(CryptoUtil.Sha256File(baseline), policy.ClientExeSha256))
                    throw new GuardException("baseline_client_invalid", "Pinned baseline client is missing or changed");
                return baseline;
            }
            if ((p.Slot != "A" && p.Slot != "B") || string.IsNullOrEmpty(p.EntryPoint) || !CryptoUtil.IsHex64(p.ExecutableSha256))
                throw new GuardException("pointer_invalid", "The active slot pointer has no trusted executable binding");
            string slotRoot = Path.GetFullPath(Path.Combine(SlotsDir(policy), p.Slot)).TrimEnd('\\') + "\\";
            string resolved = Path.GetFullPath(Path.Combine(slotRoot, p.EntryPoint.Replace('/', '\\')));
            if (!resolved.StartsWith(slotRoot, StringComparison.OrdinalIgnoreCase) || !File.Exists(resolved))
                throw new GuardException("pointer_invalid", "The active slot executable is missing or outside its slot");
            if (!CryptoUtil.FixedEquals(CryptoUtil.Sha256File(resolved), p.ExecutableSha256))
                throw new GuardException("pointer_invalid", "The active slot executable hash changed");
            return resolved;
        }

        public static bool IsTrustedSlotExecutable(GuardPolicy policy, string callerPath, string callerSha256)
        {
            try
            {
                bool isSlot;
                string expected = ResolveTrustedExecutable(policy, out isSlot);
                return isSlot && string.Equals(Path.GetFullPath(callerPath), expected, StringComparison.OrdinalIgnoreCase)
                    && CryptoUtil.FixedEquals(callerSha256, CryptoUtil.Sha256File(expected));
            }
            catch { return false; }
        }

        private static PendingTransaction ReadPending(string dataDir)
        {
            string path = PendingPath(dataDir);
            if (!File.Exists(path)) return null;
            return Json.FromJson<PendingTransaction>(FileUtil.ReadAllTextShared(path));
        }

        private static void SavePending(string dataDir, PendingTransaction pending)
        {
            FileUtil.AtomicWrite(PendingPath(dataDir), new UTF8Encoding(false).GetBytes(Json.ToJson(pending)));
        }

        private static void ArchivePending(string dataDir, PendingTransaction pending, string suffix, string reason)
        {
            try
            {
                string dir = Path.Combine(dataDir, "transactions");
                Directory.CreateDirectory(dir);
                Dictionary<string, object> d = new Dictionary<string, object>();
                d["schema"] = pending.Schema; d["txId"] = pending.TxId; d["status"] = suffix;
                d["targetSlot"] = pending.TargetSlot; d["targetVersion"] = pending.TargetVersion;
                d["createdUtc"] = pending.CreatedUtc; d["deadlineUtc"] = pending.DeadlineUtc;
                d["resolvedUtc"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
                if (reason != null) d["reason"] = reason;
                FileUtil.AtomicWrite(Path.Combine(dir, "tx-" + pending.TxId + "-" + suffix + ".json"), new UTF8Encoding(false).GetBytes(Json.ToJson(d)));
            }
            catch { }
            try { File.Delete(PendingPath(dataDir)); } catch { }
        }

        public static Dictionary<string, object> ResolvePending(string dataDir, GuardPolicy policy, string outcome, string txId, string token)
        {
            lock (Gate)
            {
                PendingTransaction pending = ReadPending(dataDir);
                if (pending == null) throw new GuardException("no_pending", "No update transaction is awaiting health");
                if (!CryptoUtil.FixedEquals(pending.TxId, txId ?? "")) throw new GuardException("tx_mismatch", "Transaction id does not match");
                if (!CryptoUtil.FixedEquals(pending.Token, token ?? "")) throw new GuardException("health_token_invalid", "Health token does not match");
                DateTime deadline;
                DateTime.TryParse(pending.DeadlineUtc, CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind, out deadline);
                if (outcome == "ok")
                {
                    if (DateTime.UtcNow > deadline.ToUniversalTime())
                    {
                        RollbackLocked(dataDir, policy, pending, "health_timeout");
                        throw new GuardException("health_timeout", "Health window already expired; previous slot restored");
                    }
                    ArchivePending(dataDir, pending, "committed", null);
                    Dictionary<string, object> f = ModeFields(true);
                    f["txId"] = pending.TxId; f["slot"] = pending.TargetSlot; f["version"] = pending.TargetVersion;
                    AuditLog.Write(dataDir, "update.health", true, f);
                    AuditLog.Write(dataDir, "update.committed", true, f);
                    Dictionary<string, object> result = new Dictionary<string, object>();
                    result["ok"] = true; result["status"] = "committed"; result["txId"] = pending.TxId;
                    result["slot"] = pending.TargetSlot; result["version"] = pending.TargetVersion;
                    return result;
                }
                if (outcome == "fail" || outcome == "timeout")
                {
                    if (outcome == "fail" && DateTime.UtcNow > deadline.ToUniversalTime())
                    {
                        RollbackLocked(dataDir, policy, pending, "health_timeout");
                        throw new GuardException("health_timeout", "Health window already expired; previous slot restored");
                    }
                    string reason = outcome == "fail" ? "health_check_failed" : "health_timeout";
                    RollbackLocked(dataDir, policy, pending, reason);
                    Dictionary<string, object> result = new Dictionary<string, object>();
                    result["ok"] = true; result["status"] = "rolled_back"; result["txId"] = pending.TxId; result["reason"] = reason;
                    return result;
                }
                throw new GuardException("invalid_request", "Unknown resolution outcome");
            }
        }

        private static void RollbackLocked(string dataDir, GuardPolicy policy, PendingTransaction pending, string reason)
        {
            // A rollback can also be driven by the timeout monitor after the user has
            // switched back to ordinary-UAC mode. Record the mode that is actually
            // stored, never a hard-coded silent_trusted value.
            Dictionary<string, object> fields = ModeFields(LoadState(dataDir).Enabled);
            fields["txId"] = pending.TxId; fields["targetSlot"] = pending.TargetSlot; fields["targetVersion"] = pending.TargetVersion;
            try
            {
                if (string.IsNullOrEmpty(pending.PreviousPointerBase64)) File.Delete(CurrentPath(policy));
                else FileUtil.AtomicWrite(CurrentPath(policy), Convert.FromBase64String(pending.PreviousPointerBase64));
                fields["restored"] = string.IsNullOrEmpty(pending.PreviousPointerBase64) ? "baseline_original_install" : "previous_version_slot";
                AuditLog.Write(dataDir, "update.health", false, new Dictionary<string, object>(fields) { { "reason", reason } });
                AuditLog.Write(dataDir, "update.rollback", true, new Dictionary<string, object>(fields) { { "reason", reason } });
                // Once the stable pointer is restored, remove the rejected inactive slot.
                // Never remove a slot that the restored pointer still selects.
                Pointer restored = ReadPointer(policy);
                if (restored != null && !string.Equals(restored.Slot, pending.TargetSlot, StringComparison.OrdinalIgnoreCase))
                {
                    try
                    {
                        string failedSlot = Path.Combine(SlotsDir(policy), pending.TargetSlot);
                        FileUtil.DeleteTreeSafe(failedSlot, policy.InstallRoot);
                        AuditLog.Write(dataDir, "update.cleanup", true,
                            new Dictionary<string, object>(fields) { { "removedSlot", pending.TargetSlot }, { "reason", reason } });
                    }
                    catch (Exception cleanupEx)
                    {
                        // The guarded version is already restored. A cleanup warning must
                        // not turn this into a failed rollback; retain evidence for audit.
                        AuditLog.Write(dataDir, "update.cleanup", false,
                            new Dictionary<string, object>(fields) { { "removedSlot", pending.TargetSlot }, { "error", cleanupEx.Message } });
                        try
                        {
                            // On Windows the rejected process can still be exiting while it
                            // has just sent health-fail, so its executable is briefly locked.
                            // Remember only this rejected slot for a deferred cleanup pass;
                            // the restored pointer and rollback result are already durable.
                            Dictionary<string, object> marker = new Dictionary<string, object>();
                            marker["txId"] = pending.TxId; marker["targetSlot"] = pending.TargetSlot; marker["reason"] = reason;
                            string markerPath = Path.Combine(dataDir, "cleanup-pending-" + pending.TargetSlot + ".json");
                            FileUtil.AtomicWrite(markerPath, new UTF8Encoding(false).GetBytes(Json.ToJson(marker)));
                        }
                        catch { }
                    }
                }
            }
            catch (Exception ex)
            {
                fields["reason"] = reason;
                fields["error"] = ex.Message;
                AuditLog.Write(dataDir, "update.rollback", false, fields);
                throw new GuardException("rollback_failed", "Could not restore previous slot: " + ex.Message);
            }
            ArchivePending(dataDir, pending, "rolledback", reason);
        }

        public static void MonitorTick(string dataDir, GuardPolicy policy)
        {
            lock (Gate)
            {
                PendingTransaction pending = ReadPending(dataDir);
                if (pending == null)
                {
                    RetryRejectedCleanup(dataDir, policy);
                    return;
                }
                DateTime deadline;
                if (!DateTime.TryParse(pending.DeadlineUtc, CultureInfo.InvariantCulture, DateTimeStyles.RoundtripKind, out deadline)) return;
                if (DateTime.UtcNow > deadline.ToUniversalTime())
                {
                    try { RollbackLocked(dataDir, policy, pending, "health_timeout"); }
                    catch (Exception ex) { AuditLog.Write(dataDir, "update.monitor_error", false, new Dictionary<string, object> { { "error", ex.Message } }); }
                }
            }
        }

        private static void RetryRejectedCleanup(string dataDir, GuardPolicy policy)
        {
            Pointer current = ReadPointer(policy);
            foreach (string slot in new string[] { "A", "B" })
            {
                string markerPath = Path.Combine(dataDir, "cleanup-pending-" + slot + ".json");
                if (!File.Exists(markerPath)) continue;
                if (current != null && string.Equals(current.Slot, slot, StringComparison.OrdinalIgnoreCase)) continue;
                try
                {
                    string dir = Path.Combine(SlotsDir(policy), slot);
                    if (Directory.Exists(dir)) FileUtil.DeleteTreeSafe(dir, policy.InstallRoot);
                    File.Delete(markerPath);
                    Dictionary<string, object> fields = ModeFields(LoadState(dataDir).Enabled);
                    fields["removedSlot"] = slot; fields["reason"] = "deferred_after_rollback"; fields["deferred"] = true;
                    AuditLog.Write(dataDir, "update.cleanup", true, fields);
                }
                catch { /* Still exiting or holding its image; retry on the next monitor tick. */ }
            }
        }

        private static bool InvalidFileName(string segment)
        {
            if (segment.Length == 0 || segment == "." || segment == "..") return true;
            if (segment.IndexOfAny(Path.GetInvalidFileNameChars()) >= 0) return true;
            if (segment.EndsWith(".") || segment.EndsWith(" ")) return true;
            return false;
        }

        private static void ExtractArchive(string zipPath, string extractDir, GuardPolicy policy)
        {
            string destinationRoot = Path.GetFullPath(extractDir).TrimEnd('\\') + "\\";
            Directory.CreateDirectory(destinationRoot);
            HashSet<string> seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            long total = 0;
            int count = 0;
            using (ZipArchive archive = ZipFile.OpenRead(zipPath))
            {
                foreach (ZipArchiveEntry entry in archive.Entries)
                {
                    count++;
                    if (count > policy.MaxEntries) throw new GuardException("archive_too_many_entries", "Archive entry limit exceeded");
                    string name = entry.FullName.Replace('\\', '/');
                    bool isDir = name.EndsWith("/");
                    if (name.StartsWith("/") || name.Contains(":")) throw new GuardException("archive_unsafe_path", "Absolute archive path rejected");
                    string[] parts = name.TrimEnd('/').Split('/');
                    for (int i = 0; i < parts.Length; i++) if (InvalidFileName(parts[i])) throw new GuardException("archive_unsafe_path", "Unsafe archive path segment");
                    string relative = string.Join("\\", parts);
                    string target = Path.GetFullPath(Path.Combine(destinationRoot, relative));
                    if (!target.StartsWith(destinationRoot, StringComparison.OrdinalIgnoreCase)) throw new GuardException("archive_unsafe_path", "Archive path escapes extraction root");
                    if (!seen.Add(relative)) throw new GuardException("archive_duplicate_path", "Duplicate archive entry");
                    if (isDir) { Directory.CreateDirectory(target); continue; }
                    total += entry.Length;
                    if (total > policy.MaxExtractedSize) throw new GuardException("archive_too_large", "Uncompressed archive limit exceeded");
                    Directory.CreateDirectory(Path.GetDirectoryName(target));
                    using (Stream input = entry.Open())
                    using (FileStream output = new FileStream(target, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                    {
                        byte[] buffer = new byte[81920];
                        int n;
                        while ((n = input.Read(buffer, 0, buffer.Length)) > 0)
                        {
                            output.Write(buffer, 0, n);
                            if (output.Length > policy.MaxExtractedSize) throw new GuardException("archive_too_large", "Extracted content limit exceeded");
                        }
                        output.Flush(true);
                    }
                }
            }
            if (count == 0) throw new GuardException("archive_empty", "Archive has no entries");
        }

        private static int CompareSemver(string a, string b)
        {
            string pattern = "^([0-9]+)\\.([0-9]+)\\.([0-9]+)(?:-([0-9A-Za-z.-]+))?$";
            Match ma = Regex.Match(a ?? "", pattern), mb = Regex.Match(b ?? "", pattern);
            if (!ma.Success) throw new GuardException("version_invalid", "Baseline version is not SemVer");
            if (!mb.Success) throw new GuardException("version_invalid", "Version must be SemVer (major.minor.patch[-prerelease])");
            for (int i = 1; i <= 3; i++)
            {
                int cmp = long.Parse(ma.Groups[i].Value, CultureInfo.InvariantCulture).CompareTo(long.Parse(mb.Groups[i].Value, CultureInfo.InvariantCulture));
                if (cmp != 0) return cmp;
            }
            string pa = ma.Groups[4].Success ? ma.Groups[4].Value : null, pb = mb.Groups[4].Success ? mb.Groups[4].Value : null;
            if (pa == null && pb == null) return 0;
            if (pa == null) return 1;
            if (pb == null) return -1;
            string[] aa = pa.Split('.'), bb = pb.Split('.');
            for (int i = 0; i < Math.Min(aa.Length, bb.Length); i++)
            {
                long na, nb;
                bool ia = long.TryParse(aa[i], NumberStyles.None, CultureInfo.InvariantCulture, out na);
                bool ib = long.TryParse(bb[i], NumberStyles.None, CultureInfo.InvariantCulture, out nb);
                int cmp;
                if (ia && ib) cmp = na.CompareTo(nb);
                else if (ia) cmp = -1;
                else if (ib) cmp = 1;
                else cmp = string.CompareOrdinal(aa[i], bb[i]);
                if (cmp != 0) return cmp;
            }
            return aa.Length.CompareTo(bb.Length);
        }

        private static Dictionary<string, object> ParseAbi(string json)
        {
            Dictionary<string, object> d = Json.Obj(json);
            return d;
        }

        private static Dictionary<string, object> PreflightAbi(Dictionary<string, object> requested, GuardPolicy policy)
        {
            Dictionary<string, object> host = ParseAbi(policy.AbiJson);
            Dictionary<string, object> detail = new Dictionary<string, object>();
            detail["hostAbi"] = host; detail["requestedAbi"] = requested;
            string hn = Json.Str(host, "node"), he = Json.Str(host, "electron");
            string rn = Json.Str(requested, "node"), re = Json.Str(requested, "electron");
            if (hn == null || he == null || rn == null || re == null || hn != rn || he != re)
                throw new GuardException("abi_host_runtime_mismatch", "Manifest Node/Electron ABI does not match the installed DSH runtime");
            Dictionary<string, object> hm = Json.NestedObj(host, "modules");
            Dictionary<string, object> rm = Json.NestedObj(requested, "modules");
            if (hm == null) hm = new Dictionary<string, object>();
            if (rm == null) rm = new Dictionary<string, object>();
            foreach (KeyValuePair<string, object> kv in rm)
            {
                object actual;
                if (!hm.TryGetValue(kv.Key, out actual) || !string.Equals(Convert.ToString(actual, CultureInfo.InvariantCulture), Convert.ToString(kv.Value, CultureInfo.InvariantCulture), StringComparison.Ordinal))
                    throw new GuardException("abi_native_module_mismatch", "Native module ABI is unsupported: " + kv.Key);
            }
            return detail;
        }

        private static UpdateSpec ValidateManifest(Dictionary<string, object> ctx, byte[] manifestBytes, string signerDigest, GuardPolicy policy, GuardState state)
        {
            Dictionary<string, object> m = Json.Obj(StrictUtf8.GetString(manifestBytes));
            if (Json.Str(m, "schema") != "dsh-trusted-update/v1") throw new GuardException("manifest_schema_invalid", "Unsupported manifest schema");
            if (Json.Str(m, "product") != "DSH NEXT") throw new GuardException("manifest_product_invalid", "Manifest is not for DSH NEXT");
            string channel = Json.Str(m, "channel") ?? policy.Channel;
            if (!string.Equals(channel, policy.Channel, StringComparison.OrdinalIgnoreCase)) throw new GuardException("manifest_channel_mismatch", "Update channel is not allowed by policy");
            string optionalRoot = Json.Str(m, "installRoot");
            if (!string.IsNullOrEmpty(optionalRoot) && !string.Equals(Path.GetFullPath(optionalRoot).TrimEnd('\\'), Path.GetFullPath(policy.InstallRoot).TrimEnd('\\'), StringComparison.OrdinalIgnoreCase))
                throw new GuardException("manifest_install_root_mismatch", "Manifest install root does not match policy");
            UpdateSpec spec = new UpdateSpec();
            spec.Version = Json.RequiredStr(m, "version");
            if (!Regex.IsMatch(spec.Version, "^[0-9]+\\.[0-9]+\\.[0-9]+(?:-[0-9A-Za-z.-]+)?$")) throw new GuardException("version_invalid", "Version is not SemVer");
            Pointer existing = ReadPointer(policy);
            string baseline = policy.ClientVersion;
            if (existing != null)
            {
                try { if (CompareSemver(baseline, existing.Version) < 0) baseline = existing.Version; } catch { /* Keep configured baseline if the pointer is malformed. */ }
            }
            if (CompareSemver(spec.Version, baseline) <= 0) throw new GuardException("version_not_newer", "Update version must be newer than the current version");
            spec.ArtifactSha256 = Json.RequiredStr(m, "artifactSha256");
            if (!CryptoUtil.IsHex64(spec.ArtifactSha256)) throw new GuardException("artifact_sha_invalid", "artifactSha256 must be 64 lowercase hex characters");
            spec.ArtifactSize = Json.Long(m, "artifactSize", -1);
            if (spec.ArtifactSize <= 0 || spec.ArtifactSize > policy.MaxArtifactSize) throw new GuardException("artifact_size_invalid", "Artifact size is outside policy limits");
            spec.EntryPoint = Json.RequiredStr(m, "entryPoint");
            FileUtil.EnsureUnderRoot(policy.InstallRoot, spec.EntryPoint); // syntax/path validation only
            Dictionary<string, object> abi = Json.NestedObj(m, "abi");
            if (abi == null) throw new GuardException("abi_missing", "Manifest must declare runtime ABI");
            spec.Abi = abi;
            int timeout = (int)Json.Long(m, "healthTimeoutSeconds", policy.HealthTimeoutSeconds);
            if (timeout < 1 || timeout > 300) throw new GuardException("health_timeout_invalid", "healthTimeoutSeconds must be between 1 and 300");
            spec.HealthTimeoutSeconds = timeout;
            ctx["mode"] = state.Enabled ? "silent_trusted" : "ordinary_uac";
            ctx["signerSha256"] = signerDigest;
            ctx["version"] = spec.Version;
            ctx["artifactSha256"] = spec.ArtifactSha256;
            ctx["artifactSize"] = spec.ArtifactSize;
            AuditLog.Write(policy.DataDirectory, "update.signature", true, ctx);
            return spec;
        }

        public static void RunSession(Stream stream, IntPtr pipeHandle, GuardPolicy policy, string dataDir)
        {
            CallerInfo caller = null;
            string op = "pipe";
            try
            {
                caller = CallerInspector.Inspect(pipeHandle, policy);
                if (!caller.Verified)
                {
                    Dictionary<string, object> f = new Dictionary<string, object>();
                    f["reason"] = "caller_rejected"; f["caller"] = caller.ToLog();
                    AuditLog.Write(dataDir, "request.rejected", false, f);
                    ErrorLine(stream, "caller_rejected");
                    return;
                }
                string line = ReadLine(stream, 8 * 1024 * 1024);
                if (line == null) return;
                Dictionary<string, object> request = Json.Obj(line);
                op = Json.Str(request, "op") ?? "";
                if (op == "status")
                {
                    lock (Gate)
                    {
                        GuardState state = LoadState(dataDir);
                        Dictionary<string, object> result = StatusObject(policy, dataDir, state, ReadPointer(policy), ReadPending(dataDir));
                        result["caller"] = caller.ToLog();
                        WriteLine(stream, result);
                    }
                    return;
                }
                if (op == "set-mode")
                {
                    bool? enabled = Json.Bool(request, "enabled");
                    if (!enabled.HasValue) throw new GuardException("invalid_request", "enabled boolean is required");
                    lock (Gate)
                    {
                        GuardState state = LoadState(dataDir);
                        state.Enabled = enabled.Value;
                        state.UpdatedUtc = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
                        FileUtil.AtomicWrite(StatePath(dataDir), new UTF8Encoding(false).GetBytes(Json.ToJson(state)));
                        Dictionary<string, object> f = ModeFields(state.Enabled); f["enabled"] = state.Enabled; f["caller"] = caller.ToLog();
                        AuditLog.Write(dataDir, "mode.changed", true, f);
                        Dictionary<string, object> result = StatusObject(policy, dataDir, state, ReadPointer(policy), ReadPending(dataDir));
                        result["caller"] = caller.ToLog();
                        WriteLine(stream, result);
                    }
                    return;
                }
                if (op == "health-ok" || op == "health-fail")
                {
                    Dictionary<string, object> result = ResolvePending(dataDir, policy, op == "health-ok" ? "ok" : "fail", Json.Str(request, "txId"), Json.Str(request, "token"));
                    result["caller"] = caller.ToLog();
                    WriteLine(stream, result);
                    return;
                }
                if (op == "submit")
                {
                    HandleSubmit(stream, request, caller, policy, dataDir);
                    return;
                }
                throw new GuardException("unknown_operation", "Only status, set-mode, submit, health-ok and health-fail are accepted");
            }
            catch (GuardException ex)
            {
                Dictionary<string, object> fields = CallerFields(caller);
                AuditLog.Write(dataDir, "request.rejected", false, new Dictionary<string, object>(fields) { { "reason", ex.Code }, { "detail", ex.Message }, { "operation", op } });
                ErrorLine(stream, ex.Code);
            }
            catch (Exception ex)
            {
                Dictionary<string, object> fields = CallerFields(caller);
                fields["reason"] = "internal_error"; fields["detail"] = ex.Message; fields["operation"] = op;
                AuditLog.Write(dataDir, "request.rejected", false, fields);
                ErrorLine(stream, "internal_error");
            }
        }

        private static void HandleSubmit(Stream stream, Dictionary<string, object> request, CallerInfo caller, GuardPolicy policy, string dataDir)
        {
            Dictionary<string, object> ctx = CallerFields(caller);
            string txId = null;
            UpdateSpec spec = null;
            GuardState state;
            try
            {
                lock (Gate)
                {
                    state = LoadState(dataDir);
                    ctx["mode"] = state.Enabled ? "silent_trusted" : "ordinary_uac";
                    if (!state.Enabled) throw new GuardException("silent_mode_disabled", "Ordinary UAC mode is active; the silent channel is disabled");
                    if (ReadPending(dataDir) != null) throw new GuardException("transaction_pending", "A previous update transaction is still awaiting health or rollback");
                }
                string manifestBase64 = Json.RequiredStr(request, "manifest");
                string signatureBase64 = Json.RequiredStr(request, "signature");
                byte[] manifestBytes = Convert.FromBase64String(manifestBase64);
                if (manifestBytes.Length == 0 || manifestBytes.Length > 256 * 1024) throw new GuardException("manifest_size_invalid", "Manifest size outside limits");
                string signerDigest;
                try { signerDigest = CryptoUtil.VerifyDetached(manifestBytes, signatureBase64, policy.PublisherCertificateSha256); }
                catch (GuardException ex)
                {
                    AuditLog.Write(dataDir, "update.signature", false, new Dictionary<string, object>(ctx) { { "reason", ex.Code }, { "detail", ex.Message } });
                    throw;
                }
                lock (Gate)
                {
                    state = LoadState(dataDir);
                    if (!state.Enabled) throw new GuardException("silent_mode_disabled", "Silent mode was disabled before acceptance");
                    spec = ValidateManifest(ctx, manifestBytes, signerDigest, policy, state);
                    try { PreflightAbi(spec.Abi, policy); AuditLog.Write(dataDir, "update.preflight", true, new Dictionary<string, object>(ctx)); }
                    catch (GuardException ex)
                    {
                        AuditLog.Write(dataDir, "update.preflight", false, new Dictionary<string, object>(ctx) { { "reason", ex.Code }, { "detail", ex.Message } });
                        throw;
                    }
                }
                txId = CryptoUtil.RandomHex(16);
                ctx["txId"] = txId;
                AuditLog.Write(dataDir, "update.submitted", true, new Dictionary<string, object>(ctx) { { "stage", "awaiting_artifact" } });

                Dictionary<string, object> ready = new Dictionary<string, object>();
                ready["ok"] = true; ready["accept"] = "artifact"; ready["txId"] = txId; ready["artifactSize"] = spec.ArtifactSize;
                WriteLine(stream, ready);

                Directory.CreateDirectory(StagingDir(policy));
                string stagedArtifact = Path.Combine(StagingDir(policy), "artifact-" + txId + ".dshpkg");
                bool gotArtifact;
                try
                {
                    using (FileStream output = new FileStream(stagedArtifact, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                    {
                        byte[] buffer = new byte[81920];
                        long remaining = spec.ArtifactSize;
                        while (remaining > 0)
                        {
                            int want = (int)Math.Min((long)buffer.Length, remaining);
                            int n = stream.Read(buffer, 0, want);
                            if (n <= 0) throw new GuardException("artifact_short_read", "Connection ended before artifact was complete");
                            output.Write(buffer, 0, n);
                            remaining -= n;
                        }
                        output.Flush(true);
                    }
                    gotArtifact = true;
                }
                catch (Exception ex)
                {
                    try { if (File.Exists(stagedArtifact)) File.Delete(stagedArtifact); } catch { }
                    AuditLog.Write(dataDir, "update.sha256", false, new Dictionary<string, object>(ctx) { { "reason", "artifact_short_read" }, { "detail", ex.Message } });
                    ErrorLine(stream, "artifact_short_read");
                    return;
                }
                if (!gotArtifact) return;

                string actualSha = CryptoUtil.Sha256File(stagedArtifact);
                if (!CryptoUtil.FixedEquals(actualSha, spec.ArtifactSha256))
                {
                    try { File.Delete(stagedArtifact); } catch { }
                    Dictionary<string, object> f = new Dictionary<string, object>(ctx);
                    f["expectedSha256"] = spec.ArtifactSha256; f["actualSha256"] = actualSha; f["reason"] = "sha256_mismatch";
                    AuditLog.Write(dataDir, "update.sha256", false, f);
                    ErrorLine(stream, "sha256_mismatch");
                    return;
                }
                Dictionary<string, object> hashFields = new Dictionary<string, object>(ctx);
                hashFields["expectedSha256"] = spec.ArtifactSha256; hashFields["actualSha256"] = actualSha;
                AuditLog.Write(dataDir, "update.sha256", true, hashFields);

                try
                {
                    FinalizeUpdateLocked(stream, policy, dataDir, spec, txId, stagedArtifact, ctx, caller);
                }
                catch (GuardException ex)
                {
                    try { if (File.Exists(stagedArtifact)) File.Delete(stagedArtifact); } catch { }
                    AuditLog.Write(dataDir, "update.rejected", false, new Dictionary<string, object>(ctx) { { "reason", ex.Code }, { "detail", ex.Message } });
                    ErrorLine(stream, ex.Code);
                }
                catch (Exception ex)
                {
                    try { if (File.Exists(stagedArtifact)) File.Delete(stagedArtifact); } catch { }
                    AuditLog.Write(dataDir, "update.rejected", false, new Dictionary<string, object>(ctx) { { "reason", "staging_failed" }, { "detail", ex.Message } });
                    ErrorLine(stream, "staging_failed");
                }
            }
            catch (GuardException ex)
            {
                Dictionary<string, object> f = new Dictionary<string, object>(ctx);
                f["reason"] = ex.Code; f["detail"] = ex.Message;
                AuditLog.Write(dataDir, "update.rejected", false, f);
                ErrorLine(stream, ex.Code);
            }
        }

        private static void FinalizeUpdateLocked(Stream stream, GuardPolicy policy, string dataDir, UpdateSpec spec, string txId, string stagedArtifact, Dictionary<string, object> ctx, CallerInfo caller)
        {
            lock (Gate)
            {
                Pointer previous = ReadPointer(policy);
                string prevRaw = "";
                string currentPath = CurrentPath(policy);
                if (File.Exists(currentPath)) prevRaw = Convert.ToBase64String(File.ReadAllBytes(currentPath));
                string targetSlot = previous == null || previous.Slot != "A" ? "A" : "B";
                string slots = SlotsDir(policy);
                string staging = StagingDir(policy);
                string extractDir = Path.Combine(staging, "extract-" + txId);
                string targetSlotDir = Path.Combine(slots, targetSlot);
                Directory.CreateDirectory(slots);
                Directory.CreateDirectory(staging);
                bool slotMoved = false;
                bool pointerSwitched = false;
                try
                {
                    FileUtil.DeleteTreeSafe(extractDir, policy.InstallRoot);
                    ExtractArchive(stagedArtifact, extractDir, policy);
                    string entry = FileUtil.EnsureUnderRoot(extractDir, spec.EntryPoint);
                    if (!File.Exists(entry)) throw new GuardException("entrypoint_missing", "Signed entryPoint is not present in artifact");
                    string desiredFsEntry = spec.EntryPoint.Replace('/', '\\');
                    if (!string.Equals(entry, Path.Combine(extractDir, desiredFsEntry), StringComparison.OrdinalIgnoreCase)) throw new GuardException("entrypoint_missing", "Entrypoint path mismatch");
                    string entrySha256 = CryptoUtil.Sha256File(entry);
                    Directory.CreateDirectory(extractDir);
                    Dictionary<string, object> stagedMeta = new Dictionary<string, object>();
                    stagedMeta["schema"] = "dsh-update-staged/v1"; stagedMeta["txId"] = txId; stagedMeta["version"] = spec.Version;
                    stagedMeta["artifactSha256"] = spec.ArtifactSha256; stagedMeta["artifactSize"] = spec.ArtifactSize;
                    stagedMeta["entryPoint"] = spec.EntryPoint; stagedMeta["stagedUtc"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
                    FileUtil.AtomicWrite(Path.Combine(extractDir, ".dsh-update-staged.json"), new UTF8Encoding(false).GetBytes(Json.ToJson(stagedMeta)));

                    // The inactive slot is never current; replacing it cannot disturb the live version.
                    if (Directory.Exists(targetSlotDir)) FileUtil.DeleteTreeSafe(targetSlotDir, policy.InstallRoot);
                    Directory.Move(extractDir, targetSlotDir);
                    slotMoved = true;
                    string archiveDest = Path.Combine(targetSlotDir, "payload.dshpkg");
                    File.Move(stagedArtifact, archiveDest);

                    PendingTransaction pending = new PendingTransaction();
                    pending.TxId = txId; pending.Token = CryptoUtil.RandomHex(32); pending.Status = "awaiting_health";
                    pending.TargetSlot = targetSlot; pending.TargetVersion = spec.Version;
                    pending.PreviousPointerBase64 = prevRaw;
                    pending.CreatedUtc = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
                    pending.DeadlineUtc = DateTime.UtcNow.AddSeconds(spec.HealthTimeoutSeconds).ToString("o", CultureInfo.InvariantCulture);
                    pending.RequestedBy = caller.Sid + "|pid=" + caller.Pid.ToString(CultureInfo.InvariantCulture);
                    SavePending(dataDir, pending);

                    Pointer target = new Pointer();
                    target.Slot = targetSlot; target.Version = spec.Version; target.ActivatedUtc = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
                    target.EntryPoint = spec.EntryPoint; target.ExecutableSha256 = entrySha256;
                    try { FileUtil.AtomicWrite(currentPath, PointerBytes(target)); }
                    catch
                    {
                        // AtomicWrite failed before the replace; restore the previous pointer defensively.
                        if (string.IsNullOrEmpty(prevRaw)) { if (File.Exists(currentPath)) File.Delete(currentPath); }
                        else FileUtil.AtomicWrite(currentPath, Convert.FromBase64String(prevRaw));
                        File.Delete(PendingPath(dataDir));
                        throw;
                    }
                    pointerSwitched = true;

                    Dictionary<string, object> sw = new Dictionary<string, object>(ctx);
                    sw["fromSlot"] = previous == null ? null : previous.Slot; sw["fromVersion"] = previous == null ? null : previous.Version;
                    sw["toSlot"] = targetSlot; sw["toVersion"] = spec.Version; sw["atomicPointer"] = true;
                    AuditLog.Write(dataDir, "update.switch", true, sw);

                    Dictionary<string, object> result = new Dictionary<string, object>();
                    result["ok"] = true; result["status"] = "awaiting_health"; result["txId"] = txId; result["healthToken"] = pending.Token;
                    result["slot"] = targetSlot; result["version"] = spec.Version; result["entryPoint"] = spec.EntryPoint;
                    result["deadlineUtc"] = pending.DeadlineUtc;
                    result["recovery"] = "If the new version fails its health check, signal health-fail or let the guard deadline expire. The previous pointer is restored automatically.";
                    try
                    {
                        WriteLine(stream, result);
                    }
                    catch (Exception ackError)
                    {
                        // The pointer has already switched, but without this
                        // acknowledgement the client never receives its health
                        // token. No process can commit the transaction, so restore
                        // the version that is actually running right now. Keep a
                        // truthful audit event distinct from a validation failure.
                        Dictionary<string, object> ackFields = new Dictionary<string, object>(ctx);
                        ackFields["txId"] = txId;
                        ackFields["reason"] = "health_handoff_delivery_failed";
                        ackFields["detail"] = ackError.Message;
                        try
                        {
                            RollbackLocked(dataDir, policy, pending, "health_handoff_delivery_failed");
                            ackFields["rolledBack"] = true;
                        }
                        catch (Exception rollbackError)
                        {
                            // The pending deadline monitor will retry the restore.
                            ackFields["rolledBack"] = false;
                            ackFields["rollbackDeferred"] = true;
                            ackFields["rollbackError"] = rollbackError.Message;
                        }
                        AuditLog.Write(dataDir, "update.acknowledgement_failed", false, ackFields);
                        return;
                    }
                }
                catch
                {
                    // After the atomic pointer switch the new slot is the live version
                    // and must remain available for the health handshake. In particular,
                    // a dropped pipe while writing the acknowledgement must not delete
                    // the directory that current now names. The pending deadline will
                    // restore the previous pointer and remove this slot if needed.
                    if (slotMoved && !pointerSwitched && Directory.Exists(targetSlotDir))
                    {
                        try { FileUtil.DeleteTreeSafe(targetSlotDir, policy.InstallRoot); } catch { }
                    }
                    if (Directory.Exists(extractDir)) { try { FileUtil.DeleteTreeSafe(extractDir, policy.InstallRoot); } catch { } }
                    throw;
                }
            }
        }
    }

    public class NamedPipeHost
    {
        private readonly GuardPolicy policy;
        private readonly string dataDir;
        private volatile bool stopping;

        public NamedPipeHost(GuardPolicy policy)
        {
            this.policy = policy;
            this.dataDir = string.IsNullOrEmpty(policy.DataDirectory) ? GuardConstants.ProgramDataDirectory : policy.DataDirectory;
        }

        private PipeSecurity BuildPipeSecurity()
        {
            PipeSecurity ps = new PipeSecurity();
            SecurityIdentifier system = new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null);
            ps.AddAccessRule(new PipeAccessRule(system, PipeAccessRights.FullControl, AccessControlType.Allow));
            SecurityIdentifier sid = new SecurityIdentifier(policy.ClientSid);
            // CreateNewInstance is needed when the same account runs the
            // console/test host and therefore is also the pipe creator.
            // The installed service runs as LocalSystem (already FullControl).
            ps.AddAccessRule(new PipeAccessRule(sid, PipeAccessRights.ReadWrite | PipeAccessRights.CreateNewInstance, AccessControlType.Allow));
            return ps;
        }

        public void Run()
        {
            while (!stopping)
            {
                NamedPipeServerStream listener = null;
                try
                {
                    // Keep a listener available while an earlier session is being
                    // drained or disposed. A client can disconnect immediately
                    // after the submit acknowledgement and the newly launched
                    // version then sends its health report on a new connection.
                    // Handling every connection on the accept thread made that
                    // report depend on the previous pipe's Dispose completing.
                    listener = new NamedPipeServerStream(policy.PipeName, PipeDirection.InOut, 8, PipeTransmissionMode.Byte, PipeOptions.None, 65536, 65536, BuildPipeSecurity());
                    listener.WaitForConnection();
                    NamedPipeServerStream connected = listener;
                    listener = null;
                    Thread worker = new Thread(() =>
                    {
                        try
                        {
                            IntPtr handle = connected.SafePipeHandle.DangerousGetHandle();
                            GuardCore.RunSession(connected, handle, policy, dataDir);
                        }
                        catch (Exception ex)
                        {
                            if (!stopping) AuditLog.Write(dataDir, "guard.pipe_error", false, new Dictionary<string, object> { { "error", ex.Message } });
                        }
                        finally { try { connected.Dispose(); } catch { } }
                    });
                    worker.IsBackground = true;
                    worker.Start();
                }
                catch (Exception ex)
                {
                    if (!stopping) AuditLog.Write(dataDir, "guard.pipe_error", false, new Dictionary<string, object> { { "error", ex.Message } });
                    Thread.Sleep(100);
                }
                finally { if (listener != null) { try { listener.Dispose(); } catch { } } }
            }
        }
        public void Stop() { stopping = true; }
    }
}
