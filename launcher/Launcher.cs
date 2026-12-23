using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Text;

namespace DshUpdateGuard
{
    /// <summary>
    /// Unprivileged, fixed-policy selector for the DSH desktop executable.
    /// It cannot write the pointer or perform updates. The Windows service owns
    /// the pointer; this process only starts the already-validated target.
    /// </summary>
    public static class LauncherProgram
    {
        private static string Quote(string value)
        {
            if (value == null) return "\"\"";
            if (value.Length > 0 && value.IndexOfAny(new char[] { ' ', '\t', '"' }) < 0) return value;
            StringBuilder sb = new StringBuilder();
            sb.Append('"');
            int slashes = 0;
            foreach (char c in value)
            {
                if (c == '\\') slashes++;
                else if (c == '"') { sb.Append('\\', slashes * 2 + 1); sb.Append('"'); slashes = 0; }
                else { if (slashes > 0) sb.Append('\\', slashes); slashes = 0; sb.Append(c); }
            }
            if (slashes > 0) sb.Append('\\', slashes * 2);
            sb.Append('"');
            return sb.ToString();
        }

        public static int Main(string[] args)
        {
            try
            {
                if (args.Length == 1 && args[0] == "--version") { Console.WriteLine("DshUpdateLauncher 1.0.0"); return 0; }
                string policyPath = null;
                int waitPid = 0;
                List<string> childArgs = new List<string>();
                for (int i = 0; i < args.Length; i++)
                {
                    if (args[i] == "--policy" && i + 1 < args.Length) policyPath = args[++i];
                    else if (args[i] == "--wait-pid" && i + 1 < args.Length) int.TryParse(args[++i], out waitPid);
                    else if (args[i] == "--") { for (int j = i + 1; j < args.Length; j++) childArgs.Add(args[j]); break; }
                    else { Console.Error.WriteLine("Unknown launcher option."); return 2; }
                }
                if (string.IsNullOrEmpty(policyPath))
                    policyPath = Path.Combine(GuardConstants.ProgramDataDirectory, "policy.json");
                GuardPolicy policy = Json.FromJson<GuardPolicy>(FileUtil.ReadAllTextShared(policyPath));
                if (policy == null || policy.Schema != "dsh-update-guard-policy/v1" || string.IsNullOrEmpty(policy.InstallRoot))
                    throw new GuardException("policy_invalid", "Launcher policy schema is invalid");
                if (!CryptoUtil.FixedEquals(policy.PublisherCertificateSha256, GuardConstants.PublisherCertificateSha256))
                    throw new GuardException("policy_invalid", "Launcher policy signer pin does not match");
                bool isSlot;
                string executable = GuardCore.ResolveTrustedExecutable(policy, out isSlot);

                if (waitPid > 0)
                {
                    try
                    {
                        using (Process previous = Process.GetProcessById(waitPid))
                        {
                            if (!previous.WaitForExit(30000))
                            {
                                Console.Error.WriteLine("Previous client did not exit within 30 seconds.");
                                return 4;
                            }
                        }
                    }
                    catch (ArgumentException) { /* Already exited. */ }
                }

                ProcessStartInfo start = new ProcessStartInfo(executable);
                start.UseShellExecute = false;
                start.WorkingDirectory = Path.GetDirectoryName(executable);
                start.Arguments = string.Join(" ", childArgs.ConvertAll(Quote).ToArray());
                Process child = Process.Start(start);
                if (child == null) throw new InvalidOperationException("The selected DSH executable did not start.");
                // The environment is inherited. The caller that submitted an update
                // attaches its short-lived health handoff variables to this process.
                return 0;
            }
            catch (GuardException ex)
            {
                Console.Error.WriteLine(ex.Code + ": " + ex.Message);
                return 3;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("launcher_error: " + ex.Message);
                return 1;
            }
        }
    }
}
