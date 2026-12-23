using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Security.Cryptography.Pkcs;
using System.Security.Cryptography.X509Certificates;
using System.Security.Principal;
using System.Text;
using System.Text.RegularExpressions;
using System.Web.Script.Serialization;

namespace DshUpdateGuard
{
    public class GuardException : Exception
    {
        public string Code;
        public GuardException(string code, string message) : base(message) { Code = code; }
    }

    public class GuardPolicy
    {
        public string Schema = "dsh-update-guard-policy/v1";
        public string Product = "DSH NEXT";
        public string Channel = "next";
        public string InstallRoot = "";
        public string ClientExecutable = "";
        public string ClientSid = "";
        public string ClientExeSha256 = "";
        public string ClientVersion = "0.0.0";
        public string PublisherCertificateSha256 = GuardConstants.PublisherCertificateSha256;
        public string DataDirectory = "";
        public string PipeName = "DshUpdateGuard.v1";
        public string AbiJson = "";
        public int HealthTimeoutSeconds = 60;
        public long MaxArtifactSize = 1073741824L;
        public long MaxExtractedSize = 4294967296L;
        public int MaxEntries = 50000;
        public string InstalledUtc = "";
    }

    public class ClientBinding
    {
        public string Schema = "dsh-trusted-client/v1";
        public string Product = "DSH NEXT";
        public string Channel = "next";
        public string Version = "";
        public string ClientExecutable = "";
        public string ClientExeSha256 = "";
        public string InstallRoot = "";
        public string AbiJson = "";
        public string PublisherCertificateSha256 = GuardConstants.PublisherCertificateSha256;
        public int HealthTimeoutSeconds = 60;
    }

    public static class GuardConstants
    {
        // Pinned local release signer (DER SHA-256). The private key stays in the build workspace.
        public const string PublisherCertificateSha256 = "5c50dcead3e1fba392002d4b34acc7740804c2d2f78d3bf28e1737bc8fb82dde";
        public const string ServiceName = "DSHUpdateGuard";
        public const string ServiceDisplayName = "DSH NEXT Trusted Update Guard";
        public const string ProgramDataDirectory = @"C:\ProgramData\DSHUpdateGuard";
        public const string ProgramFilesDirectory = @"C:\Program Files\DSH NEXT Update Guard";
        public const string InstalledExe = @"C:\Program Files\DSH NEXT Update Guard\DshUpdateGuard.exe";
    }

    public static class Json
    {
        private static readonly JavaScriptSerializer Serializer = new JavaScriptSerializer();
        static Json() { Serializer.MaxJsonLength = 32 * 1024 * 1024; Serializer.RecursionLimit = 100; }

        public static Dictionary<string, object> Obj(string text)
        {
            if (text == null) throw new GuardException("invalid_json", "JSON body is missing");
            object value = Serializer.DeserializeObject(text);
            Dictionary<string, object> dict = value as Dictionary<string, object>;
            if (dict == null) throw new GuardException("invalid_json", "JSON object required");
            return dict;
        }

        public static T FromJson<T>(string text) { return Serializer.Deserialize<T>(text); }
        public static string ToJson(object value) { return Serializer.Serialize(value); }
        public static string Str(Dictionary<string, object> d, string key)
        {
            object v;
            if (!d.TryGetValue(key, out v) || v == null) return null;
            return Convert.ToString(v, CultureInfo.InvariantCulture);
        }
        public static string RequiredStr(Dictionary<string, object> d, string key)
        {
            string s = Str(d, key);
            if (string.IsNullOrEmpty(s)) throw new GuardException("invalid_request", "Missing field: " + key);
            return s;
        }
        public static bool? Bool(Dictionary<string, object> d, string key)
        {
            object v;
            if (!d.TryGetValue(key, out v) || v == null) return null;
            if (v is bool) return (bool)v;
            return null;
        }
        public static long Long(Dictionary<string, object> d, string key, long fallback)
        {
            object v;
            if (!d.TryGetValue(key, out v) || v == null) return fallback;
            try { return Convert.ToInt64(v, CultureInfo.InvariantCulture); }
            catch { throw new GuardException("invalid_request", "Invalid integer field: " + key); }
        }
        public static Dictionary<string, object> NestedObj(Dictionary<string, object> d, string key)
        {
            object v;
            if (!d.TryGetValue(key, out v) || v == null) return null;
            return v as Dictionary<string, object>;
        }
    }

