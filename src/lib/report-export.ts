/**
 * Dependency-free, board-level report export helpers.
 *
 * Excel: SpreadsheetML 2003 XML opens natively in Excel with styled sections,
 * KPI bands, structured ledgers, column sizing, frozen headers and print setup.
 * PDF: the same block model rendered as a paginated, print-ready HTML report.
 */

export type ExportCell = string | number | boolean | null | undefined;
export type ColumnKind = "text" | "number" | "money" | "percent" | "date" | "status";

export type ExportColumn = {
  label: string;
  width?: number;
  kind?: ColumnKind;
  source?: string;
};

export type ExportTable = {
  id: string;
  title: string;
  subtitle?: string;
  columns: ExportColumn[];
  rows: ExportCell[][];
  totals?: (ExportCell | null)[];
};

export type ExportKpi = {
  label: string;
  value: ExportCell;
  note?: string;
  tone?: "neutral" | "good" | "warn";
};

export type SheetBlock =
  | { type: "heading"; title: string; subtitle?: string }
  | { type: "meta"; rows: [string, string][] }
  | { type: "kpis"; items: ExportKpi[] }
  | { type: "table"; table: ExportTable }
  | { type: "note"; text: string; tone?: "info" | "warn" | "good" };

export type ExportSheet = {
  name: string;
  blocks: SheetBlock[];
  tabColor?: string;
  freezeRows?: number;
};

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

const STYLES = [
  {
    id: "Default",
    xml: '<Alignment ss:Vertical="Top"/><Font ss:FontName="Calibri" ss:Size="11"/>',
  },
  {
    id: "sTitle",
    xml: '<Font ss:FontName="Calibri" ss:Size="18" ss:Bold="1" ss:Color="#123A63"/><Alignment ss:Vertical="Center"/>',
  },
  {
    id: "sSubtitle",
    xml: '<Font ss:FontName="Calibri" ss:Size="10" ss:Color="#5B6B7F"/><Alignment ss:Vertical="Center"/>',
  },
  {
    id: "sMetaLabel",
    xml: '<Font ss:Bold="1" ss:Color="#34495E"/><Interior ss:Color="#F2F5F9" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5DEE8"/></Borders>',
  },
  {
    id: "sMetaValue",
    xml: '<Font ss:Color="#16202E"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D5DEE8"/></Borders>',
  },
  {
    id: "sKpiLabel",
    xml: '<Font ss:Size="10" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#2F5D8A" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center"/>',
  },
  {
    id: "sKpiValue",
    xml: '<Font ss:Size="15" ss:Bold="1" ss:Color="#123A63"/><Interior ss:Color="#EEF4FA" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center" ss:Vertical="Center"/>',
  },
  {
    id: "sKpiValueGood",
    xml: '<Font ss:Size="15" ss:Bold="1" ss:Color="#15724B"/><Interior ss:Color="#EAF7F0" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center" ss:Vertical="Center"/>',
  },
  {
    id: "sKpiValueWarn",
    xml: '<Font ss:Size="15" ss:Bold="1" ss:Color="#A95B00"/><Interior ss:Color="#FFF4E5" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center" ss:Vertical="Center"/>',
  },
  {
    id: "sKpiNote",
    xml: '<Font ss:Size="9" ss:Color="#6B7A8C"/><Interior ss:Color="#F8FAFC" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center" ss:WrapText="1"/>',
  },
  {
    id: "sSection",
    xml: '<Font ss:Size="12" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#123A63" ss:Pattern="Solid"/><Alignment ss:Vertical="Center"/>',
  },
  {
    id: "sHeader",
    xml: '<Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#4A72A0" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#123A63"/></Borders>',
  },
  {
    id: "sText",
    xml: '<Alignment ss:Vertical="Top" ss:WrapText="1"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E1E7EE"/></Borders>',
  },
  {
    id: "sMoney",
    xml: '<NumberFormat ss:Format="#,##0.00"/><Alignment ss:Horizontal="Right"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E1E7EE"/></Borders>',
  },
  {
    id: "sNumber",
    xml: '<NumberFormat ss:Format="#,##0.00"/><Alignment ss:Horizontal="Right"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E1E7EE"/></Borders>',
  },
  {
    id: "sPercent",
    xml: '<NumberFormat ss:Format="0.0%"/><Alignment ss:Horizontal="Right"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E1E7EE"/></Borders>',
  },
  {
    id: "sDate",
    xml: '<Alignment ss:Horizontal="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E1E7EE"/></Borders>',
  },
  {
    id: "sStatus",
    xml: '<Font ss:Bold="1" ss:Color="#2F5D8A"/><Alignment ss:Horizontal="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E1E7EE"/></Borders>',
  },
  {
    id: "sTotal",
    xml: '<Font ss:Bold="1" ss:Color="#123A63"/><Interior ss:Color="#EAF0F7" ss:Pattern="Solid"/><NumberFormat ss:Format="#,##0.00"/><Alignment ss:Horizontal="Right"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#4A72A0"/></Borders>',
  },
  {
    id: "sNote",
    xml: '<Font ss:Color="#6B5B00"/><Interior ss:Color="#FFF9E0" ss:Pattern="Solid"/><Alignment ss:WrapText="1"/>',
  },
  {
    id: "sNoteWarn",
    xml: '<Font ss:Bold="1" ss:Color="#A95B00"/><Interior ss:Color="#FFF0DC" ss:Pattern="Solid"/><Alignment ss:WrapText="1"/>',
  },
  {
    id: "sNoteGood",
    xml: '<Font ss:Color="#15724B"/><Interior ss:Color="#EAF7F0" ss:Pattern="Solid"/><Alignment ss:WrapText="1"/>',
  },
] as const;

