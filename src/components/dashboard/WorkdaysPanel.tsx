import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  ArchiveRestore,
  Banknote,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  History,
  Package,
  Send,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PaginationBar, useGrid } from "@/components/dash-grid";
import { localizedApiErrorMessage } from "@/lib/api";
import { currentRole } from "@/lib/auth";
import {
  approveCashWithdrawal,
  getCashWithdrawals,
  rejectCashWithdrawal,
  requestCashWithdrawal,
  type CashWithdrawalDay,
} from "@/lib/cash-withdrawals";
import {
  useClinicStore,
  loadWorkDay,
  loadWorkDays,
  loadWorkDaysExport,
  refreshClinicData,
  archiveBooking,
  archiveOrder,
  type Order,
  type WorkDayDetail,
  type WorkDayExportRow,
  type WorkDayFinance,
  type WorkDayStaff,
  type WorkDaySummary,
} from "@/lib/clinic-store";
import {
  downloadExcel,
  printReport,
  type ExportCell,
  type ExportColumn,
  type ExportSheet,
  type ExportTable,
  type SheetBlock,
} from "@/lib/report-export";
import { useI18n, type Lang } from "@/lib/i18n";
import { StatusBadge, PaymentMethodBadge, PaymentStatusBadge } from "./dashboard-helpers";
import { formatMoney, formatTime } from "./dashboard-format";

