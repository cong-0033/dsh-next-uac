using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Security.AccessControl;
using System.Security.Principal;
using System.ServiceProcess;
using System.Text;
using System.Threading;

namespace DshUpdateGuard
{
    public static class GuardSettings
    {
        public static string PolicyPath { get { return Path.Combine(GuardConstants.ProgramDataDirectory, "policy.json"); } }
        public static GuardPolicy LoadPolicy(string path)
        {
            if (!File.Exists(path)) throw new GuardException("policy_missing", "Guard policy is missing: " + path);
            GuardPolicy p = Json.FromJson<GuardPolicy>(FileUtil.ReadAllTextShared(path));
            if (p == null || p.Schema != "dsh-update-guard-policy/v1") throw new GuardException("policy_invalid", "Guard policy schema is invalid");
            if (string.IsNullOrEmpty(p.DataDirectory)) p.DataDirectory = GuardConstants.ProgramDataDirectory;
            if (string.IsNullOrEmpty(p.ClientSid) || string.IsNullOrEmpty(p.ClientExecutable) || !CryptoUtil.IsHex64(p.ClientExeSha256))
                throw new GuardException("policy_invalid", "Guard policy is missing caller binding");
            if (!CryptoUtil.FixedEquals(p.PublisherCertificateSha256, GuardConstants.PublisherCertificateSha256))
                throw new GuardException("policy_invalid", "Guard policy signer pin does not match the binary");
            return p;
        }
        public static GuardPolicy LoadDefaultPolicy() { return LoadPolicy(PolicyPath); }
    }

    public class GuardService : ServiceBase
    {
        private NamedPipeHost host;
        private Thread worker;
        private Timer timer;
        private GuardPolicy policy;
        private string dataDir;

        public GuardService()
        {
            this.ServiceName = GuardConstants.ServiceName;
            this.CanStop = true;
            this.AutoLog = false;
        }

        protected override void OnStart(string[] args)
        {
            dataDir = GuardConstants.ProgramDataDirectory;
            try
            {
                policy = GuardSettings.LoadDefaultPolicy();
                dataDir = policy.DataDirectory;
                host = new NamedPipeHost(policy);
                worker = new Thread(new ThreadStart(host.Run));
                worker.IsBackground = true;
                worker.Name = "DshUpdateGuard pipe listener";
                worker.Start();
                timer = new Timer(delegate(object state)
                {
                    try { GuardCore.MonitorTick(dataDir, policy); }
                    catch (Exception ex) { AuditLog.Write(dataDir, "update.monitor_error", false, new Dictionary<string, object> { { "error", ex.Message } }); }
                }, null, 500, 1000);
                AuditLog.Write(dataDir, "guard.service_started", true, new Dictionary<string, object> { { "version", "1.0.0" }, { "pipeName", policy.PipeName } });
            }
            catch (Exception ex)
            {
                AuditLog.Write(dataDir, "guard.service_start_failed", false, new Dictionary<string, object> { { "error", ex.Message } });
                throw;
            }
        }

        protected override void OnStop()
        {
            try
            {
                if (timer != null) timer.Dispose();
                if (host != null) host.Stop();
                AuditLog.Write(dataDir, "guard.service_stopped", true, null);
            }
            catch { }
        }
    }

    public static class ConsoleHost
    {
        public static int Run(string[] args)
        {
            string policyPath = null;
            for (int i = 0; i < args.Length; i++)
            {
                if (args[i] == "--policy" && i + 1 < args.Length) policyPath = args[++i];
            }
            if (policyPath == null) { Console.Error.WriteLine("Usage: DshUpdateGuard.exe --console --policy <path>"); return 2; }
            GuardPolicy policy = GuardSettings.LoadPolicy(policyPath);
            string dataDir = string.IsNullOrEmpty(policy.DataDirectory) ? GuardConstants.ProgramDataDirectory : policy.DataDirectory;
            Directory.CreateDirectory(dataDir);
            Directory.CreateDirectory(policy.InstallRoot);
            NamedPipeHost host = new NamedPipeHost(policy);
            Thread worker = new Thread(new ThreadStart(host.Run));
            worker.IsBackground = true; worker.Start();
            Timer timer = new Timer(delegate(object s)
            {
                try { GuardCore.MonitorTick(dataDir, policy); }
                catch (Exception ex) { AuditLog.Write(dataDir, "update.monitor_error", false, new Dictionary<string, object> { { "error", ex.Message } }); }
            }, null, 300, 500);
            Console.WriteLine("DSH_GUARD_READY " + policy.PipeName);
            Console.Out.Flush();
            ManualResetEvent wait = new ManualResetEvent(false);
            Console.CancelKeyPress += delegate(object sender, ConsoleCancelEventArgs e) { e.Cancel = true; wait.Set(); };
            wait.WaitOne();
            host.Stop(); timer.Dispose();
            return 0;
        }
    }