const kindStyle = (kind: ColumnKind = "text") =>
  ({
    text: "sText",
    number: "sNumber",
    money: "sMoney",
    percent: "sPercent",
    date: "sDate",
    status: "sStatus",
  })[kind];

function cell(value: ExportCell, style = "sText") {
  const numeric = typeof value === "number" && Number.isFinite(value);
  return `<Cell ss:StyleID="${style}"><Data ss:Type="${numeric ? "Number" : "String"}">${escapeXml(
    numeric ? value : String(value ?? ""),
  )}</Data></Cell>`;
}

function mergedRow(text: ExportCell, columns: number, style: string) {
  return `<Row Height="24">${
    `<Cell ss:MergeAcross="${Math.max(0, columns - 1)}" ss:StyleID="${style}">` +
    `<Data ss:Type="String">${escapeXml(text)}</Data></Cell>`
  }</Row>`;
}

function sheetColumns(sheet: ExportSheet) {
  let count = 6;
  for (const block of sheet.blocks) {
    if (block.type === "table") count = Math.max(count, block.table.columns.length);
    if (block.type === "kpis") count = Math.max(count, Math.min(3, block.items.length) * 2);
  }
  return count;
}

function renderSheetXml(sheet: ExportSheet) {
  const width = sheetColumns(sheet);
  const columns = Array.from({ length: width }, () => `<Column ss:Width="150"/>`).join("");
  const rows: string[] = [];

  for (const block of sheet.blocks) {
    if (block.type === "heading") {
      rows.push(mergedRow(block.title, width, "sTitle"));
      if (block.subtitle) rows.push(mergedRow(block.subtitle, width, "sSubtitle"));
      rows.push('<Row Height="8"/>');
    }

    if (block.type === "meta") {
      for (const [label, value] of block.rows) {
        rows.push(
          `<Row>${cell(label, "sMetaLabel")}${cell(value, "sMetaValue")}${Array.from(
            { length: width - 2 },
            () => cell("", "sText"),
          ).join("")}</Row>`,
        );
      }
      rows.push('<Row Height="8"/>');
    }

    if (block.type === "kpis") {
      const perRow = Math.min(3, Math.max(1, block.items.length));
      for (let i = 0; i < block.items.length; i += perRow) {
        const group = block.items.slice(i, i + perRow);
        const pad = perRow - group.length;
        rows.push(
          `<Row Height="20">${group.map((k) => cell(k.label, "sKpiLabel")).join("")}${Array.from({ length: pad }, () => cell("", "sKpiLabel")).join("")}${Array.from({ length: width - perRow }, () => cell("", "sText")).join("")}</Row>`,
        );
        rows.push(
          `<Row Height="30">${group
            .map((k) =>
              cell(
                k.value,
                k.tone === "good"
                  ? "sKpiValueGood"
                  : k.tone === "warn"
                    ? "sKpiValueWarn"
                    : "sKpiValue",
              ),
            )
            .join(
              "",
            )}${Array.from({ length: pad }, () => cell("", "sKpiValue")).join("")}${Array.from({ length: width - perRow }, () => cell("", "sText")).join("")}</Row>`,
        );
        rows.push(
          `<Row Height="18">${group.map((k) => cell(k.note ?? "", "sKpiNote")).join("")}${Array.from({ length: pad }, () => cell("", "sKpiNote")).join("")}${Array.from({ length: width - perRow }, () => cell("", "sText")).join("")}</Row>`,
        );
      }
      rows.push('<Row Height="8"/>');
    }

    if (block.type === "table") {
      const { table } = block;
      rows.push(mergedRow(table.title, width, "sSection"));
      if (table.subtitle) rows.push(mergedRow(table.subtitle, width, "sSubtitle"));
      rows.push(
        `<Row Height="30">${table.columns
          .map((column) => cell(column.label, "sHeader"))
          .join(
            "",
          )}${Array.from({ length: width - table.columns.length }, () => cell("", "sText")).join("")}</Row>`,
      );
      for (const row of table.rows) {
        rows.push(
          `<Row>${table.columns
            .map((column, index) => cell(row[index], kindStyle(column.kind)))
            .join(
              "",
            )}${Array.from({ length: width - table.columns.length }, () => cell("", "sText")).join("")}</Row>`,
        );
      }
      if (table.totals) {
        rows.push(
          `<Row>${table.totals
            .map((value) => cell(value, "sTotal"))
            .join(
              "",
            )}${Array.from({ length: width - table.totals.length }, () => cell("", "sTotal")).join("")}</Row>`,
        );
      }
      rows.push('<Row Height="8"/>');
    }

    if (block.type === "note") {
      const style =
        block.tone === "warn" ? "sNoteWarn" : block.tone === "good" ? "sNoteGood" : "sNote";
      rows.push(mergedRow(block.text, width, style));
      rows.push('<Row Height="8"/>');
    }
  }

  const freeze = sheet.freezeRows ?? 0;
  const pane = freeze
    ? `<Pane x:TopLeftCell="R${freeze + 1}C1" x:ActivePane="BottomLeft" x:State="frozen" x:Selection="BottomLeft"/>`
    : "";
  const tab = sheet.tabColor ? ` ss:TabColor="${sheet.tabColor}"` : "";

  return `<Worksheet ss:Name="${escapeXml(sheet.name)}"${tab}>
  <Table>
    ${columns}
    ${rows.join("\n    ")}
  </Table>
  <WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
   ${pane}
   <PageSetup x:Orientation="Landscape" x:FitToWidth="1" x:FitToHeight="0" x:PaperSize="9"/>
   <PrintOptions x:HorizontalCentered="1"/>
  </WorksheetOptions>
</Worksheet>`;
}