function formatDayName(dateISO: string, lang: Lang) {
  if (!dateISO) return "—";
  const d = new Date(`${dateISO}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateISO;
  return d.toLocaleDateString(lang === "ar" ? "ar" : "en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function dayCountsLine(
  t: (k: string, v?: Record<string, string>) => string,
  bookings: number,
  orders: number,
  payments: number,
) {
  const part = (n: number, one: string, many: string) =>
    n === 1 ? t(one) : t(many, { n: String(n) });
  return [
    part(bookings, "workdays.counts.apptOne", "workdays.counts.apptMany"),
    part(orders, "workdays.counts.orderOne", "workdays.counts.orderMany"),
    part(payments, "workdays.counts.payOne", "workdays.counts.payMany"),
  ].join(" · ");
}

function clock(iso: string | null | undefined, lang: Lang) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleTimeString(lang === "ar" ? "ar" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

type Translate = (key: string, vars?: Record<string, string>) => string;
type TranslateOr = (key: string, fallback: string) => string;

const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const sum = (values: number[]) => round2(values.reduce((total, value) => total + value, 0));
const ratio = (part: number, total: number) => (total > 0 ? round2(part / total) : 0);
const stamp = (value: string, lang: Lang) =>
  new Date(value).toLocaleString(lang === "ar" ? "ar-EG" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

const col = (
  label: string,
  kind: NonNullable<ExportColumn["kind"]> = "text",
  width = 150,
): ExportColumn => ({ label, kind, width });

const sourceLabel = (source: string | null | undefined, t: Translate, tOr: TranslateOr) =>
  tOr(`dash.orderSource.${source ?? "store"}`, source ?? "store");
const methodLabel = (method: string, tOr: TranslateOr) =>
  tOr(`checkout.method.${method}.short`, method);
const kindLabel = (kind: string, tOr: TranslateOr) => tOr(`payments.kind.${kind}`, kind);
const statusLabel = (status: string | null | undefined, t: Translate, tOr: TranslateOr) => {
  if (status === "completed") return t("dash.completed");
  if (status === "cancelled") return t("dash.cancelled");
  if (status === "pending") return t("withdraw.status.pending");
  if (status === "approved") return t("withdraw.status.approved");
  if (status === "rejected") return t("withdraw.status.rejected");
  return tOr(`workdays.status.${status ?? ""}`, status ?? "—");
};
const paymentStatusLabel = (status: string | null | undefined, t: Translate) =>
  status === "paid" ? t("pay.paid") : status === "unpaid" ? t("pay.unpaid") : (status ?? "—");

function groupRows<T>(rows: T[], keyOf: (row: T) => string) {
  const groups = new Map<string, T[]>();
  for (const row of rows) {
    const key = keyOf(row) || "—";
    groups.set(key, [...(groups.get(key) ?? []), row]);
  }
  return [...groups.entries()].map(([key, items]) => ({ key, items }));
}

function tableBlock(
  id: string,
  title: string,
  columns: ExportColumn[],
  rows: ExportCell[][],
  subtitle?: string,
  totals?: ExportCell[],
): SheetBlock {
  const table: ExportTable = { id, title, columns, rows };
  if (subtitle !== undefined) table.subtitle = subtitle;
  if (totals !== undefined) table.totals = totals;
  return { type: "table", table };
}

function dayReportSections(
  workDay: WorkDayDetail,
  withdrawals: CashWithdrawalDay | null,
  currency: string,
  clinicName: string,
  t: Translate,
  tOr: TranslateOr,
  lang: Lang,
): ExportSheet[] {
  const generatedAt = stamp(new Date().toISOString(), lang);
  const latest = workDay.sessions?.at(-1) ?? workDay.session;
  const sessionLine = latest
    ? latest.endedAt
      ? t("workdays.sessionRange", {
          from: clock(latest.startedAt, lang),
          to: clock(latest.endedAt, lang),
        })
      : t("workdays.sessionOpen")
    : t("workdays.noSession");

  const finance = workDay.finance;
  const staff = workDay.staff ?? [];
  const activeOrders = workDay.orders.filter((order) => order.status !== "cancelled");
  const cancelledOrders = workDay.orders.filter((order) => order.status === "cancelled");
  const paidPayments = workDay.payments.filter((payment) => payment.status === "paid");
  const salesTotal = sum(activeOrders.map((order) => order.total));
  const paymentsReceived = sum(paidPayments.map((payment) => payment.amount));
  const pendingTotal = round2(finance.totals.pending);
  const refundedTotal = round2(finance.totals.refunded);
  const allPaymentsTotal = sum(workDay.payments.map((payment) => payment.amount));
  const approvedWithdrawals = sum(
    (withdrawals?.withdrawals ?? [])
      .filter((item) => item.status === "approved")
      .map((item) => item.amount),
  );
  const netPosition = round2(paymentsReceived - approvedWithdrawals);
  const aov = activeOrders.length ? round2(salesTotal / activeOrders.length) : 0;
  const collectionRate = ratio(paymentsReceived, salesTotal);
  const totalHours = round2(staff.reduce((total, member) => total + member.hours, 0));
  const totalActions = staff.reduce((total, member) => total + member.activityCount, 0);
  const paidOrders = activeOrders.filter((order) => order.paymentStatus === "paid").length;
  const variance = finance.cashDrawer.variance;
  const varianceResult =
    variance === null
      ? t("workdays.export.notCounted")
      : Math.abs(variance) <= 0.01
        ? t("workdays.export.reconciled")
        : t("workdays.export.investigate");

  const commonMeta: [string, string][] = [
    [t("workdays.export.clinic"), clinicName || "—"],
    [t("dash.date"), formatDayName(workDay.date, lang)],
    [t("workdays.export.generatedAt"), generatedAt],
    [t("workdays.export.sourceSystem"), "PawM Clinic OS"],
    [t("workdays.export.basis"), `${t("workdays.export.period")}: ${sessionLine}`],
  ];

  const executive: ExportSheet = {
    name: `01 ${t("workdays.export.executive")}`,
    tabColor: "123A63",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: `${t("workdays.export.titleDay")} — ${formatDayName(workDay.date, lang)}`,
        subtitle: `${clinicName} · ${currency}`,
      },
      { type: "meta", rows: commonMeta },
      {
        type: "kpis",
        items: [
          {
            label: t("workdays.export.grossSales"),
            value: salesTotal,
            note: `${currency} · ${activeOrders.length} ${t("workdays.orders")}`,
            tone: "good",
          },
          {
            label: t("workdays.paymentsReceived"),
            value: paymentsReceived,
            note: `${paidPayments.length} ${t("workdays.payments")}`,
            tone: "good",
          },
          {
            label: t("workdays.export.aov"),
            value: aov,
            note: currency,
          },
          {
            label: t("workdays.export.collectionRate"),
            value: collectionRate,
            note: `${t("workdays.pending")}: ${formatMoney(pendingTotal, currency)}`,
            tone: collectionRate >= 0.95 ? "good" : "warn",
          },
        ],
      },
      tableBlock(
        "day-key-results",
        t("workdays.export.summary"),
        [
          col(t("workdays.export.item"), "text", 220),
          col(t("workdays.count"), "number", 110),
          col(`${t("workdays.amount")} (${currency})`, "money", 150),
          col(t("workdays.export.note"), "text", 280),
        ],
        [
          [t("workdays.appointments"), workDay.bookings.length, null, ""],
          [
            t("workdays.orders"),
            workDay.orders.length,
            null,
            `${activeOrders.length} ${t("workdays.export.activeOrders")} · ${cancelledOrders.length} ${t("dash.cancelled")}`,
          ],
          [
            t("workdays.payments"),
            finance.counts.payments,
            null,
            `${finance.counts.paidPayments} ${t("pay.paid")}`,
          ],
          [t("workdays.export.totalHours"), totalHours, null, ""],
          [
            t("workdays.staff"),
            staff.length,
            null,
            `${t("workdays.shifts")}: ${staff.reduce((total, member) => total + member.shiftCount, 0)}`,
          ],
          [t("workdays.pending"), null, pendingTotal, t("workdays.export.paymentStatus")],
          [t("workdays.refunded"), null, refundedTotal, ""],
          [
            t("workdays.export.withdrawals"),
            withdrawals?.withdrawals.length ?? 0,
            approvedWithdrawals,
            t("withdraw.status.approved"),
          ],
          [t("workdays.export.netPosition"), null, netPosition, t("workdays.cashDrawer")],
        ],
      ),
      tableBlock(
        "day-control-checks",
        t("workdays.export.controlChecks"),
        [
          col(t("workdays.export.item"), "text", 220),
          col(t("workdays.expected"), "money", 130),
          col(t("workdays.counted"), "money", 130),
          col(t("workdays.variance"), "money", 130),
          col(t("workdays.export.result"), "status", 150),
        ],
        [
          [
            t("workdays.cashDrawer"),
            finance.cashDrawer.expected,
            finance.cashDrawer.counted ?? "",
            finance.cashDrawer.variance ?? "",
            varianceResult,
          ],
          [
            t("workdays.paymentsReceived"),
            salesTotal,
            paymentsReceived,
            round2(paymentsReceived - salesTotal),
            `${t("workdays.export.collectionRate")}: ${(collectionRate * 100).toFixed(1)}%`,
          ],
          [
            t("workdays.pending"),
            0,
            pendingTotal,
            round2(-pendingTotal),
            pendingTotal > 0 ? t("workdays.export.investigate") : t("workdays.export.reconciled"),
          ],
          [
            t("workdays.export.withdrawals"),
            0,
            approvedWithdrawals,
            round2(-approvedWithdrawals),
            approvedWithdrawals > 0 ? t("workdays.export.reconciled") : "—",
          ],
        ],
      ),
      {
        type: "note",
        text: `${t("workdays.export.methodology")}: ${t("workdays.export.grossSales")} = ${t("workdays.orders")} − ${t("dash.cancelled")}; ${t("workdays.paymentsReceived")} = ${t("pay.paid")} ${t("workdays.payments")}; ${t("workdays.export.collectionRate")} = ${t("workdays.paymentsReceived")} ÷ ${t("workdays.export.grossSales")}.`,
      },
      pendingTotal > 0
        ? {
            type: "note",
            tone: "warn",
            text: `${t("workdays.pending")}: ${formatMoney(pendingTotal, currency)}. ${t("workdays.export.investigate")}.`,
          }
        : { type: "note", tone: "good", text: t("workdays.export.reconciled") },
    ],
  };

  const channelGroups = groupRows(activeOrders, (order) => order.source ?? "store").map(
    ({ key, items }) => {
      const revenue = sum(items.map((order) => order.total));
      return {
        key,
        count: items.length,
        revenue,
        paid: items.filter((order) => order.paymentStatus === "paid").length,
        share: ratio(revenue, salesTotal),
      };
    },
  );
  const statusGroups = groupRows(activeOrders, (order) => order.status ?? "");
  const salesColumns = [
    col(t("workdays.export.transactionId"), "text", 130),
    col(t("workdays.export.time"), "text", 90),
    col(t("workdays.export.customer"), "text", 180),
    col(t("workdays.export.phone"), "text", 140),
    col(t("workdays.export.source"), "status", 130),
    col(t("dash.status"), "status", 110),
    col(t("workdays.export.paymentStatus"), "status", 120),
    col(t("payments.method"), "status", 110),
    col(t("workdays.export.items"), "text", 260),
    col(`${t("workdays.amount")} (${currency})`, "money", 130),
  ];
  const sales: ExportSheet = {
    name: `02 ${t("workdays.sales")}`,
    tabColor: "4A72A0",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.sales"),
        subtitle: `${formatDayName(workDay.date, lang)} · ${t("workdays.export.ledger")}`,
      },
      {
        type: "kpis",
        items: [
          {
            label: t("workdays.export.grossSales"),
            value: salesTotal,
            note: currency,
            tone: "good",
          },
          { label: t("workdays.export.aov"), value: aov, note: currency },
          { label: t("workdays.export.paidOrders"), value: paidOrders, note: t("workdays.orders") },
          {
            label: t("dash.cancelled"),
            value: cancelledOrders.length,
            note: t("workdays.export.excludedFromTotals") || "Excluded from totals",
            tone: cancelledOrders.length ? "warn" : "neutral",
          },
        ],
      },
      tableBlock(
        "day-sales-ledger",
        t("workdays.export.ledger"),
        salesColumns,
        workDay.orders.map((order) => [
          order.id,
          clock(order.createdAt, lang),
          order.customerName || "—",
          order.phone || "—",
          sourceLabel(order.source, t, tOr),
          statusLabel(order.status, t, tOr),
          paymentStatusLabel(order.paymentStatus, t),
          methodLabel(order.paymentMethod, tOr),
          order.items?.map((item) => `${item.name} ×${item.qty}`).join(", ") || "—",
          order.total,
        ]),
        `${workDay.orders.length} ${t("workdays.orders")}`,
        [t("workdays.export.totals"), "", "", "", "", "", "", "", "", salesTotal],
      ),
      tableBlock(
        "day-channel-mix",
        t("workdays.export.source"),
        [
          col(t("workdays.export.source"), "status", 160),
          col(t("workdays.count"), "number", 100),
          col(`${t("workdays.revenue")} (${currency})`, "money", 140),
          col(t("workdays.export.revenueShare"), "percent", 130),
          col(t("workdays.export.paidOrders"), "number", 120),
          col(t("workdays.export.openOrders"), "number", 120),
        ],
        channelGroups.map((group) => [
          sourceLabel(group.key, t, tOr),
          group.count,
          group.revenue,
          group.share,
          group.paid,
          group.count - group.paid,
        ]),
        t("workdays.export.mix"),
        [
          t("workdays.export.totals"),
          activeOrders.length,
          salesTotal,
          1,
          paidOrders,
          activeOrders.length - paidOrders,
        ],
      ),
      tableBlock(
        "day-order-status",
        t("workdays.export.statusExposure"),
        [
          col(t("dash.status"), "status", 180),
          col(t("workdays.count"), "number", 110),
          col(`${t("workdays.amount")} (${currency})`, "money", 150),
          col(t("workdays.export.revenueShare"), "percent", 140),
        ],
        statusGroups.map(({ key, items }) => {
          const amount = sum(items.map((order) => order.total));
          return [statusLabel(key, t, tOr), items.length, amount, ratio(amount, salesTotal)];
        }),
        undefined,
        [t("workdays.export.totals"), activeOrders.length, salesTotal, 1],
      ),
      {
        type: "note",
        text: `${t("workdays.export.basis")}: ${t("workdays.export.grossSales")} ${t("workdays.export.excludedFromTotals") || "excludes cancelled orders"}.`,
      },
    ],
  };

  const bookingStatusGroups = groupRows(workDay.bookings, (booking) => booking.status ?? "");
  const completedBookings = workDay.bookings.filter(
    (booking) => booking.status === "completed",
  ).length;
  const appointments: ExportSheet = {
    name: `03 ${t("workdays.appointments")}`,
    tabColor: "6B8FB4",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.appointments"),
        subtitle: formatDayName(workDay.date, lang),
      },
      {
        type: "kpis",
        items: [
          {
            label: t("workdays.appointments"),
            value: workDay.bookings.length,
            note: t("dash.date"),
          },
          {
            label: t("dash.completed"),
            value: completedBookings,
            note: t("workdays.appointments"),
          },
          {
            label: t("dash.cancelled"),
            value: workDay.bookings.filter((booking) => booking.status === "cancelled").length,
            note: t("workdays.appointments"),
          },
        ],
      },
      tableBlock(
        "day-appointments-ledger",
        t("workdays.export.ledger"),
        [
          col(t("workdays.export.transactionId"), "text", 130),
          col(t("dash.date"), "date", 120),
          col(t("workdays.export.time"), "text", 90),
          col(t("workdays.export.customer"), "text", 180),
          col(t("workdays.export.phone"), "text", 140),
          col(t("workdays.export.pet"), "text", 140),
          col(t("workdays.export.animal"), "status", 130),
          col(t("workdays.export.doctor"), "text", 150),
          col(t("dash.status"), "status", 120),
          col(t("workdays.export.symptoms"), "text", 280),
        ],
        workDay.bookings.map((booking) => [
          booking.id,
          booking.date,
          booking.time,
          booking.ownerName || "—",
          booking.phone || "—",
          booking.petName || "—",
          tOr(`animal.${booking.animalType}`, booking.animalType ?? ""),
          booking.doctorName || "—",
          statusLabel(booking.status, t, tOr),
          booking.symptoms || "",
        ]),
        undefined,
        [t("workdays.export.totals"), "", "", "", "", "", "", "", workDay.bookings.length, ""],
      ),
      tableBlock(
        "day-appointment-status",
        t("workdays.export.statusExposure"),
        [
          col(t("dash.status"), "status", 200),
          col(t("workdays.count"), "number", 120),
          col(t("workdays.export.revenueShare"), "percent", 150),
        ],
        bookingStatusGroups.map(({ key, items }) => [
          statusLabel(key, t, tOr),
          items.length,
          ratio(items.length, workDay.bookings.length),
        ]),
        undefined,
        [t("workdays.export.totals"), workDay.bookings.length, 1],
      ),
    ],
  };

  const payments: ExportSheet = {
    name: `04 ${t("workdays.payments")}`,
    tabColor: "3F8C7A",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.payments"),
        subtitle: `${formatDayName(workDay.date, lang)} · ${currency}`,
      },
      {
        type: "kpis",
        items: [
          {
            label: t("workdays.paymentsReceived"),
            value: paymentsReceived,
            note: currency,
            tone: "good",
          },
          { label: t("workdays.pending"), value: pendingTotal, note: currency, tone: "warn" },
          { label: t("workdays.refunded"), value: refundedTotal, note: currency },
        ],
      },
      tableBlock(
        "day-payments-ledger",
        t("workdays.export.ledger"),
        [
          col(t("workdays.export.transactionId"), "text", 130),
          col(t("dash.date"), "date", 120),
          col(t("payments.title"), "text", 200),
          col(t("workdays.category"), "status", 130),
          col(t("payments.method"), "status", 120),
          col(`${t("workdays.amount")} (${currency})`, "money", 140),
          col(t("payments.status"), "status", 120),
          col(t("workdays.export.items"), "text", 260),
          col(t("workdays.export.note"), "text", 280),
        ],
        workDay.payments.map((payment) => [
          payment.id,
          payment.date,
          payment.title,
          kindLabel(payment.kind, tOr),
          methodLabel(payment.method, tOr),
          payment.amount,
          paymentStatusLabel(payment.status, t),
          payment.items?.map((item) => item.label).join(", ") || "",
          payment.notes ?? "",
        ]),
        `${workDay.payments.length} ${t("workdays.payments")}`,
        [t("workdays.export.totals"), "", "", "", "", allPaymentsTotal, "", "", ""],
      ),
      tableBlock(
        "day-method-mix",
        t("workdays.export.methodMix"),
        [
          col(t("payments.method"), "status", 160),
          col(`${t("workdays.collected")} (${currency})`, "money", 140),
          col(`${t("workdays.pending")} (${currency})`, "money", 140),
          col(`${t("workdays.refunded")} (${currency})`, "money", 140),
          col(`${t("workdays.export.total")} (${currency})`, "money", 140),
        ],
        finance.byMethod.map((row) => [
          methodLabel(row.method, tOr),
          row.collected,
          row.pending,
          row.refunded,
          row.net,
        ]),
        undefined,
        [
          t("workdays.export.totals"),
          sum(finance.byMethod.map((row) => row.collected)),
          sum(finance.byMethod.map((row) => row.pending)),
          sum(finance.byMethod.map((row) => row.refunded)),
          sum(finance.byMethod.map((row) => row.net)),
        ],
      ),
      tableBlock(
        "day-kind-mix",
        t("workdays.export.kindMix"),
        [
          col(t("workdays.category"), "status", 180),
          col(t("workdays.count"), "number", 110),
          col(`${t("workdays.amount")} (${currency})`, "money", 150),
        ],
        finance.byKind.map((row) => [kindLabel(row.kind, tOr), row.count, row.collected]),
        undefined,
        [
          t("workdays.export.totals"),
          finance.byKind.reduce((total, row) => total + row.count, 0),
          sum(finance.byKind.map((row) => row.collected)),
        ],
      ),
      tableBlock(
        "day-item-mix",
        t("workdays.export.itemMix"),
        [
          col(t("workdays.category"), "status", 160),
          col(t("dash.name"), "text", 220),
          col(t("workdays.count"), "number", 100),
          col(`${t("workdays.amount")} (${currency})`, "money", 140),
        ],
        finance.items.map((item) => [
          tOr(`payments.item.${item.kind}`, item.kind),
          item.label,
          item.count,
          item.amount,
        ]),
      ),
      {
        type: "note",
        text: `${t("workdays.export.basis")}: ${t("workdays.export.ledger")} ${t("workdays.export.includesAllStatuses") || "includes all payment statuses"}; ${t("workdays.paymentsReceived")} ${t("workdays.export.paidOnly") || "counts paid records only"}.`,
      },
    ],
  };

  const staffColumns = [
    col(t("workdays.export.shift"), "text", 130),
    col(t("workdays.export.name"), "text", 180),
    col(t("workdays.export.role"), "status", 130),
    col(t("workdays.shifts"), "number", 90),
    col(t("workdays.firstCheckIn"), "text", 100),
    col(t("workdays.lastCheckOut"), "text", 100),
    col(t("workdays.hours"), "number", 100),
    col(t("workdays.ordersHandled"), "number", 110),
    col(`${t("workdays.revenue")} (${currency})`, "money", 130),
    col(`${t("workdays.myCash")} (${currency})`, "money", 140),
    col(t("workdays.actionsDone"), "number", 110),
    col(`${t("workdays.export.revenuePerHour")} (${currency})`, "money", 150),
  ];
  const staffAndActivity: ExportSheet = {
    name: `05 ${t("workdays.export.staff")}`,
    tabColor: "7A6FA3",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.staff"),
        subtitle: `${formatDayName(workDay.date, lang)} · ${t("workdays.export.activity")}`,
      },
      {
        type: "kpis",
        items: [
          { label: t("workdays.staff"), value: staff.length, note: t("workdays.shifts") },
          { label: t("workdays.export.totalHours"), value: totalHours, note: t("workdays.hours") },
          {
            label: t("workdays.revenue"),
            value: sum(staff.map((member) => member.revenue)),
            note: currency,
          },
          { label: t("workdays.actionsDone"), value: totalActions, note: t("workdays.activity") },
        ],
      },
      tableBlock(
        "day-staff-productivity",
        t("workdays.export.staff"),
        staffColumns,
        staff.map((member) => [
          member.id,
          member.employee?.fullName ?? t("workdays.noStaff"),
          tOr(`staff.role.${member.employee?.role}`, member.employee?.role ?? ""),
          member.shiftCount,
          clock(member.firstCheckIn, lang),
          clock(member.lastCheckOut, lang),
          member.hours,
          member.ordersCount,
          member.revenue,
          member.cashCollected,
          member.activityCount,
          member.hours > 0 ? round2(member.revenue / member.hours) : 0,
        ]),
        undefined,
        [
          t("workdays.export.totals"),
          "",
          "",
          staff.reduce((total, member) => total + member.shiftCount, 0),
          "",
          "",
          totalHours,
          staff.reduce((total, member) => total + member.ordersCount, 0),
          sum(staff.map((member) => member.revenue)),
          sum(staff.map((member) => member.cashCollected)),
          totalActions,
          totalHours > 0 ? round2(sum(staff.map((member) => member.revenue)) / totalHours) : 0,
        ],
      ),
      tableBlock(
        "day-activity",
        t("workdays.export.activity"),
        [
          col(t("logs.time"), "text", 100),
          col(t("logs.action"), "status", 220),
          col(t("logs.detail"), "text", 360),
          col(t("workdays.count"), "number", 100),
        ],
        workDay.logs.map((entry) => [
          clock(entry.createdAt, lang),
          tOr(`logs.action.${entry.action}`, entry.action),
          entry.detail,
          (entry as typeof entry & { count?: number }).count ?? 1,
        ]),
        undefined,
        [
          t("workdays.export.totals"),
          "",
          "",
          workDay.logs.reduce(
            (total, entry) => total + ((entry as typeof entry & { count?: number }).count ?? 1),
            0,
          ),
        ],
      ),
    ],
  };

  const cashBlocks: SheetBlock[] = [
    {
      type: "meta",
      rows: [
        [t("workdays.export.basis"), finance.cashDrawer.note || "—"],
        [t("withdraw.requester"), finance.cashDrawer.countedBy || "—"],
      ],
    },
    {
      type: "kpis",
      items: [
        {
          label: t("workdays.expected"),
          value: finance.cashDrawer.expected,
          note: currency,
        },
        {
          label: t("workdays.counted"),
          value: finance.cashDrawer.counted ?? 0,
          note: finance.cashDrawer.counted === null ? t("workdays.export.notCounted") : currency,
        },
        {
          label: t("workdays.export.cashVariance"),
          value: variance ?? 0,
          note: varianceResult,
          tone: variance !== null && Math.abs(variance) <= 0.01 ? "good" : "warn",
        },
        {
          label: t("workdays.export.withdrawals"),
          value: approvedWithdrawals,
          note: `${currency} · ${t("withdraw.status.approved")}`,
        },
      ],
    },
    tableBlock(
      "day-cash-movement",
      t("workdays.cashDrawer"),
      [
        col(t("workdays.export.item"), "text", 220),
        col(`${t("workdays.amount")} (${currency})`, "money", 150),
        col(t("workdays.export.note"), "text", 320),
      ],
      [
        [t("workdays.opening"), finance.openingAmount, ""],
        [t("workdays.expected"), finance.cashDrawer.expected, ""],
        [t("workdays.counted"), finance.cashDrawer.counted ?? "", ""],
        [t("workdays.variance"), finance.cashDrawer.variance ?? "", varianceResult],
        [t("workdays.export.withdrawals"), approvedWithdrawals, `${t("withdraw.status.approved")}`],
        [t("workdays.export.netPosition"), netPosition, t("workdays.cashDrawer")],
      ],
    ),
    tableBlock(
      "day-cash-methods",
      t("workdays.export.methodMix"),
      [
        col(t("payments.method"), "status", 160),
        col(`${t("workdays.collected")} (${currency})`, "money", 140),
        col(`${t("workdays.pending")} (${currency})`, "money", 140),
        col(`${t("workdays.refunded")} (${currency})`, "money", 140),
        col(`${t("workdays.export.total")} (${currency})`, "money", 140),
      ],
      finance.byMethod.map((row) => [
        methodLabel(row.method, tOr),
        row.collected,
        row.pending,
        row.refunded,
        row.net,
      ]),
    ),
  ];
  if (withdrawals?.withdrawals.length) {
    cashBlocks.push(
      tableBlock(
        "day-withdrawals",
        t("workdays.export.withdrawals"),
        [
          col(t("workdays.export.transactionId"), "text", 130),
          col(t("dash.date"), "date", 120),
          col(`${t("workdays.amount")} (${currency})`, "money", 140),
          col(t("withdraw.requester"), "text", 180),
          col(t("dash.status"), "status", 120),
          col(t("withdraw.note"), "text", 280),
          col(t("withdraw.reviewNote"), "text", 280),
        ],
        withdrawals.withdrawals.map((item) => [
          item.id,
          item.date,
          item.amount,
          item.requesterUsername || item.employeeName || "",
          statusLabel(item.status, t, tOr),
          item.note,
          item.reviewNote,
        ]),
        undefined,
        [t("workdays.export.totals"), "", approvedWithdrawals, "", "", "", ""],
      ),
    );
  }
  cashBlocks.push(
    pendingTotal > 0
      ? {
          type: "note",
          tone: "warn",
          text: `${t("workdays.pending")}: ${formatMoney(pendingTotal, currency)} — ${t("workdays.export.investigate")}.`,
        }
      : { type: "note", tone: "good", text: t("workdays.export.reconciled") },
  );
  const cashControl: ExportSheet = {
    name: `06 ${t("workdays.export.finance")}`,
    tabColor: "C08A3E",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.export.finance"),
        subtitle: `${formatDayName(workDay.date, lang)} · ${t("workdays.export.controlChecks")}`,
      },
      ...cashBlocks,
    ],
  };

  const notes: ExportSheet = {
    name: `07 ${t("workdays.export.notes")}`,
    tabColor: "7F8C8D",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.export.notes"),
        subtitle: t("workdays.export.methodology"),
      },
      { type: "meta", rows: commonMeta },
      tableBlock(
        "day-definitions",
        t("workdays.export.methodology"),
        [col(t("workdays.export.item"), "text", 240), col(t("workdays.export.basis"), "text", 680)],
        [
          [t("workdays.export.grossSales"), `${t("workdays.orders")} − ${t("dash.cancelled")}`],
          [t("workdays.paymentsReceived"), `${t("pay.paid")} ${t("workdays.payments")}`],
          [
            t("workdays.export.collectionRate"),
            `${t("workdays.paymentsReceived")} ÷ ${t("workdays.export.grossSales")}`,
          ],
          [
            t("workdays.export.aov"),
            `${t("workdays.export.grossSales")} ÷ ${t("workdays.orders")}`,
          ],
          [
            t("workdays.export.cashVariance"),
            `${t("workdays.counted")} − ${t("workdays.expected")}`,
          ],
          [t("workdays.export.scope"), t("workdays.export.attribution")],
        ],
      ),
      {
        type: "note",
        text: `${t("workdays.export.sourceSystem")}: PawM Clinic OS. ${t("workdays.export.generatedAt")}: ${generatedAt}.`,
      },
    ],
  };

  return [executive, sales, appointments, payments, staffAndActivity, cashControl, notes];
}

function allDaysReportSections(
  days: WorkDayExportRow[],
  currency: string,
  clinicName: string,
  t: Translate,
  tOr: TranslateOr,
  lang: Lang,
): ExportSheet[] {
  const generatedAt = stamp(new Date().toISOString(), lang);
  const ordered = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const allOrders = ordered.flatMap((day) => day.orders);
  const allBookings = ordered.flatMap((day) => day.bookings);
  const allPayments = ordered.flatMap((day) => day.payments);
  const activeOrders = allOrders.filter((order) => order.status !== "cancelled");
  const totalRevenue = sum(ordered.map((day) => day.revenue));
  const totalPayments = sum(ordered.map((day) => day.paymentsTotal));
  const totalBookings = allBookings.length;
  const totalOrders = activeOrders.length;
  const totalPaymentRecords = allPayments.length;
  const avgDaily = ordered.length ? round2(totalRevenue / ordered.length) : 0;
  const aov = totalOrders ? round2(totalRevenue / totalOrders) : 0;
  const collectionRate = ratio(totalPayments, totalRevenue);
  const paidOrders = activeOrders.filter((order) => order.paymentStatus === "paid").length;

  const commonMeta: [string, string][] = [
    [t("workdays.export.clinic"), clinicName || "—"],
    [
      t("workdays.export.period"),
      ordered.length
        ? `${ordered[0]?.date ?? "—"} → ${ordered[ordered.length - 1]?.date ?? "—"}`
        : "—",
    ],
    [t("workdays.export.daysCount"), String(ordered.length)],
    [t("workdays.export.generatedAt"), generatedAt],
    [t("workdays.export.sourceSystem"), "PawM Clinic OS"],
  ];

  const executive: ExportSheet = {
    name: `01 ${t("workdays.export.executive")}`,
    tabColor: "123A63",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.export.titleAll"),
        subtitle: `${clinicName} · ${ordered.length} ${t("workdays.export.daysCount")}`,
      },
      { type: "meta", rows: commonMeta },
      {
        type: "kpis",
        items: [
          {
            label: t("workdays.export.grossSales"),
            value: totalRevenue,
            note: currency,
            tone: "good",
          },
          {
            label: t("workdays.paymentsReceived"),
            value: totalPayments,
            note: `${totalPaymentRecords} ${t("workdays.payments")}`,
          },
          {
            label: t("workdays.export.avgDaily"),
            value: avgDaily,
            note: t("workdays.export.daysCount"),
          },
          {
            label: t("workdays.export.collectionRate"),
            value: collectionRate,
            note: `${t("workdays.export.aov")}: ${formatMoney(aov, currency)}`,
            tone: collectionRate >= 0.95 ? "good" : "warn",
          },
        ],
      },
      tableBlock(
        "all-key-results",
        t("workdays.export.summary"),
        [
          col(t("workdays.export.item"), "text", 240),
          col(t("workdays.count"), "number", 120),
          col(t("workdays.export.revenueShare"), "percent", 150),
          col(t("workdays.export.note"), "text", 300),
        ],
        [
          [t("workdays.export.daysCount"), ordered.length, null, ""],
          [t("workdays.appointments"), totalBookings, null, ""],
          [
            t("workdays.orders"),
            allOrders.length,
            null,
            `${totalOrders} ${t("workdays.export.activeOrders")}`,
          ],
          [
            t("workdays.export.paidOrders"),
            paidOrders,
            ratio(paidOrders, totalOrders),
            t("workdays.orders"),
          ],
          [
            t("workdays.payments"),
            totalPaymentRecords,
            null,
            `${t("pay.paid")} ${t("workdays.payments")}`,
          ],
        ],
      ),
      {
        type: "note",
        text: `${t("workdays.export.methodology")}: ${t("workdays.export.grossSales")} = ${t("workdays.orders")} − ${t("dash.cancelled")}; ${t("workdays.paymentsReceived")} = ${t("pay.paid")} ${t("workdays.payments")}.`,
      },
    ],
  };

  const daily: ExportSheet = {
    name: `02 ${t("workdays.export.dailyTrend")}`,
    tabColor: "4A72A0",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.export.dailyTrend"),
        subtitle: t("workdays.export.titleAll"),
      },
      tableBlock(
        "all-daily-performance",
        t("workdays.export.dailyTrend"),
        [
          col(t("dash.date"), "date", 130),
          col(t("workdays.revenue"), "money", 140),
          col(t("workdays.paymentsReceived"), "money", 150),
          col(t("workdays.export.collectionRate"), "percent", 140),
          col(t("workdays.appointments"), "number", 120),
          col(t("workdays.orders"), "number", 110),
          col(t("workdays.payments"), "number", 110),
          col(t("workdays.export.aov"), "money", 140),
        ],
        ordered.map((day) => {
          const active = day.orders.filter((order) => order.status !== "cancelled").length;
          return [
            day.date,
            day.revenue,
            day.paymentsTotal,
            ratio(day.paymentsTotal, day.revenue),
            day.bookings.length,
            day.orders.length,
            day.payments.length,
            active ? round2(day.revenue / active) : 0,
          ];
        }),
        undefined,
        [
          t("workdays.export.totals"),
          totalRevenue,
          totalPayments,
          collectionRate,
          totalBookings,
          totalOrders,
          totalPaymentRecords,
          aov,
        ],
      ),
    ],
  };

  const weekdayGroups = ordered.map((day) => {
    const date = new Date(`${day.date}T00:00:00`);
    const label = Number.isNaN(date.getTime())
      ? "—"
      : date.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", { weekday: "long" });
    const weekday = Number.isNaN(date.getTime()) ? -1 : date.getDay();
    return { label, weekday, day };
  });
  const weekdayRows = groupRows(weekdayGroups, (row) => row.label)
    .map(({ key, items }) => {
      const revenue = sum(items.map((row) => row.day.revenue));
      return {
        key,
        weekday: Math.min(...items.map((row) => row.weekday)),
        count: items.length,
        revenue,
        avg: items.length ? round2(revenue / items.length) : 0,
        share: ratio(revenue, totalRevenue),
        orders: items.reduce((total, row) => total + row.day.orders.length, 0),
        bookings: items.reduce((total, row) => total + row.day.bookings.length, 0),
      };
    })
    .sort((a, b) => a.weekday - b.weekday);
  daily.blocks.push(
    tableBlock(
      "all-weekday-pattern",
      t("workdays.export.weekdayPattern"),
      [
        col(t("dash.date"), "status", 150),
        col(t("workdays.export.daysCount"), "number", 110),
        col(t("workdays.revenue"), "money", 140),
        col(t("workdays.export.avgDaily"), "money", 140),
        col(t("workdays.export.revenueShare"), "percent", 140),
        col(t("workdays.orders"), "number", 110),
        col(t("workdays.appointments"), "number", 120),
      ],
      weekdayRows.map((row) => [
        row.key,
        row.count,
        row.revenue,
        row.avg,
        row.share,
        row.orders,
        row.bookings,
      ]),
      undefined,
      [
        t("workdays.export.totals"),
        ordered.length,
        totalRevenue,
        avgDaily,
        1,
        totalOrders,
        totalBookings,
      ],
    ),
  );

  const channelGroups = groupRows(activeOrders, (order) => order.source ?? "store").map(
    ({ key, items }) => {
      const revenue = sum(items.map((order) => order.total));
      return {
        key,
        count: items.length,
        revenue,
        share: ratio(revenue, totalRevenue),
        paid: items.filter((order) => order.paymentStatus === "paid").length,
      };
    },
  );
  const salesColumns = [
    col(t("dash.date"), "date", 120),
    col(t("workdays.export.transactionId"), "text", 130),
    col(t("workdays.export.customer"), "text", 180),
    col(t("workdays.export.phone"), "text", 140),
    col(t("workdays.export.source"), "status", 140),
    col(t("dash.status"), "status", 120),
    col(t("workdays.export.paymentStatus"), "status", 130),
    col(t("payments.method"), "status", 120),
    col(`${t("workdays.amount")} (${currency})`, "money", 130),
  ];
  const sales: ExportSheet = {
    name: `03 ${t("workdays.sales")}`,
    tabColor: "6B8FB4",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.sales"),
        subtitle: t("workdays.export.titleAll"),
      },
      tableBlock(
        "all-sales-ledger",
        t("workdays.export.ledger"),
        salesColumns,
        ordered.flatMap((day) =>
          day.orders.map((order) => [
            day.date,
            order.id,
            order.customerName || "—",
            order.phone || "—",
            sourceLabel(order.source, t, tOr),
            statusLabel(order.status, t, tOr),
            paymentStatusLabel(order.paymentStatus, t),
            methodLabel(order.paymentMethod, tOr),
            order.total,
          ]),
        ),
        undefined,
        [t("workdays.export.totals"), "", "", "", "", "", "", "", totalRevenue],
      ),
      tableBlock(
        "all-channel-mix",
        t("workdays.export.source"),
        [
          col(t("workdays.export.source"), "status", 160),
          col(t("workdays.count"), "number", 110),
          col(t("workdays.revenue"), "money", 150),
          col(t("workdays.export.revenueShare"), "percent", 140),
          col(t("workdays.export.paidOrders"), "number", 130),
          col(t("workdays.export.openOrders"), "number", 130),
        ],
        channelGroups.map((group) => [
          sourceLabel(group.key, t, tOr),
          group.count,
          group.revenue,
          group.share,
          group.paid,
          group.count - group.paid,
        ]),
        undefined,
        [
          t("workdays.export.totals"),
          totalOrders,
          totalRevenue,
          1,
          paidOrders,
          totalOrders - paidOrders,
        ],
      ),
    ],
  };

  const bookingStatusGroups = groupRows(allBookings, (booking) => booking.status ?? "");
  const appointments: ExportSheet = {
    name: `04 ${t("workdays.appointments")}`,
    tabColor: "3F8C7A",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.appointments"),
        subtitle: t("workdays.export.titleAll"),
      },
      tableBlock(
        "all-appointments-ledger",
        t("workdays.export.ledger"),
        [
          col(t("dash.date"), "date", 120),
          col(t("workdays.export.transactionId"), "text", 130),
          col(t("workdays.export.time"), "text", 90),
          col(t("workdays.export.customer"), "text", 180),
          col(t("workdays.export.phone"), "text", 140),
          col(t("workdays.export.pet"), "text", 140),
          col(t("dash.status"), "status", 120),
        ],
        ordered.flatMap((day) =>
          day.bookings.map((booking) => [
            day.date,
            booking.id,
            booking.time,
            booking.ownerName || "—",
            booking.phone || "—",
            booking.petName || "—",
            statusLabel(booking.status, t, tOr),
          ]),
        ),
        undefined,
        [t("workdays.export.totals"), "", "", "", "", "", totalBookings],
      ),
      tableBlock(
        "all-appointment-status",
        t("workdays.export.statusExposure"),
        [
          col(t("dash.status"), "status", 200),
          col(t("workdays.count"), "number", 120),
          col(t("workdays.export.revenueShare"), "percent", 150),
        ],
        bookingStatusGroups.map(({ key, items }) => [
          statusLabel(key, t, tOr),
          items.length,
          ratio(items.length, totalBookings),
        ]),
        undefined,
        [t("workdays.export.totals"), totalBookings, 1],
      ),
    ],
  };

  const methodGroups = groupRows(allPayments, (payment) => payment.method ?? "").map(
    ({ key, items }) => ({
      key,
      count: items.length,
      amount: sum(items.map((payment) => payment.amount)),
    }),
  );
  const kindGroups = groupRows(allPayments, (payment) => payment.kind ?? "").map(
    ({ key, items }) => ({
      key,
      count: items.length,
      amount: sum(items.map((payment) => payment.amount)),
    }),
  );
  const paymentsSheet: ExportSheet = {
    name: `05 ${t("workdays.payments")}`,
    tabColor: "C08A3E",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.payments"),
        subtitle: t("workdays.export.titleAll"),
      },
      tableBlock(
        "all-payments-ledger",
        t("workdays.export.ledger"),
        [
          col(t("dash.date"), "date", 120),
          col(t("workdays.export.transactionId"), "text", 130),
          col(t("payments.title"), "text", 200),
          col(t("workdays.category"), "status", 140),
          col(t("payments.method"), "status", 130),
          col(`${t("workdays.amount")} (${currency})`, "money", 140),
          col(t("payments.status"), "status", 130),
        ],
        ordered.flatMap((day) =>
          day.payments.map((payment) => [
            day.date,
            payment.id,
            payment.title,
            kindLabel(payment.kind, tOr),
            methodLabel(payment.method, tOr),
            payment.amount,
            paymentStatusLabel(payment.status, t),
          ]),
        ),
        undefined,
        [
          t("workdays.export.totals"),
          "",
          "",
          "",
          "",
          sum(allPayments.map((payment) => payment.amount)),
          "",
        ],
      ),
      tableBlock(
        "all-method-mix",
        t("workdays.export.methodMix"),
        [
          col(t("payments.method"), "status", 180),
          col(t("workdays.count"), "number", 120),
          col(`${t("workdays.amount")} (${currency})`, "money", 150),
          col(t("workdays.export.revenueShare"), "percent", 150),
        ],
        methodGroups.map((group) => [
          methodLabel(group.key, tOr),
          group.count,
          group.amount,
          ratio(group.amount, sum(allPayments.map((payment) => payment.amount))),
        ]),
      ),
      tableBlock(
        "all-kind-mix",
        t("workdays.export.kindMix"),
        [
          col(t("workdays.category"), "status", 180),
          col(t("workdays.count"), "number", 120),
          col(`${t("workdays.amount")} (${currency})`, "money", 150),
        ],
        kindGroups.map((group) => [kindLabel(group.key, tOr), group.count, group.amount]),
      ),
    ],
  };

  const notes: ExportSheet = {
    name: `06 ${t("workdays.export.notes")}`,
    tabColor: "7F8C8D",
    freezeRows: 1,
    blocks: [
      {
        type: "heading",
        title: t("workdays.export.notes"),
        subtitle: t("workdays.export.methodology"),
      },
      { type: "meta", rows: commonMeta },
      tableBlock(
        "all-definitions",
        t("workdays.export.methodology"),
        [col(t("workdays.export.item"), "text", 240), col(t("workdays.export.basis"), "text", 680)],
        [
          [t("workdays.export.grossSales"), `${t("workdays.orders")} − ${t("dash.cancelled")}`],
          [t("workdays.paymentsReceived"), `${t("pay.paid")} ${t("workdays.payments")}`],
          [
            t("workdays.export.collectionRate"),
            `${t("workdays.paymentsReceived")} ÷ ${t("workdays.export.grossSales")}`,
          ],
          [
            t("workdays.export.aov"),
            `${t("workdays.export.grossSales")} ÷ ${t("workdays.orders")}`,
          ],
          [t("workdays.export.scope"), t("workdays.export.attribution")],
        ],
      ),
      {
        type: "note",
        text: `${t("workdays.export.sourceSystem")}: PawM Clinic OS. ${t("workdays.export.generatedAt")}: ${generatedAt}.`,
      },
    ],
  };

  return [executive, daily, sales, appointments, paymentsSheet, notes];
}

function StaffShiftCard({
  member,
  currency,
  lang,
  showLogs,
}: {
  member: WorkDayStaff;
  currency: string;
  lang: Lang;
  showLogs: boolean;
}) {
  const { t, tOr } = useI18n();
  const logs = useGrid(member.logs ?? [], "", [], 10);

  return (
    <Card data-testid={`workday-staff-${member.id}`}>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-2 text-sm">
          <Users className="size-4 text-primary" />
          {member.employee?.fullName || t("workdays.noStaff")}
          <Badge variant="outline" className="text-muted-foreground">
            {tOr(`staff.role.${member.employee?.role}`, member.employee?.role ?? "")}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
          <span>
            {member.lastCheckOut
              ? t("workdays.sessionRange", {
                  from: clock(member.firstCheckIn ?? member.startedAt, lang),
                  to: clock(member.lastCheckOut, lang),
                })
              : t("workdays.sessionOpen")}
          </span>
          <span>
            {t("workdays.shifts")}: <b className="text-foreground">{member.shiftCount ?? 1}</b>
          </span>
          <span>
            {t("workdays.hours")}: <b className="text-foreground">{member.hours.toFixed(2)}</b>
          </span>
          <span>
            {t("workdays.ordersHandled")}: <b className="text-foreground">{member.ordersCount}</b>
          </span>
          <span>
            {t("workdays.revenue")}:{" "}
            <b className="text-foreground">{formatMoney(member.revenue, currency)}</b>
          </span>
          <span>
            {t("workdays.myCash")}:{" "}
            <b className="text-foreground">{formatMoney(member.cashCollected ?? 0, currency)}</b>
          </span>
          <span>
            {t("workdays.actionsDone")}: <b className="text-foreground">{member.activityCount}</b>
          </span>
        </div>
        {showLogs && logs.total > 0 && (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-44">{t("logs.time")}</TableHead>
                  <TableHead className="w-52">{t("logs.action")}</TableHead>
                  <TableHead>{t("logs.detail")}</TableHead>
                  <TableHead className="w-20 text-end">{t("workdays.count")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.slice.map((entry) => (
                  <TableRow key={entry.id} data-testid={`workday-staff-log-${entry.id}`}>
                    <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                      {formatTime(entry.createdAt, lang)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className="border-transparent bg-muted text-foreground"
                      >
                        {tOr(`logs.action.${entry.action}`, entry.action)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{entry.detail}</TableCell>
                    <TableCell className="text-end text-xs font-semibold">
                      {t("workdays.timesRepeated", { n: String(entry.count) })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <PaginationBar
              total={logs.total}
              page={logs.page}
              pageSize={logs.pageSize}
              pageCount={logs.pageCount}
              onPage={logs.setPage}
              onPageSize={logs.setPageSize}
              testId={`workday-staff-${member.id}-logs`}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function FinanceCard({ finance, currency }: { finance: WorkDayFinance; currency: string }) {
  const { t, tOr } = useI18n();
  const items = useGrid(finance.items, "", [], 10);

  const methodLabel = (method: string) => tOr(`checkout.method.${method}.short`, method);

  return (
    <Card data-testid="workday-finance">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Wallet className="size-4 text-primary" /> {t("workdays.finance")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {finance.byMethod.map((row) => (
            <div
              key={row.method}
              className="rounded-xl border border-border p-4"
              data-testid={`workday-finance-${row.method}`}
            >
              <p className="text-xs text-muted-foreground">{methodLabel(row.method)}</p>
              <p className="mt-1 text-lg font-bold">{formatMoney(row.collected, currency)}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {t("workdays.pending")}: {formatMoney(row.pending, currency)}
              </p>
              <p className="text-xs text-muted-foreground">
                {t("workdays.refunded")}: {formatMoney(row.refunded, currency)}
              </p>
            </div>
          ))}
          <div className="rounded-xl border border-border p-4" data-testid="workday-finance-drawer">
            <p className="text-xs text-muted-foreground">{t("workdays.cashDrawer")}</p>
            <p className="mt-1 text-lg font-bold">
              {formatMoney(finance.cashDrawer.counted ?? finance.cashDrawer.expected, currency)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("workdays.expected")}: {formatMoney(finance.cashDrawer.expected, currency)}
            </p>
            <p className="text-xs text-muted-foreground">
              {t("workdays.variance")}:{" "}
              {finance.cashDrawer.variance === null
                ? "—"
                : formatMoney(finance.cashDrawer.variance, currency)}
            </p>
            <p className="text-xs text-muted-foreground">
              {t("workdays.opening")}: {formatMoney(finance.openingAmount, currency)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4 text-sm">
          <span>
            <span className="block text-xs text-muted-foreground">{t("workdays.sales")}</span>
            <b>{formatMoney(finance.totals.sales, currency)}</b>
          </span>
          <span>
            <span className="block text-xs text-muted-foreground">{t("workdays.orders")}</span>
            <b>{formatMoney(finance.totals.orders, currency)}</b>
          </span>
          <span>
            <span className="block text-xs text-muted-foreground">
              {t("workdays.productLines")}
            </span>
            <b>{formatMoney(finance.totals.products, currency)}</b>
          </span>
          <span>
            <span className="block text-xs text-muted-foreground">{t("workdays.payments")}</span>
            <b>{formatMoney(finance.totals.payments, currency)}</b>
          </span>
          <span>
            <span className="block text-xs text-muted-foreground">{t("workdays.pending")}</span>
            <b>{formatMoney(finance.totals.pending, currency)}</b>
          </span>
          <span>
            <span className="block text-xs text-muted-foreground">{t("workdays.refunded")}</span>
            <b>{formatMoney(finance.totals.refunded, currency)}</b>
          </span>
        </div>

        {finance.byKind.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {finance.byKind.map((row) => (
              <Badge key={row.kind} variant="outline" className="text-muted-foreground">
                {tOr(`payments.kind.${row.kind}`, row.kind)}: {row.count} ·{" "}
                {formatMoney(row.collected, currency)}
              </Badge>
            ))}
          </div>
        )}

        {finance.items.length > 0 && (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("workdays.category")}</TableHead>
                  <TableHead>{t("dash.name")}</TableHead>
                  <TableHead className="text-end">{t("workdays.count")}</TableHead>
                  <TableHead className="text-end">{t("workdays.amount")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.slice.map((item) => (
                  <TableRow key={`${item.kind}:${item.label}`} data-testid="workday-finance-item">
                    <TableCell>{tOr(`payments.item.${item.kind}`, item.kind)}</TableCell>
                    <TableCell>{item.label}</TableCell>
                    <TableCell className="text-end">{item.count}</TableCell>
                    <TableCell className="text-end font-semibold">
                      {formatMoney(item.amount, currency)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <PaginationBar
              total={items.total}
              page={items.page}
              pageSize={items.pageSize}
              pageCount={items.pageCount}
              onPage={items.setPage}
              onPageSize={items.setPageSize}
              testId="workday-finance-items"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function StaffSummaryCard({
  workDay,
  currency,
  lang,
}: {
  workDay: WorkDayDetail;
  currency: string;
  lang: Lang;
}) {
  const { t } = useI18n();
  const member = workDay.staff?.[0];
  const cash = workDay.finance?.byMethod.find((row) => row.method === "cash")?.collected ?? 0;
  const cells = [
    { label: t("workdays.hours"), value: (member?.hours ?? 0).toFixed(2) },
    { label: t("workdays.firstCheckIn"), value: clock(member?.firstCheckIn, lang) },
    { label: t("workdays.lastCheckOut"), value: clock(member?.lastCheckOut, lang) },
    { label: t("workdays.shifts"), value: String(member?.shiftCount ?? 0) },
    { label: t("workdays.myCash"), value: formatMoney(cash, currency) },
    { label: t("workdays.ordersHandled"), value: String(workDay.orders.length) },
    {
      label: t("workdays.myProducts"),
      value: formatMoney(workDay.finance?.totals.products ?? 0, currency),
    },
    {
      label: t("workdays.revenue"),
      value: formatMoney(workDay.finance?.totals.sales ?? 0, currency),
    },
  ];

  return (
    <Card data-testid="workday-my-summary">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Clock3 className="size-4 text-primary" /> {t("workdays.myDay")}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cells.map((cell) => (
          <div key={cell.label} className="rounded-xl border border-border p-3">
            <p className="text-xs text-muted-foreground">{cell.label}</p>
            <p className="mt-1 text-sm font-bold">{cell.value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function StaffProductsCard({ finance, currency }: { finance: WorkDayFinance; currency: string }) {
  const { t, tOr } = useI18n();
  const items = useGrid(finance.items, "", [], 10);
  if (items.total === 0) return null;

  return (
    <Card data-testid="workday-my-products">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Package className="size-4 text-primary" /> {t("workdays.myProducts")}
        </CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("workdays.category")}</TableHead>
              <TableHead>{t("dash.name")}</TableHead>
              <TableHead className="text-end">{t("workdays.count")}</TableHead>
              <TableHead className="text-end">{t("workdays.amount")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.slice.map((item) => (
              <TableRow key={`${item.kind}:${item.label}`} data-testid="workday-my-product">
                <TableCell>{tOr(`payments.item.${item.kind}`, item.kind)}</TableCell>
                <TableCell>{item.label}</TableCell>
                <TableCell className="text-end">{item.count}</TableCell>
                <TableCell className="text-end font-semibold">
                  {formatMoney(item.amount, currency)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <PaginationBar
          total={items.total}
          page={items.page}
          pageSize={items.pageSize}
          pageCount={items.pageCount}
          onPage={items.setPage}
          onPageSize={items.setPageSize}
          testId="workday-my-products"
        />
      </CardContent>
    </Card>
  );
}

function WithdrawalCard({
  date,
  canReview,
  data,
  loading,
  onChanged,
}: {
  date: string;
  canReview: boolean;
  data: CashWithdrawalDay | null;
  loading: boolean;
  onChanged: () => Promise<void>;
}) {
  const { t, lang } = useI18n();
  const { settings } = useClinicStore();
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const rows = useGrid(data?.withdrawals ?? [], "", [], 10);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0 || note.trim().length < 3) return;
    setBusy("submit");
    try {
      await requestCashWithdrawal(date, { amount: value, note });
      toast.success(t("withdraw.requested"));
      setAmount("");
      setNote("");
      await onChanged();
    } catch (err) {
      toast.error(localizedApiErrorMessage(err, t, t("withdraw.failed")));
    } finally {
      setBusy(null);
    }
  };

  const decide = async (id: string, mode: "approve" | "reject", reason: string) => {
    setBusy(id);
    try {
      if (mode === "approve") {
        await approveCashWithdrawal(id, { note: reason });
        toast.success(t("withdraw.approved"));
      } else {
        await rejectCashWithdrawal(id, { reason });
        toast.success(t("withdraw.rejected"));
      }
      await onChanged();
    } catch (err) {
      toast.error(localizedApiErrorMessage(err, t, t("withdraw.failed")));
    } finally {
      setBusy(null);
    }
  };

  return (
    <Card data-testid="withdrawal-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Wallet className="size-4 text-primary" /> {t("withdraw.title")}
        </CardTitle>
        <p className="text-xs text-muted-foreground">{t("withdraw.desc")}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="rounded-lg border border-primary/20 bg-primary-tint px-3 py-2 text-xs">
          {t("withdraw.available")}: <b>{formatMoney(data?.available ?? 0, settings.currency)}</b>
        </p>

        {!canReview && (
          <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[150px_1fr_auto] sm:items-end">
            <label className="space-y-1 text-xs">
              <span className="text-muted-foreground">{t("withdraw.amount")}</span>
              <input
                type="number"
                min="0.01"
                step="0.01"
                required
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                data-testid="withdrawal-amount"
                className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="text-muted-foreground">{t("withdraw.note")}</span>
              <input
                type="text"
                minLength={3}
                maxLength={500}
                required
                value={note}
                onChange={(event) => setNote(event.target.value)}
                data-testid="withdrawal-note"
                className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
              />
            </label>
            <Button
              type="submit"
              size="sm"
              disabled={busy === "submit"}
              data-testid="withdrawal-submit"
            >
              <Send className="size-3.5" /> {t("withdraw.submit")}
            </Button>
          </form>
        )}

        {loading ? (
          <p className="py-4 text-sm text-muted-foreground">{t("dash.loading")}</p>
        ) : rows.total === 0 ? (
          <p className="py-4 text-sm text-muted-foreground">{t("withdraw.empty")}</p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("dash.date")}</TableHead>
                  <TableHead>{t("withdraw.requester")}</TableHead>
                  <TableHead>{t("withdraw.note")}</TableHead>
                  <TableHead className="text-end">{t("withdraw.amount")}</TableHead>
                  <TableHead>{t("verif.status")}</TableHead>
                  {canReview && <TableHead className="text-end">{t("dash.actions")}</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.slice.map((row) => {
                  const reason = reviewNotes[row.id] ?? "";
                  return (
                    <TableRow key={row.id} data-testid={`withdrawal-row-${row.id}`}>
                      <TableCell className="whitespace-nowrap text-xs">
                        {formatTime(row.createdAt, lang)}
                      </TableCell>
                      <TableCell className="text-sm font-medium">
                        {row.employeeName || row.requesterUsername}
                      </TableCell>
                      <TableCell className="max-w-[260px] text-sm text-muted-foreground">
                        {row.note}
                        {row.reviewNote && (
                          <span className="mt-0.5 block text-xs">{row.reviewNote}</span>
                        )}
                      </TableCell>
                      <TableCell className="text-end font-bold">
                        {formatMoney(row.amount, settings.currency)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-muted-foreground">
                          {t(`withdraw.status.${row.status}`)}
                        </Badge>
                      </TableCell>
                      {canReview && (
                        <TableCell>
                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            {row.status === "pending" ? (
                              <>
                                <input
                                  type="text"
                                  maxLength={500}
                                  value={reason}
                                  onChange={(event) =>
                                    setReviewNotes((prev) => ({
                                      ...prev,
                                      [row.id]: event.target.value,
                                    }))
                                  }
                                  placeholder={t("withdraw.reviewNote")}
                                  aria-label={t("withdraw.reviewNote")}
                                  data-testid={`withdrawal-review-note-${row.id}`}
                                  className="h-8 w-44 rounded-lg border border-input bg-background px-2 text-xs"
                                />
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-7 px-2 text-success hover:bg-success/10 hover:text-success"
                                  disabled={busy === row.id}
                                  data-testid={`withdrawal-approve-${row.id}`}
                                  onClick={() => decide(row.id, "approve", reason)}
                                >
                                  <CheckCircle2 className="size-3.5" /> {t("withdraw.approve")}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 px-2 text-destructive hover:text-destructive"
                                  disabled={busy === row.id || reason.trim().length < 3}
                                  data-testid={`withdrawal-reject-${row.id}`}
                                  onClick={() => decide(row.id, "reject", reason)}
                                >
                                  <XCircle className="size-3.5" /> {t("withdraw.reject")}
                                </Button>
                              </>
                            ) : (
                              <span className="text-xs text-muted-foreground">—</span>
                            )}
                          </div>
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <PaginationBar
              total={rows.total}
              page={rows.page}
              pageSize={rows.pageSize}
              pageCount={rows.pageCount}
              onPage={rows.setPage}
              onPageSize={rows.setPageSize}
              testId="withdrawals"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function OrdersCard({
  orders,
  currency,
  busy,
  onRestore,
}: {
  orders: Order[];
  currency: string;
  busy: boolean;
  onRestore: (id: string) => void;
}) {
  const { t } = useI18n();
  const grid = useGrid(orders, "", [], 10);
  if (orders.length === 0) return null;

  return (
    <Card data-testid="workday-sales">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Package className="size-4" /> {t("workdays.sales")}
          <Badge variant="outline" className="text-muted-foreground">
            {orders.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {grid.slice.map((order) => (
            <div
              key={order.id}
              data-testid={`workday-order-${order.id}`}
              className="rounded-xl border border-border p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">
                    {order.customerName}{" "}
                    <span className="font-mono text-[11px] font-normal text-muted-foreground">
                      {order.id}
                    </span>
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {order.items.map((item) => `${item.name} ×${item.qty}`).join(", ")}
                  </p>
                  <p className="mt-1 text-sm font-bold">{formatMoney(order.total, currency)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <PaymentMethodBadge method={order.paymentMethod} />
                  <PaymentStatusBadge status={order.paymentStatus} />
                  <StatusBadge status={order.status} />
                  {order.archived && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7"
                      disabled={busy}
                      onClick={() => onRestore(order.id)}
                    >
                      <ArchiveRestore className="size-3.5" /> {t("workdays.restore")}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <PaginationBar
          total={grid.total}
          page={grid.page}
          pageSize={grid.pageSize}
          pageCount={grid.pageCount}
          onPage={grid.setPage}
          onPageSize={grid.setPageSize}
          testId="workday-sales"
        />
      </CardContent>
    </Card>
  );
}

function WorkDayDetailView({
  workDay,
  currency,
  clinicName,
  busy,
  withdrawals,
  withdrawalsLoading,
  canReviewWithdrawals,
  onBack,
  onRestoreBooking,
  onRestoreOrder,
  onWithdrawalsChanged,
}: {
  workDay: WorkDayDetail;
  currency: string;
  clinicName: string;
  busy: boolean;
  withdrawals: CashWithdrawalDay | null;
  withdrawalsLoading: boolean;
  canReviewWithdrawals: boolean;
  onBack: () => void;
  onRestoreBooking: (id: string) => void;
  onRestoreOrder: (id: string) => void;
  onWithdrawalsChanged: () => Promise<void>;
}) {
  const { t, tOr, lang } = useI18n();
  const bookings = useGrid(workDay.bookings, "", [], 10);
  const payments = useGrid(workDay.payments, "", [], 10);
  const logs = useGrid(workDay.logs, "", [], 10);
  const isStaffView = workDay.view === "staff" && !canReviewWithdrawals;

  const hasAnything =
    workDay.bookings.length > 0 ||
    workDay.orders.length > 0 ||
    workDay.payments.length > 0 ||
    workDay.logs.length > 0 ||
    (workDay.staff?.length ?? 0) > 0 ||
    (withdrawals?.withdrawals.length ?? 0) > 0;

  const latest = workDay.sessions?.at(-1) ?? workDay.session;
  const sessionLine = latest
    ? latest.endedAt
      ? t("workdays.sessionRange", {
          from: clock(latest.startedAt, lang),
          to: clock(latest.endedAt, lang),
        })
      : t("workdays.sessionOpen")
    : t("workdays.noSession");

  const salesTotal = isStaffView
    ? (workDay.finance?.totals.sales ?? 0)
    : workDay.orders
        .filter((order) => order.status !== "cancelled")
        .reduce((sum, order) => sum + order.total, 0);
  const cashTotal = isStaffView
    ? (workDay.finance?.byMethod.find((row) => row.method === "cash")?.collected ?? 0)
    : workDay.payments
        .filter((payment) => payment.status === "paid")
        .reduce((sum, payment) => sum + payment.amount, 0);

  const reportTitle = `${t("workdays.export.titleDay")} — ${formatDayName(workDay.date, lang)}`;
  const sections = () =>
    dayReportSections(workDay, withdrawals, currency, clinicName, t, tOr, lang);
  const exportExcel = () => {
    try {
      downloadExcel(`${workDay.date}-workday.xls`, sections());
    } catch (err) {
      console.error(err);
      toast.error(t("dash.toast.error"));
    }
  };
  const exportPdf = () => {
    try {
      printReport(reportTitle, sections(), lang);
    } catch (err) {
      console.error(err);
      toast.error(t("dash.toast.error"));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-base font-bold">
            <FolderOpen className="size-4 text-primary" />
            {formatDayName(workDay.date, lang)}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{sessionLine}</p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span>
            <span className="block text-xs text-muted-foreground">{t("workdays.revenue")}</span>
            <span className="font-bold">{formatMoney(salesTotal, currency)}</span>
          </span>
          <span>
            <span className="block text-xs text-muted-foreground">
              {isStaffView ? t("workdays.myCash") : t("workdays.paymentsReceived")}
            </span>
            <span className="font-bold">{formatMoney(cashTotal, currency)}</span>
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={exportExcel}
            data-testid="workday-export-excel"
          >
            <FileSpreadsheet className="me-1 size-4" /> {t("workdays.export.excel")}
          </Button>
          <Button size="sm" variant="outline" onClick={exportPdf} data-testid="workday-export-pdf">
            <FileText className="me-1 size-4" /> {t("workdays.export.pdf")}
          </Button>
          <Button size="sm" variant="outline" onClick={onBack}>
            <ChevronLeft className="size-4 rtl:rotate-180" /> {t("workdays.back")}
          </Button>
        </div>
      </div>

      {!hasAnything && (
        <Card>
          <CardContent>
            <p className="py-6 text-sm text-muted-foreground">{t("workdays.noActivity")}</p>
          </CardContent>
        </Card>
      )}

      {isStaffView ? (
        <>
          {workDay.finance && (
            <StaffSummaryCard workDay={workDay} currency={currency} lang={lang} />
          )}
          {workDay.finance && <StaffProductsCard finance={workDay.finance} currency={currency} />}
        </>
      ) : (
        workDay.finance && <FinanceCard finance={workDay.finance} currency={currency} />
      )}

      <Card data-testid="workday-staff">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Clock3 className="size-4" /> {t("workdays.staff")}
            <Badge variant="outline" className="text-muted-foreground">
              {workDay.staff?.length ?? 0}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {(workDay.staff ?? []).length === 0 ? (
            <p className="py-4 text-sm text-muted-foreground">{t("workdays.noStaff")}</p>
          ) : (
            (workDay.staff ?? []).map((member) => (
              <StaffShiftCard
                key={member.id}
                member={member}
                currency={currency}
                lang={lang}
                showLogs={!isStaffView}
              />
            ))
          )}
        </CardContent>
      </Card>

      <OrdersCard
        orders={workDay.orders}
        currency={currency}
        busy={busy}
        onRestore={onRestoreOrder}
      />

      {!isStaffView && workDay.bookings.length > 0 && (
        <Card data-testid="workday-appointments">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarDays className="size-4" /> {t("workdays.appointments")}
              <Badge variant="outline" className="text-muted-foreground">
                {workDay.bookings.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {bookings.slice.map((entry) => (
                <div
                  key={entry.id}
                  data-testid={`workday-booking-${entry.id}`}
                  className="rounded-xl border border-border p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">
                        {entry.time} · {entry.ownerName}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {entry.petName} ({tOr(`animal.${entry.animalType}`, entry.animalType)}) —{" "}
                        {entry.doctorName}
                      </p>
                      {entry.symptoms && (
                        <p className="mt-1 text-xs text-muted-foreground">{entry.symptoms}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={entry.status} />
                      {entry.archived && (
                        <Badge variant="outline" className="border-transparent bg-muted">
                          {t("archive.title")}
                        </Badge>
                      )}
                      {entry.archived && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7"
                          disabled={busy}
                          onClick={() => onRestoreBooking(entry.id)}
                        >
                          <ArchiveRestore className="size-3.5" /> {t("workdays.restore")}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <PaginationBar
              total={bookings.total}
              page={bookings.page}
              pageSize={bookings.pageSize}
              pageCount={bookings.pageCount}
              onPage={bookings.setPage}
              onPageSize={bookings.setPageSize}
              testId="workday-appointments"
            />
          </CardContent>
        </Card>
      )}

      {!isStaffView && workDay.payments.length > 0 && (
        <Card data-testid="workday-payments">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Banknote className="size-4" /> {t("workdays.payments")}
              <Badge variant="outline" className="text-muted-foreground">
                {workDay.payments.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {payments.slice.map((payment) => (
                <div
                  key={payment.id}
                  data-testid={`workday-payment-${payment.id}`}
                  className="rounded-xl border border-border p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{payment.title}</p>
                      {payment.notes && (
                        <p className="mt-1 text-xs text-muted-foreground">{payment.notes}</p>
                      )}
                      {payment.items && payment.items.length > 0 && (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {payment.items.map((item) => item.label).join(", ")}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">
                        {formatMoney(payment.amount, currency)}
                      </span>
                      <PaymentMethodBadge method={payment.method} />
                      <PaymentStatusBadge status={payment.status} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <PaginationBar
              total={payments.total}
              page={payments.page}
              pageSize={payments.pageSize}
              pageCount={payments.pageCount}
              onPage={payments.setPage}
              onPageSize={payments.setPageSize}
              testId="workday-payments"
            />
          </CardContent>
        </Card>
      )}

      {!isStaffView && workDay.logs.length > 0 && (
        <Card data-testid="workday-activity">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <History className="size-4" /> {t("workdays.activity")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-44">{t("logs.time")}</TableHead>
                    <TableHead className="w-52">{t("logs.action")}</TableHead>
                    <TableHead>{t("logs.detail")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.slice.map((entry) => (
                    <TableRow key={entry.id} data-testid={`workday-log-${entry.id}`}>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatTime(entry.createdAt, lang)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className="border-transparent bg-muted text-foreground"
                        >
                          {tOr(`logs.action.${entry.action}`, entry.action)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {entry.detail}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <PaginationBar
                total={logs.total}
                page={logs.page}
                pageSize={logs.pageSize}
                pageCount={logs.pageCount}
                onPage={logs.setPage}
                onPageSize={logs.setPageSize}
                testId="workday-activity"
              />
            </div>
          </CardContent>
        </Card>
      )}

      <WithdrawalCard
        date={workDay.date}
        canReview={canReviewWithdrawals}
        data={withdrawals}
        loading={withdrawalsLoading}
        onChanged={onWithdrawalsChanged}
      />
    </div>
  );
}

function WorkDayFolders({
  workDays,
  currency,
  clinicName,
  onOpen,
}: {
  workDays: WorkDaySummary[];
  currency: string;
  clinicName: string;
  onOpen: (date: string) => void;
}) {
  const { t, tOr, lang } = useI18n();
  const grid = useGrid(workDays, "", [], 10);
  const [exporting, setExporting] = useState(false);

  const exportAll = async (format: "excel" | "pdf") => {
    setExporting(true);
    try {
      const days = await loadWorkDaysExport();
      const sections = allDaysReportSections(days, currency, clinicName, t, tOr, lang);
      if (format === "excel") {
        downloadExcel("all-workdays.xls", sections);
      } else {
        printReport(t("workdays.export.titleAll"), sections, lang);
      }
      toast.success(t("dash.toast.success"));
    } catch (err) {
      console.error(err);
      toast.error(t("dash.toast.error"));
    } finally {
      setExporting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <FolderOpen className="size-4" /> {t("dash.workdays")}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={exporting || workDays.length === 0}
              onClick={() => exportAll("excel")}
              data-testid="workdays-export-all-excel"
            >
              <FileSpreadsheet className="me-1 size-4" /> {t("workdays.export.excel")}
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={exporting || workDays.length === 0}
              onClick={() => exportAll("pdf")}
              data-testid="workdays-export-all-pdf"
            >
              <FileText className="me-1 size-4" /> {t("workdays.export.pdf")}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {workDays.length === 0 ? (
          <p className="py-6 text-sm text-muted-foreground">{t("workdays.noDays")}</p>
        ) : (
          <>
            <div className="space-y-3">
              {grid.slice.map((day) => (
                <button
                  key={day.date}
                  data-testid={`workday-folder-${day.date}`}
                  onClick={() => onOpen(day.date)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4 text-start transition-colors hover:bg-card/60"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                      <CalendarDays className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold">{formatDayName(day.date, lang)}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {day.session
                          ? day.session.endedAt
                            ? t("workdays.sessionRange", {
                                from: clock(day.session.startedAt, lang),
                                to: clock(day.session.endedAt, lang),
                              })
                            : t("workdays.sessionOpen")
                          : t("workdays.noSession")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-end">
                      <p className="text-sm font-semibold">{formatMoney(day.revenue, currency)}</p>
                      <p className="text-xs text-muted-foreground">
                        {dayCountsLine(t, day.bookings, day.orders, day.payments)}
                      </p>
                    </div>
                    <ChevronRight className="size-4 text-muted-foreground rtl:rotate-180" />
                  </div>
                </button>
              ))}
            </div>
            <PaginationBar
              total={grid.total}
              page={grid.page}
              pageSize={grid.pageSize}
              pageCount={grid.pageCount}
              onPage={grid.setPage}
              onPageSize={grid.setPageSize}
              testId="workday-folders"
            />
          </>
        )}
      </CardContent>
    </Card>
  );
}

export function WorkdaysPanel() {
  const { t } = useI18n();
  const { workDays, workDay, settings } = useClinicStore();
  const [openDay, setOpenDay] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [loadingDay, setLoadingDay] = useState(false);
  const [withdrawals, setWithdrawals] = useState<CashWithdrawalDay | null>(null);
  const [withdrawalsLoading, setWithdrawalsLoading] = useState(false);
  const canReviewWithdrawals = currentRole() === "admin";

  const loadWithdrawalsFor = async (date: string) => {
    setWithdrawalsLoading(true);
    try {
      setWithdrawals(await getCashWithdrawals(date));
    } catch {
      setWithdrawals(null);
    } finally {
      setWithdrawalsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    if (openDay) {
      setLoadingDay(true);
      Promise.all([loadWorkDay(openDay), loadWithdrawalsFor(openDay)])
        .catch(() => undefined)
        .finally(() => {
          if (active) setLoadingDay(false);
        });
    } else {
      loadWorkDays().catch(() => undefined);
    }
    return () => {
      active = false;
    };
  }, [openDay]);

  const reloadCurrentDay = async () => {
    if (!openDay) return;
    await Promise.all([loadWorkDay(openDay), loadWithdrawalsFor(openDay), refreshClinicData()]);
  };

  const restoreBooking = async (id: string) => {
    if (busy) return;
    setBusy(true);
    try {
      await archiveBooking(id, false);
      toast.success(t("dash.toast.restored"));
      await reloadCurrentDay();
    } catch {
      toast.error(t("dash.toast.error"));
    } finally {
      setBusy(false);
    }
  };

  const restoreOrder = async (id: string) => {
    if (busy) return;
    setBusy(true);
    try {
      await archiveOrder(id, false);
      toast.success(t("dash.toast.restored"));
      await reloadCurrentDay();
    } catch {
      toast.error(t("dash.toast.error"));
    } finally {
      setBusy(false);
    }
  };

  if (openDay) {
    if (loadingDay || !workDay || workDay.date !== openDay) {
      return (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FolderOpen className="size-4" /> {t("dash.workdays")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="py-6 text-center text-sm text-muted-foreground">{t("dash.loading")}</p>
          </CardContent>
        </Card>
      );
    }
    return (
      <WorkDayDetailView
        key={openDay}
        workDay={workDay}
        currency={settings.currency}
        clinicName={settings.name}
        busy={busy}
        withdrawals={withdrawals}
        withdrawalsLoading={withdrawalsLoading}
        canReviewWithdrawals={canReviewWithdrawals}
        onBack={() => {
          setOpenDay(null);
          setWithdrawals(null);
        }}
        onRestoreBooking={restoreBooking}
        onRestoreOrder={restoreOrder}
        onWithdrawalsChanged={loadWithdrawalsFor.bind(null, openDay)}
      />
    );
  }

  return (
    <WorkDayFolders
      workDays={workDays}
      currency={settings.currency}
      clinicName={settings.name}
      onOpen={(date) => setOpenDay(date)}
    />
  );
}
