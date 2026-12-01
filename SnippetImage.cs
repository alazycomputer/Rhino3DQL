// SPDX-License-Identifier: GPL-3.0-or-later
using System;
using System.Globalization;
using System.IO;
using System.Windows.Media;
using System.Windows.Media.Imaging;

namespace QuickLook.Plugin.Rhino3DQL
{
    internal static class SnippetImage
    {
        internal static string Save(string modelPath, MemoryStream png, string format, int quality)
        {
            png.Position = 0;
            var source = new PngBitmapDecoder(png, BitmapCreateOptions.PreservePixelFormat, BitmapCacheOption.OnDemand).Frames[0];
            if (source.PixelWidth > 8192 || source.PixelHeight > 8192 || (long)source.PixelWidth * source.PixelHeight > 16L * 1024 * 1024)
                throw new InvalidDataException("Image exceeds the supported resolution.");

            string folder = Path.GetDirectoryName(modelPath);
            string stem = Path.GetFileNameWithoutExtension(modelPath) + "_Snippet_";
            string temporary = Path.Combine(folder, "." + Guid.NewGuid().ToString("N") + ".tmp");
            // Stage beside the source for an atomic, same-volume rename. Never replace a prior export.
            var output = new FileStream(temporary, FileMode.CreateNew, FileAccess.Write, FileShare.None);
            try
            {
                using (output) { Encode(source, png, output, format, quality); }
                DateTime stamp = DateTime.Now;
                for (;; stamp = stamp.AddMilliseconds(1))
                {
                    string name = stem + stamp.ToString("yyyyMMdd_HHmmss_fff", CultureInfo.InvariantCulture) + "." + format;
                    string destination = Path.Combine(folder, name);
                    try { File.Move(temporary, destination); return name; }
                    catch (IOException) when (File.Exists(destination)) { }
                }
            }
            finally { if (File.Exists(temporary)) File.Delete(temporary); }
        }

        private static void Encode(BitmapSource source, Stream png, Stream output, string format, int quality)
        {
            if (format == "png") { png.Position = 0; png.CopyTo(output); return; }
            BitmapEncoder encoder;
            if (format == "jpg") encoder = new JpegBitmapEncoder { QualityLevel = quality };
            else if (format == "tiff") encoder = new TiffBitmapEncoder { Compression = TiffCompressOption.Lzw };
            else throw new InvalidDataException("Unsupported image format.");
            var rgb = new FormatConvertedBitmap(source, PixelFormats.Bgr24, null, 0);
            encoder.Frames.Add(BitmapFrame.Create(rgb));
            encoder.Save(output);
        }
    }
}
