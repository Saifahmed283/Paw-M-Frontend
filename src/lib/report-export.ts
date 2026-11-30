/**
 * Dependency-free report export helpers.
 *
 * Excel: SpreadsheetML 2003 XML opens natively in Excel (including Arabic text)
 * without adding an xlsx library. PDF: a print-ready HTML document preserving
 * RTL layout; the browser's print dialog can save it as a PDF.
 */

export type ExportCell = string | number | boolean | null | undefined;
export type ExportSheet = {
  name: string;
  columns: string[];
  rows: ExportCell[][];
};
export type ReportSection = ExportSheet & { title: string };

// Excel XML rejects most control characters; keep tabs/newlines only.
const stripControlCharacters = (value: string) =>
  value
    .split("")
    .filter((char) => {
      const code = char.charCodeAt(0);
      return code >= 32 || code === 9 || code === 10 || code === 13;
    })
    .join("");

const escapeXml = (value: ExportCell) =>
  stripControlCharacters(String(value ?? ""))
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const escapeHtml = (value: ExportCell) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function cell(value: ExportCell, style = "") {
  const numeric = typeof value === "number" && Number.isFinite(value);
  const attr = style ? ` ss:StyleID="${style}"` : "";
  return `<Cell${attr}><Data ss:Type="${numeric ? "Number" : "String"}">${escapeXml(
    numeric ? value : String(value ?? ""),
  )}</Data></Cell>`;
}

export function buildSpreadsheetXml(sheets: ExportSheet[]): string {
  const worksheets = sheets
    .map(
      (sheet) => `<Worksheet ss:Name="${escapeXml(sheet.name)}">
  <Table>
    <Row>${sheet.columns.map((column) => cell(column, "sHead")).join("")}</Row>
    ${sheet.rows
      .map((row) => `<Row>${sheet.columns.map((_, index) => cell(row[index])).join("")}</Row>`)
      .join("\n    ")}
  </Table>
</Worksheet>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Top"/><Font ss:FontName="Calibri" ss:Size="11"/></Style>
  <Style ss:ID="sHead"><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1"/><Interior ss:Color="#E8EEF7" ss:Pattern="Solid"/></Style>
 </Styles>
 ${worksheets}
</Workbook>`;
}

export function buildReportHtml(
  title: string,
  sections: ReportSection[],
  lang: "en" | "ar" = "en",
): string {
  const blocks = sections
    .map(
      (section) => `<section>
  <h2>${escapeHtml(section.title)}</h2>
  <table>
    <thead><tr>${section.columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}</tr></thead>
    <tbody>${section.rows
      .map(
        (row) =>
          `<tr>${section.columns.map((_, index) => `<td>${escapeHtml(row[index])}</td>`).join("")}</tr>`,
      )
      .join("")}</tbody>
  </table>
</section>`,
    )
    .join("\n");

  return `<!doctype html>
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
 body { font-family: Arial, "Segoe UI", sans-serif; margin: 32px; color: #16202e; }
 h1 { font-size: 22px; margin: 0 0 20px; }
 h2 { font-size: 15px; margin: 24px 0 8px; }
 section { break-inside: avoid; page-break-inside: avoid; margin-bottom: 20px; }
 table { width: 100%; border-collapse: collapse; font-size: 12px; }
 th, td { border: 1px solid #ccd5e1; padding: 6px 8px; text-align: start; }
 th { background: #edf2f9; }
 .toolbar { margin-bottom: 18px; }
 button { padding: 8px 14px; cursor: pointer; }
 @media print { .toolbar { display: none; } body { margin: 12mm; } }
</style>
</head>
<body>
<div class="toolbar"><button onclick="window.print()">${escapeHtml(
    lang === "ar" ? "طباعة / حفظ PDF" : "Print / Save as PDF",
  )}</button></div>
<h1>${escapeHtml(title)}</h1>
${blocks}
</body>
</html>`;
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  // Give the browser a moment to start the download before releasing the URL.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadExcel(filename: string, sheets: ExportSheet[]) {
  const blob = new Blob([`\uFEFF${buildSpreadsheetXml(sheets)}`], {
    type: "application/vnd.ms-excel;charset=utf-8",
  });
  download(blob, filename.endsWith(".xls") ? filename : `${filename}.xls`);
}

export function printReport(title: string, sections: ReportSection[], lang: "en" | "ar" = "en") {
  const win = window.open("", "_blank");
  if (!win) throw new Error("Popup blocked");
  win.document.open();
  win.document.write(buildReportHtml(title, sections, lang));
  win.document.close();
}