export function buildSpreadsheetXml(sheets: ExportSheet[]): string {
  const styles = STYLES.map((style) => `<Style ss:ID="${style.id}">${style.xml}</Style>`).join(
    "\n  ",
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  ${styles}
 </Styles>
 ${sheets.map(renderSheetXml).join("\n")}
</Workbook>`;
}

function renderBlockHtml(block: SheetBlock) {
  if (block.type === "heading") {
    return `<header class="sheet-heading"><h2>${escapeHtml(block.title)}</h2>${
      block.subtitle ? `<p>${escapeHtml(block.subtitle)}</p>` : ""
    }</header>`;
  }
  if (block.type === "meta") {
    return `<dl class="meta">${block.rows
      .map(
        ([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`,
      )
      .join("")}</dl>`;
  }
  if (block.type === "kpis") {
    return `<div class="kpis">${block.items
      .map(
        (k) =>
          `<div class="kpi ${k.tone ?? "neutral"}"><span>${escapeHtml(k.label)}</span><strong>${escapeHtml(
            k.value,
          )}</strong><small>${escapeHtml(k.note ?? "")}</small></div>`,
      )
      .join("")}</div>`;
  }
  if (block.type === "table") {
    const { table } = block;
    return `<section><h3>${escapeHtml(table.title)}</h3>${
      table.subtitle ? `<p class="sub">${escapeHtml(table.subtitle)}</p>` : ""
    }<table><thead><tr>${table.columns
      .map((column) => `<th>${escapeHtml(column.label)}</th>`)
      .join("")}</tr></thead><tbody>${table.rows
      .map(
        (row) =>
          `<tr>${table.columns.map((_, index) => `<td>${escapeHtml(row[index])}</td>`).join("")}</tr>`,
      )
      .join("")}</tbody>${
      table.totals
        ? `<tfoot><tr>${table.totals.map((value) => `<td>${escapeHtml(value)}</td>`).join("")}</tr></tfoot>`
        : ""
    }</table></section>`;
  }
  return `<p class="note ${block.tone ?? "info"}">${escapeHtml(block.text)}</p>`;
}

export function buildReportHtml(
  title: string,
  sheets: ExportSheet[],
  lang: "en" | "ar" = "en",
): string {
  const body = sheets
    .map(
      (sheet) =>
        `<article><h1>${escapeHtml(sheet.name)}</h1>${sheet.blocks.map(renderBlockHtml).join("\n")}</article>`,
    )
    .join("\n");

  return `<!doctype html>
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(title)}</title>
<style>
 body { font-family: Arial, "Segoe UI", sans-serif; margin: 24px; color: #16202e; font-size: 12px; }
 h1 { font-size: 20px; color: #123a63; border-bottom: 3px solid #123a63; padding-bottom: 6px; }
 h2 { font-size: 17px; color: #123a63; margin-bottom: 2px; }
 h3 { font-size: 13px; color: #2f5d8a; margin: 18px 0 6px; }
 p { margin: 4px 0; }
 article { break-after: page; page-break-after: always; }
 article:last-child { break-after: auto; page-break-after: auto; }
 .sheet-heading p, .sub { color: #5b6b7f; }
 .meta { display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 12px 0; }
 .meta div { display: flex; gap: 6px; }
 .meta dt { font-weight: bold; color: #34495e; }
 .meta dd { margin: 0; }
 .kpis { display: flex; flex-wrap: wrap; gap: 10px; margin: 14px 0; }
 .kpi { flex: 1 1 150px; border: 1px solid #d5dee8; border-top: 4px solid #2f5d8a; padding: 10px; background: #eef4fa; }
 .kpi.good { border-top-color: #15724b; background: #eaf7f0; }
 .kpi.warn { border-top-color: #a95b00; background: #fff4e5; }
 .kpi span, .kpi small { display: block; color: #5b6b7f; }
 .kpi strong { display: block; font-size: 18px; color: #123a63; margin: 4px 0; }
 table { width: 100%; border-collapse: collapse; margin: 6px 0 16px; font-size: 11px; }
 th, td { border: 1px solid #ccd5e1; padding: 5px 7px; text-align: start; vertical-align: top; }
 th { background: #4a72a0; color: white; }
 tfoot td { background: #eaf0f7; font-weight: bold; }
 .note { padding: 8px 10px; background: #fff9e0; border-inline-start: 4px solid #d4b100; }
 .note.warn { background: #fff0dc; border-color: #a95b00; }
 .note.good { background: #eaf7f0; border-color: #15724b; }
 .toolbar { margin-bottom: 18px; }
 button { padding: 8px 14px; cursor: pointer; }
 @media print { .toolbar { display: none; } body { margin: 10mm; } }
</style>
</head>
<body>
<div class="toolbar"><button onclick="window.print()">${escapeHtml(
    lang === "ar" ? "طباعة / حفظ PDF" : "Print / Save as PDF",
  )}</button></div>
${body}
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

export function printReport(title: string, sheets: ExportSheet[], lang: "en" | "ar" = "en") {
  const win = window.open("", "_blank");
  if (!win) throw new Error("Popup blocked");
  win.document.open();
  win.document.write(buildReportHtml(title, sheets, lang));
  win.document.close();
}
