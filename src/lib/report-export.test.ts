import { describe, expect, it } from "vitest";
import { buildReportHtml, buildSpreadsheetXml } from "./report-export";

const sheets = [
  {
    name: "Sales & Orders",
    title: "Sales & Orders",
    columns: ["Date", "Customer", "Total"],
    rows: [["2026-11-30", "Mona & <Luna>", 125.5]],
  },
];

describe("report exports", () => {
  it("builds SpreadsheetML with escaped cells and numeric types", () => {
    const xml = buildSpreadsheetXml(sheets);
    expect(xml).toContain('<?mso-application progid="Excel.Sheet"?>');
    expect(xml).toContain('ss:Name="Sales &amp; Orders"');
    expect(xml).toContain("Mona &amp; &lt;Luna&gt;");
    expect(xml).toContain('<Data ss:Type="Number">125.5</Data>');
  });

  it("builds an RTL print report for Arabic", () => {
    const html = buildReportHtml("تقرير", sheets, "ar");
    expect(html).toContain('<html lang="ar" dir="rtl">');
    expect(html).toContain('<meta charset="utf-8" />');
    expect(html).toContain("Mona &amp; &lt;Luna&gt;");
    expect(html).toContain("window.print()");
  });
});