    public static class CryptoUtil
    {
        public static string Hex(byte[] bytes)
        {
            StringBuilder sb = new StringBuilder(bytes.Length * 2);
            for (int i = 0; i < bytes.Length; i++) sb.Append(bytes[i].ToString("x2", CultureInfo.InvariantCulture));
            return sb.ToString();
        }
        public static bool IsHex64(string s)
        {
            return s != null && Regex.IsMatch(s, "^[0-9a-f]{64}$");
        }
        public static bool FixedEquals(string a, string b)
        {
            if (a == null || b == null) return false;
            byte[] x = Encoding.UTF8.GetBytes(a), y = Encoding.UTF8.GetBytes(b);
            int diff = x.Length ^ y.Length;
            int n = Math.Min(x.Length, y.Length);
            for (int i = 0; i < n; i++) diff |= x[i] ^ y[i];
            return diff == 0;
        }
        public static string Sha256File(string path)
        {
            using (SHA256 sha = SHA256.Create())
            using (FileStream fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
            {
                return Hex(sha.ComputeHash(fs));
            }
        }
        public static string Sha256Bytes(byte[] bytes)
        {
            using (SHA256 sha = SHA256.Create()) return Hex(sha.ComputeHash(bytes));
        }
        public static string RandomHex(int bytes)
        {
            byte[] b = new byte[bytes];
            using (RNGCryptoServiceProvider rng = new RNGCryptoServiceProvider()) rng.GetBytes(b);
            return Hex(b);
        }

        // Detached CMS/PKCS#7 over the exact manifest bytes. No network trust is used:
        // only the pinned signer certificate digest is trusted.
        public static string VerifyDetached(byte[] data, string signatureBase64, string expectedSignerDigest)
        {
            byte[] signature;
            try { signature = Convert.FromBase64String(signatureBase64); }
            catch { throw new GuardException("manifest_signature_invalid", "Signature is not base64"); }
            SignedCms cms = new SignedCms(new ContentInfo(data), true);
            try { cms.Decode(signature); cms.CheckSignature(true); }
            catch (Exception ex) { throw new GuardException("manifest_signature_invalid", "CMS check failed: " + ex.Message); }
            if (cms.SignerInfos.Count != 1 || cms.SignerInfos[0].Certificate == null)
                throw new GuardException("manifest_signature_invalid", "Exactly one embedded signer certificate is required");
            X509Certificate2 signer = cms.SignerInfos[0].Certificate;
            string digest = Sha256Bytes(signer.RawData);
            if (!FixedEquals(digest, expectedSignerDigest))
                throw new GuardException("manifest_signer_mismatch", "Signer certificate is not pinned");
            DateTime now = DateTime.UtcNow;
            if (now < signer.NotBefore.ToUniversalTime() || now > signer.NotAfter.ToUniversalTime())
                throw new GuardException("manifest_signer_expired", "Signer certificate is outside its validity period");
            return digest;
        }
    }

    public class CallerInfo
    {
        public int Pid;
        public string Path = "";
        public string Sid = "";
        public string ExeSha256 = "";
        public string Identity = "";
        public bool Verified;
        public string Reason = "";
        public Dictionary<string, object> ToLog()
        {
            Dictionary<string, object> d = new Dictionary<string, object>();
            d["pid"] = Pid; d["path"] = Path; d["sid"] = Sid; d["exeSha256"] = ExeSha256; d["verified"] = Verified;
            if (Identity != "") d["identity"] = Identity;
            if (!Verified) d["reason"] = Reason;
            return d;
        }
    }

