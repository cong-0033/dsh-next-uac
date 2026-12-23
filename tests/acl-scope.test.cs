using System;
using System.Collections.Generic;
using System.IO;
using System.Reflection;
using System.Security.AccessControl;
using System.Security.Principal;
using System.Text;

namespace DshUpdateGuard
{
    public class AclScopeTest
    {
        private static int passed;
        private static readonly List<string> failed = new List<string>();
        private static void Check(string name, bool ok)
        {
            if (ok) { passed++; Console.WriteLine("PASS " + name); }
            else { failed.Add(name); Console.WriteLine("FAIL " + name); }
        }
        private static IEnumerable<FileSystemAccessRule> Rules(FileSystemSecurity acl, SecurityIdentifier sid)
        {
            foreach (FileSystemAccessRule r in acl.GetAccessRules(true, true, typeof(SecurityIdentifier)))
                if (r.IsInherited == false && r.AccessControlType == AccessControlType.Allow && r.IdentityReference.Equals(sid)) yield return r;
        }
        private static bool HasRule(FileSystemSecurity acl, SecurityIdentifier sid, FileSystemRights right, bool inherited)
        {
            foreach (FileSystemAccessRule r in acl.GetAccessRules(true, true, typeof(SecurityIdentifier)))
            {
                if (r.AccessControlType != AccessControlType.Allow || !r.IdentityReference.Equals(sid) || r.IsInherited != inherited) continue;
                if ((r.FileSystemRights & right) == right) return true;
            }
            return false;
        }
        public static int Main(string[] args)
        {
            if (args.Length != 1) { Console.Error.WriteLine("usage: acl-scope.test.exe <temporary-root>"); return 2; }
            string root = Path.GetFullPath(args[0]);
            string progressPath = Path.Combine(Path.GetDirectoryName(root), "acl-progress.txt");
            File.WriteAllText(progressPath, "start\n");
            if (Directory.Exists(root)) Directory.Delete(root, true);
            Directory.CreateDirectory(root);
            string original = Path.Combine(root, "DSH NEXT.exe");
            File.WriteAllText(original, "original binary sentinel");
            File.AppendAllText(progressPath, "sentinel\n");
            SecurityIdentifier sid = new SecurityIdentifier("S-1-5-21-111111111-222222222-333333333-4444");
            MethodInfo method = typeof(Installer).GetMethod("GrantUpdateScope", BindingFlags.NonPublic | BindingFlags.Static);
            File.AppendAllText(progressPath, "method\n");
            if (method == null) { Console.Error.WriteLine("GrantUpdateScope missing"); return 2; }
            try {
                File.AppendAllText(progressPath, "invoke-start\n");
                method.Invoke(null, new object[] { root, sid, "2.0.29-next" });
                File.AppendAllText(progressPath, "invoke-done\n");
            }
            catch (Exception ex)
            {
                Exception inner = (ex as TargetInvocationException) != null ? ex.InnerException : ex;
                File.WriteAllText(Path.Combine(Path.GetDirectoryName(root), "acl-error.txt"), inner.GetType().FullName + "\n" + inner.Message + "\n" + inner.StackTrace);
                return 2;
            }

            string current = Path.Combine(root, "current");
            string slots = Path.Combine(root, "slots");
            string staging = Path.Combine(root, "staging");
            string pointer = File.ReadAllText(current);
            Check("baseline pointer exists and names pinned original version", pointer.Contains("\"slot\":\"baseline\"") && pointer.Contains("\"version\":\"2.0.29-next\""));
            DirectorySecurity rootSec = Directory.GetAccessControl(root);
            FileSecurity originalSec = File.GetAccessControl(original);
            FileSecurity currentSec = File.GetAccessControl(current);
            DirectorySecurity slotsSec = Directory.GetAccessControl(slots);
            DirectorySecurity stageSec = Directory.GetAccessControl(staging);
            // On a directory CreateFiles is the same access bit as WriteData.
            // Assert the exact narrow mask rather than misreading that alias as Modify.
            FileSystemRights expectedRoot = FileSystemRights.ReadAndExecute | FileSystemRights.CreateFiles | FileSystemRights.CreateDirectories | FileSystemRights.Synchronize;
            bool rootExact = false;
            foreach (FileSystemAccessRule r in rootSec.GetAccessRules(true, true, typeof(SecurityIdentifier)))
                if (r.AccessControlType == AccessControlType.Allow && r.IdentityReference.Equals(sid) && !r.IsInherited && r.FileSystemRights == expectedRoot) rootExact = true;
            Check("root grants service only exact non-inherited read + create-entry mask (no Modify/Delete)", rootExact && !HasRule(rootSec, sid, FileSystemRights.Modify, false));
            bool anyOnOriginal = false;
            foreach (FileSystemAccessRule r in originalSec.GetAccessRules(true, true, typeof(SecurityIdentifier))) if (r.IdentityReference.Equals(sid)) anyOnOriginal = true;
            Check("original installed executable inherits no service ACE", !anyOnOriginal);
            Check("current pointer explicitly grants service Modify", HasRule(currentSec, sid, FileSystemRights.Modify, false));
            string slotChild = Path.Combine(slots, "acl-child.txt");
            string stageChild = Path.Combine(staging, "acl-child.txt");
            File.WriteAllText(slotChild, "child of slot");
            File.WriteAllText(stageChild, "child of staging");
            FileSecurity slotChildSec = File.GetAccessControl(slotChild);
            FileSecurity stageChildSec = File.GetAccessControl(stageChild);
            Check("slots grants own entries Modify and new children inherit Modify", HasRule(slotsSec, sid, FileSystemRights.Modify, false) && HasRule(slotChildSec, sid, FileSystemRights.Modify, true));
            Check("staging grants own entries Modify and new children inherit Modify", HasRule(stageSec, sid, FileSystemRights.Modify, false) && HasRule(stageChildSec, sid, FileSystemRights.Modify, true));
            Check("root create ACE is not inherited (cannot broaden original files)", !HasRule(originalSec, sid, FileSystemRights.CreateFiles, true));
            string result = "{\"ok\":" + (failed.Count == 0 ? "true" : "false") + ",\"checks\":" + (passed + failed.Count) + ",\"passed\":" + passed + "}";
            File.WriteAllText(Path.Combine(root, "result.json"), result, new UTF8Encoding(false));
            Console.WriteLine(result);
            return failed.Count == 0 ? 0 : 1;
        }
    }
}
