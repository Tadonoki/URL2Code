import JSZip from "jszip";

/**
 * Ensures index.html contains references to style.css and script.js.
 */
export function ensureFileReferences(html: string): string {
  let processed = html;

  // Check for style.css reference
  const hasCss = processed.includes("style.css");
  if (!hasCss) {
    const headIndex = processed.indexOf("</head>");
    if (headIndex !== -1) {
      processed =
        processed.substring(0, headIndex) +
        '  <link rel="stylesheet" href="style.css">\n' +
        processed.substring(headIndex);
    } else {
      processed = '<link rel="stylesheet" href="style.css">\n' + processed;
    }
  }

  // Check for script.js reference
  const hasJs = processed.includes("script.js");
  if (!hasJs) {
    const bodyIndex = processed.lastIndexOf("</body>");
    if (bodyIndex !== -1) {
      processed =
        processed.substring(0, bodyIndex) +
        '  <script src="script.js"></script>\n' +
        processed.substring(bodyIndex);
    } else {
      processed = processed + '\n<script src="script.js"></script>';
    }
  }

  return processed;
}

/**
 * Downloads a single file with specified content and mime type.
 */
export function triggerFileDownload(content: string, fileName: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Packages HTML, CSS, and JS files into a single ZIP and triggers download.
 */
export async function triggerZipDownload(
  html: string,
  css: string,
  js: string | undefined
) {
  if (!html.trim()) {
    throw new Error("No generated code available.");
  }

  const zip = new JSZip();

  // Ensure index.html references the stylesheet and script
  const referencedHtml = ensureFileReferences(html);
  zip.file("index.html", referencedHtml);

  // Write stylesheet
  zip.file("style.css", css || "/* No CSS generated */");

  // Write script
  const jsContent = js && js.trim() ? js : "// No JavaScript generated";
  zip.file("script.js", jsContent);

  // Generate ZIP blob
  const zipBlob = await zip.generateAsync({ type: "blob" });
  
  // Download ZIP
  const url = URL.createObjectURL(zipBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "generated-site.zip";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
