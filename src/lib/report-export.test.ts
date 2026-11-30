import { describe, expect, it } from "vitest";
import { buildReportHtml, buildSpreadsheetXml, type ExportSheet } from "./report-export";

const sheets: ExportSheet[] = [
  {
    name: "00 Executive Summary",
    tabColor: "123A63",
    blocks: [
      { type: "heading", title: "Workday report", subtitle: "Prepared for management" },
      { type: "meta", rows: [["Date", "2026-11-30"]] },
      {
        type: "kpis",
        items: [
          { label: "Revenue", value: 125.5, note: "Net sales", tone: "good" },
          { label: "Variance", value: -2, note: "Investigate", tone: "warn" },
        ],
      },
      {
        type: "table",
        table: {
          id: "ledger",
          title: "Sales ledger",
          columns: [
            { label: "Customer", width: 180, kind: "text" },
            { label: "Total", width: 110, kind: "money" },
          ],
          rows: [["Mona & <Luna>", 125.5]],
          totals: ["Total", 125.5],
        },
      },
      { type: "note", text: "Reconciled", tone: "good" },
    ],
  },
];

describe("report exports", () => {
  it("builds a styled SpreadsheetML workbook", () => {
    const xml = buildSpreadsheetXml(sheets);
    expect(xml).toContain('<?mso-application progid="Excel.Sheet"?>');
    expect(xml).toContain('ss:Name="00 Executive Summary"');
    expect(xml).toContain('ss:TabColor="123A63"');
    expect(xml).toContain("sKpiValueGood");
    expect(xml).toContain("sKpiValueWarn");
    expect(xml).toContain('ss:StyleID="sMoney"');
    expect(xml).toContain("Mona &amp; &lt;Luna&gt;");
    expect(xml).toContain('x:Orientation="Landscape"');
  });

  it("builds the same blocks in a print-ready RTL report", () => {
    const html = buildReportHtml("تقرير", sheets, "ar");
    expect(html).toContain('<html lang="ar" dir="rtl">');
    expect(html).toContain('<meta charset="utf-8" />');
    expect(html).toContain("Mona &amp; &lt;Luna&gt;");
    expect(html).toContain("window.print()");
    expect(html).toContain("Sales ledger");
  });
});