    public static class Installer
    {
        private static string Quote(string value)
        {
            if (value == null) return "\"\"";
            if (value.Length > 0 && value.IndexOfAny(new char[] { ' ', '\t', '"' }) < 0) return value;
            StringBuilder sb = new StringBuilder();
            sb.Append('"');
            int backslashes = 0;
            foreach (char c in value)
            {
                if (c == '\\') backslashes++;
                else if (c == '"') { sb.Append('\\', backslashes * 2 + 1); sb.Append('"'); backslashes = 0; }
                else { if (backslashes > 0) sb.Append('\\', backslashes); backslashes = 0; sb.Append(c); }
            }
            if (backslashes > 0) sb.Append('\\', backslashes * 2);
            sb.Append('"');
            return sb.ToString();
        }

        private static int RunSc(out string output, params string[] args)
        {
            ProcessStartInfo psi = new ProcessStartInfo(Path.Combine(Environment.SystemDirectory, "sc.exe"));
            psi.UseShellExecute = false; psi.CreateNoWindow = true; psi.RedirectStandardOutput = true; psi.RedirectStandardError = true;
            psi.Arguments = string.Join(" ", args.Select(Quote).ToArray());
            using (Process p = Process.Start(psi))
            {
                string stdout = p.StandardOutput.ReadToEnd();
                string stderr = p.StandardError.ReadToEnd();
                p.WaitForExit(30000);
                output = stdout + stderr;
                if (output != null) output = output.Trim();
                return p.ExitCode;
            }
        }

        private static bool ServiceExists()
        {
            try { using (ServiceController c = new ServiceController(GuardConstants.ServiceName)) { ServiceControllerStatus s = c.Status; return true; } }
            catch (InvalidOperationException) { return false; }
        }

        private static void StopService()
        {
            if (!ServiceExists()) return;
            try
            {
                using (ServiceController c = new ServiceController(GuardConstants.ServiceName))
                {
                    if (c.Status != ServiceControllerStatus.Stopped) { c.Stop(); c.WaitForStatus(ServiceControllerStatus.Stopped, TimeSpan.FromSeconds(20)); }
                }
            }
            catch (Exception ex) { throw new GuardException("service_stop_failed", "Could not stop existing guard service: " + ex.Message); }
        }

        private static SecurityIdentifier GetServiceSid()
        {
            NTAccount account = new NTAccount("NT SERVICE", GuardConstants.ServiceName);
            return (SecurityIdentifier)account.Translate(typeof(SecurityIdentifier));
        }

