import fs from "node:fs/promises";
import { Workbook, SpreadsheetFile } from "file:///C:/Users/iiiNa/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs";

const outputPath = "C:/Users/iiiNa/OneDrive/Documents/New project/outputs/earnest/earnest-companion.xlsx";
await fs.mkdir("C:/Users/iiiNa/OneDrive/Documents/New project/outputs/earnest", { recursive: true });

const workbook = Workbook.create();
const dashboard = workbook.worksheets.add("Dashboard");
const entries = workbook.worksheets.add("Entries");
const setup = workbook.worksheets.add("Setup");

buildDashboard();
buildEntries();
buildSetup();

if (typeof workbook.inspect === "function") {
  const check = await workbook.inspect({
    kind: "table",
    range: "Dashboard!A1:H18",
    include: "values,formulas",
    tableMaxRows: 18,
    tableMaxCols: 8,
  });
  console.log(check.ndjson);
}

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);

function buildDashboard() {
  dashboard.getRange("A1:H18").clear();
  dashboard.getRange("A1:H2").merge();
  dashboard.getRange("A1").values = [["Earnest Companion Workbook"]];
  dashboard.getRange("A3:H3").merge();
  dashboard.getRange("A3").values = [["Use this sheet with Earnest CSV exports to review books, compare spending, and keep a clean offline backup."]];

  dashboard.getRange("A5:A7").values = [
    ["Total Spent"],
    ["Total Income"],
    ["Net Cash Flow"],
  ];
  dashboard.getRange("B5:B7").formulas = [
    ["=SUMIF(Entries!B2:B200,\"expense\",Entries!G2:G200)"],
    ["=SUMIF(Entries!B2:B200,\"income\",Entries!G2:G200)"],
    ["=B6-B5"],
  ];
  dashboard.getRange("F5:G8").values = [
    ["Book", "Example Spend (PHP)"],
    ["House Rent", 20000],
    ["Grocery", 2450],
    ["Transportation", 900],
  ];
  dashboard.getRange("A10:D14").values = [
    ["Quick notes", "", "", ""],
    ["1. Keep one book for each recurring spending lane.", "", "", ""],
    ["2. Export CSV weekly so your raw log stays portable.", "", "", ""],
    ["3. Audit any book that exceeds one third of your budget.", "", "", ""],
    ["4. Use receipt scan for grocery runs so line items stay attached.", "", "", ""],
  ];
  dashboard.getRange("F10:H14").values = [
    ["Suggested books", "", ""],
    ["General", "", ""],
    ["House Rent", "", ""],
    ["Food", "", ""],
    ["Transportation", "", ""],
  ];

  dashboard.getRange("A1:H2").format.fill = "#A31621";
  dashboard.getRange("A1:H2").format.font = { bold: true, size: 22, color: "#FFFFFF" };
  dashboard.getRange("A3:H3").format.font = { italic: true, color: "#6B2230" };
  dashboard.getRange("A5:A7").format.fill = "#F9D8D6";
  dashboard.getRange("B5:B7").format.fill = "#FFF3F0";
  dashboard.getRange("F5:G8").format.fill = "#FFE7C8";
  dashboard.getRange("A10:D14").format.fill = "#FFF7F6";
  dashboard.getRange("F10:H14").format.fill = "#FFF7F6";
  dashboard.getRange("A5:H14").format.wrapText = true;
  dashboard.getRange("A1:H14").format.horizontalAlignment = "left";
  dashboard.getRange("B5:B7").setNumberFormat('"PHP" #,##0.00');
  dashboard.getRange("A1:H14").format.autofitColumns();
  dashboard.getRange("A1:H14").format.autofitRows();

  dashboard.charts.add({
    chartType: "columnClustered",
    anchor: {
      from: { row: 15, col: 0, rowOffsetPx: 8, colOffsetPx: 8 },
      extent: { widthPx: 560, heightPx: 260 },
    },
    title: "Example Spend by Book",
    categories: ["House Rent", "Grocery", "Transportation"],
    series: [
      { name: "PHP Spend", values: [20000, 2450, 900] },
    ],
    hasLegend: false,
    dataLabels: { showValue: true },
  });
}

function buildEntries() {
  entries.getRange("A1:H8").values = [
    ["Date", "Type", "Book", "Category", "Amount", "Currency", "PHP Equivalent", "Note"],
    [new Date("2026-04-01"), "expense", "House Rent", "Monthly Rent", 20000, "PHP", 20000, "spent 20k on house rent"],
    [new Date("2026-04-03"), "expense", "Grocery", "Weekly Groceries", 2450, "PHP", 2450, "spent 2450 on grocery run"],
    [new Date("2026-04-05"), "expense", "Transportation", "Ride Shares", 900, "PHP", 900, "spent 900 on transportation"],
    [new Date("2026-04-06"), "income", "General", "Salary", 42000, "PHP", 42000, "income 42k salary"],
    [new Date("2026-04-08"), "expense", "Food", "Dinner", 24, "USD", 1344, "spent 24 usd on dinner"],
    [null, "", "", "", "", "", "", ""],
    [null, "", "", "", "", "", "", ""],
  ];

  entries.getRange("A1:H1").format.fill = "#A31621";
  entries.getRange("A1:H1").format.font = { bold: true, color: "#FFFFFF" };
  entries.getRange("A2:H8").format.fill = "#FFF8F7";
  entries.getRange("A1:H8").format.wrapText = true;
  entries.getRange("A1:H8").format.autofitColumns();
  entries.getRange("A1:H8").format.autofitRows();
  entries.getRange("A2:A8").setNumberFormat("yyyy-mm-dd");
  entries.getRange("E2:G8").setNumberFormat('"PHP" #,##0.00');
}

function buildSetup() {
  setup.getRange("A1:D8").values = [
    ["Earnest Setup", "", "", ""],
    ["Default Currency", "PHP", "", ""],
    ["Books", "Rates to PHP", "", ""],
    ["General", 1, "", ""],
    ["House Rent", 1, "", ""],
    ["Food", 1, "", ""],
    ["Grocery", 1, "", ""],
    ["Transportation", 1, "", ""],
  ];
  setup.getRange("A1:D1").merge();
  setup.getRange("A1:D1").format.fill = "#A31621";
  setup.getRange("A1:D1").format.font = { bold: true, color: "#FFFFFF", size: 18 };
  setup.getRange("A3:B8").format.fill = "#FFF7F6";
  setup.getRange("A1:D8").format.autofitColumns();
  setup.getRange("A1:D8").format.autofitRows();
}
