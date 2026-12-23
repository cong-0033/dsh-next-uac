using System;
using System.IO;
using System.Security.Cryptography;
using System.Security.Cryptography.Pkcs;
using System.Security.Cryptography.X509Certificates;
using System.Text;

namespace DshReleaseSigner
{
    public static class ReleaseSignerProgram
    {
        public static int Main(string[] args)
        {
            try
            {
                if (args.Length != 5 || args[0] != "sign")
                {
                    Console.Error.WriteLine("Usage: ReleaseSigner.exe sign <pfx> <passwordFile> <inputFile> <outputDetachedSignature>");
                    return 2;
                }
                string password = File.ReadAllText(args[2]).Trim();
                X509Certificate2 cert;
                try { cert = new X509Certificate2(args[1], password, X509KeyStorageFlags.Exportable | X509KeyStorageFlags.UserKeySet); }
                catch (CryptographicException)
                {
                    // Some elevated shells cannot re-import a user PFX. Use the matching local code-signing
                    // certificate (the one exported to this PFX) from the CurrentUser\My store instead.
                    X509Certificate2 publicCert = new X509Certificate2(Path.ChangeExtension(args[1], ".cer"));
                    X509Store store = new X509Store(StoreName.My, StoreLocation.CurrentUser);
                    store.Open(OpenFlags.ReadOnly);
                    try
                    {
                        X509Certificate2Collection matches = store.Certificates.Find(X509FindType.FindByThumbprint, publicCert.Thumbprint, false);
                        if (matches.Count != 1) throw new Exception("Matching test signing certificate not found in CurrentUser\\My");
                        cert = matches[0];
                    }
                    finally { store.Close(); }
                }
                if (!cert.HasPrivateKey) throw new Exception("Certificate has no private key");
                byte[] content = File.ReadAllBytes(args[3]);
                SignedCms cms = new SignedCms(new ContentInfo(content), true);
                CmsSigner signer = new CmsSigner(SubjectIdentifierType.IssuerAndSerialNumber, cert);
                signer.IncludeOption = X509IncludeOption.EndCertOnly;
                signer.DigestAlgorithm = new Oid("2.16.840.1.101.3.4.2.1");
                cms.ComputeSignature(signer);
                File.WriteAllText(args[4], Convert.ToBase64String(cms.Encode()), new UTF8Encoding(false));
                using (SHA256 sha = SHA256.Create())
                {
                    Console.WriteLine("signed sha256=" + BitConverter.ToString(sha.ComputeHash(content)).Replace("-", "").ToLowerInvariant());
                }
                return 0;
            }
            catch (Exception ex)
            {
                Console.Error.WriteLine("sign_failed: " + ex.ToString());
                return 1;
            }
        }
    }
}