        private static void HardenInstallDirectory(string dir, SecurityIdentifier serviceSid)
        {
            DirectorySecurity sec = Directory.GetAccessControl(dir);
            sec.SetAccessRuleProtection(true, false);
            // These ACEs must inherit: the installed executable already exists when
            // the directory ACL is hardened.  A non-inheriting ACE would leave the
            // service account (and ordinary launcher users) unable to read the exe.
            InheritanceFlags inherited = InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit;
            sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null), FileSystemRights.FullControl, inherited, PropagationFlags.None, AccessControlType.Allow));
            sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null), FileSystemRights.FullControl, inherited, PropagationFlags.None, AccessControlType.Allow));
            sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.BuiltinUsersSid, null), FileSystemRights.ReadAndExecute, inherited, PropagationFlags.None, AccessControlType.Allow));
            sec.AddAccessRule(new FileSystemAccessRule(serviceSid, FileSystemRights.ReadAndExecute, inherited, PropagationFlags.None, AccessControlType.Allow));
            Directory.SetAccessControl(dir, sec);
        }

        private static void HardenDataDirectory(string dir, SecurityIdentifier serviceSid)
        {
            DirectorySecurity sec = Directory.GetAccessControl(dir);
            sec.SetAccessRuleProtection(true, false);
            sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null), FileSystemRights.FullControl, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
            sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null), FileSystemRights.FullControl, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
            // The unprivileged DSH launcher must read the pinned policy to learn
            // which validated slot executable to start.  Read access does not
            // allow a standard user to alter policy, state, logs, or updates.
            sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.BuiltinUsersSid, null), FileSystemRights.ReadAndExecute, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
            sec.AddAccessRule(new FileSystemAccessRule(serviceSid, FileSystemRights.FullControl, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
            Directory.SetAccessControl(dir, sec);
        }

        private static void GrantUpdateScope(string root, SecurityIdentifier serviceSid, string clientVersion)
        {
            // Least privilege: the service account gets write access only to its
            // staging/slots trees and the current pointer. It may create its two
            // workspace directories in the install root, but it receives no right to
            // modify the installed executable, resources, or original app files.
            string current = Path.Combine(root, "current");
            string slots = Path.Combine(root, "slots");
            string staging = Path.Combine(root, "staging");
            Directory.CreateDirectory(slots);
            Directory.CreateDirectory(staging);

            if (!File.Exists(current))
            {
                Dictionary<string, object> baseline = new Dictionary<string, object>();
                baseline["schema"] = "dsh-update-guard-current/v1";
                baseline["slot"] = "baseline";
                baseline["version"] = clientVersion;
                baseline["activatedUtc"] = DateTime.UtcNow.ToString("o");
                FileUtil.AtomicWrite(current, new UTF8Encoding(false).GetBytes(Json.ToJson(baseline)));
            }

            // Container rights are not inherited into the original DSH files.
            DirectorySecurity rootSec = Directory.GetAccessControl(root);
            rootSec.AddAccessRule(new FileSystemAccessRule(serviceSid,
                FileSystemRights.ReadAndExecute | FileSystemRights.CreateFiles | FileSystemRights.CreateDirectories | FileSystemRights.Synchronize,
                InheritanceFlags.None, PropagationFlags.None, AccessControlType.Allow));
            Directory.SetAccessControl(root, rootSec);

            FileSecurity currentSec = File.GetAccessControl(current);
            currentSec.AddAccessRule(new FileSystemAccessRule(serviceSid, FileSystemRights.Modify | FileSystemRights.Synchronize, AccessControlType.Allow));
            File.SetAccessControl(current, currentSec);

            foreach (string dir in new[] { slots, staging })
            {
                DirectorySecurity sec = Directory.GetAccessControl(dir);
                sec.SetAccessRuleProtection(true, false);
                sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null), FileSystemRights.FullControl, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
                sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null), FileSystemRights.FullControl, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
                sec.AddAccessRule(new FileSystemAccessRule(new SecurityIdentifier(WellKnownSidType.BuiltinUsersSid, null), FileSystemRights.ReadAndExecute, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
                sec.AddAccessRule(new FileSystemAccessRule(serviceSid, FileSystemRights.Modify | FileSystemRights.Synchronize, InheritanceFlags.ContainerInherit | InheritanceFlags.ObjectInherit, PropagationFlags.None, AccessControlType.Allow));
                Directory.SetAccessControl(dir, sec);
            }
        }

        private static void WriteInitialState(string dataDir)
        {
            string statePath = Path.Combine(dataDir, "state.json");
            if (!File.Exists(statePath))
            {
                GuardState st = new GuardState(); st.Enabled = false; st.UpdatedUtc = DateTime.UtcNow.ToString("o");
                FileUtil.AtomicWrite(statePath, new UTF8Encoding(false).GetBytes(Json.ToJson(st)));
            }
        }

        private static string DecodeRequest(out string source)
        {
            source = "env";
            string request = Environment.GetEnvironmentVariable("DSH_GUARD_INSTALL_REQUEST");
            if (string.IsNullOrEmpty(request))
            {
                source = "arg";
                string[] args = Environment.GetCommandLineArgs();
                for (int i = 0; i < args.Length - 1; i++) if (args[i] == "--install-request") request = args[i + 1];
            }
            if (string.IsNullOrEmpty(request)) throw new GuardException("install_request_missing", "Signed install request is missing");
            return Encoding.UTF8.GetString(Convert.FromBase64String(request));
        }

        private static void ElevationCheck()
        {
            WindowsPrincipal principal = new WindowsPrincipal(WindowsIdentity.GetCurrent());
            if (!principal.IsInRole(WindowsBuiltInRole.Administrator)) throw new GuardException("elevation_required", "Administrator approval is required to register the restricted update agent");
        }

        public static int Run()
        {
            string dataDir = GuardConstants.ProgramDataDirectory;
            try
            {
                ElevationCheck();
                string requestSource;
                Dictionary<string, object> req = Json.Obj(DecodeRequest(out requestSource));
                byte[] manifestBytes = Convert.FromBase64String(Json.RequiredStr(req, "manifest"));
                string signature = Json.RequiredStr(req, "signature");
                if (manifestBytes.Length == 0 || manifestBytes.Length > 256 * 1024) throw new GuardException("client_manifest_size", "Client binding manifest size is invalid");
                string signer = CryptoUtil.VerifyDetached(manifestBytes, signature, GuardConstants.PublisherCertificateSha256);
                ClientBinding binding = Json.FromJson<ClientBinding>(Encoding.UTF8.GetString(manifestBytes));
                if (binding == null || binding.Schema != "dsh-trusted-client/v1") throw new GuardException("client_binding_invalid", "Client binding schema is invalid");
                if (binding.Product != "DSH NEXT") throw new GuardException("client_binding_invalid", "Client binding is not for DSH NEXT");
                if (binding.PublisherCertificateSha256 != GuardConstants.PublisherCertificateSha256) throw new GuardException("client_binding_invalid", "Client binding signer pin is invalid");
                if (!CryptoUtil.IsHex64(binding.ClientExeSha256) || !Path.IsPathRooted(binding.ClientExecutable) || !Path.IsPathRooted(binding.InstallRoot))
                    throw new GuardException("client_binding_invalid", "Client executable or install root is invalid");
                string clientExe = Path.GetFullPath(binding.ClientExecutable);
                string root = Path.GetFullPath(binding.InstallRoot);
                if (!File.Exists(clientExe)) throw new GuardException("client_executable_missing", "Client executable not found");
                if (!Directory.Exists(root)) throw new GuardException("install_root_missing", "Install root not found");
                if (string.Equals(clientExe, GuardConstants.InstalledExe, StringComparison.OrdinalIgnoreCase)) throw new GuardException("client_binding_invalid", "Guard cannot be its own client");
                string actualHash = CryptoUtil.Sha256File(clientExe);
                if (!CryptoUtil.FixedEquals(actualHash, binding.ClientExeSha256)) throw new GuardException("client_exe_hash_mismatch", "Client executable changed since signing");
                Dictionary<string, object> hostAbi = Json.Obj(binding.AbiJson);
                if (Json.Str(hostAbi, "node") == null || Json.Str(hostAbi, "electron") == null) throw new GuardException("client_binding_invalid", "Runtime ABI binding is missing");
                WindowsIdentity identity = WindowsIdentity.GetCurrent();
                string userSid = identity.User.Value;

                StopService();
                Directory.CreateDirectory(GuardConstants.ProgramFilesDirectory);
                string sourceExe = Process.GetCurrentProcess().MainModule.FileName;
                if (!string.Equals(Path.GetFullPath(sourceExe), GuardConstants.InstalledExe, StringComparison.OrdinalIgnoreCase))
                    File.Copy(sourceExe, GuardConstants.InstalledExe, true);

                string binPath = "\"" + GuardConstants.InstalledExe + "\" --service";
                string scOut;
                if (!ServiceExists())
                {
                    // CallerInspector must open the DSH main process to verify its actual
                    // executable path/hash and token SID. A per-service virtual account
                    // cannot obtain PROCESS_QUERY_LIMITED_INFORMATION on the interactive
                    // DSH process on every supported Windows configuration. Run the
                    // narrowly scoped guard as LocalSystem and keep the update authority
                    // bounded by the signed policy, pipe SID check, caller path/hash,
                    // signature verification and scoped filesystem ACLs.
                    int rc = RunSc(out scOut, "create", GuardConstants.ServiceName, "binPath=", binPath, "obj=", "LocalSystem", "start=", "auto", "DisplayName=", GuardConstants.ServiceDisplayName);
                    if (rc != 0) throw new GuardException("service_create_failed", "sc create failed: " + scOut);
                }
                else
                {
                    int rc = RunSc(out scOut, "config", GuardConstants.ServiceName, "binPath=", binPath, "obj=", "LocalSystem", "start=", "auto", "DisplayName=", GuardConstants.ServiceDisplayName);
                    if (rc != 0) throw new GuardException("service_config_failed", "sc config failed: " + scOut);
                }
                SecurityIdentifier serviceSid = GetServiceSid();
                Directory.CreateDirectory(dataDir);
                HardenInstallDirectory(GuardConstants.ProgramFilesDirectory, serviceSid);
                HardenDataDirectory(dataDir, serviceSid);
                GrantUpdateScope(root, serviceSid, binding.Version);

                GuardPolicy policy = new GuardPolicy();
                policy.Channel = binding.Channel;
                policy.InstallRoot = root;
                policy.ClientExecutable = clientExe;
                policy.ClientSid = userSid;
                policy.ClientExeSha256 = binding.ClientExeSha256;
                policy.ClientVersion = binding.Version;
                policy.PublisherCertificateSha256 = GuardConstants.PublisherCertificateSha256;
                policy.DataDirectory = dataDir;
                policy.PipeName = "DshUpdateGuard.v1";
                policy.AbiJson = binding.AbiJson;
                policy.HealthTimeoutSeconds = binding.HealthTimeoutSeconds;
                policy.InstalledUtc = DateTime.UtcNow.ToString("o");
                WriteInitialState(dataDir);
                FileUtil.AtomicWrite(GuardSettings.PolicyPath, new UTF8Encoding(false).GetBytes(Json.ToJson(policy)));

                int startRc = RunSc(out scOut, "start", GuardConstants.ServiceName);
                bool running = false;
                for (int i = 0; i < 40; i++)
                {
                    try { using (ServiceController c = new ServiceController(GuardConstants.ServiceName)) { c.Refresh(); if (c.Status == ServiceControllerStatus.Running) { running = true; break; } } }
                    catch { }
                    Thread.Sleep(250);
                }
                if (!running)
                {
                    string queryOut;
                    RunSc(out queryOut, "query", GuardConstants.ServiceName);
                    throw new GuardException("service_start_failed", "Restricted update guard did not start: " + scOut + " / " + queryOut);
                }
                Dictionary<string, object> log = new Dictionary<string, object>();
                log["version"] = binding.Version; log["clientExecutable"] = clientExe; log["clientSid"] = userSid;
                log["clientExeSha256"] = actualHash; log["signerSha256"] = signer; log["serviceSid"] = serviceSid.Value;
                log["installRootReceives"] = "scoped_service_sid_Modify_staging_slots_current_only"; log["requestSource"] = requestSource;
                AuditLog.Write(dataDir, "guard.installed", true, log);
                return 0;
            }
            catch (GuardException ex)
            {
                AuditLog.Write(dataDir, "guard.install_failed", false, new Dictionary<string, object> { { "reason", ex.Code }, { "detail", ex.Message } });
                Console.Error.WriteLine(ex.Code + ": " + ex.Message);
                return ex.Code == "elevation_required" ? 5 : 3;
            }
            catch (Exception ex)
            {
                AuditLog.Write(dataDir, "guard.install_failed", false, new Dictionary<string, object> { { "reason", "install_exception" }, { "detail", ex.ToString() } });
                Console.Error.WriteLine("install_exception: " + ex.Message);
                return 1;
            }
        }
    }

#if !ACL_TEST
    public static class Program
    {
        public static int Main(string[] args)
        {
            try
            {
                if (args.Contains("--version")) { Console.WriteLine("DshUpdateGuard 1.0.0"); return 0; }
                if (args.Contains("--service")) { ServiceBase.Run(new GuardService[] { new GuardService() }); return 0; }
                if (args.Contains("--console")) return ConsoleHost.Run(args);
                if (args.Contains("--install")) return Installer.Run();
                Console.Error.WriteLine("DshUpdateGuard 1.0.0: restricted updater. Use --service, --install, --console --policy <path>, or --version.");
                return 2;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("fatal: " + ex.Message);
                return 1;
            }
        }
    }
#endif
}
