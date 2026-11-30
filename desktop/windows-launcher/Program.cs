using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Windows.Forms;

[assembly: AssemblyTitle("Disease Detector")]
[assembly: AssemblyDescription("AI Crop Disease Detection Desktop App")]
[assembly: AssemblyProduct("Disease Detector")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

namespace DiseaseDetectorApp
{
    internal static class Program
    {
        private const string AppUrl = "https://crop-whisperer-care-compass.lovable.app/";

        [STAThread]
        private static void Main()
        {
            string localAppData = Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            string profileDir = Path.Combine(localAppData, "DiseaseDetector", "WebProfile");
            string programFiles = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
            string programFilesX86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);

            string[] browserCandidates = new[]
            {
                Path.Combine(programFilesX86, "Microsoft", "Edge", "Application", "msedge.exe"),
                Path.Combine(programFiles, "Microsoft", "Edge", "Application", "msedge.exe"),
                Path.Combine(programFiles, "Google", "Chrome", "Application", "chrome.exe"),
                Path.Combine(programFilesX86, "Google", "Chrome", "Application", "chrome.exe"),
                Path.Combine(localAppData, "Google", "Chrome", "Application", "chrome.exe")
            };

            foreach (string browserPath in browserCandidates)
            {
                if (File.Exists(browserPath))
                {
                    try
                    {
                        Directory.CreateDirectory(profileDir);
                        var psi = new ProcessStartInfo
                        {
                            FileName = browserPath,
                            Arguments = string.Format(
                                "--app=\"{0}\" --user-data-dir=\"{1}\" --no-first-run --disable-features=TranslateUI",
                                AppUrl,
                                profileDir
                            ),
                            UseShellExecute = false
                        };
                        Process.Start(psi);
                        return;
                    }
                    catch
                    {
                        // Fall through to next candidate or default browser
                    }
                }
            }

            try
            {
                Process.Start(new ProcessStartInfo
                {
                    FileName = AppUrl,
                    UseShellExecute = true
                });
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Unable to launch Disease Detector.\n\nOpen this URL in your browser:\n" + AppUrl + "\n\nDetails: " + ex.Message,
                    "Disease Detector",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
            }
        }
    }
}