    public static class NativeMethods
    {
        [DllImport("kernel32.dll", SetLastError = true)]
        public static extern bool GetNamedPipeClientProcessId(IntPtr pipe, out uint clientProcessId);
        [DllImport("kernel32.dll", SetLastError = true)]
        public static extern IntPtr OpenProcess(uint access, bool inheritHandle, uint processId);
        [DllImport("kernel32.dll", SetLastError = true)]
        public static extern bool CloseHandle(IntPtr handle);
        [DllImport("kernel32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
        public static extern bool QueryFullProcessImageName(IntPtr process, uint flags, StringBuilder exeName, ref uint size);
        [DllImport("advapi32.dll", SetLastError = true)]
        public static extern bool OpenProcessToken(IntPtr process, uint access, out IntPtr token);
        [DllImport("advapi32.dll", SetLastError = true)]
        public static extern bool GetTokenInformation(IntPtr token, int infoClass, IntPtr info, int length, out int returnLength);
    }

    public static class CallerInspector
    {
        [StructLayout(LayoutKind.Sequential)]
        private struct SID_AND_ATTRIBUTES { public IntPtr Sid; public uint Attributes; }
        [StructLayout(LayoutKind.Sequential)]
        private struct TOKEN_USER { public SID_AND_ATTRIBUTES User; }

        public static CallerInfo Inspect(IntPtr pipeHandle, GuardPolicy policy)
        {
            CallerInfo info = new CallerInfo();
            try
            {
                uint pid;
                if (!NativeMethods.GetNamedPipeClientProcessId(pipeHandle, out pid)) throw new Exception("client_pid_unavailable");
                info.Pid = unchecked((int)pid);
                IntPtr h = NativeMethods.OpenProcess(0x1000, false, pid);
                if (h == IntPtr.Zero) throw new Exception("client_process_unavailable");
                try
                {
                    StringBuilder sb = new StringBuilder(32768);
                    uint size = (uint)sb.Capacity;
                    if (!NativeMethods.QueryFullProcessImageName(h, 0, sb, ref size)) throw new Exception("client_path_unavailable");
                    info.Path = Path.GetFullPath(sb.ToString());
                }
                finally { NativeMethods.CloseHandle(h); }

                IntPtr token = IntPtr.Zero;
                h = NativeMethods.OpenProcess(0x1000, false, pid);
                try
                {
                    if (h == IntPtr.Zero || !NativeMethods.OpenProcessToken(h, 0x0008, out token)) throw new Exception("client_sid_unavailable");
                    int needed = 0;
                    NativeMethods.GetTokenInformation(token, 1, IntPtr.Zero, 0, out needed);
                    IntPtr buffer = Marshal.AllocHGlobal(needed);
                    try
                    {
                        if (!NativeMethods.GetTokenInformation(token, 1, buffer, needed, out needed)) throw new Exception("client_sid_unavailable");
                        TOKEN_USER tu = (TOKEN_USER)Marshal.PtrToStructure(buffer, typeof(TOKEN_USER));
                        info.Sid = new SecurityIdentifier(tu.User.Sid).Value;
                    }
                    finally { Marshal.FreeHGlobal(buffer); }
                }
                finally { if (token != IntPtr.Zero) NativeMethods.CloseHandle(token); if (h != IntPtr.Zero) NativeMethods.CloseHandle(h); }

                if (!string.Equals(info.Sid, policy.ClientSid, StringComparison.OrdinalIgnoreCase))
                    throw new Exception("caller_sid_mismatch");
                info.ExeSha256 = CryptoUtil.Sha256File(info.Path);
                if (string.Equals(info.Path, Path.GetFullPath(policy.ClientExecutable), StringComparison.OrdinalIgnoreCase))
                {
                    if (!CryptoUtil.FixedEquals(info.ExeSha256, policy.ClientExeSha256))
                        throw new Exception("caller_exe_hash_mismatch");
                    info.Identity = "baseline_client";
                }
                else if (GuardCore.IsTrustedSlotExecutable(policy, info.Path, info.ExeSha256))
                {
                    // A slot is trusted only while it is the guard-selected active slot.
                    // Its exact executable path and SHA256 come from the protected pointer.
                    info.Identity = "current_slot_client";
                }
                else
                {
                    throw new Exception("caller_path_mismatch");
                }
                info.Verified = true;
            }
            catch (Exception ex)
            {
                info.Verified = false;
                info.Reason = ex is GuardException ? ((GuardException)ex).Code : ex.Message;
            }
            return info;
        }
    }

    public static class AuditLog
    {
        private static readonly object Gate = new object();
        public static void Write(string dataDir, string operation, bool ok, Dictionary<string, object> fields)
        {
            try
            {
                if (string.IsNullOrEmpty(dataDir)) return;
                lock (Gate)
                {
                    string dir = Path.Combine(dataDir, "logs");
                    Directory.CreateDirectory(dir);
                    Dictionary<string, object> record = new Dictionary<string, object>();
                    record["timestampUtc"] = DateTime.UtcNow.ToString("o", CultureInfo.InvariantCulture);
                    record["op"] = operation;
                    record["ok"] = ok;
                    if (fields != null) foreach (KeyValuePair<string, object> kv in fields) record[kv.Key] = kv.Value;
                    string path = Path.Combine(dir, "guard-" + DateTime.UtcNow.ToString("yyyyMMdd", CultureInfo.InvariantCulture) + ".jsonl");
                    using (FileStream fs = new FileStream(path, FileMode.Append, FileAccess.Write, FileShare.ReadWrite | FileShare.Delete))
                    using (StreamWriter sw = new StreamWriter(fs, new UTF8Encoding(false)))
                    {
                        sw.WriteLine(Json.ToJson(record));
                        sw.Flush();
                        fs.Flush(true);
                    }
                }
            }
            catch { /* Logging must never break the security decision. */ }
        }
        public static void Reject(string dataDir, string operation, string reason, Dictionary<string, object> fields)
        {
            if (fields == null) fields = new Dictionary<string, object>();
            fields["reason"] = reason;
            Write(dataDir, operation, false, fields);
        }
    }

    public static class FileUtil
    {
        public static void AtomicWrite(string path, byte[] bytes)
        {
            string parent = Path.GetDirectoryName(path);
            Directory.CreateDirectory(parent);
            string tmp = path + ".tmp-" + Guid.NewGuid().ToString("N");
            using (FileStream fs = new FileStream(tmp, FileMode.CreateNew, FileAccess.Write, FileShare.None))
            {
                fs.Write(bytes, 0, bytes.Length);
                fs.Flush(true);
            }
            try
            {
                if (File.Exists(path)) File.Replace(tmp, path, null, true);
                else File.Move(tmp, path);
            }
            finally { if (File.Exists(tmp)) File.Delete(tmp); }
        }
        public static string ReadAllTextShared(string path)
        {
            using (FileStream fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
            using (StreamReader sr = new StreamReader(fs, new UTF8Encoding(false), true)) return sr.ReadToEnd();
        }
        public static void DeleteTreeSafe(string path, string allowedRoot)
        {
            if (!Directory.Exists(path)) return;
            string root = Path.GetFullPath(allowedRoot).TrimEnd('\\') + "\\";
            string full = Path.GetFullPath(path);
            if (!full.StartsWith(root, StringComparison.OrdinalIgnoreCase) || full.Equals(root.TrimEnd('\\'), StringComparison.OrdinalIgnoreCase))
                throw new GuardException("unsafe_path", "Refusing to delete outside allowed root");
            Directory.Delete(full, true);
        }
        public static string EnsureUnderRoot(string root, string relative)
        {
            if (string.IsNullOrEmpty(relative)) throw new GuardException("invalid_field", "Path is empty");
            string cleaned = relative.Replace('/', '\\');
            if (Path.IsPathRooted(cleaned) || cleaned.StartsWith("\\") || cleaned.Contains(":")) throw new GuardException("invalid_field", "Absolute path rejected");
            string fullRoot = Path.GetFullPath(root).TrimEnd('\\') + "\\";
            string full = Path.GetFullPath(Path.Combine(fullRoot, cleaned));
            if (!full.StartsWith(fullRoot, StringComparison.OrdinalIgnoreCase)) throw new GuardException("invalid_field", "Path escapes root");
            string[] parts = cleaned.Split('\\');
            for (int i = 0; i < parts.Length; i++) if (parts[i] == ".." || parts[i] == "." || parts[i].Length == 0) throw new GuardException("invalid_field", "Unsafe path segment");
            return full;
        }
    }
}
