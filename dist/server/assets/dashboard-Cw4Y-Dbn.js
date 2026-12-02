import { $ as setBookingStatus, A as createProduct, B as getClient, C as archiveOrder, E as createClient, Et as GlassPanel, F as deletePayment, G as loadWorkDay, I as deleteProduct, J as notifyClient, K as loadWorkDays, L as deleteRequest, M as deleteClient, N as deleteDoctor, O as createPayment, P as deleteOrder, Q as saveService, R as deleteReview, S as archiveBooking, U as loadAuditLogs, V as getWalkInClient, W as loadWalkInClients, Y as refreshClinicData, Z as saveDoctor, _ as formatDate, b as buttonVariants, c as Route, ct as updateSettings, d as StatusOrb, et as setClientSuspended, f as useTheme, it as syncGoogleReviews, k as createPaymentRequest, kt as PawMLogoSeal, lt as useClinicStore, nt as setReviewStatus, ot as updatePayment, p as LanguageToggle, q as loadWorkDaysExport, rt as settlePayment, st as updateProduct, tt as setOrderStatus, u as registerServiceWorker, y as Button, z as deleteService } from "./router-CmP1dGJZ.js";
import { t as Input } from "./input-C3YLtr5n.js";
import { D as cn, E as useI18n, d as changeCredentials, f as currentRole, g as logout, i as localizedApiErrorMessage, m as isAuthed, n as api, p as currentUsername, r as apiErrorMessage, t as ApiError } from "./api-CbnsmbxW.js";
import { a as SelectValue, c as DialogDescription, d as DialogTitle, i as SelectTrigger, l as DialogFooter, n as SelectContent, o as Dialog, r as SelectItem, s as DialogContent, t as Select, u as DialogHeader } from "./select-CqrTOBTp.js";
import { t as Textarea } from "./textarea-Bl4Ss3td.js";
import { t as Label } from "./label-CtLxZRrB.js";
import { a as CardHeader, n as CardContent, o as CardTitle, r as CardDescription, t as Card } from "./card-rmASL4uL.js";
import { t as Badge } from "./badge-D_ob2MDp.js";
import { a as PaymentStatusBadge, c as TabsContent, i as PaymentMethodBadge, l as TabsList, n as Field, o as StatusBadge, r as PaymentKindBadge, s as Tabs, t as StaffAuthGate, u as TabsTrigger } from "./StaffAuthGate-CMu-mLOI.js";
import { a as formatMoney, c as localTodayISO, i as formatDate$1, n as STATUS_OPTIONS, o as formatTime, r as clinicTodayISO, s as localISODate, t as Separator } from "./separator-Mdq0UeZh.js";
import { _ as rejectVerification, a as canMarkOrderCompleted, d as confirmCashReceived, f as getCashDrawer, g as isOrderPayment, h as isActionableVerification, i as canConfirmCashReceived, l as cashAmountMatches, m as getVerificationSubmissions, n as approveVerification, o as canRejectVerification, p as getVerificationEvidenceUrl, r as canApproveVerification, s as canSettlePayment, u as closeCashDrawer, x as varianceTone } from "./payment-verification-Dl4p0Sar.js";
import { t as ShiftBanner } from "./ShiftBanner-CDw6cB7Y.js";
import { c as listPrescriptions, d as saveBookingClinical, f as updatePrescription, l as listUpcomingPrescriptionFollowUps, n as createPrescription, o as getPets } from "./client-medical-rFwA8-RQ.js";
import { n as PrintCss, t as PrescriptionDocument } from "./PrescriptionDocument-Bjw5O8pM.js";
import { n as categoryKey, r as countByCategory, t as PRODUCT_CATEGORIES } from "./product-categories-CQtQycxr.js";
import * as React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";
import { Archive, ArchiveRestore, ArrowDown, ArrowLeft, ArrowUp, Ban, Banknote, Bell, BellRing, Calendar, CalendarCheck, CalendarClock, CalendarDays, Check, CheckCheck, CheckCircle2, ChevronLeft, ChevronRight, Circle, CircleDollarSign, ClipboardList, Clock3, Contact, Delete, DiamondPlus, DollarSign, Download, Edit, Eye, FileImage, FileSpreadsheet, FileText, FolderOpen, Globe2, HeartPulse, History, Landmark, LayoutDashboard, ListChecks, Loader2, LogOut, Mail, Menu, MessageSquareText, Minus, Moon, MoreHorizontal, Package, PanelLeftClose, PanelLeftOpen, PawPrint, Pencil, Phone, Plus, Printer, Radio, ReceiptText, RefreshCw, RotateCcw, ScanLine, ScrollText, Search, Send, Settings, Shield, ShieldAlert, ShieldCheck, ShoppingBag, Star, Stethoscope, Sun, Trash2, Undo2, UserCheck, UserPlus, UserX, Users, Wallet, X, XCircle } from "lucide-react";
import { cva } from "class-variance-authority";
import { toast } from "sonner";
import QRCode from "qrcode";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
// src/components/ui/table.tsx
var Table = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ jsx("table", {
		ref,
		className: cn("w-full caption-bottom text-sm", className),
		...props
	})
}));
Table.displayName = "Table";
var TableHeader = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("thead", {
	ref,
	className: cn("[&_tr]:border-b", className),
	...props
}));
TableHeader.displayName = "TableHeader";
var TableBody = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("tbody", {
	ref,
	className: cn("[&_tr:last-child]:border-0", className),
	...props
}));
TableBody.displayName = "TableBody";
var TableFooter = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("tfoot", {
	ref,
	className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
	...props
}));
TableFooter.displayName = "TableFooter";
var TableRow = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("tr", {
	ref,
	className: cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
	...props
}));
TableRow.displayName = "TableRow";
var TableHead = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("th", {
	ref,
	className: cn("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableHead.displayName = "TableHead";
var TableCell = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("td", {
	ref,
	className: cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableCell.displayName = "TableCell";
var TableCaption = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx("caption", {
	ref,
	className: cn("mt-4 text-sm text-muted-foreground", className),
	...props
}));
TableCaption.displayName = "TableCaption";
// src/components/ui/toggle-variants.ts
var toggleVariants = cva("inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium cursor-pointer transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-transparent",
			outline: "border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground"
		},
		size: {
			default: "h-9 px-2 min-w-9",
			sm: "h-8 px-1.5 min-w-8",
			lg: "h-10 px-2.5 min-w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
// src/components/ui/toggle-group.tsx
var ToggleGroupContext = React.createContext({
	size: "default",
	variant: "default"
});
var ToggleGroup = React.forwardRef(({ className, variant, size, children, ...props }, ref) => /* @__PURE__ */ jsx(ToggleGroupPrimitive.Root, {
	ref,
	className: cn("flex items-center justify-center gap-1", className),
	...props,
	children: /* @__PURE__ */ jsx(ToggleGroupContext.Provider, {
		value: {
			variant,
			size
		},
		children
	})
}));
ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;
var ToggleGroupItem = React.forwardRef(({ className, children, variant, size, ...props }, ref) => {
	const context = React.useContext(ToggleGroupContext);
	return /* @__PURE__ */ jsx(ToggleGroupPrimitive.Item, {
		ref,
		className: cn(toggleVariants({
			variant: context.variant || variant,
			size: context.size || size
		}), className),
		...props,
		children
	});
});
ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;
// src/components/dash-grid-hooks.ts
function useSortState(defaultKey, defaultDir = "asc") {
	const [sort, setSort] = useState({
		key: defaultKey,
		dir: defaultDir
	});
	const toggle = (key, descFirst = false) => setSort((s) => s.key !== key ? {
		key,
		dir: descFirst ? "desc" : "asc"
	} : {
		key,
		dir: s.dir === "asc" ? "desc" : "asc"
	});
	return {
		sort,
		toggle
	};
}
function sortedSlice(items, sort, comparators) {
	const cmp = comparators[sort.key];
	const sorted = cmp ? [...items].sort(cmp) : [...items];
	return sort.dir === "desc" ? sorted.reverse() : sorted;
}
/**
* Client-side grid state: filters by text across the given fields and pages
* the result. Reset the page whenever the dataset or filters change.
*/
function useGrid(items, searchText, searchFields = [], initialPageSize = 10) {
	const [page, setPage] = useState(1);
	const [pageSize, setPageSize] = useState(initialPageSize);
	const q = searchText.trim().toLowerCase();
	const fieldsKey = searchFields.join("\0");
	const filtered = useMemo(() => {
		if (!q || searchFields.length === 0) return items;
		return items.filter((item) => searchFields.some((f) => String(item[f] ?? "").toLowerCase().includes(q)));
	}, [
		items,
		q,
		fieldsKey
	]);
	const total = filtered.length;
	const pageCount = Math.max(1, Math.ceil(total / pageSize));
	useEffect(() => {
		if (page > pageCount) setPage(pageCount);
	}, [page, pageCount]);
	return {
		page,
		setPage,
		pageSize,
		setPageSize,
		pageCount,
		total,
		slice: useMemo(() => filtered.slice((page - 1) * pageSize, page * pageSize), [
			filtered,
			page,
			pageSize
		])
	};
}
// src/components/dash-grid.tsx
function SearchBox({ value, onChange, placeholder }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "relative w-full sm:max-w-xs",
		children: [/* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ jsx(Input, {
			value,
			onChange: (e) => onChange(e.target.value),
			placeholder,
			className: "ps-9",
			"aria-label": placeholder
		})]
	});
}
function SortChip({ label, active, dir, onToggle }) {
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		onClick: onToggle,
		className: cn("flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", active ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:text-foreground"),
		"aria-pressed": active,
		children: [label, active && (dir === "asc" ? /* @__PURE__ */ jsx(ArrowUp, { className: "size-3" }) : /* @__PURE__ */ jsx(ArrowDown, { className: "size-3" }))]
	});
}
function PaginationBar({ total, page, pageSize, pageCount, onPage, onPageSize, testId }) {
	const { t } = useI18n();
	const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
	const to = Math.min(page * pageSize, total);
	const pages = useMemo(() => {
		const set = /* @__PURE__ */ new Set([
			1,
			pageCount,
			page - 1,
			page,
			page + 1
		]);
		return Array.from(set).filter((p) => p >= 1 && p <= pageCount).sort((a, b) => a - b);
	}, [page, pageCount]);
	const pageBtn = "grid size-8 place-items-center rounded-lg border text-xs font-medium transition-colors disabled:opacity-40";
	return /* @__PURE__ */ jsxs("div", {
		"data-testid": testId ? `${testId}-pagination` : "pagination",
		className: "flex flex-wrap items-center justify-between gap-3 pt-4",
		children: [/* @__PURE__ */ jsx("p", {
			"data-testid": testId ? `${testId}-page-info` : "page-info",
			className: "text-xs text-muted-foreground",
			children: t("dash.pager.showing", {
				from: String(from),
				to: String(to),
				total: String(total)
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-1.5",
			children: [
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => onPage(page - 1),
					disabled: page <= 1,
					className: cn(pageBtn, "border-border bg-card text-muted-foreground hover:text-foreground"),
					"aria-label": t("dash.pager.prev"),
					children: /* @__PURE__ */ jsx(ChevronLeft, { className: "size-4 rtl:rotate-180" })
				}),
				pages.map((p) => /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => onPage(p),
					className: cn(pageBtn, p === page ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"),
					children: p
				}, p)),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => onPage(page + 1),
					disabled: page >= pageCount,
					className: cn(pageBtn, "border-border bg-card text-muted-foreground hover:text-foreground"),
					"aria-label": t("dash.pager.next"),
					children: /* @__PURE__ */ jsx(ChevronRight, { className: "size-4 rtl:rotate-180" })
				}),
				/* @__PURE__ */ jsx("select", {
					value: pageSize,
					onChange: (e) => {
						onPageSize(Number(e.target.value));
						onPage(1);
					},
					className: "ms-1 h-8 rounded-lg border border-input bg-background px-2 text-xs text-foreground",
					"aria-label": t("dash.pager.perPage"),
					children: [
						10,
						25,
						50
					].map((n) => /* @__PURE__ */ jsxs("option", {
						value: n,
						children: [
							n,
							" ",
							t("dash.pager.perPage")
						]
					}, n))
				})
			]
		})]
	});
}
// src/components/ui/alert-dialog.tsx
var AlertDialog = AlertDialogPrimitive.Root;
var AlertDialogPortal = AlertDialogPrimitive.Portal;
var AlertDialogOverlay = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(AlertDialogPrimitive.Overlay, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName;
var AlertDialogContent = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxs(AlertDialogPortal, { children: [/* @__PURE__ */ jsx(AlertDialogOverlay, {}), /* @__PURE__ */ jsx(AlertDialogPrimitive.Content, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ jsx("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ jsx("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(AlertDialogPrimitive.Title, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName;
var AlertDialogDescription = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(AlertDialogPrimitive.Description, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = AlertDialogPrimitive.Description.displayName;
var AlertDialogAction = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(AlertDialogPrimitive.Action, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName;
var AlertDialogCancel = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(AlertDialogPrimitive.Cancel, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName;
// src/components/dashboard/ConfirmActionDialog.tsx
/**
* Shared confirmation step for irreversible dashboard actions (delete,
* restore, permanent delete). Keeps the busy state inside the dialog so a
* double-click cannot fire the same mutation twice.
*/
function ConfirmActionDialog({ open, title, description, confirmLabel, busy = false, onConfirm, onClose }) {
	const { t } = useI18n();
	return /* @__PURE__ */ jsx(AlertDialog, {
		open,
		onOpenChange: (next) => !next && onClose(),
		children: /* @__PURE__ */ jsxs(AlertDialogContent, { children: [/* @__PURE__ */ jsxs(AlertDialogHeader, { children: [/* @__PURE__ */ jsx(AlertDialogTitle, { children: title }), description && /* @__PURE__ */ jsx(AlertDialogDescription, { children: description })] }), /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [/* @__PURE__ */ jsx(AlertDialogCancel, {
			disabled: busy,
			children: t("dash.cancel")
		}), /* @__PURE__ */ jsx(AlertDialogAction, {
			disabled: busy,
			className: cn(buttonVariants({ variant: "destructive" })),
			onClick: (event) => {
				event.preventDefault();
				onConfirm();
			},
			children: busy ? t("dash.saving") : confirmLabel ?? t("dash.delete")
		})] })] })
	});
}
// src/components/dashboard/PayrollPanel.tsx
function currentRange() {
	const now = /* @__PURE__ */ new Date();
	return {
		start: localISODate(new Date(now.getFullYear(), now.getMonth(), 1)),
		end: localISODate(now)
	};
}
var STATUS_STYLES = {
	calculated: "bg-muted text-muted-foreground",
	pending_approval: "bg-amber-500/15 text-amber-600",
	approved: "bg-success/15 text-success",
	paid: "bg-primary/15 text-primary",
	rejected: "bg-destructive/15 text-destructive line-through"
};
var REQUEST_STATUS_STYLES = {
	pending: "bg-amber-500/15 text-amber-600",
	approved: "bg-success/15 text-success",
	rejected: "bg-destructive/15 text-destructive"
};
function RecordFormDialog({ record, employees, onClose, onSaved }) {
	const { t } = useI18n();
	const isCreate = record === null;
	const [employeeId, setEmployeeId] = useState(record?.employee?.id ?? "");
	const [periodStart, setPeriodStart] = useState(record?.periodStart ?? localISODate(/* @__PURE__ */ new Date()));
	const [periodEnd, setPeriodEnd] = useState(record?.periodEnd ?? localISODate(/* @__PURE__ */ new Date()));
	const [basePay, setBasePay] = useState(String(record?.basePay ?? 0));
	const [commissionPay, setCommissionPay] = useState(String(record?.commissionPay ?? 0));
	const [totalBonuses, setTotalBonuses] = useState(String(record?.totalBonuses ?? 0));
	const [totalDeductions, setTotalDeductions] = useState(String(record?.totalDeductions ?? 0));
	const [notes, setNotes] = useState(record?.notes ?? "");
	const [saving, setSaving] = useState(false);
	const numeric = (raw, field) => {
		const value = Number.parseFloat(raw.trim());
		if (!raw.trim() || !Number.isFinite(value) || value < 0) throw new Error(t(field));
		return value;
	};
	const net = (Number.parseFloat(basePay) || 0) + (Number.parseFloat(commissionPay) || 0) + (Number.parseFloat(totalBonuses) || 0) - (Number.parseFloat(totalDeductions) || 0);
	const save = async () => {
		if (saving) return;
		if (isCreate && !employeeId) {
			toast.error(t("dash.selectEmployee"));
			return;
		}
		if (periodStart > periodEnd) {
			toast.error(t("dash.period"));
			return;
		}
		setSaving(true);
		try {
			const amounts = {
				basePay: numeric(basePay, "dash.basePay"),
				commissionPay: numeric(commissionPay, "dash.commission"),
				totalBonuses: numeric(totalBonuses, "dash.bonuses"),
				totalDeductions: numeric(totalDeductions, "dash.deductions"),
				notes: notes.trim()
			};
			if (isCreate) {
				await api.post("/api/payroll/records", {
					employeeId,
					periodStart,
					periodEnd,
					...amounts
				});
				toast.success(t("dash.toast.recordCreated"));
			} else {
				await api.patch(`/api/payroll/records/${record.id}`, amounts);
				toast.success(t("dash.toast.adjusted"));
			}
			onSaved();
			onClose();
		} catch (err) {
			toast.error(apiErrorMessage(err, t("dash.errorLoad")));
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: t(isCreate ? "dash.createRecordTitle" : "dash.editRecordTitle") }), /* @__PURE__ */ jsx(DialogDescription, { children: t(isCreate ? "dash.period" : "dash.editRecordHint") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						isCreate ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Field, {
							label: t("dash.selectEmployee"),
							children: /* @__PURE__ */ jsxs(Select, {
								value: employeeId,
								onValueChange: setEmployeeId,
								children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: t("dash.selectEmployee") }) }), /* @__PURE__ */ jsx(SelectContent, { children: employees.map((e) => /* @__PURE__ */ jsx(SelectItem, {
									value: e.id,
									children: e.fullName
								}, e.id)) })]
							})
						}), /* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: t("dash.period"),
								children: /* @__PURE__ */ jsx("input", {
									type: "date",
									value: periodStart,
									onChange: (e) => setPeriodStart(e.target.value),
									className: "rounded-lg border border-input bg-background px-3 py-2 text-sm"
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: t("dash.period"),
								children: /* @__PURE__ */ jsx("input", {
									type: "date",
									value: periodEnd,
									onChange: (e) => setPeriodEnd(e.target.value),
									className: "rounded-lg border border-input bg-background px-3 py-2 text-sm"
								})
							})]
						})] }) : /* @__PURE__ */ jsx("p", {
							className: "text-sm font-medium",
							children: record.employee?.fullName ?? "—"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [
								/* @__PURE__ */ jsx(Field, {
									label: t("dash.basePay"),
									children: /* @__PURE__ */ jsx(Input, {
										type: "number",
										min: "0",
										step: "0.01",
										value: basePay,
										onChange: (e) => setBasePay(e.target.value)
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: t("dash.commission"),
									children: /* @__PURE__ */ jsx(Input, {
										type: "number",
										min: "0",
										step: "0.01",
										value: commissionPay,
										onChange: (e) => setCommissionPay(e.target.value)
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: t("dash.bonuses"),
									children: /* @__PURE__ */ jsx(Input, {
										type: "number",
										min: "0",
										step: "0.01",
										value: totalBonuses,
										onChange: (e) => setTotalBonuses(e.target.value)
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									label: t("dash.deductions"),
									children: /* @__PURE__ */ jsx(Input, {
										type: "number",
										min: "0",
										step: "0.01",
										value: totalDeductions,
										onChange: (e) => setTotalDeductions(e.target.value)
									})
								})
							]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.notes"),
							children: /* @__PURE__ */ jsx(Textarea, {
								rows: 3,
								value: notes,
								onChange: (e) => setNotes(e.target.value)
							})
						}),
						/* @__PURE__ */ jsx(Stat, {
							label: t("dash.netPay"),
							value: `${t("dash.egp")}${net.toLocaleString()}`
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "outline",
					onClick: onClose,
					disabled: saving,
					children: t("payments.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: save,
					disabled: saving,
					children: saving ? t("payments.saving") : t("dash.submitAmount")
				})] })
			]
		})
	});
}
function BonusDeductionDialog({ record, isAdmin, onClose, onChanged }) {
	const { t } = useI18n();
	const [requests, setRequests] = useState([]);
	const [loading, setLoading] = useState(true);
	const [kind, setKind] = useState("bonus");
	const [amount, setAmount] = useState("");
	const [reason, setReason] = useState("");
	const [saving, setSaving] = useState(false);
	const fetchRequests = useCallback(async () => {
		setLoading(true);
		try {
			const res = await api.get(`/api/payroll/${record.id}/requests?limit=200`);
			setRequests(Array.isArray(res) ? res : res?.data ?? []);
		} catch (err) {
			console.error("Error fetching bonus/deduction requests:", err);
			setRequests([]);
		} finally {
			setLoading(false);
		}
	}, [record.id]);
	useEffect(() => {
		fetchRequests();
	}, [fetchRequests]);
	const submit = async () => {
		if (saving) return;
		const value = Number.parseFloat(amount);
		if (!Number.isFinite(value) || value <= 0 || !reason.trim()) {
			toast.error(t("dash.errorLoad"));
			return;
		}
		setSaving(true);
		try {
			const path = kind === "bonus" ? "bonus-request" : "deduction-request";
			await api.post(`/api/payroll/${record.id}/${path}`, {
				amount: value,
				reason: reason.trim()
			});
			toast.success(t("dash.toast.requestSent"));
			setAmount("");
			setReason("");
			await fetchRequests();
			onChanged();
		} catch (err) {
			console.error("Error creating request:", err);
			toast.error(t("dash.errorLoad"));
		} finally {
			setSaving(false);
		}
	};
	const review = async (requestId, status) => {
		if (saving) return;
		setSaving(true);
		try {
			await api.patch(`/api/payroll/requests/${requestId}`, { status });
			toast.success(t("dash.toast.requestReviewed"));
			await fetchRequests();
			onChanged();
		} catch (err) {
			console.error("Error reviewing request:", err);
			toast.error(t("dash.errorLoad"));
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: t("dash.bonusDeductions") }), /* @__PURE__ */ jsxs(DialogDescription, { children: [
					record.employee?.fullName,
					" · ",
					formatDate(record.periodStart),
					" –",
					" ",
					formatDate(record.periodEnd)
				] })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-border p-4",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "mb-3 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ jsxs(Button, {
									size: "sm",
									variant: kind === "bonus" ? "default" : "outline",
									className: "h-7",
									onClick: () => setKind("bonus"),
									children: [/* @__PURE__ */ jsx(DiamondPlus, { className: "mr-1.5 size-3.5" }), t("dash.requestBonus")]
								}), /* @__PURE__ */ jsxs(Button, {
									size: "sm",
									variant: kind === "deduction" ? "default" : "outline",
									className: "h-7",
									onClick: () => setKind("deduction"),
									children: [/* @__PURE__ */ jsx(Minus, { className: "mr-1.5 size-3.5" }), t("dash.requestDeduction")]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ jsx(Field, {
									label: t("dash.requestAmount"),
									children: /* @__PURE__ */ jsx(Input, {
										type: "number",
										min: "0",
										step: "0.01",
										value: amount,
										onChange: (e) => setAmount(e.target.value)
									})
								}), /* @__PURE__ */ jsx(Field, {
									label: t("dash.requestReason"),
									children: /* @__PURE__ */ jsx(Input, {
										value: reason,
										onChange: (e) => setReason(e.target.value),
										placeholder: t("dash.requestReasonPlaceholder")
									})
								})]
							}),
							/* @__PURE__ */ jsxs(Button, {
								type: "button",
								className: "mt-3",
								size: "sm",
								onClick: submit,
								disabled: saving,
								children: [/* @__PURE__ */ jsx(ListChecks, { className: "mr-1.5 size-3.5" }), saving ? t("dash.saving") : t("dash.submitRequest")]
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "space-y-2",
						children: [
							loading && /* @__PURE__ */ jsx("p", {
								className: "py-4 text-sm text-muted-foreground",
								children: t("dash.loading")
							}),
							!loading && requests.length === 0 && /* @__PURE__ */ jsx("p", {
								className: "py-4 text-sm text-muted-foreground",
								children: t("dash.requestsEmpty")
							}),
							requests.map((r) => /* @__PURE__ */ jsxs("div", {
								className: "rounded-xl border border-border p-3",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ jsx(Badge, {
												variant: "outline",
												className: cn("border-transparent", r.type === "bonus" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"),
												children: r.type === "bonus" ? t("dash.bonuses") : t("dash.deductions")
											}),
											/* @__PURE__ */ jsxs("span", {
												className: "text-sm font-bold",
												children: [t("dash.egp"), r.amount.toLocaleString()]
											}),
											/* @__PURE__ */ jsx("span", {
												className: "text-xs text-muted-foreground",
												children: r.reason
											})
										]
									}), /* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsx(Badge, {
											variant: "outline",
											className: cn("border-transparent", REQUEST_STATUS_STYLES[r.status]),
											children: t(`dash.requestStatus.${r.status}`)
										}), isAdmin && r.status === "pending" && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Button, {
											size: "sm",
											variant: "outline",
											className: "h-7 px-2",
											disabled: saving,
											onClick: () => review(r.id, "approved"),
											children: /* @__PURE__ */ jsx(Check, { className: "size-3.5 text-success" })
										}), /* @__PURE__ */ jsx(Button, {
											size: "sm",
											variant: "outline",
											className: "h-7 px-2",
											disabled: saving,
											onClick: () => review(r.id, "rejected"),
											children: /* @__PURE__ */ jsx(X, { className: "size-3.5 text-destructive" })
										})] })]
									})]
								}), /* @__PURE__ */ jsxs("p", {
									className: "mt-1 text-[11px] text-muted-foreground",
									children: [
										t("dash.requestedBy"),
										": ",
										r.requestedBy
									]
								})]
							}, r.id))
						]
					})]
				}),
				/* @__PURE__ */ jsx(DialogFooter, { children: /* @__PURE__ */ jsx(Button, {
					variant: "outline",
					onClick: onClose,
					children: t("payments.cancel")
				}) })
			]
		})
	});
}
function PayrollPanel() {
	const { t } = useI18n();
	const role = currentRole();
	const isAdmin = role === "admin";
	const initialRange = useMemo(currentRange, []);
	const [records, setRecords] = useState([]);
	const [totalCount, setTotalCount] = useState(0);
	const [employees, setEmployees] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);
	const [calculating, setCalculating] = useState(false);
	const [actingId, setActingId] = useState(null);
	const [query, setQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [range, setRange] = useState(initialRange);
	const [recordDialog, setRecordDialog] = useState(null);
	const [bonusDialog, setBonusDialog] = useState(null);
	const [deleting, setDeleting] = useState(null);
	const [expandedId, setExpandedId] = useState(null);
	const [pendingStatus, setPendingStatus] = useState(null);
	const [notifying, setNotifying] = useState(false);
	const [confirmNotify, setConfirmNotify] = useState(false);
	const { sort, toggle } = useSortState("periodStart", "desc");
	const fetchPayrollRecords = useCallback(async (silent = false) => {
		if (!silent) setLoading(true);
		setError(false);
		try {
			const params = new URLSearchParams({
				periodStart: range.start,
				periodEnd: range.end,
				limit: "200"
			});
			const page = await api.getPage(`/api/payroll/records?${params}`);
			setRecords(page.data ?? []);
			setTotalCount(page.pagination?.total ?? page.data?.length ?? 0);
		} catch (err) {
			console.error("Error fetching payroll records:", err);
			setError(true);
		} finally {
			setLoading(false);
		}
	}, [range]);
	useEffect(() => {
		fetchPayrollRecords();
	}, [fetchPayrollRecords]);
	const handleCalculate = useCallback(async () => {
		if (calculating) return;
		setCalculating(true);
		try {
			const res = await api.post("/api/work-sessions/calculate", {
				periodStart: range.start,
				periodEnd: range.end
			});
			toast.success(t("dash.toast.calculated", { count: String(res?.count ?? res?.records?.length ?? 0) }));
			await fetchPayrollRecords();
		} catch (err) {
			console.error("Error calculating payroll:", err);
			toast.error(t("dash.toast.calcFailed"));
		} finally {
			setCalculating(false);
		}
	}, [
		range,
		fetchPayrollRecords,
		t,
		calculating
	]);
	const handleStatusChange = useCallback(async (record, status) => {
		if (actingId) return;
		setActingId(record.id);
		try {
			await api.patch(`/api/payroll/records/${record.id}/status`, { status });
			toast.success(t("dash.toast.statusUpdated"));
			setPendingStatus(null);
			await fetchPayrollRecords(true);
		} catch (err) {
			console.error("Error updating payroll record status:", err);
			toast.error(t("dash.errorLoad"));
		} finally {
			setActingId(null);
		}
	}, [
		actingId,
		fetchPayrollRecords,
		t
	]);
	const openCreateDialog = useCallback(async () => {
		try {
			const response = await api.get("/api/payroll/employees");
			setEmployees(Array.isArray(response) ? response : response?.data ?? []);
			setRecordDialog({ record: null });
		} catch (err) {
			toast.error(apiErrorMessage(err, t("dash.errorLoad")));
		}
	}, [t]);
	const handleDelete = useCallback(async () => {
		if (!deleting || actingId) return;
		setActingId(deleting.id);
		try {
			await api.delete(`/api/payroll/records/${deleting.id}`);
			toast.success(t("dash.toast.recordDeleted"));
			setDeleting(null);
			await fetchPayrollRecords(true);
		} catch (err) {
			toast.error(apiErrorMessage(err, t("dash.errorLoad")));
		} finally {
			setActingId(null);
		}
	}, [
		deleting,
		actingId,
		fetchPayrollRecords,
		t
	]);
	const handleNotify = useCallback(async () => {
		if (records.length === 0 || notifying) return;
		setNotifying(true);
		try {
			await api.post("/api/payroll/notify", {
				periodStart: range.start,
				periodEnd: range.end
			});
			toast.success(t("dash.toast.notified"));
			setConfirmNotify(false);
		} catch (err) {
			console.error("Error broadcasting payroll:", err);
			toast.error(t("dash.toast.notifyFailed"));
		} finally {
			setNotifying(false);
		}
	}, [
		records.length,
		range,
		t,
		notifying
	]);
	const filtered = useMemo(() => statusFilter === "all" ? records : records.filter((r) => r.status === statusFilter), [records, statusFilter]);
	const grid = useGrid(sortedSlice(useMemo(() => filtered.map((r) => ({
		...r,
		_searchName: r.employee?.fullName ?? String(r.id ?? "")
	})), [filtered]), sort, {
		periodStart: (a, b) => new Date(a.periodStart ?? 0).getTime() - new Date(b.periodStart ?? 0).getTime(),
		total: (a, b) => (a.netPay ?? 0) - (b.netPay ?? 0),
		commission: (a, b) => (a.commissionPay ?? 0) - (b.commissionPay ?? 0)
	}), query, ["_searchName", "id"]);
	const money = (n) => `${t("dash.egp")}${(n ?? 0).toLocaleString()}`;
	const hours = (n) => (n ?? 0).toLocaleString(void 0, {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1
	});
	const chip = (active) => cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground");
	if (loading) return /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsx(CardContent, {
		className: "flex items-center justify-center py-16",
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex space-x-2",
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ jsx("div", { className: "h-4 w-4 bg-muted rounded-full animate-pulse" }),
				/* @__PURE__ */ jsx("div", { className: "h-4 w-4 bg-muted rounded-full animate-pulse" }),
				/* @__PURE__ */ jsx("div", { className: "h-4 w-4 bg-muted rounded-full animate-pulse" })
			]
		})
	}) });
	if (error) return /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(CardContent, {
		className: "flex flex-col items-center gap-4 py-16",
		children: [/* @__PURE__ */ jsx("p", {
			className: "text-sm text-muted-foreground",
			children: t("dash.errorLoad")
		}), /* @__PURE__ */ jsx(Button, {
			variant: "outline",
			onClick: () => fetchPayrollRecords(),
			children: t("dash.retry")
		})]
	}) });
	return /* @__PURE__ */ jsxs(Card, { children: [
		/* @__PURE__ */ jsxs(CardHeader, {
			className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
			children: [/* @__PURE__ */ jsxs(CardTitle, {
				className: "flex items-center gap-2 text-base",
				children: [/* @__PURE__ */ jsx(Banknote, { className: "size-4 text-muted-foreground" }), t("dash.payroll")]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ jsx(Calendar, { className: "size-3.5 text-muted-foreground" }),
							/* @__PURE__ */ jsx("input", {
								type: "date",
								value: range.start,
								onChange: (e) => setRange((r) => ({
									...r,
									start: e.target.value
								})),
								className: "rounded-lg border border-input bg-background px-3 py-2 text-sm"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-muted-foreground",
								children: "–"
							}),
							/* @__PURE__ */ jsx("input", {
								type: "date",
								value: range.end,
								onChange: (e) => setRange((r) => ({
									...r,
									end: e.target.value
								})),
								className: "rounded-lg border border-input bg-background px-3 py-2 text-sm"
							})
						]
					}),
					/* @__PURE__ */ jsxs(Button, {
						onClick: handleCalculate,
						disabled: calculating,
						children: [/* @__PURE__ */ jsx(ListChecks, { className: "mr-2 size-4" }), calculating ? t("dash.calculating") : t("dash.calculate")]
					}),
					(isAdmin || role === "payroll") && /* @__PURE__ */ jsxs(Button, {
						variant: "outline",
						onClick: openCreateDialog,
						children: [/* @__PURE__ */ jsx(Plus, { className: "mr-2 size-4" }), t("dash.createRecord")]
					}),
					(isAdmin || role === "payroll") && /* @__PURE__ */ jsxs(Button, {
						variant: "outline",
						onClick: () => setConfirmNotify(true),
						disabled: records.length === 0,
						children: [/* @__PURE__ */ jsx(Edit, { className: "mr-2 size-4" }), t("dash.notifyStaff")]
					})
				]
			})]
		}),
		/* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center gap-3",
			children: [
				/* @__PURE__ */ jsx(SearchBox, {
					value: query,
					onChange: setQuery,
					placeholder: t("dash.search")
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ jsx("button", {
						type: "button",
						className: chip(statusFilter === "all"),
						onClick: () => {
							setStatusFilter("all");
							grid.setPage(1);
						},
						children: t("dash.payrollFilterAll")
					}), Object.keys(STATUS_STYLES).map((s) => /* @__PURE__ */ jsx("button", {
						type: "button",
						className: chip(statusFilter === s),
						onClick: () => {
							setStatusFilter(s);
							grid.setPage(1);
						},
						children: t(`dash.payrollStatus.${s}`)
					}, s))]
				}),
				/* @__PURE__ */ jsx("span", {
					className: "ms-auto text-xs text-muted-foreground",
					children: t("dash.totalRecords", { count: String(totalCount) })
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.period"),
							active: sort.key === "periodStart",
							dir: sort.dir,
							onToggle: () => toggle("periodStart", true)
						}),
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.netPay"),
							active: sort.key === "total",
							dir: sort.dir,
							onToggle: () => toggle("total", true)
						}),
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.commission"),
							active: sort.key === "commission",
							dir: sort.dir,
							onToggle: () => toggle("commission", true)
						})
					]
				})
			]
		}), grid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
			className: "py-6 text-center text-sm text-muted-foreground",
			children: records.length === 0 ? t("dash.noPayrollRecords") : t("dash.noResults")
		}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
			className: "space-y-3",
			children: grid.slice.map((record) => /* @__PURE__ */ jsxs("div", {
				className: "rounded-xl border border-border p-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold",
								children: record.employee?.fullName || "—"
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-0.5 text-xs text-muted-foreground",
								children: [
									formatDate(record.periodStart),
									" – ",
									formatDate(record.periodEnd)
								]
							}),
							/* @__PURE__ */ jsx(Badge, {
								variant: "outline",
								className: cn("mt-1.5 border-transparent", STATUS_STYLES[record.status]),
								children: t(`dash.payrollStatus.${record.status}`)
							}),
							(record.approvedBy || record.paidAt) && /* @__PURE__ */ jsxs("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									record.approvedBy && `${t("dash.approvedBy")}: ${record.approvedBy}`,
									record.approvedBy && record.paidAt && " · ",
									record.paidAt && `${t("dash.paidOn")}: ${formatDate(record.paidAt.slice(0, 10))}`
								]
							})
						] }), /* @__PURE__ */ jsxs("div", {
							className: "text-end",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-lg font-bold",
								children: money(record.netPay)
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: t("dash.netPay")
							})]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5",
						children: [
							/* @__PURE__ */ jsx(Stat, {
								label: t("dash.sessions"),
								value: (record.totalSessions ?? 0).toLocaleString()
							}),
							/* @__PURE__ */ jsx(Stat, {
								label: t("dash.hours"),
								value: `${hours(record.totalHours)}h`
							}),
							/* @__PURE__ */ jsx(Stat, {
								label: t("dash.basePay"),
								value: money(record.basePay)
							}),
							/* @__PURE__ */ jsx(Stat, {
								label: t("dash.commission"),
								value: money(record.commissionPay)
							}),
							/* @__PURE__ */ jsx(Stat, {
								label: t("dash.bonuses"),
								value: money(record.totalBonuses)
							}),
							/* @__PURE__ */ jsx(Stat, {
								label: t("dash.deductions"),
								value: money(record.totalDeductions)
							})
						]
					}),
					record.notes && /* @__PURE__ */ jsx("p", {
						className: "mt-2 whitespace-pre-wrap rounded-lg bg-muted/50 p-2.5 text-xs",
						children: record.notes
					}),
					(record.breakdown?.length ?? 0) > 0 && /* @__PURE__ */ jsxs("div", {
						className: "mt-2",
						children: [/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "ghost",
							className: "h-7 px-2 text-xs",
							onClick: () => setExpandedId((id) => id === record.id ? null : record.id),
							children: [
								t("dash.breakdown"),
								" (",
								record.breakdown?.length,
								")"
							]
						}), expandedId === record.id && /* @__PURE__ */ jsx("div", {
							className: "mt-2 space-y-1.5 rounded-lg border border-border p-3",
							children: record.breakdown?.map((row, index) => /* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap justify-between gap-2 text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ jsx("span", { children: formatDate(row.date) }),
									/* @__PURE__ */ jsxs("span", { children: [
										hours(row.hours),
										"h · ",
										row.bookings,
										" ",
										t("dash.bookings"),
										" ·",
										" ",
										row.orders,
										" ",
										t("dash.sessions"),
										" · ",
										money(row.revenue),
										" ",
										t("dash.revenue")
									] }),
									/* @__PURE__ */ jsx("span", {
										className: "font-medium text-foreground",
										children: money(row.basePay + row.commission)
									})
								]
							}, `${record.id}-${index}`))
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-3 flex flex-wrap items-center gap-2",
						children: [
							record.status === "calculated" && (isAdmin || role === "payroll") && /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: actingId === record.id,
								onClick: () => handleStatusChange(record, "pending_approval"),
								children: [/* @__PURE__ */ jsx(ListChecks, { className: "mr-1.5 size-3.5" }), t("dash.submitForApproval")]
							}),
							record.status === "pending_approval" && isAdmin && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: actingId === record.id,
								onClick: () => handleStatusChange(record, "approved"),
								children: [/* @__PURE__ */ jsx(Check, { className: "mr-1.5 size-3.5 text-success" }), t("dash.approve")]
							}), /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: actingId === record.id,
								onClick: () => handleStatusChange(record, "rejected"),
								children: [/* @__PURE__ */ jsx(X, { className: "mr-1.5 size-3.5 text-destructive" }), t("dash.reject")]
							})] }),
							record.status === "approved" && isAdmin && /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: actingId === record.id,
								onClick: () => setPendingStatus({
									record,
									status: "paid"
								}),
								children: [/* @__PURE__ */ jsx(CircleDollarSign, { className: "mr-1.5 size-3.5 text-success" }), t("dash.markAsPaid")]
							}),
							record.status === "rejected" && (isAdmin || role === "payroll") && /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: actingId === record.id,
								onClick: () => handleStatusChange(record, "calculated"),
								children: [/* @__PURE__ */ jsx(RotateCcw, { className: "mr-1.5 size-3.5" }), t("dash.reopen")]
							}),
							(isAdmin || role === "payroll") && record.status !== "paid" && /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7",
								disabled: actingId === record.id,
								onClick: () => setRecordDialog({ record }),
								children: [/* @__PURE__ */ jsx(Edit, { className: "mr-1.5 size-3.5" }), t("dash.adjustAmount")]
							}),
							/* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7",
								onClick: () => setBonusDialog(record),
								children: [/* @__PURE__ */ jsx(DiamondPlus, { className: "mr-1.5 size-3.5" }), t("dash.bonusDeductions")]
							}),
							isAdmin && record.status !== "paid" && /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 text-destructive hover:text-destructive",
								disabled: actingId === record.id,
								onClick: () => setDeleting(record),
								children: [/* @__PURE__ */ jsx(Trash2, { className: "mr-1.5 size-3.5" }), t("dash.deleteRecord")]
							})
						]
					})
				]
			}, record.id))
		}), /* @__PURE__ */ jsx(PaginationBar, {
			total: grid.total,
			page: grid.page,
			pageSize: grid.pageSize,
			pageCount: grid.pageCount,
			onPage: grid.setPage,
			onPageSize: grid.setPageSize
		})] })] }),
		recordDialog && /* @__PURE__ */ jsx(RecordFormDialog, {
			record: recordDialog.record,
			employees,
			onClose: () => setRecordDialog(null),
			onSaved: () => fetchPayrollRecords(true)
		}),
		bonusDialog && /* @__PURE__ */ jsx(BonusDeductionDialog, {
			record: bonusDialog,
			isAdmin,
			onClose: () => setBonusDialog(null),
			onChanged: () => fetchPayrollRecords(true)
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: pendingStatus !== null,
			title: t("dash.markAsPaid"),
			description: t("dash.confirmMarkPaid"),
			busy: actingId !== null,
			onConfirm: () => pendingStatus ? handleStatusChange(pendingStatus.record, pendingStatus.status) : void 0,
			onClose: () => !actingId && setPendingStatus(null)
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: deleting !== null,
			title: t("dash.deleteRecord"),
			description: t("dash.confirmDeleteRecord"),
			busy: actingId !== null,
			onConfirm: handleDelete,
			onClose: () => !actingId && setDeleting(null)
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: confirmNotify,
			title: t("dash.notifyStaff"),
			description: t("dash.confirmNotify"),
			busy: notifying,
			onConfirm: handleNotify,
			onClose: () => !notifying && setConfirmNotify(false)
		})
	] });
}
function Stat({ label, value }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-lg bg-muted/50 p-2.5",
		children: [/* @__PURE__ */ jsx("p", {
			className: "text-[11px] text-muted-foreground",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			className: "mt-0.5 text-sm font-semibold",
			children: value
		})]
	});
}
// src/lib/dashboard-navigation.ts
/**
* Bridge for cross-component dashboard navigation.
*
* Inside the dashboard the active tab is mirrored into `?tab=` by the event
* handler, so the address bar always matches the visible panel. Callers
* outside the dashboard (notably the cashier's "Open verification queue"
* button) must first navigate to /dashboard — otherwise the event is
* dispatched with no listener and appears to do nothing.
*/
var DASHBOARD_NAVIGATE_EVENT = "pawm:dashboard-navigate";
function navigateToDashboardTab(tabId, recordId) {
	if (typeof window === "undefined") return;
	const detail = recordId === void 0 ? { tabId } : {
		tabId,
		recordId
	};
	if (window.location.pathname === "/dashboard") {
		window.dispatchEvent(new CustomEvent(DASHBOARD_NAVIGATE_EVENT, { detail }));
		return;
	}
	const params = new URLSearchParams({ tab: tabId });
	if (recordId !== void 0) params.set("record", String(recordId));
	window.location.assign(`/dashboard?${params.toString()}`);
}
// src/components/dashboard/PaymentSettleDialog.tsx
function PaymentSettleDialog({ payment, onClose }) {
	const { t } = useI18n();
	const { settings } = useClinicStore();
	const [method, setMethod] = useState(payment.method || "cash");
	const [notes, setNotes] = useState("");
	const [busy, setBusy] = useState(false);
	const orderPayment = isOrderPayment(payment);
	const canViewQueue = currentRole() === "admin";
	const settle = async () => {
		if (busy || orderPayment) return;
		setBusy(true);
		try {
			await settlePayment(payment.id, {
				method,
				notes: notes.trim()
			});
			toast.success(t("payments.settled"));
			onClose();
		} catch (err) {
			const message = err instanceof Error && err.message ? err.message : "";
			toast.error(message || t("dash.toast.error"));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "sm:max-w-sm",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: t("payments.settle") }), /* @__PURE__ */ jsx(DialogDescription, { children: t("payments.settleHint") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-border p-3",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm font-semibold",
							children: payment.title
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xl font-bold",
							children: formatMoney(payment.amount, settings.currency)
						})]
					}), orderPayment ? /* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 text-sm",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-amber-600",
							children: t("verif.orderSettled")
						}), canViewQueue ? /* @__PURE__ */ jsx(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							className: "mt-3",
							onClick: () => {
								navigateToDashboardTab("payment-verification", payment.orderId ?? void 0);
								onClose();
							},
							children: t("verif.goQueue")
						}) : /* @__PURE__ */ jsx("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: t("verif.queueAdminOnly")
						})]
					}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Field, {
						label: t("payments.settleMethod"),
						children: /* @__PURE__ */ jsxs("select", {
							value: method,
							onChange: (e) => setMethod(e.target.value),
							className: "h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground",
							children: [
								/* @__PURE__ */ jsx("option", {
									value: "cash",
									children: t("checkout.method.cash.short")
								}),
								/* @__PURE__ */ jsx("option", {
									value: "fawry",
									children: t("checkout.method.fawry.short")
								}),
								/* @__PURE__ */ jsx("option", {
									value: "instapay",
									children: t("checkout.method.instapay.short")
								})
							]
						})
					}), /* @__PURE__ */ jsx(Field, {
						label: t("payments.settleNotes"),
						children: /* @__PURE__ */ jsx(Input, {
							value: notes,
							onChange: (e) => setNotes(e.target.value),
							placeholder: t("payments.notesPlaceholder")
						})
					})] })]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					onClick: onClose,
					disabled: busy,
					children: t("payments.cancel")
				}), !orderPayment && /* @__PURE__ */ jsx(Button, {
					onClick: settle,
					disabled: busy,
					children: busy ? t("payments.saving") : t("payments.settle")
				})] })
			]
		})
	});
}
// src/components/dashboard/PaymentsPanel.tsx
function PaymentDialog({ payment, onClose }) {
	const { t } = useI18n();
	const [title, setTitle] = useState(payment?.title ?? "");
	const [amount, setAmount] = useState(payment ? String(payment.amount) : "");
	const [method, setMethod] = useState(payment?.method ?? "cash");
	const [status, setStatus] = useState(payment?.status === "paid" ? "paid" : "unpaid");
	const [date, setDate] = useState(payment?.date ?? localTodayISO());
	const [notes, setNotes] = useState(payment?.notes ?? "");
	const [orderId, setOrderId] = useState(payment?.orderId ?? "");
	const [saving, setSaving] = useState(false);
	const orderPayment = isOrderPayment(payment ?? {
		kind: void 0,
		orderId: orderId.trim()
	});
	const lockedStatus = orderPayment || payment?.status === "proof_submitted" || payment?.status === "under_review" || payment?.status === "rejected";
	const save = async () => {
		if (saving) return;
		const value = Number.parseFloat(amount);
		if (!title.trim() || !Number.isFinite(value) || value <= 0) {
			toast.error(t("payments.invalid"));
			return;
		}
		if (orderPayment && status === "paid") {
			toast.error(t("verif.orderSettled"));
			return;
		}
		const payload = {
			title: title.trim(),
			amount: value,
			method,
			...lockedStatus ? {} : { status },
			date,
			notes: notes.trim(),
			orderId: orderId.trim()
		};
		setSaving(true);
		try {
			if (payment) await updatePayment(payment.id, payload);
			else await createPayment(payload);
			toast.success(t("dash.toast.saved"));
			onClose();
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "max-w-md",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: payment ? t("payments.edit") : t("payments.add") }), /* @__PURE__ */ jsx(DialogDescription, { children: payment ? t("payments.editHint") : t("payments.addHint") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsx(Field, {
							label: t("payments.title"),
							children: /* @__PURE__ */ jsx(Input, {
								value: title,
								onChange: (e) => setTitle(e.target.value),
								placeholder: t("payments.titlePlaceholder")
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: t("payments.amount"),
								children: /* @__PURE__ */ jsx(Input, {
									type: "number",
									min: "0",
									step: "0.01",
									value: amount,
									onChange: (e) => setAmount(e.target.value)
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: t("payments.date"),
								children: /* @__PURE__ */ jsx(Input, {
									type: "date",
									value: date,
									onChange: (e) => setDate(e.target.value)
								})
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: t("payments.method"),
								children: /* @__PURE__ */ jsxs("select", {
									value: method,
									onChange: (e) => setMethod(e.target.value),
									className: "h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground",
									children: [
										/* @__PURE__ */ jsx("option", {
											value: "cash",
											children: t("checkout.method.cash.short")
										}),
										/* @__PURE__ */ jsx("option", {
											value: "fawry",
											children: t("checkout.method.fawry.short")
										}),
										/* @__PURE__ */ jsx("option", {
											value: "instapay",
											children: t("checkout.method.instapay.short")
										})
									]
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: t("payments.status"),
								children: lockedStatus && payment ? /* @__PURE__ */ jsx("div", {
									className: "flex h-9 items-center rounded-lg border border-border bg-muted/40 px-3",
									children: /* @__PURE__ */ jsx(PaymentStatusBadge, { status: payment.status })
								}) : /* @__PURE__ */ jsxs("select", {
									value: status,
									onChange: (e) => setStatus(e.target.value),
									className: "h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground",
									children: [/* @__PURE__ */ jsx("option", {
										value: "paid",
										children: t("pay.paid")
									}), /* @__PURE__ */ jsx("option", {
										value: "unpaid",
										children: t("pay.unpaid")
									})]
								})
							})]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("payments.orderId"),
							children: /* @__PURE__ */ jsx(Input, {
								value: orderId,
								onChange: (e) => setOrderId(e.target.value),
								placeholder: t("payments.orderIdHint")
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("payments.notes"),
							children: /* @__PURE__ */ jsx(Textarea, {
								value: notes,
								onChange: (e) => setNotes(e.target.value),
								rows: 2,
								placeholder: t("payments.notesPlaceholder")
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "outline",
					onClick: onClose,
					disabled: saving,
					children: t("payments.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: save,
					disabled: saving,
					children: saving ? t("payments.saving") : t("payments.save")
				})] })
			]
		})
	});
}
function PaymentsPanel() {
	const { t, lang } = useI18n();
	const { payments, orders, settings } = useClinicStore();
	const [editing, setEditing] = useState(null);
	const [adding, setAdding] = useState(false);
	const [methodFilter, setMethodFilter] = useState("all");
	const [statusFilter, setStatusFilter] = useState("all");
	const [instapayDraft, setInstapayDraft] = useState(settings.instapay);
	const [query, setQuery] = useState("");
	const [settling, setSettling] = useState(null);
	const [pendingDelete, setPendingDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);
	const [savingProvider, setSavingProvider] = useState(false);
	const settlingPayment = payments.find((p) => p.id === settling?.id) ?? settling;
	const linkedOrderIds = new Set(payments.filter((p) => p.orderId).map((p) => p.orderId));
	const orderRows = orders.filter((o) => !linkedOrderIds.has(o.id) && !o.archived && o.status !== "cancelled").map((o) => ({
		id: `order-${o.id}`,
		title: `${o.source === "pos" ? "POS" : "Store"} — ${o.customerName}`,
		amount: o.total,
		method: o.paymentMethod,
		status: o.paymentStatus,
		date: (o.createdAt || "").slice(0, 10),
		notes: "Order payment",
		orderId: o.id,
		kind: "order",
		createdAt: o.createdAt
	}));
	const rows = [...payments, ...orderRows];
	useEffect(() => setInstapayDraft(settings.instapay), [settings.instapay]);
	const { sort, toggle } = useSortState("date", "desc");
	const comparators = {
		date: (a, b) => a.date.localeCompare(b.date),
		amount: (a, b) => a.amount - b.amount,
		title: (a, b) => a.title.localeCompare(b.title)
	};
	const now = /* @__PURE__ */ new Date();
	const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
	const sales = rows.filter((p) => p.kind !== "refund");
	const collected = sales.filter((p) => p.status === "paid" && p.amount > 0).reduce((s, p) => s + p.amount, 0);
	const pending = sales.filter((p) => p.status !== "paid" && p.amount > 0).reduce((s, p) => s + p.amount, 0);
	const refunded = rows.filter((p) => p.kind === "refund" && p.status === "paid").reduce((s, p) => s + Math.abs(p.amount), 0);
	const thisMonth = sales.filter((p) => p.status === "paid" && p.amount > 0 && (p.date ?? "").startsWith(monthPrefix)).reduce((s, p) => s + p.amount, 0);
	const summary = [
		{
			key: "payments.summary.collected",
			value: formatMoney(collected, settings.currency),
			icon: Wallet,
			tone: "text-success"
		},
		{
			key: "payments.summary.pending",
			value: formatMoney(pending, settings.currency),
			icon: Banknote,
			tone: "text-amber-500"
		},
		{
			key: "payments.summary.month",
			value: formatMoney(thisMonth, settings.currency),
			icon: CalendarClock,
			tone: "text-primary"
		},
		{
			key: "payments.summary.refunded",
			value: formatMoney(refunded, settings.currency),
			icon: Undo2,
			tone: "text-destructive"
		},
		{
			key: "payments.summary.records",
			value: String(rows.length),
			icon: ListChecks,
			tone: "text-violet-500"
		}
	];
	const grid = useGrid(sortedSlice(rows.filter((p) => {
		if (methodFilter !== "all" && p.method !== methodFilter) return false;
		if (statusFilter !== "all" && p.status !== statusFilter) return false;
		return true;
	}), sort, comparators), query, [
		"title",
		"notes",
		"orderId"
	]);
	const saveProvider = async () => {
		if (savingProvider) return;
		setSavingProvider(true);
		try {
			await updateSettings({ instapay: instapayDraft.trim() });
			toast.success(t("dash.toast.saved"));
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setSavingProvider(false);
		}
	};
	const confirmDelete = async () => {
		if (!pendingDelete || deleting) return;
		setDeleting(true);
		try {
			await deletePayment(pendingDelete.id);
			toast.success(t("dash.toast.deleted"));
			setPendingDelete(null);
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setDeleting(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: summary.map((s) => /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(CardContent, {
					className: "flex items-center justify-between p-5",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
						className: "text-xs font-medium text-muted-foreground",
						children: t(s.key)
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-2xl font-bold",
						children: s.value
					})] }), /* @__PURE__ */ jsx(s.icon, { className: cn("size-6", s.tone) })]
				}) }, s.key))
			}),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("payments.providers")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("payments.providersDesc") })] }), /* @__PURE__ */ jsxs(CardContent, {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-3 rounded-xl border border-border p-4 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ jsx("p", {
										className: "text-sm font-semibold",
										children: t("payments.instapay")
									}), /* @__PURE__ */ jsx(Badge, {
										variant: "outline",
										className: cn("border-transparent", settings.instapay.trim() ? "bg-success/15 text-success" : "bg-amber-500/15 text-amber-600"),
										children: settings.instapay.trim() ? t("payments.configured") : t("payments.notConfigured")
									})]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: t("payments.instapayHint")
								}),
								/* @__PURE__ */ jsx(Input, {
									className: "mt-3",
									value: instapayDraft,
									onChange: (e) => setInstapayDraft(e.target.value),
									placeholder: t("dash.settings.instapay"),
									"aria-label": t("payments.instapay")
								})
							]
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							disabled: savingProvider || instapayDraft.trim() === settings.instapay.trim(),
							onClick: saveProvider,
							children: savingProvider ? t("dash.saving") : t("payments.providersSave")
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "rounded-xl border border-border p-4",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ jsx(Badge, {
								className: "border-transparent bg-amber-500/15 text-amber-600",
								children: t("payments.cash")
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: t("payments.cashInfo")
							})]
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "rounded-xl border border-border p-4",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ jsx(Badge, {
								className: "border-transparent bg-[var(--gold-500)]/15 text-[var(--gold-700)] dark:text-[var(--gold-400)]",
								children: t("payments.fawry")
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: t("payments.fawryInfo")
							})]
						})
					})
				]
			})] }),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, {
				className: "space-y-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
						className: "text-base",
						children: t("dash.payments")
					}), /* @__PURE__ */ jsx(CardDescription, { children: t("payments.hint") })] }), /* @__PURE__ */ jsxs(Button, {
						size: "sm",
						onClick: () => setAdding(true),
						children: [
							/* @__PURE__ */ jsx(Plus, { className: "size-4" }),
							" ",
							t("payments.add")
						]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ jsx(SearchBox, {
							value: query,
							onChange: setQuery,
							placeholder: t("dash.search")
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-2",
							children: [
								[
									{
										value: "all",
										key: "dash.filterAll"
									},
									{
										value: "cash",
										key: "checkout.method.cash.short"
									},
									{
										value: "fawry",
										key: "checkout.method.fawry.short"
									},
									{
										value: "instapay",
										key: "checkout.method.instapay.short"
									}
								].map((m) => /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => {
										setMethodFilter(m.value);
										grid.setPage(1);
									},
									className: cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", methodFilter === m.value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"),
									children: t(m.key)
								}, m.value)),
								/* @__PURE__ */ jsx("span", { className: "mx-1 hidden w-px bg-border sm:block" }),
								[
									{
										value: "all",
										key: "dash.filterAll"
									},
									{
										value: "paid",
										key: "pay.paid"
									},
									{
										value: "unpaid",
										key: "pay.unpaid"
									},
									{
										value: "proof_submitted",
										key: "pay.underReview"
									},
									{
										value: "under_review",
										key: "verif.underReview"
									},
									{
										value: "rejected",
										key: "verif.rejected"
									}
								].map((s) => /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => {
										setStatusFilter(s.value);
										grid.setPage(1);
									},
									className: cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", statusFilter === s.value ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:text-foreground"),
									children: t(s.key)
								}, s.value))
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ jsx(SortChip, {
									label: t("dash.sort.date"),
									active: sort.key === "date",
									dir: sort.dir,
									onToggle: () => toggle("date", true)
								}),
								/* @__PURE__ */ jsx(SortChip, {
									label: t("dash.sort.amount"),
									active: sort.key === "amount",
									dir: sort.dir,
									onToggle: () => toggle("amount", true)
								}),
								/* @__PURE__ */ jsx(SortChip, {
									label: t("dash.sort.title"),
									active: sort.key === "title",
									dir: sort.dir,
									onToggle: () => toggle("title")
								})
							]
						})
					]
				})]
			}), /* @__PURE__ */ jsx(CardContent, { children: grid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "py-6 text-sm text-muted-foreground",
				children: t("dash.empty")
			}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.date") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.title") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.kind.short") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.method") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("payments.amount")
					}),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.status") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.notes") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("dash.actions")
					})
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((p) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: formatDate$1(p.date, lang)
					}),
					/* @__PURE__ */ jsxs(TableCell, { children: [
						/* @__PURE__ */ jsx("div", {
							className: "font-medium",
							children: p.title
						}),
						p.orderId && /* @__PURE__ */ jsx("div", {
							className: "font-mono text-[11px] text-muted-foreground",
							children: p.orderId
						}),
						p.client?.fullName && /* @__PURE__ */ jsx("div", {
							className: "text-[11px] text-muted-foreground",
							children: p.client.fullName
						}),
						p.items && p.items.length > 0 && /* @__PURE__ */ jsx("div", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: p.items.map((it) => it.label).join(" · ")
						})
					] }),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentKindBadge, { kind: p.kind }) }),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentMethodBadge, { method: p.method }) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-end font-bold",
						children: formatMoney(p.amount, settings.currency)
					}),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentStatusBadge, { status: p.status }) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "max-w-[200px]",
						children: /* @__PURE__ */ jsx("div", {
							className: "truncate text-xs text-muted-foreground",
							title: p.notes,
							children: p.notes || "—"
						})
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: isOrderPayment(p) ? /* @__PURE__ */ jsx("div", {
							className: "flex flex-col items-end gap-1",
							children: p.status === "paid" ? /* @__PURE__ */ jsx(Badge, {
								variant: "outline",
								className: "border-transparent bg-muted text-[10px] text-muted-foreground",
								children: t("verif.orderSettled")
							}) : /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7 px-2",
								onClick: () => navigateToDashboardTab("payment-verification"),
								children: t("verif.goQueue")
							})
						}) : /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-1.5",
							children: [
								canSettlePayment(p) && /* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "outline",
									className: "h-7 px-2",
									onClick: () => setSettling(p),
									children: t("payments.settle")
								}),
								/* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-7 px-2",
									"aria-label": t("dash.edit"),
									onClick: () => setEditing(p),
									children: /* @__PURE__ */ jsx(Pencil, { className: "size-3.5" })
								}),
								/* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-7 px-2 text-muted-foreground hover:text-destructive",
									"aria-label": t("dash.delete"),
									onClick: () => setPendingDelete(p),
									children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
								})
							]
						})
					})
				] }, p.id)) })] })
			}), /* @__PURE__ */ jsx(PaginationBar, {
				total: grid.total,
				page: grid.page,
				pageSize: grid.pageSize,
				pageCount: grid.pageCount,
				onPage: grid.setPage,
				onPageSize: grid.setPageSize
			})] }) })] }),
			adding && /* @__PURE__ */ jsx(PaymentDialog, {
				payment: null,
				onClose: () => setAdding(false)
			}),
			editing && /* @__PURE__ */ jsx(PaymentDialog, {
				payment: editing,
				onClose: () => setEditing(null)
			}),
			settlingPayment && /* @__PURE__ */ jsx(PaymentSettleDialog, {
				payment: settlingPayment,
				onClose: () => setSettling(null)
			}),
			/* @__PURE__ */ jsx(ConfirmActionDialog, {
				open: pendingDelete !== null,
				title: t("dash.delete"),
				description: t("dash.cannotUndo"),
				busy: deleting,
				onConfirm: confirmDelete,
				onClose: () => !deleting && setPendingDelete(null)
			})
		]
	});
}
// src/components/dashboard/verification/CashDrawerCard.tsx
function CashDrawerCard() {
	const { t } = useI18n();
	const { settings } = useClinicStore();
	const [drawerDate, setDrawerDate] = useState(clinicTodayISO());
	const [drawer, setDrawer] = useState(null);
	const [drawerLoading, setDrawerLoading] = useState(false);
	const [countedAmount, setCountedAmount] = useState("");
	const [drawerNote, setDrawerNote] = useState("");
	const [closingDrawer, setClosingDrawer] = useState(false);
	const loadDrawer = useCallback(async (date) => {
		setDrawerLoading(true);
		try {
			const result = await getCashDrawer(date);
			setDrawer(result);
			const counted = result.close?.counted;
			setCountedAmount(counted === null || counted === void 0 ? "" : counted.toFixed(2));
		} catch (err) {
			toast.error(localizedApiErrorMessage(err, t, t("verif.drawerLoadFailed")));
		} finally {
			setDrawerLoading(false);
		}
	}, [t]);
	useEffect(() => {
		loadDrawer(drawerDate);
	}, [drawerDate, loadDrawer]);
	const hasClose = Boolean(drawer?.close);
	const submitDrawer = async () => {
		if (countedAmount.trim() === "") {
			toast.error(t("verif.drawerInvalid"));
			return;
		}
		const amount = Number(countedAmount);
		if (!Number.isFinite(amount) || amount < 0) {
			toast.error(t("verif.drawerInvalid"));
			return;
		}
		setClosingDrawer(true);
		try {
			const saved = await closeCashDrawer({
				date: drawerDate,
				countedAmount: amount,
				...drawerNote.trim() ? { note: drawerNote } : {}
			});
			setCountedAmount(saved.counted.toFixed(2));
			setDrawer((previous) => previous ? {
				...previous,
				close: saved,
				expected: saved.expected
			} : {
				date: saved.date,
				close: saved,
				expected: saved.expected,
				payments: []
			});
			toast.success(t(hasClose ? "verif.drawerUpdated" : "verif.drawerSaved"));
			setDrawerNote("");
			await loadDrawer(drawerDate);
		} catch (err) {
			toast.error(localizedApiErrorMessage(err, t, t("dash.toast.error")));
		} finally {
			setClosingDrawer(false);
		}
	};
	const counted = drawer?.close?.counted;
	const variance = drawer?.close?.variance;
	const varianceClass = variance !== null && variance !== void 0 ? {
		positive: "text-success",
		negative: "text-destructive",
		neutral: "text-muted-foreground"
	}[varianceTone(variance)] : "text-muted-foreground";
	return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsxs(CardTitle, {
		className: "flex items-center gap-2 text-base",
		children: [
			/* @__PURE__ */ jsx(Banknote, { className: "size-4 text-primary" }),
			" ",
			t("verif.drawerTitle")
		]
	}), /* @__PURE__ */ jsx(CardDescription, { children: t("verif.drawerDesc") })] }), /* @__PURE__ */ jsxs(CardContent, {
		className: "grid gap-5",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-end gap-3",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
					htmlFor: "drawer-date",
					className: "text-xs text-muted-foreground",
					children: t("dash.date")
				}), /* @__PURE__ */ jsx(Input, {
					id: "drawer-date",
					type: "date",
					value: drawerDate,
					onChange: (e) => setDrawerDate(e.target.value || clinicTodayISO()),
					className: "mt-1"
				})] }), /* @__PURE__ */ jsxs(Button, {
					size: "sm",
					variant: "outline",
					disabled: drawerLoading,
					onClick: () => void loadDrawer(drawerDate),
					children: [/* @__PURE__ */ jsx(RefreshCw, { className: cn("size-4", drawerLoading && "animate-spin") }), t("dash.refresh")]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-border p-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground",
							children: t("verif.drawerExpected")
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xl font-bold",
							children: formatMoney(drawer?.expected ?? 0, settings.currency)
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-border p-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground",
							children: t("verif.drawerCounted")
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xl font-bold",
							children: counted === null || counted === void 0 ? "—" : formatMoney(counted, settings.currency)
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-border p-4",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground",
							children: t("verif.drawerVariance")
						}), /* @__PURE__ */ jsx("p", {
							className: cn("mt-1 text-xl font-bold", varianceClass),
							children: variance === null || variance === void 0 ? "—" : formatMoney(variance, settings.currency)
						})]
					})
				]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-xs text-muted-foreground",
				children: t("verif.drawerPayments", { count: String(drawer?.payments?.length ?? 0) })
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
					htmlFor: "drawer-counted",
					className: "text-xs text-muted-foreground",
					children: t("verif.drawerCountedInput")
				}), /* @__PURE__ */ jsx(Input, {
					id: "drawer-counted",
					type: "number",
					min: "0",
					step: "0.01",
					value: countedAmount,
					onChange: (e) => setCountedAmount(e.target.value),
					className: "mt-1"
				})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
					htmlFor: "drawer-note",
					className: "text-xs text-muted-foreground",
					children: t("verif.note")
				}), /* @__PURE__ */ jsx(Input, {
					id: "drawer-note",
					value: drawerNote,
					onChange: (e) => setDrawerNote(e.target.value),
					className: "mt-1"
				})] })]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ jsx(Button, {
					onClick: () => void submitDrawer(),
					disabled: closingDrawer || countedAmount.trim() === "",
					className: "w-full sm:w-auto",
					children: closingDrawer ? t("dash.saving") : t(hasClose ? "verif.drawerUpdate" : "verif.drawerClose")
				}), /* @__PURE__ */ jsx("p", {
					className: "text-xs text-muted-foreground",
					children: t("verif.drawerSnapshot")
				})]
			})
		]
	})] });
}
// src/components/dashboard/verification/ReviewDialog.tsx
function ReviewDialog({ action, onClose, onReviewed }) {
	const { t } = useI18n();
	const [bankReference, setBankReference] = useState("");
	const [reason, setReason] = useState("");
	const [note, setNote] = useState("");
	const [busy, setBusy] = useState(false);
	const valid = action.mode === "approve" ? canApproveVerification({ bankTransactionReference: bankReference }) : canRejectVerification({ reason });
	const submit = async () => {
		if (!valid || busy) return;
		if (!isActionableVerification(action.submission.decision)) {
			toast.error(t("verif.alreadyDecided"));
			onClose();
			return;
		}
		setBusy(true);
		try {
			if (action.mode === "approve") {
				await approveVerification(action.submission.id, {
					bankTransactionReference: bankReference,
					...note.trim() ? { note } : {}
				});
				toast.success(t("verif.approved"));
			} else {
				await rejectVerification(action.submission.id, { reason });
				toast.success(t("verif.rejectedDone"));
			}
			onClose();
			await onReviewed();
		} catch (err) {
			toast.error(localizedApiErrorMessage(err, t, t("dash.toast.error")));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "sm:max-w-md",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: t(action.mode === "reject" ? "verif.reject" : "verif.approve") }), /* @__PURE__ */ jsxs(DialogDescription, { children: [
					action.submission.orderId,
					" · ",
					action.submission.customerName
				] })] }),
				/* @__PURE__ */ jsx("p", {
					className: "rounded-lg border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-xs text-amber-600",
					children: t("verif.bankWarning")
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [action.mode === "approve" ? /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "bank-ref",
						children: t("verif.bankRef")
					}), /* @__PURE__ */ jsx(Input, {
						id: "bank-ref",
						value: bankReference,
						onChange: (e) => setBankReference(e.target.value),
						className: "mt-1.5",
						placeholder: t("verif.bankRefPlaceholder"),
						required: true
					})] }) : /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "reject-reason",
						children: t("verif.reason")
					}), /* @__PURE__ */ jsx(Textarea, {
						id: "reject-reason",
						value: reason,
						onChange: (e) => setReason(e.target.value),
						className: "mt-1.5",
						rows: 3,
						placeholder: t("verif.reasonPlaceholder"),
						required: true
					})] }), action.mode === "approve" && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "review-note",
						children: t("verif.note")
					}), /* @__PURE__ */ jsx(Textarea, {
						id: "review-note",
						value: note,
						onChange: (e) => setNote(e.target.value),
						className: "mt-1.5",
						rows: 2
					})] })]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "outline",
					disabled: busy,
					onClick: onClose,
					children: t("payments.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: () => void submit(),
					disabled: busy || !valid,
					children: busy ? t("dash.saving") : t(action.mode === "reject" ? "verif.reject" : "verif.approve")
				})] })
			]
		})
	});
}
// src/components/dashboard/verification/useVerificationQueue.ts
/** Owns the queue's remote list so the cards can stay presentational. */
function useVerificationQueue({ t, focusOrderId }) {
	const [status, setStatus] = useState(focusOrderId ? "all" : "submitted");
	const [submissions, setSubmissions] = useState([]);
	const [loading, setLoading] = useState(false);
	const reload = useCallback(async () => {
		setLoading(true);
		try {
			const result = await getVerificationSubmissions(status, { orderId: focusOrderId });
			setSubmissions(result.submissions ?? []);
		} catch (err) {
			toast.error(localizedApiErrorMessage(err, t, t("verif.loadFailed")));
		} finally {
			setLoading(false);
		}
	}, [
		focusOrderId,
		status,
		t
	]);
	useEffect(() => {
		reload();
	}, [reload]);
	return {
		status,
		setStatus,
		submissions,
		loading,
		reload
	};
}
var FILTERS = ["all", ...[
	"submitted",
	"under_review",
	"approved",
	"rejected",
	"superseded"
]];
function decisionTone(decision) {
	if (decision === "approved") return "bg-success/15 text-success";
	if (decision === "rejected") return "bg-destructive/15 text-destructive";
	if (decision === "under_review") return "bg-amber-500/15 text-amber-600";
	return "bg-muted text-muted-foreground";
}
// src/components/dashboard/verification/VerificationQueueCard.tsx
function VerificationQueueCard({ submissions, loading, status, focusOrderId, onStatusChange, onReload, onReview, onClearFocus }) {
	const { t, lang } = useI18n();
	const { settings } = useClinicStore();
	const [evidenceBusyId, setEvidenceBusyId] = useState(null);
	const grid = useGrid(submissions, "", [], 10);
	const { setPage: setGridPage } = grid;
	useEffect(() => {
		setGridPage(1);
	}, [
		status,
		focusOrderId,
		setGridPage
	]);
	const openEvidence = (submission) => {
		if (!submission.evidenceKey || evidenceBusyId) return;
		setEvidenceBusyId(submission.id);
		const tab = window.open("", "_blank");
		getVerificationEvidenceUrl(submission.id).then(({ url }) => {
			if (tab) {
				tab.opener = null;
				tab.location.assign(url);
			} else window.open(url, "_blank", "noopener,noreferrer");
		}).catch((err) => {
			tab?.close();
			toast.error(localizedApiErrorMessage(err, t, t("verif.evidenceFailed")));
		}).finally(() => setEvidenceBusyId(null));
	};
	return /* @__PURE__ */ jsxs(Card, {
		"data-testid": "verification-queue",
		children: [/* @__PURE__ */ jsxs(CardHeader, { children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [
						/* @__PURE__ */ jsx(Landmark, { className: "size-4 text-primary" }),
						" ",
						t("verif.queueTitle")
					]
				}), /* @__PURE__ */ jsx(CardDescription, { children: t("verif.queueDesc") })] }), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ jsx(Label, {
							htmlFor: "verif-status",
							className: "text-xs text-muted-foreground",
							children: t("verif.status")
						}),
						/* @__PURE__ */ jsx("select", {
							id: "verif-status",
							value: status,
							onChange: (e) => onStatusChange(e.target.value),
							className: "h-9 rounded-lg border border-input bg-background px-3 text-sm",
							children: FILTERS.map((filter) => /* @__PURE__ */ jsx("option", {
								value: filter,
								children: filter === "all" ? t("verif.filterAll") : t(`verif.status.${filter}`)
							}, filter))
						}),
						/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "outline",
							onClick: onReload,
							disabled: loading,
							children: [/* @__PURE__ */ jsx(RefreshCw, { className: cn("size-4", loading && "animate-spin") }), t("dash.refresh")]
						})
					]
				})]
			}),
			focusOrderId && /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/20 bg-primary-tint px-3 py-2 text-xs",
				children: [/* @__PURE__ */ jsx("span", { children: t("verif.focusedOrder", { orderId: focusOrderId }) }), /* @__PURE__ */ jsx(Button, {
					size: "sm",
					variant: "ghost",
					className: "h-6 px-2",
					onClick: onClearFocus,
					children: t("verif.clearFocus")
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "rounded-lg border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-xs text-amber-600",
				children: t("verif.bankWarning")
			})
		] }), /* @__PURE__ */ jsx(CardContent, { children: submissions.length === 0 ? /* @__PURE__ */ jsx("p", {
			className: "py-6 text-sm text-muted-foreground",
			children: loading ? t("dash.loading") : t("dash.empty")
		}) : /* @__PURE__ */ jsxs("div", {
			className: "overflow-x-auto",
			children: [/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
				/* @__PURE__ */ jsx(TableHead, { children: t("verif.order") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("verif.source") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("verif.customer") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("verif.details") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("payments.amount") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.date") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("verif.status") }),
				/* @__PURE__ */ jsx(TableHead, {
					className: "text-end",
					children: t("dash.actions")
				})
			] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((submission) => {
				const actionable = isActionableVerification(submission.decision);
				return /* @__PURE__ */ jsxs(TableRow, {
					"data-testid": `verification-row-${submission.id}`,
					children: [
						/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsx("div", {
							className: "font-mono text-xs",
							children: submission.orderId
						}), /* @__PURE__ */ jsx("div", {
							className: "font-mono text-[10px] text-muted-foreground",
							children: submission.id
						})] }),
						/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, {
							variant: "outline",
							className: cn("border-transparent", submission.source.startsWith("pos") ? "bg-[var(--accent-tint)] text-[var(--blue-700)] dark:text-[var(--blue-400)]" : "bg-amber-500/15 text-amber-600"),
							children: t(submission.source.startsWith("pos") ? "dash.orderSource.pos" : "dash.orderSource.store")
						}) }),
						/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsx("div", {
							className: "font-medium",
							children: submission.customerName
						}), /* @__PURE__ */ jsx("div", {
							className: "text-xs text-muted-foreground",
							children: submission.phone
						})] }),
						/* @__PURE__ */ jsxs(TableCell, {
							className: "max-w-[240px]",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "text-xs",
									children: submission.senderName || t(`checkout.method.${submission.method}.short`)
								}),
								/* @__PURE__ */ jsx("div", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: submission.customerRef || submission.note || t("verif.awaitingProof")
								}),
								submission.transferredAt && /* @__PURE__ */ jsx("div", {
									className: "text-[11px] text-muted-foreground",
									children: formatTime(submission.transferredAt, lang)
								})
							]
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap font-bold",
							children: formatMoney(submission.total, settings.currency)
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap text-xs",
							children: formatTime(submission.createdAt, lang)
						}),
						/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, {
							className: cn("border-transparent", decisionTone(submission.decision)),
							children: t(`verif.status.${submission.decision}`)
						}) }),
						/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap justify-end gap-1.5",
							children: [submission.evidenceKey && /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7 px-2",
								disabled: evidenceBusyId === submission.id,
								onClick: () => openEvidence(submission),
								children: [/* @__PURE__ */ jsx(FileImage, { className: "size-3.5" }), t("verif.viewEvidence")]
							}), actionable && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7 border-success/30 px-2 text-success hover:bg-success/10 hover:text-success",
								onClick: () => onReview({
									mode: "approve",
									submission
								}),
								children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "size-3.5" }), t("verif.approve")]
							}), /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 px-2 text-destructive hover:text-destructive",
								onClick: () => onReview({
									mode: "reject",
									submission
								}),
								children: [/* @__PURE__ */ jsx(XCircle, { className: "size-3.5" }), t("verif.reject")]
							})] })]
						}) })
					]
				}, submission.id);
			}) })] }), /* @__PURE__ */ jsx(PaginationBar, {
				total: grid.total,
				page: grid.page,
				pageSize: grid.pageSize,
				pageCount: grid.pageCount,
				onPage: grid.setPage,
				onPageSize: grid.setPageSize,
				testId: "verification-queue"
			})]
		}) })]
	});
}
// src/components/dashboard/PaymentVerificationPanel.tsx
/**
* Admin payment-verification tab.
*
* The queue and the end-of-day cash drawer are deliberately separate cards:
* one reviews individual bank/outlet transfers, the other reconciles physical
* cash. The queue list lives in a hook so both stay easy to reason about.
*/
function PaymentVerificationPanel({ focusOrderId, onClearFocus }) {
	const { t } = useI18n();
	const [reviewAction, setReviewAction] = useState(null);
	const queue = useVerificationQueue({
		t,
		focusOrderId
	});
	const changeStatus = (next) => {
		queue.setStatus(focusOrderId ? "all" : next);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "grid gap-6",
		children: [
			/* @__PURE__ */ jsx(VerificationQueueCard, {
				submissions: queue.submissions,
				loading: queue.loading,
				status: queue.status,
				focusOrderId,
				onStatusChange: changeStatus,
				onReload: () => void queue.reload(),
				onReview: setReviewAction,
				onClearFocus: onClearFocus ?? (() => void 0)
			}),
			/* @__PURE__ */ jsx(CashDrawerCard, {}),
			reviewAction && /* @__PURE__ */ jsx(ReviewDialog, {
				action: reviewAction,
				onClose: () => setReviewAction(null),
				onReviewed: queue.reload
			}, `${reviewAction.mode}-${reviewAction.submission.id}`)
		]
	});
}
// src/components/ui/dropdown-menu.tsx
var DropdownMenu = DropdownMenuPrimitive.Root;
var DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
var DropdownMenuSubTrigger = React.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ jsxs(DropdownMenuPrimitive.SubTrigger, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ jsx(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;
var DropdownMenuSubContent = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenuPrimitive.SubContent, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;
var DropdownMenuContent = React.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ jsx(DropdownMenuPrimitive.Content, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;
var DropdownMenuItem = React.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenuPrimitive.Item, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;
var DropdownMenuCheckboxItem = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(DropdownMenuPrimitive.CheckboxItem, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ jsx("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ jsx(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;
var DropdownMenuRadioItem = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(DropdownMenuPrimitive.RadioItem, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ jsx("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ jsx(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;
var DropdownMenuLabel = React.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenuPrimitive.Label, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;
var DropdownMenuSeparator = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(DropdownMenuPrimitive.Separator, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ jsx("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
// src/components/dashboard/ClientsPanel.tsx
function ClientTypeBadge({ type }) {
	const { t } = useI18n();
	return /* @__PURE__ */ jsx(Badge, {
		variant: "outline",
		className: cn("border-transparent", {
			both: "bg-violet-500/15 text-violet-600",
			clinic: "bg-primary/15 text-primary",
			store: "bg-amber-500/15 text-amber-600",
			new: "bg-muted text-muted-foreground"
		}[type ?? "new"]),
		children: t(`clients.type.${type ?? "new"}`)
	});
}
function SummaryCard({ label, value, icon: Icon, tone }) {
	return /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(CardContent, {
		className: "flex items-center justify-between p-4",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
			className: "text-xs font-medium text-muted-foreground",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			className: "mt-1 text-xl font-bold",
			children: value
		})] }), /* @__PURE__ */ jsx(Icon, { className: cn("size-5", tone) })]
	}) });
}
function ClientDetailView({ id, onBack }) {
	const { t, lang, tOr } = useI18n();
	const { settings } = useClinicStore();
	const [detail, setDetail] = useState(null);
	const [loading, setLoading] = useState(true);
	const [settling, setSettling] = useState(null);
	const load = () => {
		setLoading(true);
		getClient(id).then(setDetail).catch(() => toast.error(t("dash.toast.error"))).finally(() => setLoading(false));
	};
	useEffect(load, [id]);
	if (loading && !detail) return /* @__PURE__ */ jsx("div", {
		className: "grid min-h-[300px] place-items-center text-sm text-muted-foreground",
		children: t("dash.loading")
	});
	if (!detail) return /* @__PURE__ */ jsx("div", {
		className: "rounded-xl border border-border p-10 text-center text-sm text-muted-foreground",
		children: t("dash.empty")
	});
	const c = detail.client;
	const next = detail.stats.nextAppointment;
	const settlingPayment = detail.payments.find((p) => p.id === settling) ?? null;
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs(Button, {
				variant: "ghost",
				size: "sm",
				onClick: onBack,
				className: "-ms-2 text-muted-foreground",
				children: [
					/* @__PURE__ */ jsx(ArrowLeft, { className: "size-4 me-1" }),
					" ",
					t("clients.back")
				]
			}),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsxs(CardTitle, {
				className: "flex flex-wrap items-center gap-2 text-lg",
				children: [c.fullName, /* @__PURE__ */ jsx(ClientTypeBadge, { type: typeOf(detail) })]
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("clients.detailHint") })] }), /* @__PURE__ */ jsxs(CardContent, {
				className: "flex flex-wrap items-center gap-4 text-sm text-muted-foreground",
				children: [
					c.phone && /* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(Phone, { className: "size-3.5" }),
							" ",
							c.phone
						]
					}),
					c.email && /* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(Mail, { className: "size-3.5" }),
							" ",
							c.email
						]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(Users, { className: "size-3.5" }),
							" ",
							t("clients.visits"),
							": ",
							detail.stats.visitsCount
						]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(PawPrint, { className: "size-3.5" }),
							" ",
							t("clients.pets"),
							": ",
							detail.pets.length
						]
					})
				]
			})] }),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ jsx(SummaryCard, {
						label: t("clients.stats.visits"),
						value: String(detail.stats.visitsCount),
						icon: CalendarDays,
						tone: "text-primary"
					}),
					/* @__PURE__ */ jsx(SummaryCard, {
						label: t("clients.stats.completed"),
						value: String(detail.stats.completedCount),
						icon: CheckCircle2,
						tone: "text-success"
					}),
					/* @__PURE__ */ jsx(SummaryCard, {
						label: t("clients.stats.paidVisit"),
						value: formatMoney(detail.stats.paidVisit, settings.currency),
						icon: Banknote,
						tone: "text-success"
					}),
					/* @__PURE__ */ jsx(SummaryCard, {
						label: t("clients.stats.outstandingVisit"),
						value: formatMoney(detail.stats.outstandingVisit, settings.currency),
						icon: ReceiptText,
						tone: detail.stats.outstandingVisit > 0 ? "text-amber-500" : "text-muted-foreground"
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, {
					className: "pb-2",
					children: /* @__PURE__ */ jsx(CardTitle, {
						className: "text-sm",
						children: t("clients.nextAppointment")
					})
				}), /* @__PURE__ */ jsx(CardContent, {
					className: "text-sm",
					children: next ? /* @__PURE__ */ jsxs("p", { children: [
						formatDate$1(next.date, lang),
						" · ",
						next.time,
						" — ",
						next.petName,
						" (",
						tOr(`animal.${next.pet?.species ?? next.petName}`, next.pet?.species ?? next.petName),
						")",
						" · ",
						next.doctorName
					] }) : /* @__PURE__ */ jsx("p", {
						className: "text-muted-foreground",
						children: t("clients.noNext")
					})
				})] }), /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, {
					className: "pb-2",
					children: /* @__PURE__ */ jsx(CardTitle, {
						className: "text-sm",
						children: t("clients.followUp")
					})
				}), /* @__PURE__ */ jsx(CardContent, {
					className: "text-sm",
					children: detail.stats.followUpDate ? /* @__PURE__ */ jsx("p", { children: formatDate$1(detail.stats.followUpDate, lang) }) : /* @__PURE__ */ jsx("p", {
						className: "text-muted-foreground",
						children: t("clients.noFollowUp")
					})
				})] })]
			}),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("clients.section.payments")
			}) }), /* @__PURE__ */ jsx(CardContent, { children: detail.payments.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "py-4 text-center text-sm text-muted-foreground",
				children: t("clients.section.paymentsEmpty")
			}) : /* @__PURE__ */ jsx("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.date") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.title") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("clients.type") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.method") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("payments.amount")
					}),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.status") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("clients.bill.items") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("dash.actions")
					})
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: detail.payments.map((p) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: formatDate$1(p.date, lang)
					}),
					/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsx("div", {
						className: "font-medium",
						children: p.title
					}), p.requestedBy && /* @__PURE__ */ jsx("div", {
						className: "text-[11px] text-muted-foreground",
						children: p.requestedBy
					})] }),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentKindBadge, { kind: p.kind }) }),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentMethodBadge, { method: p.method }) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-end font-bold",
						children: formatMoney(p.amount, settings.currency)
					}),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentStatusBadge, { status: p.status }) }),
					/* @__PURE__ */ jsx(TableCell, { children: (p.items?.length ?? 0) > 0 ? p.items?.length : "—" }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: p.status !== "paid" && /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "outline",
							className: "h-7",
							onClick: () => setSettling(p.id),
							children: t("payments.settle")
						})
					})
				] }, p.id)) })] })
			}) })] }),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, {
					className: "text-base",
					children: t("clients.section.appointments")
				}) }), /* @__PURE__ */ jsx(CardContent, { children: detail.bookings.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "py-4 text-center text-sm text-muted-foreground",
					children: t("clients.section.appointmentsEmpty")
				}) : /* @__PURE__ */ jsx("div", {
					className: "space-y-3",
					children: detail.bookings.map((b) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-lg border border-border p-3",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsxs("p", {
									className: "text-sm font-semibold",
									children: [
										formatDate$1(b.date, lang),
										" · ",
										b.time,
										" — ",
										b.petName
									]
								}), /* @__PURE__ */ jsx(StatusBadge, { status: b.status })]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: b.doctorName
							}),
							b.diagnosis && /* @__PURE__ */ jsxs("p", {
								className: "mt-2 rounded bg-muted/60 p-2 text-xs",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "font-semibold",
										children: [t("dash.diagnosis"), ":"]
									}),
									" ",
									b.diagnosis
								]
							})
						]
					}, b.id))
				}) })] }), /* @__PURE__ */ jsxs("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, {
						className: "text-base",
						children: t("clients.section.pets")
					}) }), /* @__PURE__ */ jsx(CardContent, { children: detail.pets.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "py-4 text-center text-sm text-muted-foreground",
						children: t("clients.section.petsEmpty")
					}) : /* @__PURE__ */ jsx("div", {
						className: "space-y-2",
						children: detail.pets.map((p) => /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between rounded-lg border border-border p-3",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold",
								children: p.name
							}), /* @__PURE__ */ jsxs("p", {
								className: "text-xs text-muted-foreground",
								children: [
									tOr(`animal.${p.species}`, p.species),
									p.breed ? ` · ${p.breed}` : "",
									p.photo && /* @__PURE__ */ jsx("img", {
										src: p.photo,
										alt: p.name,
										className: "mt-1 inline-block size-10 rounded-lg border object-cover"
									})
								]
							})] }), p.weightKg ? /* @__PURE__ */ jsxs(Badge, {
								variant: "outline",
								children: [p.weightKg, " kg"]
							}) : null]
						}, p.id))
					}) })] }), /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, {
						className: "text-base",
						children: t("clients.section.prescriptions")
					}) }), /* @__PURE__ */ jsx(CardContent, { children: detail.prescriptions.length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "py-4 text-center text-sm text-muted-foreground",
						children: t("clients.section.prescriptionsEmpty")
					}) : /* @__PURE__ */ jsx("div", {
						className: "space-y-2",
						children: detail.prescriptions.map((rx) => /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between gap-2 rounded-lg border border-border p-3",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ jsxs("p", {
									className: "truncate text-sm font-semibold",
									children: [/* @__PURE__ */ jsx(ClipboardList, { className: "me-1 inline size-3.5 text-muted-foreground" }), rx.rxNumber]
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs text-muted-foreground",
									children: rx.issuedAt ? formatTime(rx.issuedAt, lang) : rx.followUpDate
								})]
							}), /* @__PURE__ */ jsx(Badge, {
								variant: "outline",
								children: t(`rx.status.${rx.status}`)
							})]
						}, rx.id))
					}) })] })]
				})]
			}),
			settlingPayment && /* @__PURE__ */ jsx(PaymentSettleDialog, {
				payment: settlingPayment,
				onClose: () => {
					setSettling(null);
					load();
				}
			})
		]
	});
}
function typeOf(detail) {
	const bookingsCount = detail.stats.bookingsCount;
	const ordersCount = detail.orders.length;
	if (bookingsCount > 0 && ordersCount > 0) return "both";
	if (bookingsCount > 0) return "clinic";
	if (ordersCount > 0) return "store";
	return "new";
}
function AddClientDialog({ onClose, onDone }) {
	const { t } = useI18n();
	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [password, setPassword] = useState("");
	const [busy, setBusy] = useState(false);
	const save = async () => {
		if (!fullName.trim() || !email.trim() || password.length < 6) {
			toast.error(t("clients.addInvalid"));
			return;
		}
		setBusy(true);
		try {
			await createClient({
				fullName: fullName.trim(),
				email,
				phone,
				password
			});
			toast.success(t("clients.addDone"));
			onDone();
			onClose();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : t("dash.toast.error"));
			setBusy(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "sm:max-w-lg",
			"data-testid": "client-create-dialog",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsxs(DialogTitle, { children: [/* @__PURE__ */ jsx(UserPlus, { className: "me-2 inline size-4 text-primary" }), t("clients.add")] }), /* @__PURE__ */ jsx(DialogDescription, { children: t("clients.addDesc") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "client-create-name",
								children: t("clients.form.name")
							}), /* @__PURE__ */ jsx(Input, {
								id: "client-create-name",
								"data-testid": "client-create-name",
								value: fullName,
								onChange: (e) => setFullName(e.target.value),
								maxLength: 120
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "client-create-email",
								children: t("clients.form.email")
							}), /* @__PURE__ */ jsx(Input, {
								id: "client-create-email",
								"data-testid": "client-create-email",
								type: "email",
								value: email,
								onChange: (e) => setEmail(e.target.value),
								maxLength: 200
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "client-create-phone",
								children: t("clients.form.phone")
							}), /* @__PURE__ */ jsx(Input, {
								id: "client-create-phone",
								"data-testid": "client-create-phone",
								value: phone,
								onChange: (e) => setPhone(e.target.value),
								maxLength: 40
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "client-create-password",
								children: t("clients.form.password")
							}), /* @__PURE__ */ jsx(Input, {
								id: "client-create-password",
								"data-testid": "client-create-password",
								type: "password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								minLength: 6,
								autoComplete: "new-password"
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					onClick: onClose,
					"data-testid": "client-create-cancel",
					children: t("clients.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: save,
					disabled: busy,
					"data-testid": "client-create-submit",
					children: busy ? "…" : t("clients.add")
				})] })
			]
		})
	});
}
function NotifyClientDialog({ client, onClose, onDone }) {
	const { t } = useI18n();
	const [title, setTitle] = useState("");
	const [body, setBody] = useState("");
	const [busy, setBusy] = useState(false);
	const send = async () => {
		if (!title.trim() || !body.trim()) {
			toast.error(t("clients.notifyEmpty"));
			return;
		}
		setBusy(true);
		try {
			await notifyClient(client.id, {
				title: title.trim(),
				body: body.trim()
			});
			toast.success(t("clients.notifySent"));
			onDone();
			onClose();
		} catch {
			toast.error(t("dash.toast.error"));
			setBusy(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "sm:max-w-lg",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsxs(DialogTitle, { children: [
					/* @__PURE__ */ jsx(BellRing, { className: "me-2 inline size-4 text-primary" }),
					t("clients.notify"),
					" — ",
					client.fullName
				] }), /* @__PURE__ */ jsx(DialogDescription, { children: t("clients.notifyDesc") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ jsx(Label, { children: t("clients.notifyTitle") }), /* @__PURE__ */ jsx(Input, {
							value: title,
							onChange: (e) => setTitle(e.target.value),
							placeholder: t("clients.notifyTitle"),
							maxLength: 200
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ jsx(Label, { children: t("clients.notifyBody") }), /* @__PURE__ */ jsx(Textarea, {
							value: body,
							onChange: (e) => setBody(e.target.value),
							rows: 5,
							maxLength: 2e3
						})]
					})]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					onClick: onClose,
					children: t("clients.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: send,
					disabled: busy,
					children: busy ? "…" : t("clients.confirm")
				})] })
			]
		})
	});
}
function ClientActions({ client, onView }) {
	const { t } = useI18n();
	const [confirming, setConfirming] = useState(null);
	const [notifying, setNotifying] = useState(false);
	const [busy, setBusy] = useState(false);
	const suspended = client.suspended === true;
	const doToggle = async () => {
		setBusy(true);
		try {
			await setClientSuspended(client.id, !suspended);
			toast.success(t(suspended ? "clients.activateDone" : "clients.suspendDone"));
			setConfirming(null);
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setBusy(false);
		}
	};
	const doDelete = async () => {
		setBusy(true);
		try {
			await deleteClient(client.id);
			toast.success(t("clients.deleteDone"));
			setConfirming(null);
		} catch {
			toast.error(t("dash.toast.error"));
			setBusy(false);
		}
	};
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs(DropdownMenu, { children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsx(Button, {
				size: "sm",
				variant: "ghost",
				className: "h-7 px-2",
				"aria-label": t("clients.actions"),
				title: t("clients.actions"),
				onClick: (event) => event.stopPropagation(),
				children: /* @__PURE__ */ jsx(MoreHorizontal, { className: "size-4" })
			})
		}), /* @__PURE__ */ jsxs(DropdownMenuContent, {
			align: "end",
			className: "w-44",
			children: [
				/* @__PURE__ */ jsx(DropdownMenuLabel, {
					className: "truncate",
					children: client.fullName
				}),
				/* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
				/* @__PURE__ */ jsxs(DropdownMenuItem, {
					onClick: onView,
					children: [
						/* @__PURE__ */ jsx(Eye, { className: "size-4" }),
						" ",
						t("clients.view")
					]
				}),
				/* @__PURE__ */ jsxs(DropdownMenuItem, {
					disabled: suspended,
					onClick: () => setNotifying(true),
					children: [
						/* @__PURE__ */ jsx(BellRing, { className: "size-4" }),
						" ",
						t("clients.notify")
					]
				}),
				/* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
				/* @__PURE__ */ jsxs(DropdownMenuItem, {
					onClick: () => setConfirming(suspended ? "activate" : "suspend"),
					children: [suspended ? /* @__PURE__ */ jsx(UserCheck, { className: "size-4" }) : /* @__PURE__ */ jsx(UserX, { className: "size-4" }), t(suspended ? "clients.activate" : "clients.suspend")]
				}),
				/* @__PURE__ */ jsxs(DropdownMenuItem, {
					className: "text-destructive focus:text-destructive",
					onClick: () => setConfirming("delete"),
					children: [
						/* @__PURE__ */ jsx(Delete, { className: "size-4" }),
						" ",
						t("clients.delete")
					]
				})
			]
		})] }),
		confirming && /* @__PURE__ */ jsx(AlertDialog, {
			open: true,
			onOpenChange: (o) => !o && setConfirming(null),
			children: /* @__PURE__ */ jsxs(AlertDialogContent, { children: [/* @__PURE__ */ jsxs(AlertDialogHeader, { children: [/* @__PURE__ */ jsx(AlertDialogTitle, { children: t(confirming === "delete" ? "clients.deleteTitle" : confirming === "suspend" ? "clients.suspendTitle" : "clients.activateTitle") }), /* @__PURE__ */ jsx(AlertDialogDescription, { children: t(confirming === "delete" ? "clients.deleteConfirm" : confirming === "suspend" ? "clients.suspendConfirm" : "clients.activateConfirm", { name: client.fullName }) })] }), /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [/* @__PURE__ */ jsx(AlertDialogCancel, {
				onClick: () => setConfirming(null),
				children: t("clients.cancel")
			}), /* @__PURE__ */ jsx(AlertDialogAction, {
				disabled: busy,
				onClick: confirming === "delete" ? doDelete : doToggle,
				className: confirming === "delete" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : void 0,
				children: busy ? t("dash.saving") : t("clients.confirm")
			})] })] })
		}),
		notifying && /* @__PURE__ */ jsx(NotifyClientDialog, {
			client,
			onClose: () => setNotifying(false),
			onDone: onView
		})
	] });
}
function SuspendedBadge({ suspended }) {
	const { t } = useI18n();
	if (!suspended) return null;
	return /* @__PURE__ */ jsx(Badge, {
		variant: "outline",
		className: "ms-2 border-transparent bg-destructive/10 text-destructive",
		children: t("clients.suspended")
	});
}
function WalkInClientDetailView({ id, onBack }) {
	const { t, lang, tOr } = useI18n();
	const { settings } = useClinicStore();
	const [detail, setDetail] = useState(null);
	useEffect(() => {
		let alive = true;
		getWalkInClient(id).then((data) => alive && setDetail(data)).catch(() => toast.error(t("dash.toast.error")));
		return () => {
			alive = false;
		};
	}, [id, t]);
	if (!detail) return /* @__PURE__ */ jsx("div", {
		className: "grid min-h-[300px] place-items-center text-sm text-muted-foreground",
		children: t("dash.loading")
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs(Button, {
				variant: "ghost",
				size: "sm",
				onClick: onBack,
				className: "-ms-2 text-muted-foreground",
				children: [
					/* @__PURE__ */ jsx(ArrowLeft, { className: "size-4 me-1" }),
					" ",
					t("clients.back")
				]
			}),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-lg",
				children: detail.fullName
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("clients.tabs.clinicHint") })] }), /* @__PURE__ */ jsxs(CardContent, {
				className: "flex flex-wrap gap-4 text-sm text-muted-foreground",
				children: [
					detail.phone && /* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(Phone, { className: "size-3.5" }),
							" ",
							detail.phone
						]
					}),
					detail.email && /* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(Mail, { className: "size-3.5" }),
							" ",
							detail.email
						]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(CalendarDays, { className: "size-3.5" }),
							" ",
							t("clients.visits"),
							": ",
							detail.visitsCount
						]
					}),
					/* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(ReceiptText, { className: "size-3.5" }),
							" ",
							t("clients.orders"),
							": ",
							detail.ordersCount
						]
					})
				]
			})] }),
			/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ jsx(SummaryCard, {
						label: t("clients.pets"),
						value: String(detail.petsCount),
						icon: PawPrint,
						tone: "text-primary"
					}),
					/* @__PURE__ */ jsx(SummaryCard, {
						label: t("clients.paid"),
						value: formatMoney(detail.totalPaid, settings.currency),
						icon: Banknote,
						tone: "text-success"
					}),
					/* @__PURE__ */ jsx(SummaryCard, {
						label: t("clients.outstanding"),
						value: formatMoney(detail.outstanding, settings.currency),
						icon: ReceiptText,
						tone: "text-amber-500"
					})
				]
			}),
			detail.bookings.length > 0 && /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("clients.section.appointments")
			}) }), /* @__PURE__ */ jsx(CardContent, {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.date") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("clients.pets") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.status") })
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: detail.bookings.map((b) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsxs(TableCell, { children: [
						formatDate$1(b.date, lang),
						" · ",
						b.time
					] }),
					/* @__PURE__ */ jsx(TableCell, { children: tOr(`animal.${b.petName}`, b.petName) }),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusBadge, { status: b.status }) })
				] }, b.id)) })] })
			})] }),
			detail.orders.length > 0 && /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("clients.section.orders")
			}) }), /* @__PURE__ */ jsx(CardContent, {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.date") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("clients.orders") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.status") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("payments.amount")
					})
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: detail.orders.map((o) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableCell, { children: formatTime(o.createdAt, lang) }),
					/* @__PURE__ */ jsxs(TableCell, { children: [
						Array.isArray(o.items) ? o.items.length : 0,
						" ",
						t("clients.bill.items")
					] }),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusBadge, { status: o.status }) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end font-bold",
						children: formatMoney(o.total, settings.currency)
					})
				] }, o.id)) })] })
			})] }),
			detail.payments.length > 0 && /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("clients.section.payments")
			}) }), /* @__PURE__ */ jsx(CardContent, {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.date") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.title") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("payments.amount")
					}),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.status") })
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: detail.payments.map((p) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableCell, { children: formatDate$1(p.date, lang) }),
					/* @__PURE__ */ jsx(TableCell, { children: p.title }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end font-bold",
						children: formatMoney(p.amount, settings.currency)
					}),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentStatusBadge, { status: p.status }) })
				] }, p.id)) })] })
			})] })
		]
	});
}
function WalkInClientsTab() {
	const { t, lang } = useI18n();
	const { settings } = useClinicStore();
	const [query, setQuery] = useState("");
	const [rows, setRows] = useState([]);
	const [loading, setLoading] = useState(true);
	const [selected, setSelected] = useState(null);
	const grid = useGrid(rows, "", [], 10);
	useEffect(() => {
		let alive = true;
		setLoading(true);
		loadWalkInClients(query).then((data) => alive && setRows(data)).catch(() => toast.error(t("dash.toast.error"))).finally(() => alive && setLoading(false));
		return () => {
			alive = false;
		};
	}, [query, t]);
	if (selected) return /* @__PURE__ */ jsx(WalkInClientDetailView, {
		id: selected,
		onBack: () => setSelected(null)
	}, selected);
	return /* @__PURE__ */ jsxs(Card, {
		"data-testid": "walk-in-clients-tab",
		children: [/* @__PURE__ */ jsxs(CardHeader, {
			className: "space-y-4",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("clients.tabs.clinic")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("clients.tabs.clinicHint") })] }), /* @__PURE__ */ jsx(SearchBox, {
				value: query,
				onChange: setQuery,
				placeholder: t("dash.search")
			})]
		}), /* @__PURE__ */ jsx(CardContent, { children: loading ? /* @__PURE__ */ jsx("p", {
			className: "py-10 text-center text-sm text-muted-foreground",
			children: t("dash.loading")
		}) : grid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
			className: "py-10 text-center text-sm text-muted-foreground",
			children: t("clients.empty")
		}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
				/* @__PURE__ */ jsx(TableHead, { children: t("clients.name") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("clients.contact") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("clients.visits") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("clients.orders") }),
				/* @__PURE__ */ jsx(TableHead, {
					className: "text-end",
					children: t("clients.paid")
				}),
				/* @__PURE__ */ jsx(TableHead, {
					className: "text-end",
					children: t("clients.outstanding")
				}),
				/* @__PURE__ */ jsx(TableHead, { children: t("clients.lastActivity") })
			] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((c) => /* @__PURE__ */ jsxs(TableRow, {
				"data-testid": `walk-in-client-${c.id}`,
				className: "cursor-pointer",
				onClick: () => setSelected(c.key),
				children: [
					/* @__PURE__ */ jsx(TableCell, {
						className: "font-medium",
						children: c.fullName
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-xs text-muted-foreground",
						children: c.phone || c.email || "—"
					}),
					/* @__PURE__ */ jsx(TableCell, { children: c.visitsCount }),
					/* @__PURE__ */ jsx(TableCell, { children: c.ordersCount }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end text-success",
						children: formatMoney(c.totalPaid, settings.currency)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: cn("text-end", c.outstanding > 0 ? "font-semibold text-amber-500" : "text-muted-foreground"),
						children: formatMoney(c.outstanding, settings.currency)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-sm text-muted-foreground",
						children: formatTime(c.lastActivity ?? "", lang)
					})
				]
			}, c.id)) })] })
		}), /* @__PURE__ */ jsx(PaginationBar, {
			total: grid.total,
			page: grid.page,
			pageSize: grid.pageSize,
			pageCount: grid.pageCount,
			onPage: grid.setPage,
			onPageSize: grid.setPageSize
		})] }) })]
	});
}
function ClientsPanel() {
	const { t, lang } = useI18n();
	const { clients, settings } = useClinicStore();
	const [query, setQuery] = useState("");
	const [typeFilter, setTypeFilter] = useState("all");
	const [tab, setTab] = useState("walk-ins");
	const [selectedId, setSelectedId] = useState(null);
	const [addingClient, setAddingClient] = useState(false);
	const grid = useGrid(clients.filter((c) => typeFilter === "all" || c.type === typeFilter), query, [
		"fullName",
		"email",
		"phone"
	]);
	if (selectedId) return /* @__PURE__ */ jsx(ClientDetailView, {
		id: selectedId,
		onBack: () => setSelectedId(null)
	}, selectedId);
	const totalOutstanding = clients.reduce((s, c) => s + c.outstanding, 0);
	const totalPaid = clients.reduce((s, c) => s + c.totalPaid, 0);
	return /* @__PURE__ */ jsxs(Tabs, {
		value: tab,
		onValueChange: (value) => {
			setTab(value);
			setSelectedId(null);
		},
		"data-testid": "clients-tabs",
		children: [
			/* @__PURE__ */ jsxs(TabsList, {
				className: "mb-4",
				children: [/* @__PURE__ */ jsxs(TabsTrigger, {
					value: "walk-ins",
					"data-testid": "clients-tab-clinic",
					children: [
						/* @__PURE__ */ jsx(Stethoscope, { className: "me-2 size-4" }),
						" ",
						t("clients.tabs.clinic")
					]
				}), /* @__PURE__ */ jsxs(TabsTrigger, {
					value: "registered",
					"data-testid": "clients-tab-website",
					children: [
						/* @__PURE__ */ jsx(Globe2, { className: "me-2 size-4" }),
						" ",
						t("clients.tabs.website")
					]
				})]
			}),
			/* @__PURE__ */ jsx(TabsContent, {
				value: "walk-ins",
				children: /* @__PURE__ */ jsx(WalkInClientsTab, {})
			}),
			/* @__PURE__ */ jsx(TabsContent, {
				value: "registered",
				children: /* @__PURE__ */ jsxs("div", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							children: [
								/* @__PURE__ */ jsx(SummaryCard, {
									label: t("clients.name"),
									value: String(clients.length),
									icon: Users,
									tone: "text-primary"
								}),
								/* @__PURE__ */ jsx(SummaryCard, {
									label: t("payments.summary.collected"),
									value: formatMoney(totalPaid, settings.currency),
									icon: Banknote,
									tone: "text-success"
								}),
								/* @__PURE__ */ jsx(SummaryCard, {
									label: t("payments.summary.pending"),
									value: formatMoney(totalOutstanding, settings.currency),
									icon: ReceiptText,
									tone: totalOutstanding > 0 ? "text-amber-500" : "text-muted-foreground"
								}),
								/* @__PURE__ */ jsx(SummaryCard, {
									label: t("clients.type.both"),
									value: String(clients.filter((c) => c.type === "both").length),
									icon: PawPrint,
									tone: "text-violet-500"
								})
							]
						}),
						/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, {
							className: "space-y-4",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
									className: "text-base",
									children: t("dash.clients")
								}), /* @__PURE__ */ jsx(CardDescription, { children: t("clients.tabs.websiteHint") })] }), /* @__PURE__ */ jsxs(Button, {
									onClick: () => setAddingClient(true),
									"data-testid": "client-create-button",
									children: [/* @__PURE__ */ jsx(UserPlus, { className: "me-2 size-4" }), t("clients.add")]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ jsx(SearchBox, {
									value: query,
									onChange: setQuery,
									placeholder: t("dash.search")
								}), /* @__PURE__ */ jsx("div", {
									className: "flex flex-wrap gap-2",
									children: [
										"all",
										"new",
										"clinic",
										"store",
										"both"
									].map((v) => /* @__PURE__ */ jsx("button", {
										onClick: () => {
											setTypeFilter(v);
											grid.setPage(1);
										},
										className: cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", typeFilter === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"),
										children: v === "all" ? t("dash.filterAll") : t(`clients.type.${v}`)
									}, v))
								})]
							})]
						}), /* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsx("p", {
							className: "mb-3 text-xs text-muted-foreground",
							children: t("dash.showing", {
								count: String(grid.total),
								rows: t("dash.rows")
							})
						}), grid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
							className: "py-10 text-center text-sm text-muted-foreground",
							children: t("clients.empty")
						}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
								/* @__PURE__ */ jsx(TableHead, { children: t("clients.name") }),
								/* @__PURE__ */ jsx(TableHead, { children: t("clients.type") }),
								/* @__PURE__ */ jsx(TableHead, { children: t("clients.pets") }),
								/* @__PURE__ */ jsx(TableHead, { children: t("clients.visits") }),
								/* @__PURE__ */ jsx(TableHead, { children: t("clients.orders") }),
								/* @__PURE__ */ jsx(TableHead, {
									className: "text-end",
									children: t("clients.paid")
								}),
								/* @__PURE__ */ jsx(TableHead, {
									className: "text-end",
									children: t("clients.outstanding")
								}),
								/* @__PURE__ */ jsx(TableHead, { children: t("clients.lastActivity") }),
								/* @__PURE__ */ jsx(TableHead, {
									className: "text-end",
									children: t("dash.actions")
								})
							] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((c) => /* @__PURE__ */ jsxs(TableRow, {
								"data-testid": `client-row-${c.id}`,
								className: "cursor-pointer",
								onClick: () => setSelectedId(c.id),
								children: [
									/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsxs("div", {
										className: "whitespace-nowrap font-medium",
										children: [c.fullName, /* @__PURE__ */ jsx(SuspendedBadge, { suspended: c.suspended })]
									}), /* @__PURE__ */ jsx("div", {
										className: "whitespace-nowrap text-xs text-muted-foreground",
										children: c.phone || c.email || "—"
									})] }),
									/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(ClientTypeBadge, { type: c.type }) }),
									/* @__PURE__ */ jsx(TableCell, { children: c.petsCount }),
									/* @__PURE__ */ jsx(TableCell, { children: c.bookingsCount }),
									/* @__PURE__ */ jsx(TableCell, { children: c.ordersCount }),
									/* @__PURE__ */ jsx(TableCell, {
										className: "whitespace-nowrap text-end text-success",
										children: formatMoney(c.totalPaid, settings.currency)
									}),
									/* @__PURE__ */ jsx(TableCell, {
										className: cn("whitespace-nowrap text-end", c.outstanding > 0 ? "font-semibold text-amber-500" : "text-muted-foreground"),
										children: formatMoney(c.outstanding, settings.currency)
									}),
									/* @__PURE__ */ jsx(TableCell, {
										className: "whitespace-nowrap text-sm text-muted-foreground",
										children: formatTime(c.lastActivity, lang)
									}),
									/* @__PURE__ */ jsx(TableCell, {
										className: "text-end",
										onClick: (event) => event.stopPropagation(),
										children: /* @__PURE__ */ jsx(ClientActions, {
											client: c,
											onView: () => setSelectedId(c.id)
										})
									})
								]
							}, c.id)) })] })
						}), /* @__PURE__ */ jsx(PaginationBar, {
							total: grid.total,
							page: grid.page,
							pageSize: grid.pageSize,
							pageCount: grid.pageCount,
							onPage: grid.setPage,
							onPageSize: grid.setPageSize
						})] })] })] }),
						addingClient && /* @__PURE__ */ jsx(AddClientDialog, {
							onClose: () => setAddingClient(false),
							onDone: () => {
								setQuery("");
								setTypeFilter("all");
								grid.setPage(1);
							}
						})
					]
				})
			})
		]
	});
}
// src/components/dashboard/DoctorsPanel.tsx
var EMPTY_DOCTOR = {
	name: "",
	title: "",
	licenseNumber: "",
	signatureImage: "",
	specialization: "",
	experience: "",
	rating: "4.8",
	bio: "",
	tags: "",
	pets: "",
	days: "Mon, Tue, Wed, Thu, Fri, Sat"
};
function DoctorDialog({ doctor, onClose }) {
	const { t } = useI18n();
	const [form, setForm] = useState(() => doctor ? {
		name: doctor.name,
		title: doctor.title ?? "",
		licenseNumber: doctor.licenseNumber ?? "",
		signatureImage: doctor.signatureImage ?? "",
		specialization: doctor.specialization,
		experience: doctor.experience,
		rating: String(doctor.rating),
		bio: doctor.bio,
		tags: doctor.tags.join(", "),
		pets: doctor.pets.join(", "),
		days: doctor.days.join(", ")
	} : EMPTY_DOCTOR);
	const [saving, setSaving] = useState(false);
	const set = (k, v) => setForm((f) => ({
		...f,
		[k]: v
	}));
	const save = async () => {
		if (saving) return;
		const initials = form.name.trim().split(/\s+/).map((p) => p[0]).join("").toUpperCase().slice(0, 2) || "DR";
		setSaving(true);
		try {
			await saveDoctor({
				id: doctor?.id ?? `dr-${Date.now().toString(36)}`,
				name: form.name.trim() || t("dash.unnamed"),
				title: form.title.trim(),
				licenseNumber: form.licenseNumber.trim(),
				signatureImage: form.signatureImage,
				specialization: form.specialization.trim(),
				experience: form.experience.trim(),
				rating: Math.min(5, Math.max(1, Number(form.rating) || 4.8)),
				bio: form.bio.trim(),
				initials,
				days: form.days.split(",").map((d) => d.trim()).filter(Boolean),
				tags: form.tags.split(",").map((x) => x.trim()).filter(Boolean),
				pets: form.pets.split(",").map((x) => x.trim()).filter(Boolean)
			});
			toast.success(t("dash.toast.saved"));
			onClose();
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setSaving(false);
		}
	};
	const onPickSignature = (file) => {
		const objectUrl = URL.createObjectURL(file);
		const img = new Image();
		const release = () => URL.revokeObjectURL(objectUrl);
		img.onload = () => {
			release();
			const canvas = document.createElement("canvas");
			const scale = Math.min(1, 400 / Math.max(img.width, img.height));
			canvas.width = Math.round(img.width * scale);
			canvas.height = Math.round(img.height * scale);
			const ctx = canvas.getContext("2d");
			if (!ctx) {
				toast.error(t("dash.signatureInvalid"));
				return;
			}
			ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
			set("signatureImage", canvas.toDataURL("image/png"));
		};
		img.onerror = () => {
			release();
			toast.error(t("dash.signatureInvalid"));
		};
		img.src = objectUrl;
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (open) => {
			if (!open && !saving) onClose();
		},
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "max-h-[90dvh] overflow-y-auto sm:max-w-lg",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: doctor ? t("dash.editDoctor") : t("dash.addDoctor") }), /* @__PURE__ */ jsx(DialogDescription, { children: t("dash.doctors.hint") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.name"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.name,
								onChange: (e) => set("name", e.target.value)
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: t("dash.form.title"),
								children: /* @__PURE__ */ jsx(Input, {
									value: form.title,
									onChange: (e) => set("title", e.target.value),
									placeholder: t("dash.form.titlePlaceholder")
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: t("dash.form.license"),
								children: /* @__PURE__ */ jsx(Input, {
									value: form.licenseNumber,
									onChange: (e) => set("licenseNumber", e.target.value),
									placeholder: "VET-EG-0000"
								})
							})]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.signature"),
							children: form.signatureImage ? /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ jsx("img", {
									src: form.signatureImage,
									alt: t("dash.form.signature"),
									className: "h-14 rounded-lg border border-border bg-muted object-contain px-2"
								}), /* @__PURE__ */ jsx(Button, {
									type: "button",
									size: "sm",
									variant: "outline",
									onClick: () => set("signatureImage", ""),
									children: t("dash.form.signatureRemove")
								})]
							}) : /* @__PURE__ */ jsxs("label", {
								className: "flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-border p-4 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground",
								children: [t("dash.form.signatureUpload"), /* @__PURE__ */ jsx("input", {
									type: "file",
									accept: "image/*",
									className: "hidden",
									onChange: (e) => {
										const file = e.target.files?.[0];
										if (file) onPickSignature(file);
										e.target.value = "";
									}
								})]
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.specialization"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.specialization,
								onChange: (e) => set("specialization", e.target.value)
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: t("dash.form.experience"),
								children: /* @__PURE__ */ jsx(Input, {
									value: form.experience,
									onChange: (e) => set("experience", e.target.value)
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: t("dash.form.rating"),
								children: /* @__PURE__ */ jsx(Input, {
									type: "number",
									min: 1,
									max: 5,
									step: .1,
									value: form.rating,
									onChange: (e) => set("rating", e.target.value)
								})
							})]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.bio"),
							children: /* @__PURE__ */ jsx(Textarea, {
								rows: 2,
								value: form.bio,
								onChange: (e) => set("bio", e.target.value)
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.pets"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.pets,
								onChange: (e) => set("pets", e.target.value)
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.tags"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.tags,
								onChange: (e) => set("tags", e.target.value)
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.days"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.days,
								onChange: (e) => set("days", e.target.value)
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					onClick: onClose,
					disabled: saving,
					children: t("dash.close")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: save,
					disabled: saving || !form.name.trim(),
					children: saving ? t("dash.saving") : t("dash.save")
				})] })
			]
		})
	});
}
function DoctorsPanel() {
	const { t, tOr } = useI18n();
	const { doctors } = useClinicStore();
	const [editing, setEditing] = useState(null);
	const [query, setQuery] = useState("");
	const [pendingDelete, setPendingDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);
	const { sort, toggle } = useSortState("name");
	const grid = useGrid(sortedSlice(doctors, sort, {
		name: (a, b) => a.name.localeCompare(b.name),
		spec: (a, b) => a.specialization.localeCompare(b.specialization),
		rating: (a, b) => a.rating - b.rating
	}), query, [
		"name",
		"specialization",
		"experience"
	]);
	const confirmDelete = async () => {
		if (!pendingDelete || deleting) return;
		setDeleting(true);
		try {
			await deleteDoctor(pendingDelete.id);
			toast.success(t("dash.toast.deleted"));
			setPendingDelete(null);
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setDeleting(false);
		}
	};
	return /* @__PURE__ */ jsxs(Card, { children: [
		/* @__PURE__ */ jsxs(CardHeader, {
			className: "flex flex-row flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("dash.doctors")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.doctors.hint") })] }), /* @__PURE__ */ jsxs(Button, {
				size: "sm",
				onClick: () => setEditing("new"),
				children: [
					/* @__PURE__ */ jsx(Plus, { className: "size-4" }),
					" ",
					t("dash.addDoctor")
				]
			})]
		}),
		/* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center gap-3",
			children: [/* @__PURE__ */ jsx(SearchBox, {
				value: query,
				onChange: setQuery,
				placeholder: t("dash.search")
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center gap-1.5",
				children: [
					/* @__PURE__ */ jsx(SortChip, {
						label: t("dash.sort.name"),
						active: sort.key === "name",
						dir: sort.dir,
						onToggle: () => toggle("name")
					}),
					/* @__PURE__ */ jsx(SortChip, {
						label: t("dash.sort.spec"),
						active: sort.key === "spec",
						dir: sort.dir,
						onToggle: () => toggle("spec")
					}),
					/* @__PURE__ */ jsx(SortChip, {
						label: t("dash.sort.rating"),
						active: sort.key === "rating",
						dir: sort.dir,
						onToggle: () => toggle("rating", true)
					})
				]
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "overflow-x-auto",
			children: [
				/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.name") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.specialization") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.experience") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.rating") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.days") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("dash.actions")
					})
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((d) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap font-medium",
						children: tOr(`doc.${d.id}.name`, d.name)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: tOr(`doc.${d.id}.spec`, d.specialization)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: tOr(`doc.${d.id}.exp`, d.experience)
					}),
					/* @__PURE__ */ jsxs(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: ["★ ", d.rating.toFixed(1)]
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: d.days.map((day) => tOr(`day.${day}`, day)).join(", ")
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-1.5",
							children: [/* @__PURE__ */ jsx(Button, {
								type: "button",
								size: "sm",
								variant: "outline",
								className: "h-7",
								onClick: () => setEditing(d),
								children: t("dash.edit")
							}), /* @__PURE__ */ jsx(Button, {
								type: "button",
								size: "sm",
								variant: "ghost",
								className: "h-7 px-2 text-muted-foreground hover:text-destructive",
								"aria-label": t("dash.delete"),
								onClick: () => setPendingDelete(d),
								children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
							})]
						})
					})
				] }, d.id)) })] }),
				grid.slice.length === 0 && /* @__PURE__ */ jsx("p", {
					className: "py-10 text-center text-sm text-muted-foreground",
					children: t("dash.empty")
				}),
				/* @__PURE__ */ jsx(PaginationBar, {
					total: grid.total,
					page: grid.page,
					pageSize: grid.pageSize,
					pageCount: grid.pageCount,
					onPage: grid.setPage,
					onPageSize: grid.setPageSize
				})
			]
		})] }),
		editing && /* @__PURE__ */ jsx(DoctorDialog, {
			doctor: editing === "new" ? null : editing,
			onClose: () => setEditing(null)
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: pendingDelete !== null,
			title: t("dash.delete"),
			description: t("dash.cannotUndo"),
			busy: deleting,
			onConfirm: confirmDelete,
			onClose: () => !deleting && setPendingDelete(null)
		})
	] });
}
// src/components/dashboard/ServicesPanel.tsx
function ServiceDialog({ service, onClose }) {
	const { t } = useI18n();
	const [form, setForm] = useState({
		title: service?.title ?? "",
		description: service?.description ?? "",
		price: service?.price != null ? String(service.price) : "0"
	});
	const [saving, setSaving] = useState(false);
	const save = async () => {
		if (saving) return;
		const raw = form.price.trim();
		const value = Number.parseFloat(raw);
		if (!form.title.trim()) return;
		if (!raw || !Number.isFinite(value) || value < 0) {
			toast.error(t("dash.form.product.requiredPrice"));
			return;
		}
		setSaving(true);
		try {
			await saveService({
				slug: service?.slug ?? `svc-${Date.now().toString(36)}`,
				icon: service?.icon ?? "Stethoscope",
				title: form.title.trim(),
				description: form.description.trim(),
				price: value
			});
			toast.success(t("dash.toast.saved"));
			onClose();
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "sm:max-w-md",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: service ? t("dash.editService") : t("dash.addService") }), /* @__PURE__ */ jsx(DialogDescription, { children: t("dash.services.hint") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.service.title"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.title,
								onChange: (e) => setForm((f) => ({
									...f,
									title: e.target.value
								}))
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.service.desc"),
							children: /* @__PURE__ */ jsx(Textarea, {
								rows: 3,
								value: form.description,
								onChange: (e) => setForm((f) => ({
									...f,
									description: e.target.value
								}))
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.service.price"),
							children: /* @__PURE__ */ jsx(Input, {
								type: "number",
								min: "0",
								step: "0.01",
								value: form.price,
								onChange: (e) => setForm((f) => ({
									...f,
									price: e.target.value
								}))
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					onClick: onClose,
					disabled: saving,
					children: t("dash.close")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: save,
					disabled: saving || !form.title.trim(),
					children: saving ? t("dash.saving") : t("dash.save")
				})] })
			]
		})
	});
}
function ServicesPanel() {
	const { t, tOr } = useI18n();
	const { services, settings } = useClinicStore();
	const [editing, setEditing] = useState(null);
	const [query, setQuery] = useState("");
	const [pendingDelete, setPendingDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);
	const grid = useGrid(services, query, ["title", "description"]);
	const confirmDelete = async () => {
		if (!pendingDelete || deleting) return;
		setDeleting(true);
		try {
			await deleteService(pendingDelete.slug);
			toast.success(t("dash.toast.deleted"));
			setPendingDelete(null);
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setDeleting(false);
		}
	};
	return /* @__PURE__ */ jsxs(Card, { children: [
		/* @__PURE__ */ jsxs(CardHeader, {
			className: "flex flex-row flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("dash.services")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.services.hint") })] }), /* @__PURE__ */ jsxs(Button, {
				size: "sm",
				onClick: () => setEditing("new"),
				children: [
					/* @__PURE__ */ jsx(Plus, { className: "size-4" }),
					" ",
					t("dash.addService")
				]
			})]
		}),
		/* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsx("div", {
			className: "mb-4",
			children: /* @__PURE__ */ jsx(SearchBox, {
				value: query,
				onChange: setQuery,
				placeholder: t("dash.search")
			})
		}), /* @__PURE__ */ jsxs("div", {
			className: "overflow-x-auto",
			children: [
				/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.service.title") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.service.desc") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("payments.amount")
					}),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("dash.actions")
					})
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((s) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap font-medium",
						children: tOr(`svc.${s.slug}.title`, s.title)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-sm text-muted-foreground",
						children: tOr(`svc.${s.slug}.desc`, s.description)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-end font-semibold",
						children: (s.price ?? 0) > 0 ? formatMoney(s.price, settings.currency) : t("dash.services.free")
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-1.5",
							children: [/* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								onClick: () => setEditing(s),
								children: t("dash.edit")
							}), /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 px-2 text-muted-foreground hover:text-destructive",
								"aria-label": t("dash.delete"),
								onClick: () => setPendingDelete(s),
								children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
							})]
						})
					})
				] }, s.slug)) })] }),
				grid.slice.length === 0 && /* @__PURE__ */ jsx("p", {
					className: "py-10 text-center text-sm text-muted-foreground",
					children: t("dash.empty")
				}),
				/* @__PURE__ */ jsx(PaginationBar, {
					total: grid.total,
					page: grid.page,
					pageSize: grid.pageSize,
					pageCount: grid.pageCount,
					onPage: grid.setPage,
					onPageSize: grid.setPageSize
				})
			]
		})] }),
		editing && /* @__PURE__ */ jsx(ServiceDialog, {
			service: editing === "new" ? null : editing,
			onClose: () => setEditing(null)
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: pendingDelete !== null,
			title: t("dash.delete"),
			description: t("dash.cannotUndo"),
			busy: deleting,
			onConfirm: confirmDelete,
			onClose: () => !deleting && setPendingDelete(null)
		})
	] });
}
// src/lib/rx-pdf.ts
function waitForImages(root) {
	const images = Array.from(root.querySelectorAll("img"));
	if (images.length === 0) return Promise.resolve();
	return Promise.all(images.map((img) => new Promise((resolve) => {
		if (img.complete) return resolve();
		let done = false;
		const finish = () => {
			if (done) return;
			done = true;
			resolve();
		};
		img.addEventListener("load", finish, { once: true });
		img.addEventListener("error", finish, { once: true });
		setTimeout(finish, 5e3);
	}))).then(() => void 0);
}
function loadImage(src) {
	const img = new Image();
	img.src = src;
	if (typeof img.decode === "function") return img.decode().then(() => img);
	return new Promise((resolve, reject) => {
		img.onload = () => resolve(img);
		img.onerror = reject;
	});
}
/**
* Render only the prescription document element to a real, downloadable PDF.
* Unlike window.print(), this never includes the dashboard website around it.
* html-to-image uses the browser's own renderer, so Tailwind colors, QR code
* and Arabic text are captured exactly as the user sees them.
*/
async function exportPrescriptionPdf(root, rx) {
	const [{ jsPDF }, { toPng }] = await Promise.all([import("jspdf"), import("html-to-image")]);
	await waitForImages(root);
	const dataUrl = await toPng(root, {
		backgroundColor: "#ffffff",
		pixelRatio: 2,
		cacheBust: true,
		width: root.scrollWidth,
		height: root.scrollHeight
	});
	const image = await loadImage(dataUrl);
	if (image.naturalWidth === 0 || image.naturalHeight === 0) throw new Error("Prescription document could not be rendered");
	const pdf = new jsPDF({
		orientation: "portrait",
		unit: "mm",
		format: "a4"
	});
	const pageWidth = pdf.internal.pageSize.getWidth();
	const pageHeight = pdf.internal.pageSize.getHeight();
	const imageWidth = pageWidth;
	const imageHeight = image.naturalHeight * imageWidth / image.naturalWidth;
	pdf.setProperties({
		title: `Paw-M Prescription ${rx.rxNumber}`,
		subject: "Veterinary medical prescription"
	});
	let position = 0;
	let heightLeft = imageHeight;
	pdf.addImage(dataUrl, "PNG", 0, position, imageWidth, imageHeight, void 0, "FAST");
	heightLeft -= pageHeight;
	while (heightLeft > 0) {
		position -= pageHeight;
		pdf.addPage();
		pdf.addImage(dataUrl, "PNG", 0, position, imageWidth, imageHeight, void 0, "FAST");
		heightLeft -= pageHeight;
	}
	const safeCode = rx.rxNumber.replace(/[^A-Za-z0-9._-]/g, "_");
	pdf.save(`Paw-M-${safeCode}.pdf`);
}
// src/lib/rx-options.ts
var RX_CARE_PLAN = {
	Dog: [
		{
			label: "Vaccination Schedule",
			defaults: {
				dose: "1 dose",
				route: "Subcutaneous",
				frequency: "Per protocol"
			},
			items: [
				"Rabies",
				"DHPP (3-year protocol)",
				"Bordetella",
				"Leptospirosis",
				"Lyme Disease"
			]
		},
		{
			label: "Parasite Prevention",
			defaults: {
				dose: "1 dose",
				frequency: "Monthly"
			},
			items: [
				"Flea, Tick & Mosquito Control",
				"Heartworm Prevention",
				"Intestinal Worm Control"
			]
		},
		{
			label: "Dental Health Check",
			defaults: { frequency: "During exam" },
			items: [
				"Dental Examination",
				"Dental Cleaning",
				"Oral Health & Nutrition"
			]
		},
		{
			label: "Nutrition Tips",
			defaults: { frequency: "During consult" },
			items: [
				"Balanced Diet Advice",
				"Weight Management",
				"Supplements Guidance"
			]
		}
	],
	Cat: [
		{
			label: "Vaccination Schedule",
			defaults: {
				dose: "1 dose",
				route: "Subcutaneous",
				frequency: "Per protocol"
			},
			items: [
				"FVRCP",
				"FeLV",
				"Rabies",
				"Feline Leukemia (FeLV)",
				"FIP (if at risk)"
			]
		},
		{
			label: "Flea & Worm Control",
			defaults: {
				dose: "1 dose",
				frequency: "Monthly"
			},
			items: [
				"Flea Prevention",
				"Tick Prevention",
				"Intestinal Worm Control",
				"Heartworm Prevention (if needed)"
			]
		},
		{
			label: "Litter Box Hygiene",
			defaults: { frequency: "Daily" },
			items: [
				"Litter Box Cleaning & Hygiene",
				"Odor Control",
				"Litter Box Training",
				"Multi-Cat Household Tips"
			]
		},
		{
			label: "Senior Cat Care",
			defaults: { frequency: "As recommended" },
			items: [
				"Senior Cat Nutrition",
				"Regular Health Checks",
				"Mobility & Comfort Care",
				"Monitoring & Early Detection"
			]
		}
	]
};
function carePlanFor(species) {
	const key = Object.keys(RX_CARE_PLAN).find((k) => k.toLowerCase() === species.trim().toLowerCase());
	return key ? RX_CARE_PLAN[key] ?? [] : [];
}
// src/components/dashboard/PrescriptionBuilderDialog.tsx
var EMPTY_MED = {
	kind: "medication",
	medication: "",
	dose: "",
	frequency: "",
	route: "",
	duration: "",
	note: "",
	species: "",
	category: "",
	item: ""
};
function normalizeRxItem(item) {
	const kind = item.kind === "care" ? "care" : "medication";
	return {
		...EMPTY_MED,
		...item,
		kind,
		medication: item.medication ?? "",
		dose: item.dose ?? "",
		frequency: item.frequency ?? "",
		route: item.route ?? "",
		duration: item.duration ?? "",
		note: item.note ?? "",
		species: item.species ?? "",
		category: item.category ?? "",
		item: item.item ?? (kind === "care" ? item.medication ?? "" : "")
	};
}
function splitItems(items) {
	const normalized = (items ?? []).map(normalizeRxItem);
	const meds = normalized.filter((i) => i.kind !== "care");
	const care = normalized.filter((i) => i.kind === "care");
	return {
		meds: meds.length > 0 ? meds : [{ ...EMPTY_MED }],
		care
	};
}
function PrescriptionBuilderDialog({ open, onClose, onSaved, preset, editing }) {
	const { t } = useI18n();
	const qc = useQueryClient();
	const { doctors } = useClinicStore();
	const { data: pets = [] } = useQuery({
		queryKey: ["all-pets"],
		queryFn: getPets
	});
	const [petId, setPetId] = useState(preset?.petId ?? editing?.pet?.id ?? "");
	const [patientName, setPatientName] = useState(editing && !editing.pet ? editing.petName ?? "" : "");
	const [patientBreed, setPatientBreed] = useState(editing && !editing.pet ? editing.petBreed ?? "" : "");
	const [doctorId, setDoctorId] = useState(preset?.doctorId ?? editing?.doctor?.id ?? doctors[0]?.id ?? "");
	const [bookingId, setBookingId] = useState(preset?.bookingId ?? editing?.booking?.id ?? null);
	const [diagnosis, setDiagnosis] = useState(preset?.diagnosis ?? editing?.diagnosis ?? "");
	const initial = splitItems(editing?.items);
	const [items, setItems] = useState(initial.meds);
	const [careItems, setCareItems] = useState(initial.care);
	const [instructions, setInstructions] = useState(editing?.instructions ?? "");
	const [followUpDate, setFollowUpDate] = useState((editing?.followUpDate ?? "").slice(0, 10));
	const [status, setStatus] = useState(editing?.status === "issued" || editing?.status === "void" ? editing.status : "draft");
	const [busy, setBusy] = useState(false);
	const [confirmVoid, setConfirmVoid] = useState(false);
	useEffect(() => {
		if (!doctorId && doctors.length > 0 && doctors[0]) setDoctorId(doctors[0].id);
	}, [doctors, doctorId]);
	const selectedPet = pets.find((p) => p.id === petId);
	const isWalkIn = !petId;
	const petSpecies = selectedPet?.species ?? editing?.pet?.species ?? "";
	const [planSpecies, setPlanSpecies] = useState(carePlanFor(petSpecies).length > 0 ? petSpecies : "Dog");
	useEffect(() => {
		if (carePlanFor(petSpecies).length > 0) setPlanSpecies(petSpecies);
	}, [petSpecies]);
	const plan = useMemo(() => carePlanFor(planSpecies), [planSpecies]);
	const [planCategory, setPlanCategory] = useState(plan[0]?.label ?? "");
	const [planItem, setPlanItem] = useState(plan[0]?.items[0] ?? "");
	useEffect(() => {
		const first = plan[0];
		setPlanCategory((current) => first && plan.some((c) => c.label === current) ? current : first?.label ?? "");
		setPlanItem((current) => first && first.items.includes(current) ? current : first?.items[0] ?? "");
	}, [plan, planSpecies]);
	const changePlanCategory = (label) => {
		setPlanCategory(label);
		setPlanItem(plan.find((c) => c.label === label)?.items[0] ?? "");
	};
	const addPlanItem = () => {
		const cat = plan.find((c) => c.label === planCategory);
		if (!cat || !planItem) return;
		const line = normalizeRxItem({
			kind: "care",
			medication: planItem,
			species: planSpecies,
			category: cat.label,
			item: planItem,
			...cat.defaults
		});
		if (items.length + careItems.length >= 30) return;
		setCareItems((list) => [...list, line]);
	};
	const valid = Boolean(doctorId) && diagnosis.trim().length > 0 && Boolean(followUpDate) && items.length > 0 && items.every((i) => i.medication.trim() && i.dose.trim() && i.frequency.trim()) && careItems.length > 0 && careItems.every((i) => (i.species ?? "").trim() && (i.category ?? "").trim() && (i.item ?? "").trim()) && (isWalkIn ? patientName.trim().length > 0 : true);
	const setItem = (index, key, value) => setItems((list) => list.map((item, i) => i === index ? {
		...item,
		[key]: value
	} : item));
	const performSave = async () => {
		if (busy) return;
		setBusy(true);
		const payload = {
			diagnosis: diagnosis.trim(),
			items: [...items, ...careItems].map((i) => ({
				kind: i.kind ?? "medication",
				medication: i.medication.trim(),
				dose: i.dose.trim(),
				frequency: i.frequency.trim(),
				route: i.route.trim(),
				duration: i.duration.trim(),
				note: i.note.trim(),
				species: (i.species ?? "").trim(),
				category: (i.category ?? "").trim(),
				item: (i.item ?? "").trim()
			})),
			instructions: instructions.trim(),
			followUpDate
		};
		try {
			if (editing) {
				await updatePrescription(editing.id, {
					...payload,
					status: status === "void" ? "void" : "issued"
				});
				toast.success(t("rx.builder.updated"));
			} else {
				await createPrescription({
					...payload,
					status: status === "draft" ? "draft" : "issued",
					petId: petId || null,
					petName: selectedPet ? selectedPet.name : patientName.trim(),
					petSpecies: selectedPet ? selectedPet.species : planSpecies,
					petBreed: selectedPet ? selectedPet.breed : patientBreed.trim(),
					doctorId,
					bookingId: bookingId || null
				});
				toast.success(status === "draft" ? t("rx.builder.savedDraft") : t("rx.builder.issued"));
			}
			qc.invalidateQueries({ queryKey: ["me"] });
			setConfirmVoid(false);
			onSaved();
			onClose();
		} catch (err) {
			toast.error(err instanceof Error ? err.message.split(": ").pop() ?? t("rx.builder.failed") : t("rx.builder.failed"));
		} finally {
			setBusy(false);
		}
	};
	const save = () => {
		if (busy || !valid) {
			if (!valid) toast.error(t("rx.builder.required"));
			return;
		}
		if (editing && status === "void" && editing.status !== "void") {
			setConfirmVoid(true);
			return;
		}
		performSave();
	};
	const saveLabel = busy ? t("dash.saving") : editing ? t("dash.save") : status === "issued" ? t("rx.builder.issue") : t("rx.builder.saveDraft");
	return /* @__PURE__ */ jsxs(Dialog, {
		open,
		onOpenChange: (o) => !o && !busy && onClose(),
		children: [/* @__PURE__ */ jsxs(DialogContent, {
			className: "max-h-[90dvh] overflow-y-auto sm:max-w-2xl",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: editing ? t("rx.builder.editTitle", { code: editing.rxNumber }) : t("rx.builder.title") }), /* @__PURE__ */ jsx(DialogDescription, { children: t("rx.builder.hint") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ jsxs(Field, {
								label: t("rx.builder.patient"),
								children: [/* @__PURE__ */ jsxs(Select, {
									value: petId || "__walkin",
									onValueChange: (v) => setPetId(v === "__walkin" ? "" : v),
									children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsxs(SelectContent, { children: [pets.map((pet) => /* @__PURE__ */ jsxs(SelectItem, {
										value: pet.id,
										children: [
											pet.name,
											" — ",
											pet.species,
											"client" in pet && pet.client ? ` · ${pet.client.fullName}` : ""
										]
									}, pet.id)), /* @__PURE__ */ jsx(SelectItem, {
										value: "__walkin",
										children: t("rx.builder.walkIn")
									})] })]
								}), isWalkIn && /* @__PURE__ */ jsxs("div", {
									className: "mt-2 space-y-2",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ jsx(Input, {
											value: patientName,
											onChange: (e) => setPatientName(e.target.value),
											placeholder: t("rx.builder.patientName")
										}), /* @__PURE__ */ jsx(Input, {
											value: patientBreed,
											onChange: (e) => setPatientBreed(e.target.value),
											placeholder: t("rx.builder.breed")
										})]
									}), /* @__PURE__ */ jsxs(Select, {
										value: planSpecies,
										onValueChange: setPlanSpecies,
										children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsx(SelectContent, { children: Object.keys(RX_CARE_PLAN).map((s) => /* @__PURE__ */ jsx(SelectItem, {
											value: s,
											children: s
										}, s)) })]
									})]
								})]
							}), /* @__PURE__ */ jsx(Field, {
								label: t("rx.builder.clinician"),
								children: doctors.length === 0 ? /* @__PURE__ */ jsx("p", {
									className: "rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground",
									children: t("rx.builder.noClinician")
								}) : /* @__PURE__ */ jsxs(Select, {
									value: doctorId,
									onValueChange: setDoctorId,
									children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsx(SelectContent, { children: doctors.map((d) => /* @__PURE__ */ jsx(SelectItem, {
										value: d.id,
										children: d.name
									}, d.id)) })]
								})
							})]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("rx.builder.diagnosis"),
							children: /* @__PURE__ */ jsx(Textarea, {
								rows: 2,
								value: diagnosis,
								onChange: (e) => setDiagnosis(e.target.value),
								placeholder: t("rx.builder.diagnosisPlaceholder")
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-3",
							children: [
								plan.length > 0 && /* @__PURE__ */ jsxs("div", {
									className: "rounded-lg border border-border bg-muted/40 p-3",
									children: [
										/* @__PURE__ */ jsx("p", {
											className: "mb-2 text-xs font-semibold text-foreground",
											children: t("rx.builder.carePlan", { species: planSpecies })
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-end gap-2",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "grid min-w-0 flex-1 gap-2 sm:grid-cols-3",
												children: [
													/* @__PURE__ */ jsx(Field, {
														label: t("rx.builder.species"),
														children: /* @__PURE__ */ jsxs(Select, {
															value: planSpecies,
															onValueChange: setPlanSpecies,
															children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsx(SelectContent, { children: Object.keys(RX_CARE_PLAN).map((s) => /* @__PURE__ */ jsx(SelectItem, {
																value: s,
																children: s
															}, s)) })]
														})
													}),
													/* @__PURE__ */ jsx(Field, {
														label: t("rx.builder.category"),
														children: /* @__PURE__ */ jsxs(Select, {
															value: planCategory,
															onValueChange: changePlanCategory,
															children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsx(SelectContent, { children: plan.map((c) => /* @__PURE__ */ jsx(SelectItem, {
																value: c.label,
																children: c.label
															}, c.label)) })]
														})
													}),
													/* @__PURE__ */ jsx(Field, {
														label: t("rx.builder.careItem"),
														children: /* @__PURE__ */ jsxs(Select, {
															value: planItem,
															onValueChange: setPlanItem,
															children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsx(SelectContent, { children: plan.find((c) => c.label === planCategory)?.items.map((item) => /* @__PURE__ */ jsx(SelectItem, {
																value: item,
																children: item
															}, item)) })]
														})
													})
												]
											}), /* @__PURE__ */ jsxs(Button, {
												type: "button",
												size: "sm",
												variant: "outline",
												className: "h-9",
												onClick: addPlanItem,
												disabled: busy,
												children: [
													/* @__PURE__ */ jsx(Plus, { className: "size-3.5" }),
													" ",
													t("rx.builder.add")
												]
											})]
										}),
										careItems.length > 0 && /* @__PURE__ */ jsx("ul", {
											className: "mt-3 space-y-1 border-t border-border pt-2",
											children: careItems.map((c, i) => /* @__PURE__ */ jsxs("li", {
												className: "flex items-center justify-between gap-2 text-xs",
												children: [/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
													className: "font-medium",
													children: c.item || c.medication
												}), /* @__PURE__ */ jsxs("span", {
													className: "text-muted-foreground",
													children: [c.species ? ` · ${c.species}` : "", c.category ? ` · ${c.category}` : ""]
												})] }), /* @__PURE__ */ jsx("button", {
													type: "button",
													className: "text-muted-foreground hover:text-destructive",
													"aria-label": t("rx.builder.removeLine"),
													onClick: () => setCareItems((list) => list.filter((_, j) => j !== i)),
													children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
												})]
											}, i))
										})
									]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ jsx(Label, {
										className: "text-xs font-medium text-muted-foreground",
										children: t("rx.builder.medicationLines")
									}), /* @__PURE__ */ jsxs(Button, {
										type: "button",
										size: "sm",
										variant: "outline",
										className: "h-7",
										onClick: () => setItems((list) => [...list, { ...EMPTY_MED }]),
										disabled: busy || items.length >= 30,
										children: [
											/* @__PURE__ */ jsx(Plus, { className: "size-3.5" }),
											" ",
											t("rx.builder.addLine")
										]
									})]
								}),
								/* @__PURE__ */ jsx(ItemTable, {
									items,
									setItem,
									onRemove: (i) => setItems((list) => list.filter((_, j) => j !== i)),
									disabled: busy
								})
							]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("rx.builder.instructions"),
							children: /* @__PURE__ */ jsx(Textarea, {
								rows: 2,
								value: instructions,
								onChange: (e) => setInstructions(e.target.value),
								placeholder: t("rx.builder.instructionsPlaceholder")
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ jsx(Field, {
								label: t("rx.builder.followUp"),
								children: /* @__PURE__ */ jsx(Input, {
									type: "date",
									value: followUpDate,
									onChange: (e) => setFollowUpDate(e.target.value)
								})
							}), /* @__PURE__ */ jsxs(Field, {
								label: t("rx.builder.status"),
								children: [/* @__PURE__ */ jsxs(Select, {
									value: status,
									onValueChange: (v) => setStatus(v),
									children: [/* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }), /* @__PURE__ */ jsxs(SelectContent, { children: [
										!editing && /* @__PURE__ */ jsx(SelectItem, {
											value: "draft",
											children: t("rx.builder.status.draft")
										}),
										/* @__PURE__ */ jsx(SelectItem, {
											value: "issued",
											children: editing ? t("rx.status.issued") : t("rx.builder.status.issued")
										}),
										editing && /* @__PURE__ */ jsx(SelectItem, {
											value: "void",
											children: t("rx.builder.status.void")
										})
									] })]
								}), editing?.status === "draft" && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-amber-600",
									children: t("rx.builder.draftWillIssue")
								})]
							})]
						}),
						editing?.booking?.id && /* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground",
							children: t("rx.builder.linkedBooking", {
								date: editing.booking.date,
								time: editing.booking.time
							})
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					type: "button",
					variant: "ghost",
					onClick: onClose,
					disabled: busy,
					children: t("dash.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					type: "button",
					onClick: save,
					disabled: busy || !valid,
					children: saveLabel
				})] })
			]
		}), /* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: confirmVoid,
			title: t("rx.void"),
			description: t("rx.voidConfirm", { code: editing?.rxNumber ?? "" }),
			busy,
			onConfirm: performSave,
			onClose: () => !busy && setConfirmVoid(false)
		})]
	});
}
function ItemTable({ items, setItem, onRemove, disabled = false }) {
	const { t } = useI18n();
	const inputCls = "h-9 rounded-lg border border-border bg-background px-2.5 text-sm outline-none focus:border-primary";
	const columns = [
		{
			key: "medication",
			label: t("rx.builder.medication"),
			required: true
		},
		{
			key: "dose",
			label: t("rx.builder.dose"),
			required: true
		},
		{
			key: "frequency",
			label: t("rx.builder.frequency"),
			required: true
		},
		{
			key: "route",
			label: t("rx.builder.route")
		},
		{
			key: "duration",
			label: t("rx.builder.duration")
		},
		{
			key: "note",
			label: t("rx.builder.note")
		}
	];
	return /* @__PURE__ */ jsx("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ jsxs("table", {
			className: "w-full border-collapse text-sm",
			children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
				className: "text-left text-xs font-medium text-muted-foreground",
				children: [columns.map((c) => /* @__PURE__ */ jsx("th", {
					className: "p-1.5",
					children: c.label
				}, c.key)), /* @__PURE__ */ jsx("th", { className: "w-8" })]
			}) }), /* @__PURE__ */ jsx("tbody", { children: items.map((item, i) => /* @__PURE__ */ jsxs("tr", { children: [columns.map((c) => /* @__PURE__ */ jsx("td", {
				className: cn("p-1.5", c.key === "note" ? "w-32" : ""),
				children: /* @__PURE__ */ jsx("input", {
					value: item[c.key],
					onChange: (e) => setItem(i, c.key, e.target.value),
					disabled,
					className: cn(inputCls, "w-full", c.required && !item[c.key] && "border-rose-300")
				})
			}, c.key)), /* @__PURE__ */ jsx("td", {
				className: "p-1.5",
				children: /* @__PURE__ */ jsx(Button, {
					type: "button",
					size: "sm",
					variant: "ghost",
					className: "h-9 w-8 px-0 text-muted-foreground hover:text-destructive",
					"aria-label": t("rx.builder.removeLine"),
					onClick: () => onRemove(i),
					disabled: disabled || items.length === 1,
					children: /* @__PURE__ */ jsx(Trash2, { className: "size-4" })
				})
			})] }, i)) })]
		})
	});
}
// src/components/dashboard/PrescriptionsPanel.tsx
function PrescriptionsPanel({ focusPrescriptionId, onClearFocus }) {
	const { t, lang } = useI18n();
	const qc = useQueryClient();
	const { data: prescriptions = [], isLoading, isError, refetch } = useQuery({
		queryKey: ["prescriptions"],
		queryFn: () => listPrescriptions()
	});
	const [filter, setFilter] = useState("all");
	const [query, setQuery] = useState("");
	const [builder, setBuilder] = useState(null);
	const [editing, setEditing] = useState(null);
	const [viewing, setViewing] = useState(null);
	const [pendingVoid, setPendingVoid] = useState(null);
	const [voiding, setVoiding] = useState(false);
	const [exporting, setExporting] = useState(false);
	const documentRef = useRef(null);
	const { sort, toggle } = useSortState("createdAt", "desc");
	const { data: followUps = [] } = useQuery({
		queryKey: ["prescription-follow-ups"],
		queryFn: () => listUpcomingPrescriptionFollowUps(7)
	});
	const grid = useGrid(sortedSlice(prescriptions.filter((rx) => {
		if (filter !== "all" && rx.status !== filter) return false;
		if (!query.trim()) return true;
		const q = query.toLowerCase();
		return [
			rx.rxNumber,
			rx.petName || rx.pet?.name,
			rx.client?.fullName,
			rx.doctor?.name,
			rx.diagnosis
		].join(" ").toLowerCase().includes(q);
	}), sort, {
		createdAt: (a, b) => (a.createdAt ?? "").localeCompare(b.createdAt ?? ""),
		rxNumber: (a, b) => a.rxNumber.localeCompare(b.rxNumber),
		pet: (a, b) => (a.petName || a.pet?.name || "").localeCompare(b.petName || b.pet?.name || "")
	}), "", []);
	useEffect(() => grid.setPage(1), [
		filter,
		query,
		grid.setPage
	]);
	useEffect(() => {
		if (!focusPrescriptionId || prescriptions.length === 0) return;
		const rx = prescriptions.find((p) => p.id === focusPrescriptionId);
		if (rx) setViewing(rx);
		onClearFocus?.();
	}, [
		focusPrescriptionId,
		prescriptions,
		onClearFocus
	]);
	const refresh = () => {
		qc.invalidateQueries({ queryKey: ["prescriptions"] });
		qc.invalidateQueries({ queryKey: ["prescription-follow-ups"] });
	};
	const exportPdf = async () => {
		if (!viewing || !documentRef.current || exporting) return;
		setExporting(true);
		try {
			await exportPrescriptionPdf(documentRef.current, viewing);
			toast.success(t("rx.exported"));
		} catch {
			toast.error(t("rx.exportFailed"));
		} finally {
			setExporting(false);
		}
	};
	const selectFollowUp = (id) => {
		const rx = prescriptions.find((p) => p.id === id);
		if (rx) setViewing(rx);
	};
	const confirmVoid = async () => {
		if (!pendingVoid || voiding) return;
		setVoiding(true);
		try {
			await updatePrescription(pendingVoid.id, { status: "void" });
			toast.success(t("rx.toast.voided"));
			setPendingVoid(null);
			refresh();
		} catch {
			toast.error(t("rx.toast.voidFailed"));
		} finally {
			setVoiding(false);
		}
	};
	const filters = [
		{
			value: "all",
			label: t("dash.filterAll")
		},
		{
			value: "draft",
			label: t("rx.status.draft")
		},
		{
			value: "issued",
			label: t("rx.status.issued")
		},
		{
			value: "void",
			label: t("rx.status.void")
		}
	];
	return /* @__PURE__ */ jsxs(Card, { children: [
		/* @__PURE__ */ jsx(PrintCss, {}),
		/* @__PURE__ */ jsxs(CardHeader, {
			className: "flex flex-row flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("dash.prescriptions")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("rx.list.hint") })] }), /* @__PURE__ */ jsxs(Button, {
				size: "sm",
				onClick: () => setBuilder("new"),
				children: [
					/* @__PURE__ */ jsx(Plus, { className: "size-4" }),
					" ",
					t("rx.new")
				]
			})]
		}),
		/* @__PURE__ */ jsxs(CardContent, { children: [
			/* @__PURE__ */ jsxs("div", {
				className: "mb-4 flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ jsx(SearchBox, {
						value: query,
						onChange: setQuery,
						placeholder: t("rx.search")
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(SortChip, {
								active: sort.key === "createdAt",
								dir: sort.dir,
								label: t("rx.sort.recent"),
								onToggle: () => toggle("createdAt", true)
							}),
							/* @__PURE__ */ jsx(SortChip, {
								active: sort.key === "rxNumber",
								dir: sort.dir,
								label: t("rx.sort.number"),
								onToggle: () => toggle("rxNumber")
							}),
							/* @__PURE__ */ jsx(SortChip, {
								active: sort.key === "pet",
								dir: sort.dir,
								label: t("rx.sort.pet"),
								onToggle: () => toggle("pet")
							})
						]
					}),
					/* @__PURE__ */ jsx(ToggleGroup, {
						type: "single",
						value: filter,
						onValueChange: (v) => setFilter(v ?? "all"),
						children: filters.map((f) => /* @__PURE__ */ jsx(ToggleGroupItem, {
							value: f.value,
							className: "text-xs",
							children: f.label
						}, f.value))
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 text-sm font-semibold text-amber-900",
					children: [
						/* @__PURE__ */ jsx(CalendarClock, { className: "size-4" }),
						" ",
						t("rx.followUps.title")
					]
				}), followUps.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "mt-1 text-xs text-amber-800",
					children: t("rx.followUps.empty")
				}) : /* @__PURE__ */ jsx("ul", {
					className: "mt-2 flex flex-wrap gap-2",
					children: followUps.map((f) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", {
						type: "button",
						className: "rounded-md border border-amber-300 bg-white px-2.5 py-1.5 text-start text-xs hover:border-amber-500",
						onClick: () => selectFollowUp(f.id),
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-semibold",
							children: f.petName || f.pet?.name || f.rxNumber
						}), /* @__PURE__ */ jsxs("span", {
							className: "ms-1 text-amber-800",
							children: [
								formatDate$1(f.followUpDate, lang),
								" · ",
								followUpTiming(f.daysUntil, t)
							]
						})]
					}) }, f.id))
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "overflow-x-auto",
				children: [/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("rx.table.rxNumber") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("rx.table.pet") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("rx.table.owner") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("rx.table.clinician") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("rx.table.issued") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("rx.table.followUp") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("rx.table.status") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("rx.table.actions")
					})
				] }) }), /* @__PURE__ */ jsxs(TableBody, { children: [
					isLoading && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, {
						colSpan: 8,
						className: "h-32 text-center text-sm text-muted-foreground",
						children: t("dash.loading")
					}) }),
					!isLoading && isError && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsxs(TableCell, {
						colSpan: 8,
						className: "h-32 text-center text-sm text-muted-foreground",
						children: [/* @__PURE__ */ jsx("p", { children: t("dash.errorLoad") }), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "outline",
							className: "mt-2",
							onClick: () => refetch(),
							children: t("dash.retry")
						})]
					}) }),
					!isLoading && !isError && grid.slice.length === 0 && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, {
						colSpan: 8,
						className: "h-32 text-center text-sm text-muted-foreground",
						children: filter === "all" ? t("rx.empty") : t("rx.emptyFiltered", { status: t(`rx.status.${filter}`) })
					}) }),
					!isError && grid.slice.map((rx) => /* @__PURE__ */ jsxs(TableRow, { children: [
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap font-mono text-sm font-semibold",
							children: rx.rxNumber
						}),
						/* @__PURE__ */ jsxs(TableCell, {
							className: "whitespace-nowrap",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-medium",
								children: rx.petName || rx.pet?.name || "—"
							}), /* @__PURE__ */ jsxs("span", {
								className: "block text-xs text-muted-foreground",
								children: [rx.petSpecies || rx.pet?.species || "", rx.client?.fullName ? ` · ${rx.client.fullName}` : ""]
							})]
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap text-sm",
							children: rx.client?.fullName ?? "—"
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap text-sm",
							children: rx.doctor?.name ?? "—"
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap text-xs text-muted-foreground",
							children: rx.issuedAt ? formatDate$1(rx.issuedAt, lang) : "—"
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap text-xs text-muted-foreground",
							children: rx.followUpDate ? formatDate$1(rx.followUpDate, lang) : "—"
						}),
						/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusPill, { status: rx.status }) }),
						/* @__PURE__ */ jsx(TableCell, {
							className: "text-end",
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-end gap-1.5",
								children: [/* @__PURE__ */ jsxs(Button, {
									type: "button",
									size: "sm",
									variant: "outline",
									className: "h-7",
									onClick: () => setViewing(rx),
									children: [
										/* @__PURE__ */ jsx(FileText, { className: "size-3.5" }),
										" ",
										t("rx.view")
									]
								}), rx.status !== "void" && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Button, {
									type: "button",
									size: "sm",
									variant: "outline",
									className: "h-7",
									"aria-label": t("dash.edit"),
									onClick: () => setEditing(rx),
									children: /* @__PURE__ */ jsx(Pencil, { className: "size-3.5" })
								}), /* @__PURE__ */ jsx(Button, {
									type: "button",
									size: "sm",
									variant: "ghost",
									className: "h-7 text-muted-foreground hover:text-destructive",
									"aria-label": t("rx.void"),
									onClick: () => setPendingVoid(rx),
									children: /* @__PURE__ */ jsx(Ban, { className: "size-3.5" })
								})] })]
							})
						})
					] }, rx.id))
				] })] }), !isError && /* @__PURE__ */ jsx(PaginationBar, {
					total: grid.total,
					page: grid.page,
					pageSize: grid.pageSize,
					pageCount: grid.pageCount,
					onPage: grid.setPage,
					onPageSize: grid.setPageSize
				})]
			})
		] }),
		builder && /* @__PURE__ */ jsx(PrescriptionBuilderDialog, {
			open: true,
			onClose: () => setBuilder(null),
			onSaved: refresh
		}),
		editing && /* @__PURE__ */ jsx(PrescriptionBuilderDialog, {
			open: true,
			editing,
			onClose: () => setEditing(null),
			onSaved: refresh
		}),
		viewing && /* @__PURE__ */ jsx(Dialog, {
			open: true,
			onOpenChange: (o) => !o && setViewing(null),
			children: /* @__PURE__ */ jsxs(DialogContent, {
				className: "max-h-[90dvh] overflow-y-auto p-0 sm:max-w-4xl",
				children: [
					/* @__PURE__ */ jsx(DialogHeader, {
						className: "sr-only",
						children: /* @__PURE__ */ jsx(DialogTitle, { children: viewing.rxNumber })
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "no-print flex flex-wrap items-center gap-2 px-6 pt-4",
						children: [/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							onClick: exportPdf,
							disabled: exporting,
							children: [
								/* @__PURE__ */ jsx(Download, { className: "size-4" }),
								" ",
								exporting ? t("rx.exporting") : t("rx.exportPdf")
							]
						}), /* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => window.print(),
							children: [
								/* @__PURE__ */ jsx(Printer, { className: "size-4" }),
								" ",
								t("rx.print")
							]
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto px-6 pb-6",
						children: /* @__PURE__ */ jsx("div", {
							ref: documentRef,
							children: /* @__PURE__ */ jsx(PrescriptionDocument, { rx: viewing })
						})
					})
				]
			})
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: pendingVoid !== null,
			title: t("rx.void"),
			description: t("rx.voidConfirm", { code: pendingVoid?.rxNumber ?? "" }),
			busy: voiding,
			onConfirm: confirmVoid,
			onClose: () => !voiding && setPendingVoid(null)
		})
	] });
}
function followUpTiming(days, t) {
	if (days <= 0) return t("rx.followUps.today");
	if (days === 1) return t("rx.followUps.tomorrow");
	return t("rx.followUps.inDays", { days: String(days) });
}
function StatusPill({ status }) {
	const { t } = useI18n();
	return /* @__PURE__ */ jsx("span", {
		className: cn("rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase", status === "issued" ? "bg-emerald-100 text-emerald-700" : status === "void" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"),
		children: t(`rx.status.${status}`)
	});
}
// src/components/dashboard/ArchivePanel.tsx
function ArchivePanel() {
	const { t, lang } = useI18n();
	const { requests, orders, settings } = useClinicStore();
	const [reqQuery, setReqQuery] = useState("");
	const [orderQuery, setOrderQuery] = useState("");
	const [busyId, setBusyId] = useState(null);
	const [pendingDelete, setPendingDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);
	const { sort: reqSort, toggle: toggleReqSort } = useSortState("newest", "desc");
	const { sort: ordSort, toggle: toggleOrdSort } = useSortState("newest", "desc");
	const archivedRequests = useMemo(() => requests.filter((r) => r.archived), [requests]);
	const archivedOrders = useMemo(() => orders.filter((o) => o.archived), [orders]);
	const reqComparators = {
		newest: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
		appointment: (a, b) => (a.date + a.time).localeCompare(b.date + b.time),
		owner: (a, b) => a.ownerName.localeCompare(b.ownerName)
	};
	const ordComparators = {
		newest: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
		owner: (a, b) => a.customerName.localeCompare(b.customerName),
		total: (a, b) => a.total - b.total
	};
	const sortedReqs = sortedSlice(archivedRequests, reqSort, reqComparators);
	const sortedOrds = sortedSlice(archivedOrders, ordSort, ordComparators);
	const reqGrid = useGrid(sortedReqs, reqQuery, [
		"ownerName",
		"petName",
		"doctorName",
		"phone"
	]);
	const ordGrid = useGrid(sortedOrds, orderQuery, [
		"customerName",
		"phone",
		"email",
		"id"
	]);
	const runAction = async (id, action, successKey) => {
		if (busyId) return;
		setBusyId(id);
		try {
			await action();
			toast.success(t(successKey));
		} catch (err) {
			console.error("Archive action failed", err);
			toast.error(t("dash.toast.error"));
		} finally {
			setBusyId(null);
		}
	};
	const confirmDelete = async () => {
		if (!pendingDelete || deleting) return;
		setDeleting(true);
		try {
			if (pendingDelete.kind === "request") await deleteRequest(pendingDelete.id);
			else await deleteOrder(pendingDelete.id);
			toast.success(t("dash.toast.deleted"));
			setPendingDelete(null);
		} catch (err) {
			console.error("Failed to delete archived record", err);
			toast.error(t("dash.toast.error"));
		} finally {
			setDeleting(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, {
				className: "space-y-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
						className: "text-base",
						children: t("archive.requests")
					}), /* @__PURE__ */ jsx(CardDescription, { children: t("archive.requestsDesc") })] }), archivedRequests.length > 0 && /* @__PURE__ */ jsx(Badge, {
						variant: "outline",
						className: "text-muted-foreground",
						children: archivedRequests.length
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ jsx(SearchBox, {
						value: reqQuery,
						onChange: setReqQuery,
						placeholder: t("dash.search")
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(SortChip, {
								label: t("dash.sort.recent"),
								active: reqSort.key === "newest",
								dir: reqSort.dir,
								onToggle: () => toggleReqSort("newest", true)
							}),
							/* @__PURE__ */ jsx(SortChip, {
								label: t("dash.sort.appointment"),
								active: reqSort.key === "appointment",
								dir: reqSort.dir,
								onToggle: () => toggleReqSort("appointment")
							}),
							/* @__PURE__ */ jsx(SortChip, {
								label: t("dash.sort.owner"),
								active: reqSort.key === "owner",
								dir: reqSort.dir,
								onToggle: () => toggleReqSort("owner")
							})
						]
					})]
				})]
			}), /* @__PURE__ */ jsx(CardContent, { children: reqGrid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "py-6 text-sm text-muted-foreground",
				children: t("archive.empty")
			}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.owner") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.pet") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.date") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.time") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.statusCol") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("dash.actions")
					})
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: reqGrid.slice.map((r) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsx("div", {
						className: "whitespace-nowrap font-medium",
						children: r.ownerName
					}), /* @__PURE__ */ jsx("div", {
						className: "whitespace-nowrap text-xs text-muted-foreground",
						children: r.phone
					})] }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap",
						children: r.petName
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap",
						children: formatDate$1(r.date, lang)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap",
						children: r.time
					}),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusBadge, { status: r.status }) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-1.5",
							children: [/* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: busyId === r.id,
								onClick: () => runAction(r.id, () => archiveBooking(r.id, false), "dash.toast.restored"),
								children: [
									/* @__PURE__ */ jsx(ArchiveRestore, { className: "size-3.5" }),
									" ",
									t("archive.restore")
								]
							}), /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 px-2 text-muted-foreground hover:text-destructive",
								"aria-label": t("dash.delete"),
								title: t("archive.deletePermanent"),
								disabled: busyId === r.id,
								onClick: () => setPendingDelete({
									id: r.id,
									kind: "request"
								}),
								children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
							})]
						})
					})
				] }, r.id)) })] })
			}), /* @__PURE__ */ jsx(PaginationBar, {
				total: reqGrid.total,
				page: reqGrid.page,
				pageSize: reqGrid.pageSize,
				pageCount: reqGrid.pageCount,
				onPage: reqGrid.setPage,
				onPageSize: reqGrid.setPageSize
			})] }) })] }),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, {
				className: "space-y-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
						className: "text-base",
						children: t("archive.orders")
					}), /* @__PURE__ */ jsx(CardDescription, { children: t("archive.ordersDesc") })] }), archivedOrders.length > 0 && /* @__PURE__ */ jsx(Badge, {
						variant: "outline",
						className: "text-muted-foreground",
						children: archivedOrders.length
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ jsx(SearchBox, {
						value: orderQuery,
						onChange: setOrderQuery,
						placeholder: t("dash.search")
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ jsx(SortChip, {
								label: t("dash.sort.recent"),
								active: ordSort.key === "newest",
								dir: ordSort.dir,
								onToggle: () => toggleOrdSort("newest", true)
							}),
							/* @__PURE__ */ jsx(SortChip, {
								label: t("dash.sort.owner"),
								active: ordSort.key === "owner",
								dir: ordSort.dir,
								onToggle: () => toggleOrdSort("owner")
							}),
							/* @__PURE__ */ jsx(SortChip, {
								label: t("dash.sort.total"),
								active: ordSort.key === "total",
								dir: ordSort.dir,
								onToggle: () => toggleOrdSort("total", true)
							})
						]
					})]
				})]
			}), /* @__PURE__ */ jsx(CardContent, { children: ordGrid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "py-6 text-sm text-muted-foreground",
				children: t("archive.empty")
			}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.owner") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.amount") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.method") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("payments.status") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.statusCol") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("dash.actions")
					})
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: ordGrid.slice.map((o) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsx("div", {
						className: "whitespace-nowrap font-medium",
						children: o.customerName
					}), /* @__PURE__ */ jsx("div", {
						className: "font-mono text-[11px] text-muted-foreground",
						children: o.id
					})] }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap font-bold",
						children: formatMoney(o.total, settings.currency)
					}),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentMethodBadge, { method: o.paymentMethod }) }),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(PaymentStatusBadge, { status: o.paymentStatus }) }),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusBadge, { status: o.status }) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-1.5",
							children: [/* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: busyId === o.id,
								onClick: () => runAction(o.id, () => archiveOrder(o.id, false), "dash.toast.restored"),
								children: [
									/* @__PURE__ */ jsx(ArchiveRestore, { className: "size-3.5" }),
									" ",
									t("archive.restore")
								]
							}), /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 px-2 text-muted-foreground hover:text-destructive",
								"aria-label": t("dash.delete"),
								title: t("archive.deletePermanent"),
								disabled: busyId === o.id,
								onClick: () => setPendingDelete({
									id: o.id,
									kind: "order"
								}),
								children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
							})]
						})
					})
				] }, o.id)) })] })
			}), /* @__PURE__ */ jsx(PaginationBar, {
				total: ordGrid.total,
				page: ordGrid.page,
				pageSize: ordGrid.pageSize,
				pageCount: ordGrid.pageCount,
				onPage: ordGrid.setPage,
				onPageSize: ordGrid.setPageSize
			})] }) })] }),
			/* @__PURE__ */ jsx(ConfirmActionDialog, {
				open: pendingDelete !== null,
				title: t("archive.deletePermanent"),
				description: t("dash.cannotUndo"),
				busy: deleting,
				onConfirm: confirmDelete,
				onClose: () => !deleting && setPendingDelete(null)
			})
		]
	});
}
// src/components/ui/checkbox.tsx
var Checkbox = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(CheckboxPrimitive.Root, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ jsx(CheckboxPrimitive.Indicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;
// src/lib/roles.ts
var ALL_TAB_IDS = [
	"overview",
	"requests",
	"staff",
	"payroll",
	"clients",
	"reservations",
	"finance",
	"payment-verification",
	"doctors",
	"services",
	"products",
	"orders",
	"reviews",
	"workdays",
	"archive",
	"logs",
	"settings",
	"prescriptions"
];
var ROLE_ORDER = [
	"staff",
	"payroll",
	"admin"
];
var FULL_ACCESS = [...ALL_TAB_IDS];
var DEFAULT_ROLE_PERMISSIONS = {
	admin: FULL_ACCESS,
	payroll: [
		"overview",
		"requests",
		"reservations",
		"payroll",
		"clients",
		"finance",
		"doctors",
		"services",
		"products",
		"orders",
		"reviews",
		"workdays",
		"archive",
		"prescriptions"
	],
	staff: [
		"overview",
		"requests",
		"reservations",
		"prescriptions",
		"workdays"
	]
};
function allowedTabsForRole(perms, role) {
	if (role === "admin") return FULL_ACCESS;
	return (perms && perms[role] ? perms[role] : DEFAULT_ROLE_PERMISSIONS[role]) ?? [];
}
// src/components/dashboard/SettingsPanel.tsx
function SettingsPanel() {
	const { t, lang, setLang } = useI18n();
	const { settings } = useClinicStore();
	const [gsBusy, setGsBusy] = useState(false);
	const [gsResult, setGsResult] = useState(null);
	const [gsError, setGsError] = useState(null);
	const [savingSettings, setSavingSettings] = useState(false);
	const [savingPerms, setSavingPerms] = useState(false);
	const [credsBusy, setCredsBusy] = useState(false);
	const [confirmReset, setConfirmReset] = useState(false);
	const [resetting, setResetting] = useState(false);
	const [credsForm, setCredsForm] = useState({
		currentPassword: "",
		newUsername: "",
		newPassword: "",
		confirm: ""
	});
	const [form, setForm] = useState({
		name: settings.name,
		tagline: settings.tagline,
		phone: settings.phone,
		emergency: settings.emergency,
		whatsapp: settings.whatsapp,
		email: settings.email,
		address: settings.address,
		currency: settings.currency,
		instapay: settings.instapay
	});
	const [perms, setPerms] = useState(() => settings.rolePermissions && Object.keys(settings.rolePermissions).length ? settings.rolePermissions : DEFAULT_ROLE_PERMISSIONS);
	useEffect(() => {
		setForm({
			name: settings.name,
			tagline: settings.tagline,
			phone: settings.phone,
			emergency: settings.emergency,
			whatsapp: settings.whatsapp,
			email: settings.email,
			address: settings.address,
			currency: settings.currency,
			instapay: settings.instapay
		});
		if (settings.rolePermissions && Object.keys(settings.rolePermissions).length) setPerms(settings.rolePermissions);
	}, [settings]);
	const toggleRoleTab = (role, tab, checked) => {
		if (role === "admin") return;
		setPerms((prev) => {
			const list = new Set(prev[role] ?? []);
			if (checked) list.add(tab);
			else list.delete(tab);
			return {
				...prev,
				[role]: [...list]
			};
		});
	};
	const savePerms = async () => {
		if (savingPerms) return;
		setSavingPerms(true);
		try {
			await updateSettings({ rolePermissions: perms });
			toast.success(t("dash.toast.saved"));
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setSavingPerms(false);
		}
	};
	const resetPerms = async () => {
		if (resetting) return;
		setResetting(true);
		try {
			await updateSettings({ rolePermissions: DEFAULT_ROLE_PERMISSIONS });
			setPerms({ ...DEFAULT_ROLE_PERMISSIONS });
			setConfirmReset(false);
			toast.success(t("dash.toast.saved"));
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setResetting(false);
		}
	};
	const save = async () => {
		if (savingSettings) return;
		if (!form.currency.trim()) {
			toast.error(t("dash.settings.currencyEmpty"));
			return;
		}
		setSavingSettings(true);
		try {
			await updateSettings({
				...form,
				currency: form.currency.trim()
			});
			toast.success(t("dash.toast.saved"));
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setSavingSettings(false);
		}
	};
	const saveCreds = async () => {
		if (credsBusy) return;
		if (credsForm.newPassword !== credsForm.confirm) {
			toast.error(t("auth.mismatch"));
			return;
		}
		if (credsForm.newUsername && credsForm.newUsername.trim().length < 3) {
			toast.error(t("auth.usernameTooShort"));
			return;
		}
		if (credsForm.newPassword && credsForm.newPassword.length < 6) {
			toast.error(t("auth.passTooShort"));
			return;
		}
		if (!credsForm.newUsername && !credsForm.newPassword) {
			toast.error(t("auth.nothingToChange"));
			return;
		}
		const payload = { currentPassword: credsForm.currentPassword };
		if (credsForm.newUsername) payload.newUsername = credsForm.newUsername;
		if (credsForm.newPassword) payload.newPassword = credsForm.newPassword;
		setCredsBusy(true);
		try {
			await changeCredentials(payload);
			toast.success(t("auth.credsChanged"));
			setCredsForm({
				currentPassword: "",
				newUsername: "",
				newPassword: "",
				confirm: ""
			});
		} catch (err) {
			if (err instanceof ApiError && err.status === 401) toast.error(t("auth.wrongCurrent"));
			else toast.error(t("dash.toast.error"));
		} finally {
			setCredsBusy(false);
		}
	};
	const doSync = async () => {
		setGsBusy(true);
		setGsError(null);
		setGsResult(null);
		try {
			const r = await syncGoogleReviews();
			setGsResult(r);
			toast.success(t("dash.settings.googleSyncSuccess", {
				synced: String(r.synced),
				total: String(r.total)
			}));
		} catch {
			setGsError(t("dash.settings.googleSyncFail"));
			toast.error(t("dash.settings.googleSyncFail"));
		} finally {
			setGsBusy(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "grid gap-6",
		children: [
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("dash.settings.general")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.settings.generalDesc") })] }), /* @__PURE__ */ jsxs(CardContent, {
				className: "grid gap-4",
				children: [
					/* @__PURE__ */ jsx(Field, {
						label: t("dash.settings.name"),
						children: /* @__PURE__ */ jsx(Input, {
							value: form.name,
							onChange: (e) => setForm({
								...form,
								name: e.target.value
							})
						})
					}),
					/* @__PURE__ */ jsx(Field, {
						label: t("dash.settings.tagline"),
						children: /* @__PURE__ */ jsx(Input, {
							value: form.tagline,
							onChange: (e) => setForm({
								...form,
								tagline: e.target.value
							})
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsx(Field, {
							label: t("dash.settings.phone"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.phone,
								onChange: (e) => setForm({
									...form,
									phone: e.target.value
								})
							})
						}), /* @__PURE__ */ jsx(Field, {
							label: t("dash.settings.emergency"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.emergency,
								onChange: (e) => setForm({
									...form,
									emergency: e.target.value
								})
							})
						})]
					}),
					/* @__PURE__ */ jsx(Field, {
						label: t("dash.settings.email"),
						children: /* @__PURE__ */ jsx(Input, {
							value: form.email,
							onChange: (e) => setForm({
								...form,
								email: e.target.value
							})
						})
					}),
					/* @__PURE__ */ jsx(Field, {
						label: t("dash.settings.whatsapp"),
						children: /* @__PURE__ */ jsx(Input, {
							value: form.whatsapp,
							onChange: (e) => setForm({
								...form,
								whatsapp: e.target.value
							})
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsx(Field, {
							label: t("dash.settings.currency"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.currency,
								onChange: (e) => setForm({
									...form,
									currency: e.target.value
								}),
								maxLength: 8,
								placeholder: "$"
							})
						}), /* @__PURE__ */ jsx(Field, {
							label: t("dash.settings.instapay"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.instapay,
								onChange: (e) => setForm({
									...form,
									instapay: e.target.value
								}),
								maxLength: 80,
								placeholder: "01xxxxxxxxxx"
							})
						})]
					}),
					/* @__PURE__ */ jsx(Field, {
						label: t("dash.settings.address"),
						children: /* @__PURE__ */ jsx(Input, {
							value: form.address,
							onChange: (e) => setForm({
								...form,
								address: e.target.value
							})
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx(Button, {
							onClick: save,
							disabled: savingSettings,
							children: savingSettings ? t("dash.saving") : t("dash.save")
						}), /* @__PURE__ */ jsx("span", {
							className: "rounded-lg border border-border px-2.5 py-1 text-xs text-muted-foreground",
							children: t("dash.settings.persist")
						})]
					})
				]
			})] }),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("dash.settings.lang")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.settings.langDesc") })] }), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs(ToggleGroup, {
				type: "single",
				value: lang,
				onValueChange: (v) => {
					if (v === "en" || v === "ar") setLang(v);
				},
				children: [/* @__PURE__ */ jsx(ToggleGroupItem, {
					value: "en",
					size: "sm",
					children: "English"
				}), /* @__PURE__ */ jsx(ToggleGroupItem, {
					value: "ar",
					size: "sm",
					children: "العربية"
				})]
			}) })] }),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("auth.changeCredentials")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("auth.changeCredentialsDesc") })] }), /* @__PURE__ */ jsxs(CardContent, {
				className: "grid gap-4",
				children: [
					/* @__PURE__ */ jsx(Field, {
						label: t("auth.currentPassword"),
						children: /* @__PURE__ */ jsx(Input, {
							type: "password",
							value: credsForm.currentPassword,
							onChange: (e) => setCredsForm({
								...credsForm,
								currentPassword: e.target.value
							}),
							autoComplete: "current-password",
							maxLength: 128
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsx(Field, {
							label: t("auth.newUsername"),
							children: /* @__PURE__ */ jsx(Input, {
								value: credsForm.newUsername,
								onChange: (e) => setCredsForm({
									...credsForm,
									newUsername: e.target.value
								}),
								autoComplete: "username",
								maxLength: 40
							})
						}), /* @__PURE__ */ jsx(Field, {
							label: t("auth.newPassword"),
							children: /* @__PURE__ */ jsx(Input, {
								type: "password",
								value: credsForm.newPassword,
								onChange: (e) => setCredsForm({
									...credsForm,
									newPassword: e.target.value
								}),
								autoComplete: "new-password",
								maxLength: 128
							})
						})]
					}),
					/* @__PURE__ */ jsx(Field, {
						label: t("auth.confirmNewPassword"),
						children: /* @__PURE__ */ jsx(Input, {
							type: "password",
							value: credsForm.confirm,
							onChange: (e) => setCredsForm({
								...credsForm,
								confirm: e.target.value
							}),
							autoComplete: "new-password",
							maxLength: 128
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "flex items-center gap-3",
						children: /* @__PURE__ */ jsx(Button, {
							onClick: saveCreds,
							disabled: credsBusy,
							children: credsBusy ? t("dash.saving") : t("auth.changeCredentials")
						})
					})
				]
			})] }),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("dash.settings.googleSync")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.settings.googleSyncDesc") })] }), /* @__PURE__ */ jsxs(CardContent, {
				className: "flex flex-wrap items-center gap-3",
				children: [
					/* @__PURE__ */ jsxs(Button, {
						onClick: doSync,
						disabled: gsBusy,
						variant: "outline",
						size: "sm",
						children: [/* @__PURE__ */ jsx(RefreshCw, { className: cn("size-4", gsBusy && "animate-spin") }), gsBusy ? t("dash.settings.googleSyncBtn") + "…" : t("dash.settings.googleSyncBtn")]
					}),
					gsResult && !gsError && /* @__PURE__ */ jsxs("span", {
						className: "text-xs text-success",
						children: [
							"✓",
							" ",
							t("dash.settings.googleSyncSuccess", {
								synced: String(gsResult.synced),
								total: String(gsResult.total)
							})
						]
					}),
					gsError && /* @__PURE__ */ jsx("span", {
						className: "text-xs text-destructive",
						children: gsError
					})
				]
			})] }),
			/* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("dash.settings.roles")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.settings.rolesDesc") })] }), /* @__PURE__ */ jsxs(CardContent, {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full min-w-[520px] border-collapse text-sm",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
								className: "border-b border-border text-start",
								children: [/* @__PURE__ */ jsx("th", {
									className: "py-2 pe-4 text-start font-medium text-muted-foreground",
									children: t("dash.settings.rolesAccess")
								}), ROLE_ORDER.map((r) => /* @__PURE__ */ jsx("th", {
									className: "px-3 py-2 text-center font-medium text-muted-foreground",
									children: t(`auth.role.${r}`)
								}, r))]
							}) }), /* @__PURE__ */ jsx("tbody", { children: ALL_TAB_IDS.map((tab) => /* @__PURE__ */ jsxs("tr", {
								className: "border-b border-border/60",
								children: [/* @__PURE__ */ jsx("td", {
									className: "py-2 pe-4 text-start",
									children: t(`dash.${tab}`)
								}), ROLE_ORDER.map((r) => {
									const isAdmin = r === "admin";
									const checked = isAdmin || (perms[r] ?? []).includes(tab);
									return /* @__PURE__ */ jsx("td", {
										className: "px-3 py-2 text-center",
										children: /* @__PURE__ */ jsx(Checkbox, {
											checked,
											disabled: isAdmin,
											onCheckedChange: (v) => toggleRoleTab(r, tab, v === true),
											"aria-label": `${t(`dash.${tab}`)} — ${t(`auth.role.${r}`)}`
										})
									}, r);
								})]
							}, tab)) })]
						})
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-xs text-muted-foreground",
						children: t("dash.settings.rolesNote")
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx(Button, {
							onClick: savePerms,
							disabled: savingPerms,
							children: savingPerms ? t("dash.saving") : t("dash.save")
						}), /* @__PURE__ */ jsx(Button, {
							variant: "outline",
							onClick: () => setConfirmReset(true),
							children: t("dash.settings.rolesReset")
						})]
					})
				]
			})] }),
			/* @__PURE__ */ jsx(ConfirmActionDialog, {
				open: confirmReset,
				title: t("dash.settings.rolesReset"),
				description: t("dash.settings.rolesResetConfirm"),
				confirmLabel: t("dash.settings.rolesReset"),
				busy: resetting,
				onConfirm: resetPerms,
				onClose: () => !resetting && setConfirmReset(false)
			})
		]
	});
}
// src/components/dashboard/ProductsPanel.tsx
var PET_TYPES = [
	"dog",
	"cat",
	"both"
];
var LOW_STOCK_THRESHOLD = 5;
var EMPTY_PRODUCT = {
	name: "",
	description: "",
	price: "",
	compareAtPrice: "",
	stock: "",
	image: "",
	category: "accessories",
	petType: "both",
	featured: false,
	barcode: "",
	barcodeImage: ""
};
function ProductDialog({ product, onClose, products }) {
	const { t, tOr } = useI18n();
	const scanInputRef = useRef(null);
	const scanTimerRef = useRef(null);
	const [scanText, setScanText] = useState("");
	const [scanBuffer, setScanBuffer] = useState("");
	const [saving, setSaving] = useState(false);
	const [form, setForm] = useState(() => product ? {
		name: product.name,
		description: product.description,
		price: String(product.price),
		compareAtPrice: product.compareAtPrice != null ? String(product.compareAtPrice) : "",
		stock: String(product.stock),
		image: product.image,
		category: product.category,
		petType: product.petType ?? "both",
		featured: product.featured,
		barcode: product.barcode ?? "",
		barcodeImage: product.barcodeImage ?? ""
	} : EMPTY_PRODUCT);
	const submitScan = useCallback((code) => {
		const clean = code.trim();
		setScanText("");
		setScanBuffer("");
		if (!clean) return;
		setForm((f) => clean === f.barcode ? f : {
			...f,
			barcode: clean
		});
		toast.success(t("dash.form.product.captured", { code: clean }));
		QRCode.toDataURL(clean, {
			margin: 1,
			width: 400
		}).then((label) => setForm((f) => ({
			...f,
			barcodeImage: label
		}))).catch((err) => console.error("Failed to generate barcode label", err));
		const existing = products.find((p) => p.barcode === clean && p.id !== product?.id);
		if (existing) toast.warning(t("dash.form.product.barcodeExists", { name: existing.name }));
		scanInputRef.current?.focus();
	}, [
		products,
		product?.id,
		t
	]);
	useEffect(() => {
		scanInputRef.current?.focus();
	}, []);
	useEffect(() => {
		const flush = () => {
			const value = scanBuffer.trim();
			if (value) submitScan(value);
			setScanBuffer("");
			if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
			scanTimerRef.current = null;
		};
		const onKey = (e) => {
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
			if (e.key === "Enter") {
				if (!scanBuffer.trim()) return;
				e.preventDefault();
				flush();
				return;
			}
			if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
				setScanBuffer((prev) => prev + e.key);
				if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
				scanTimerRef.current = setTimeout(() => setScanBuffer(""), 200);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => {
			window.removeEventListener("keydown", onKey);
			if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
		};
	}, [scanBuffer, submitScan]);
	const save = async () => {
		if (saving) return;
		const price = Number(form.price);
		const stock = Number(form.stock);
		const compareRaw = form.compareAtPrice.trim();
		const compareAt = compareRaw ? Number(compareRaw) : null;
		if (!form.name.trim()) {
			toast.error(t("dash.form.product.requiredName"));
			return;
		}
		if (!form.price.trim() || !Number.isFinite(price) || price < 0) {
			toast.error(t("dash.form.product.requiredPrice"));
			return;
		}
		if (compareAt !== null && (!Number.isFinite(compareAt) || compareAt < price)) {
			toast.error(t("dash.form.product.requiredCompare"));
			return;
		}
		if (!form.stock.trim() || !Number.isInteger(stock) || stock < 0) {
			toast.error(t("dash.form.product.requiredStock"));
			return;
		}
		const barcode = form.barcode.trim();
		const duplicate = products.find((p) => p.barcode === barcode && p.id !== product?.id);
		if (duplicate) {
			toast.error(t("dash.form.product.barcodeExists", { name: duplicate.name }));
			return;
		}
		const draft = {
			name: form.name.trim(),
			description: form.description.trim(),
			price,
			compareAtPrice: compareAt,
			stock,
			image: form.image.trim(),
			category: form.category || "accessories",
			petType: form.petType,
			featured: form.featured,
			barcode,
			barcodeImage: form.barcodeImage
		};
		setSaving(true);
		try {
			if (product) await updateProduct(product.id, draft);
			else await createProduct(draft);
			toast.success(t("dash.toast.saved"));
			onClose();
		} catch (err) {
			console.error("Failed to save product", err);
			toast.error(t("dash.toast.error"));
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (open) => {
			if (!open) onClose();
		},
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "max-h-[90dvh] overflow-y-auto sm:max-w-lg",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: product ? t("dash.editProduct") : t("dash.addProduct") }), /* @__PURE__ */ jsx(DialogDescription, { children: t("dash.products.hint") })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.product.name"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.name,
								onChange: (e) => setForm({
									...form,
									name: e.target.value
								})
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.product.barcode"),
							children: /* @__PURE__ */ jsx(Input, {
								value: form.barcode,
								onChange: (e) => setForm({
									...form,
									barcode: e.target.value
								})
							})
						}),
						/* @__PURE__ */ jsxs(Field, {
							label: t("dash.form.product.capture"),
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ jsx(ScanLine, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ jsx(Input, {
										ref: scanInputRef,
										value: scanText,
										onChange: (e) => setScanText(e.target.value),
										onKeyDown: (e) => {
											if (e.key === "Enter") {
												e.preventDefault();
												submitScan(scanText);
											}
										},
										placeholder: t("dash.form.product.scanPlaceholder"),
										className: "pl-9",
										autoComplete: "off"
									})]
								}), /* @__PURE__ */ jsx(Button, {
									type: "button",
									variant: "outline",
									onClick: () => submitScan(scanText),
									className: "shrink-0",
									children: t("dash.form.product.capture")
								})]
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: t("dash.form.product.captureHint")
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: t("dash.form.product.price"),
								children: /* @__PURE__ */ jsx(Input, {
									type: "number",
									min: 0,
									step: .01,
									value: form.price,
									onChange: (e) => setForm({
										...form,
										price: e.target.value
									})
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: t("dash.form.product.compare"),
								children: /* @__PURE__ */ jsx(Input, {
									type: "number",
									min: 0,
									step: .01,
									value: form.compareAtPrice,
									onChange: (e) => setForm({
										...form,
										compareAtPrice: e.target.value
									}),
									placeholder: t("dash.form.product.comparePlaceholder")
								})
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ jsx(Field, {
								label: t("dash.form.product.stock"),
								children: /* @__PURE__ */ jsx(Input, {
									type: "number",
									min: 0,
									step: 1,
									value: form.stock,
									onChange: (e) => setForm({
										...form,
										stock: e.target.value
									})
								})
							}), /* @__PURE__ */ jsx(Field, {
								label: t("dash.form.product.category"),
								children: /* @__PURE__ */ jsx("select", {
									value: categoryKey(form.category),
									onChange: (e) => setForm({
										...form,
										category: e.target.value
									}),
									className: "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm",
									children: PRODUCT_CATEGORIES.map((c) => /* @__PURE__ */ jsx("option", {
										value: c,
										children: tOr(`store.cat.${c}`, c)
									}, c))
								})
							})]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.product.petType"),
							children: /* @__PURE__ */ jsx("select", {
								value: form.petType,
								onChange: (e) => setForm({
									...form,
									petType: e.target.value
								}),
								className: "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm",
								children: PET_TYPES.map((p) => /* @__PURE__ */ jsx("option", {
									value: p,
									children: t(`store.pet.${p}`)
								}, p))
							})
						}),
						/* @__PURE__ */ jsxs(Field, {
							label: t("dash.form.product.image"),
							children: [
								/* @__PURE__ */ jsx(Input, {
									type: "file",
									accept: "image/png,image/jpeg,image/webp,image/gif",
									onChange: (e) => {
										const file = e.target.files?.[0];
										if (!file) return;
										if (file.size > 4194304) {
											toast.error(t("dash.form.product.imageTooLarge"));
											return;
										}
										const reader = new FileReader();
										reader.onload = () => setForm((f) => ({
											...f,
											image: String(reader.result ?? "")
										}));
										reader.readAsDataURL(file);
									}
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-xs text-muted-foreground",
									children: t("dash.form.product.imageHint")
								}),
								form.image && /* @__PURE__ */ jsxs("div", {
									className: "mt-2 flex items-center gap-3",
									children: [/* @__PURE__ */ jsx("img", {
										src: form.image,
										alt: "",
										className: "h-20 w-20 rounded-lg border border-border bg-muted object-contain p-1"
									}), /* @__PURE__ */ jsx(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										onClick: () => setForm((f) => ({
											...f,
											image: ""
										})),
										children: t("dash.remove")
									})]
								})
							]
						}),
						/* @__PURE__ */ jsxs(Field, {
							label: t("dash.form.product.qrCode"),
							children: [
								/* @__PURE__ */ jsx(Input, {
									type: "file",
									accept: "image/png,image/jpeg,image/webp,image/gif",
									onChange: (e) => {
										const file = e.target.files?.[0];
										if (!file) return;
										const reader = new FileReader();
										reader.onload = () => setForm((f) => ({
											...f,
											barcodeImage: String(reader.result ?? "")
										}));
										reader.readAsDataURL(file);
									}
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-xs text-muted-foreground",
									children: t("dash.form.product.qrHint")
								}),
								form.barcodeImage && /* @__PURE__ */ jsxs("div", {
									className: "mt-2 flex items-center gap-3",
									children: [/* @__PURE__ */ jsx("img", {
										src: form.barcodeImage,
										alt: "",
										className: "h-20 w-20 rounded-lg border border-border object-contain"
									}), /* @__PURE__ */ jsx(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										onClick: () => setForm((f) => ({
											...f,
											barcodeImage: ""
										})),
										children: t("dash.remove")
									})]
								})
							]
						}),
						/* @__PURE__ */ jsx(Field, {
							label: t("dash.form.product.desc"),
							children: /* @__PURE__ */ jsx(Textarea, {
								rows: 3,
								value: form.description,
								onChange: (e) => setForm({
									...form,
									description: e.target.value
								})
							})
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "flex items-center gap-2 text-sm font-medium",
							children: [/* @__PURE__ */ jsx("input", {
								type: "checkbox",
								checked: form.featured,
								onChange: (e) => setForm({
									...form,
									featured: e.target.checked
								}),
								className: "size-4 rounded border-input accent-primary"
							}), t("dash.form.product.featured")]
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "outline",
					onClick: onClose,
					disabled: saving,
					children: t("dash.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: save,
					disabled: saving,
					children: saving ? t("dash.saving") : t("dash.save")
				})] })
			]
		})
	});
}
function ProductsPanel() {
	const { t, tOr } = useI18n();
	const { products, settings, productsFailed } = useClinicStore();
	const [editing, setEditing] = useState(null);
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState("all");
	const [petType, setPetType] = useState("all");
	const [busyId, setBusyId] = useState(null);
	const [pendingDelete, setPendingDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);
	const { sort, toggle } = useSortState("name");
	const comparators = {
		name: (a, b) => a.name.localeCompare(b.name),
		price: (a, b) => a.price - b.price,
		stock: (a, b) => a.stock - b.stock
	};
	const filtered = useMemo(() => products.filter((p) => (category === "all" || categoryKey(p.category) === category) && (petType === "all" || (p.petType ?? "both") === petType)), [
		products,
		category,
		petType
	]);
	const categoryCounts = useMemo(() => countByCategory(products), [products]);
	const grid = useGrid(sortedSlice(filtered, sort, comparators), query, [
		"name",
		"price",
		"barcode",
		"category",
		"id"
	]);
	const confirmDelete = async () => {
		if (!pendingDelete || deleting) return;
		setDeleting(true);
		try {
			await deleteProduct(pendingDelete.id);
			toast.success(t("dash.toast.deleted"));
			setPendingDelete(null);
		} catch (err) {
			console.error("Failed to delete product", err);
			toast.error(t("dash.toast.error"));
		} finally {
			setDeleting(false);
		}
	};
	return /* @__PURE__ */ jsxs(Card, { children: [
		productsFailed && /* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap items-center justify-between gap-3 border-b border-destructive/40 bg-destructive/10 px-6 py-3 text-sm text-destructive",
			children: [/* @__PURE__ */ jsx("span", { children: t("dash.errorLoad") }), /* @__PURE__ */ jsx(Button, {
				size: "sm",
				variant: "outline",
				onClick: refreshClinicData,
				children: t("dash.retry")
			})]
		}),
		/* @__PURE__ */ jsxs(CardHeader, {
			className: "flex flex-row flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(CardTitle, {
				className: "text-base",
				children: t("dash.products")
			}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.products.hint") })] }), /* @__PURE__ */ jsxs(Button, {
				size: "sm",
				onClick: () => setEditing("new"),
				children: [
					/* @__PURE__ */ jsx(Plus, { className: "size-4" }),
					" ",
					t("dash.addProduct")
				]
			})]
		}),
		/* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center gap-3",
			children: [
				/* @__PURE__ */ jsx(SearchBox, {
					value: query,
					onChange: setQuery,
					placeholder: t("dash.search")
				}),
				/* @__PURE__ */ jsxs("select", {
					value: category,
					onChange: (e) => {
						setCategory(e.target.value);
						grid.setPage(1);
					},
					className: "h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground",
					"aria-label": t("dash.form.product.category"),
					children: [/* @__PURE__ */ jsx("option", {
						value: "all",
						children: t("dash.filterAll")
					}), categoryCounts.map(({ key, count }) => /* @__PURE__ */ jsxs("option", {
						value: key,
						children: [
							tOr(`store.cat.${key}`, key),
							" (",
							count,
							")"
						]
					}, key))]
				}),
				/* @__PURE__ */ jsxs("select", {
					value: petType,
					onChange: (e) => {
						setPetType(e.target.value);
						grid.setPage(1);
					},
					className: "h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground",
					"aria-label": t("dash.form.product.petType"),
					children: [/* @__PURE__ */ jsx("option", {
						value: "all",
						children: t("dash.filterAll")
					}), PET_TYPES.map((p) => /* @__PURE__ */ jsx("option", {
						value: p,
						children: t(`store.pet.${p}`)
					}, p))]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.sort.name"),
							active: sort.key === "name",
							dir: sort.dir,
							onToggle: () => toggle("name")
						}),
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.sort.price"),
							active: sort.key === "price",
							dir: sort.dir,
							onToggle: () => toggle("price", true)
						}),
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.sort.stock"),
							active: sort.key === "stock",
							dir: sort.dir,
							onToggle: () => toggle("stock", true)
						})
					]
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "overflow-x-auto",
			children: [
				/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.product.name") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.product.category") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.product.petType") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.product.barcode") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.product.price") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.product.stock") }),
					/* @__PURE__ */ jsx(TableHead, { children: t("dash.form.product.featured") }),
					/* @__PURE__ */ jsx(TableHead, {
						className: "text-end",
						children: t("dash.actions")
					})
				] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((p) => /* @__PURE__ */ jsxs(TableRow, { children: [
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [p.image && /* @__PURE__ */ jsx("img", {
							src: p.image,
							alt: "",
							className: "size-10 rounded-lg border border-border bg-muted object-contain p-0.5"
						}), /* @__PURE__ */ jsx("span", {
							className: "whitespace-nowrap font-medium",
							children: p.name
						})]
					}) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: tOr(`store.cat.${categoryKey(p.category)}`, p.category)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: t(`store.pet.${p.petType ?? "both"}`)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm text-muted-foreground",
						children: p.barcode ? /* @__PURE__ */ jsx("span", {
							className: "font-mono",
							children: p.barcode
						}) : "—"
					}),
					/* @__PURE__ */ jsxs(TableCell, {
						className: "whitespace-nowrap text-sm font-semibold",
						children: [settings.currency === "$" ? `$${p.price.toFixed(2)}` : `${settings.currency} ${p.price.toFixed(2)}`, p.compareAtPrice != null && p.compareAtPrice > p.price && /* @__PURE__ */ jsx("span", {
							className: "ml-1.5 text-xs font-normal text-muted-foreground line-through",
							children: settings.currency === "$" ? `$${p.compareAtPrice.toFixed(2)}` : `${settings.currency} ${p.compareAtPrice.toFixed(2)}`
						})]
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: p.stock <= 0 ? /* @__PURE__ */ jsx(Badge, {
							className: "bg-destructive/15 text-destructive",
							children: t("store.outOfStock")
						}) : p.stock < LOW_STOCK_THRESHOLD ? /* @__PURE__ */ jsxs(Badge, {
							className: "bg-amber-500/15 text-amber-600",
							children: [
								t("dash.lowStock"),
								" · ",
								p.stock
							]
						}) : p.stock
					}),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Button, {
						size: "sm",
						variant: "ghost",
						className: "h-7 px-2",
						"aria-label": t("dash.form.product.featured"),
						disabled: busyId === p.id,
						onClick: async () => {
							if (busyId) return;
							setBusyId(p.id);
							try {
								await updateProduct(p.id, {
									...p,
									featured: !p.featured
								});
								toast.success(t("dash.toast.saved"));
							} catch (err) {
								console.error("Failed to toggle featured", err);
								toast.error(t("dash.toast.error"));
							} finally {
								setBusyId(null);
							}
						},
						children: /* @__PURE__ */ jsx(Star, { className: cn("size-4", p.featured ? "fill-amber-400 text-amber-400" : "text-muted-foreground") })
					}) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-1.5",
							children: [/* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								onClick: () => setEditing(p),
								children: t("dash.edit")
							}), /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 px-2 text-muted-foreground hover:text-destructive",
								"aria-label": t("dash.delete"),
								onClick: () => setPendingDelete(p),
								children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
							})]
						})
					})
				] }, p.id)) })] }),
				grid.slice.length === 0 && /* @__PURE__ */ jsx("p", {
					className: "py-10 text-center text-sm text-muted-foreground",
					children: t("dash.empty")
				}),
				/* @__PURE__ */ jsx(PaginationBar, {
					total: grid.total,
					page: grid.page,
					pageSize: grid.pageSize,
					pageCount: grid.pageCount,
					onPage: grid.setPage,
					onPageSize: grid.setPageSize
				})
			]
		})] }),
		editing && /* @__PURE__ */ jsx(ProductDialog, {
			product: editing === "new" ? null : editing,
			onClose: () => setEditing(null),
			products
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: pendingDelete !== null,
			title: t("dash.delete"),
			description: t("dash.cannotUndo"),
			busy: deleting,
			onConfirm: confirmDelete,
			onClose: () => !deleting && setPendingDelete(null)
		})
	] });
}
// src/components/dashboard/OrdersPanel.tsx
function OrdersPanel() {
	const { t } = useI18n();
	const { orders, settings } = useClinicStore();
	const [proofOrder, setProofOrder] = useState(null);
	const [cashOrder, setCashOrder] = useState(null);
	const [cashAmount, setCashAmount] = useState("");
	const [cashNote, setCashNote] = useState("");
	const [query, setQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [paymentFilter, setPaymentFilter] = useState("all");
	const [busyId, setBusyId] = useState(null);
	const [pendingAction, setPendingAction] = useState(null);
	const [confirming, setConfirming] = useState(false);
	const { sort, toggle } = useSortState("newest", "desc");
	const activeOrders = useMemo(() => orders.filter((o) => !o.archived), [orders]);
	const grid = useGrid(sortedSlice(useMemo(() => activeOrders.filter((o) => (statusFilter === "all" || o.status === statusFilter) && (paymentFilter === "all" || o.paymentStatus === paymentFilter)), [
		activeOrders,
		statusFilter,
		paymentFilter
	]), sort, {
		newest: (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
		owner: (a, b) => a.customerName.localeCompare(b.customerName),
		total: (a, b) => a.total - b.total
	}), query, [
		"customerName",
		"phone",
		"email",
		"id"
	]);
	const runAction = async (id, action, successKey) => {
		if (busyId) return;
		setBusyId(id);
		try {
			await action();
			toast.success(t(successKey));
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setBusyId(null);
		}
	};
	const openCashDialog = (order) => {
		setCashOrder(order);
		setCashAmount(order.total.toFixed(2));
		setCashNote("");
	};
	const confirmCash = async () => {
		if (!cashOrder || busyId) return;
		const amount = Number(cashAmount);
		if (!cashAmountMatches(cashOrder.total, amount)) {
			toast.error(t("dash.cashMismatch"));
			return;
		}
		setBusyId(cashOrder.id);
		try {
			await confirmCashReceived(cashOrder.id, {
				amountReceived: amount,
				...cashNote.trim() ? { note: cashNote } : {}
			});
			toast.success(t("dash.cashConfirmed"));
			setCashOrder(null);
		} catch (err) {
			toast.error(localizedApiErrorMessage(err, t, t("dash.toast.error")));
		} finally {
			setBusyId(null);
		}
	};
	const executePendingAction = async () => {
		if (!pendingAction || confirming) return;
		const { id, kind } = pendingAction;
		setConfirming(true);
		try {
			if (kind === "cancel") await setOrderStatus(id, "cancelled");
			else if (kind === "archive") await archiveOrder(id, true);
			else await deleteOrder(id);
			toast.success(t(kind === "delete" ? "dash.toast.deleted" : kind === "archive" ? "dash.toast.archived" : "dash.toast.saved"));
			setPendingAction(null);
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setConfirming(false);
		}
	};
	return /* @__PURE__ */ jsxs(Card, { children: [
		/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
			className: "text-base",
			children: t("dash.orders")
		}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.orders.hint") })] }),
		/* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center gap-3",
			children: [
				/* @__PURE__ */ jsx(SearchBox, {
					value: query,
					onChange: setQuery,
					placeholder: t("dash.search")
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-2",
					children: STATUS_OPTIONS.map((s) => /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => {
							setStatusFilter(s.value);
							grid.setPage(1);
						},
						className: cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", statusFilter === s.value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"),
						children: t(s.key)
					}, s.value))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-2",
					children: [
						{
							value: "all",
							key: "dash.filterAll"
						},
						{
							value: "paid",
							key: "pay.paid"
						},
						{
							value: "proof_submitted",
							key: "pay.underReview"
						},
						{
							value: "under_review",
							key: "verif.underReview"
						},
						{
							value: "rejected",
							key: "track.statusRejected"
						},
						{
							value: "unpaid",
							key: "pay.unpaid"
						}
					].map((p) => /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => {
							setPaymentFilter(p.value);
							grid.setPage(1);
						},
						className: cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", paymentFilter === p.value ? "border-foreground bg-foreground text-background" : "border-border bg-card text-muted-foreground hover:text-foreground"),
						children: t(p.key)
					}, p.value))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.sort.recent"),
							active: sort.key === "newest",
							dir: sort.dir,
							onToggle: () => toggle("newest", true)
						}),
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.sort.owner"),
							active: sort.key === "owner",
							dir: sort.dir,
							onToggle: () => toggle("owner")
						}),
						/* @__PURE__ */ jsx(SortChip, {
							label: t("dash.sort.total"),
							active: sort.key === "total",
							dir: sort.dir,
							onToggle: () => toggle("total", true)
						})
					]
				})
			]
		}), grid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
			className: "py-6 text-sm text-muted-foreground",
			children: t("dash.empty")
		}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
			className: "space-y-3",
			children: grid.slice.map((o) => /* @__PURE__ */ jsxs("div", {
				className: "rounded-xl border border-border p-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-sm font-semibold",
								children: o.customerName
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-0.5 text-xs text-muted-foreground",
								children: [
									o.phone,
									" · ",
									o.email
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: o.address
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1 text-xs font-mono text-muted-foreground",
								children: o.id
							})
						] }), /* @__PURE__ */ jsxs("div", {
							className: "text-end",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center justify-end gap-1.5",
									children: [
										/* @__PURE__ */ jsx(StatusBadge, { status: o.status }),
										/* @__PURE__ */ jsx(Badge, {
											variant: "outline",
											className: cn("border-transparent", o.source === "pos" ? "bg-[var(--accent-tint)] text-[var(--blue-700)] dark:text-[var(--blue-400)]" : "bg-[var(--surface-2)] text-ink-soft"),
											children: t(o.source === "pos" ? "dash.orderSource.pos" : "dash.orderSource.store")
										}),
										/* @__PURE__ */ jsx(Badge, {
											variant: "outline",
											className: "border-transparent bg-primary/10 text-primary",
											children: t(`checkout.method.${o.paymentMethod}.short`)
										}),
										o.paymentMethod !== "cash" && o.paymentStatus !== "paid" && /* @__PURE__ */ jsx(Badge, {
											className: "border-transparent bg-amber-500/15 text-amber-600",
											children: t("dash.awaitingAdminConfirm")
										}),
										o.paymentStatus === "paid" ? /* @__PURE__ */ jsx(Badge, {
											className: "border-transparent bg-success/15 text-success",
											children: t("pay.paid")
										}) : o.paymentStatus === "proof_submitted" || o.paymentStatus === "under_review" ? /* @__PURE__ */ jsx(Badge, {
											className: "border-transparent bg-amber-500/15 text-amber-600",
											children: t("pay.underReview")
										}) : o.paymentStatus === "rejected" ? /* @__PURE__ */ jsx(Badge, {
											className: "border-transparent bg-destructive/15 text-destructive",
											children: t("track.statusRejected")
										}) : /* @__PURE__ */ jsx(Badge, {
											className: "border-transparent bg-muted text-muted-foreground",
											children: t("pay.unpaid")
										})
									]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1.5 text-lg font-bold",
									children: settings.currency === "$" ? `$${o.total.toFixed(2)}` : `${settings.currency} ${o.total.toFixed(2)}`
								}),
								o.paymentRef && /* @__PURE__ */ jsxs("p", {
									className: "mt-0.5 font-mono text-[11px] text-muted-foreground",
									children: [
										t("checkout.refNumber"),
										": ",
										o.paymentRef
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-3 flex flex-wrap gap-1.5",
						children: o.items.map((item) => /* @__PURE__ */ jsxs("span", {
							className: "rounded-full border border-border bg-muted/50 px-2.5 py-1 text-xs",
							children: [
								item.name,
								" × ",
								item.qty
							]
						}, `${o.id}-${item.id}`))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							canConfirmCashReceived(o) && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7 border-success/30 text-success hover:bg-success/10 hover:text-success",
								disabled: busyId === o.id,
								onClick: () => openCashDialog(o),
								children: t("dash.confirmCash")
							}),
							o.paymentMethod !== "cash" && o.paymentStatus !== "paid" && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								onClick: () => navigateToDashboardTab("payment-verification"),
								children: t("verif.goQueue")
							}),
							o.paymentStatus === "proof_submitted" && (o.proofImage || o.paymentRef) && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								onClick: () => setProofOrder(o),
								children: t("dash.viewProof")
							}),
							o.status === "pending" && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: busyId === o.id,
								onClick: () => runAction(o.id, () => setOrderStatus(o.id, "confirmed"), "dash.toast.saved"),
								children: t("dash.confirmRow")
							}),
							o.status !== "completed" && o.status !== "cancelled" && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: busyId === o.id || !canMarkOrderCompleted(o),
								title: canMarkOrderCompleted(o) ? void 0 : t("dash.completeRequiresPayment"),
								"aria-label": canMarkOrderCompleted(o) ? void 0 : t("dash.completeRequiresPayment"),
								onClick: () => runAction(o.id, () => setOrderStatus(o.id, "completed"), "dash.toast.completed"),
								children: t("dash.complete")
							}),
							!canMarkOrderCompleted(o) && /* @__PURE__ */ jsx("span", {
								className: "w-full text-[11px] text-amber-600",
								children: t("dash.completeRequiresPayment")
							}),
							o.status !== "cancelled" && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 text-muted-foreground hover:text-destructive",
								disabled: busyId === o.id,
								onClick: () => setPendingAction({
									id: o.id,
									kind: "cancel",
									label: t("dash.cancelRow")
								}),
								children: t("dash.cancelRow")
							}),
							(o.status === "completed" || o.status === "cancelled") && /* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 px-2 text-muted-foreground hover:text-foreground",
								"aria-label": t("dash.archive"),
								title: t("dash.archive"),
								disabled: busyId === o.id,
								onClick: () => setPendingAction({
									id: o.id,
									kind: "archive",
									label: t("dash.archive")
								}),
								children: /* @__PURE__ */ jsx(Archive, { className: "size-3.5" })
							}),
							/* @__PURE__ */ jsx(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 px-2 text-muted-foreground hover:text-destructive",
								"aria-label": t("dash.delete"),
								disabled: busyId === o.id,
								onClick: () => setPendingAction({
									id: o.id,
									kind: "delete",
									label: t("dash.delete")
								}),
								children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
							})
						]
					})
				]
			}, o.id))
		}), /* @__PURE__ */ jsx(PaginationBar, {
			total: grid.total,
			page: grid.page,
			pageSize: grid.pageSize,
			pageCount: grid.pageCount,
			onPage: grid.setPage,
			onPageSize: grid.setPageSize
		})] })] }),
		/* @__PURE__ */ jsx(Dialog, {
			open: Boolean(proofOrder),
			onOpenChange: (open) => !open && setProofOrder(null),
			children: /* @__PURE__ */ jsxs(DialogContent, {
				className: "sm:max-w-md",
				children: [
					/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: t("dash.paymentProof") }), /* @__PURE__ */ jsx(DialogDescription, { children: proofOrder?.id })] }),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-3",
						children: [proofOrder?.paymentRef && /* @__PURE__ */ jsxs("p", {
							className: "rounded-xl bg-muted/50 px-4 py-2.5 font-mono text-sm",
							children: [
								t("checkout.refNumber"),
								": ",
								proofOrder.paymentRef
							]
						}), proofOrder?.proofImage ? /* @__PURE__ */ jsx("a", {
							href: proofOrder.proofImage,
							target: "_blank",
							rel: "noreferrer",
							children: /* @__PURE__ */ jsx("img", {
								src: proofOrder.proofImage,
								alt: t("track.proofImageAlt"),
								className: "max-h-96 w-full rounded-xl border border-border object-cover"
							})
						}) : /* @__PURE__ */ jsx("p", {
							className: "text-sm text-muted-foreground",
							children: t("dash.noImage")
						})]
					}),
					/* @__PURE__ */ jsx(DialogFooter, { children: /* @__PURE__ */ jsx(Button, {
						variant: "outline",
						onClick: () => setProofOrder(null),
						children: t("dash.close")
					}) })
				]
			})
		}),
		/* @__PURE__ */ jsx(Dialog, {
			open: Boolean(cashOrder),
			onOpenChange: (open) => !open && setCashOrder(null),
			children: /* @__PURE__ */ jsxs(DialogContent, {
				className: "sm:max-w-sm",
				children: [
					/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: t("dash.confirmCash") }), /* @__PURE__ */ jsxs(DialogDescription, { children: [
						cashOrder?.id,
						" · ",
						t("dash.cashConfirmHint")
					] })] }),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "cash-amount",
								children: t("dash.cashAmount")
							}), /* @__PURE__ */ jsx(Input, {
								id: "cash-amount",
								type: "number",
								min: "0",
								step: "0.01",
								value: cashAmount,
								onChange: (e) => setCashAmount(e.target.value),
								className: "mt-1.5"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Label, {
								htmlFor: "cash-note",
								children: t("verif.note")
							}), /* @__PURE__ */ jsx(Textarea, {
								id: "cash-note",
								rows: 2,
								value: cashNote,
								onChange: (e) => setCashNote(e.target.value),
								className: "mt-1.5"
							})] }),
							cashOrder && !cashAmountMatches(cashOrder.total, Number(cashAmount)) && /* @__PURE__ */ jsx("p", {
								className: "text-xs text-destructive",
								children: t("dash.cashMismatch")
							})
						]
					}),
					/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
						variant: "outline",
						onClick: () => setCashOrder(null),
						disabled: Boolean(busyId),
						children: t("dash.close")
					}), /* @__PURE__ */ jsx(Button, {
						onClick: confirmCash,
						disabled: Boolean(busyId) || !cashOrder || !cashAmountMatches(cashOrder.total, Number(cashAmount)),
						children: t("dash.confirmCash")
					})] })
				]
			})
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: pendingAction !== null,
			title: pendingAction?.label ?? t("dash.confirm"),
			description: t("dash.cannotUndo"),
			busy: confirming,
			onConfirm: executePendingAction,
			onClose: () => !confirming && setPendingAction(null)
		})
	] });
}
// src/components/dashboard/ReviewsPanel.tsx
function Stars({ rating }) {
	return /* @__PURE__ */ jsx("span", {
		className: "flex gap-0.5",
		children: Array.from({ length: 5 }, (_, i) => /* @__PURE__ */ jsx(Star, { className: cn("size-3.5", i < rating ? "fill-amber-400 text-amber-400" : "text-border") }, i))
	});
}
function ReviewCard({ review, productName, busy, onApprove, onReject, onDelete }) {
	const { t } = useI18n();
	const isGoogle = review.productId === "clinic";
	const source = isGoogle ? t("reviews.googleSource") : productName(review.productId);
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-xl border border-border p-4",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-start justify-between gap-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-sm font-semibold",
						children: review.author
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground",
							children: source
						}), isGoogle && /* @__PURE__ */ jsx(Badge, {
							variant: "secondary",
							className: "px-1.5 py-0 text-[10px]",
							children: t("reviews.badge.google")
						})]
					})]
				}), /* @__PURE__ */ jsx(Stars, { rating: review.rating })]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-sm leading-relaxed text-muted-foreground",
				children: review.comment
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [
					review.status !== "approved" && /* @__PURE__ */ jsx(Button, {
						size: "sm",
						className: "h-7",
						onClick: onApprove,
						disabled: busy,
						children: t("dash.reviews.approve")
					}),
					review.status !== "rejected" && /* @__PURE__ */ jsx(Button, {
						size: "sm",
						variant: "outline",
						className: "h-7",
						onClick: onReject,
						disabled: busy,
						children: t("dash.reject")
					}),
					/* @__PURE__ */ jsx(Button, {
						size: "sm",
						variant: "ghost",
						className: "h-7 px-2 text-muted-foreground hover:text-destructive",
						"aria-label": t("dash.delete"),
						onClick: onDelete,
						disabled: busy,
						children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
					})
				]
			})
		]
	});
}
function ReviewsPanel() {
	const { t } = useI18n();
	const { products, reviews } = useClinicStore();
	const [query, setQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [busyId, setBusyId] = useState(null);
	const [pendingDelete, setPendingDelete] = useState(null);
	const [deleting, setDeleting] = useState(false);
	const filtered = useMemo(() => reviews.filter((r) => statusFilter === "all" || r.status === statusFilter), [reviews, statusFilter]);
	const grid = useGrid(filtered, query, [
		"author",
		"comment",
		"productId"
	]);
	const counts = useMemo(() => ({
		pending: filtered.filter((r) => r.status === "pending").length,
		approved: filtered.filter((r) => r.status === "approved").length,
		rejected: filtered.filter((r) => r.status === "rejected").length
	}), [filtered]);
	const productName = (productId) => products.find((product) => product.id === productId)?.name ?? productId;
	const changeStatus = async (id, status) => {
		if (busyId) return;
		setBusyId(id);
		try {
			await setReviewStatus(id, status);
			toast.success(t("dash.toast.saved"));
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setBusyId(null);
		}
	};
	const confirmDelete = async () => {
		if (!pendingDelete || deleting) return;
		setDeleting(true);
		try {
			await deleteReview(pendingDelete);
			toast.success(t("dash.toast.deleted"));
			setPendingDelete(null);
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setDeleting(false);
		}
	};
	const sections = [
		{
			status: "pending",
			label: t("dash.reviews.pending"),
			count: counts.pending,
			color: "bg-amber-500/15 text-amber-600"
		},
		{
			status: "approved",
			label: t("dash.reviews.approved"),
			count: counts.approved,
			color: "bg-green-500/15 text-green-600"
		},
		{
			status: "rejected",
			label: t("dash.reviews.rejected"),
			count: counts.rejected,
			color: "bg-rose-500/15 text-rose-600"
		}
	];
	return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsx(CardTitle, {
		className: "text-base",
		children: t("dash.reviews")
	}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.reviews.hint") })] }), /* @__PURE__ */ jsxs(CardContent, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center gap-3",
			children: [/* @__PURE__ */ jsx(SearchBox, {
				value: query,
				onChange: setQuery,
				placeholder: t("dash.search")
			}), /* @__PURE__ */ jsx("div", {
				className: "flex flex-wrap gap-2",
				children: [
					{
						value: "all",
						key: "dash.filterAll"
					},
					{
						value: "pending",
						key: "dash.reviews.pending"
					},
					{
						value: "approved",
						key: "dash.reviews.approved"
					},
					{
						value: "rejected",
						key: "dash.reviews.rejected"
					}
				].map((f) => /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => {
						setStatusFilter(f.value);
						grid.setPage(1);
					},
					className: cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", statusFilter === f.value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"),
					children: t(f.key)
				}, f.value))
			})]
		}),
		grid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
			className: "py-6 text-center text-sm text-muted-foreground",
			children: t("dash.empty")
		}) : /* @__PURE__ */ jsx("div", {
			className: "space-y-6",
			children: sections.map((section) => {
				const pageReviews = grid.slice.filter((r) => r.status === section.status);
				if (pageReviews.length === 0) return null;
				return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h3", {
					className: "mb-3 flex items-center gap-2 text-sm font-bold",
					children: [section.label, /* @__PURE__ */ jsx("span", {
						className: cn("rounded-full px-2 py-0.5 text-xs font-bold tabular-nums", section.color),
						children: section.count
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "space-y-3",
					children: pageReviews.map((review) => /* @__PURE__ */ jsx(ReviewCard, {
						review,
						productName,
						busy: busyId === review.id,
						onApprove: () => changeStatus(review.id, "approved"),
						onReject: () => changeStatus(review.id, "rejected"),
						onDelete: () => setPendingDelete(review.id)
					}, review.id))
				})] }, section.status);
			})
		}),
		/* @__PURE__ */ jsx(PaginationBar, {
			total: grid.total,
			page: grid.page,
			pageSize: grid.pageSize,
			pageCount: grid.pageCount,
			onPage: grid.setPage,
			onPageSize: grid.setPageSize
		}),
		/* @__PURE__ */ jsx(ConfirmActionDialog, {
			open: pendingDelete !== null,
			title: t("dash.delete"),
			description: t("dash.cannotUndo"),
			busy: deleting,
			onConfirm: confirmDelete,
			onClose: () => !deleting && setPendingDelete(null)
		})
	] })] });
}
// src/lib/cash-withdrawals.ts
async function getCashWithdrawals(date) {
	return api.get(`/cash-withdrawals?date=${encodeURIComponent(date)}&status=all`);
}
async function requestCashWithdrawal(date, input) {
	return api.post("/cash-withdrawals", {
		date,
		amount: input.amount,
		note: input.note.trim()
	});
}
async function approveCashWithdrawal(id, input = {}) {
	return api.post(`/cash-withdrawals/${encodeURIComponent(id)}/approve`, { note: input.note?.trim() ?? "" });
}
async function rejectCashWithdrawal(id, input) {
	return api.post(`/cash-withdrawals/${encodeURIComponent(id)}/reject`, { reason: input.reason.trim() });
}
// src/lib/report-export.ts
var stripControlCharacters = (value) => value.split("").filter((char) => {
	const code = char.charCodeAt(0);
	return code >= 32 || code === 9 || code === 10 || code === 13;
}).join("");
var escapeXml = (value) => stripControlCharacters(String(value ?? "")).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
var escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
var STYLES = [
	{
		id: "Default",
		xml: "<Alignment ss:Vertical=\"Top\"/><Font ss:FontName=\"Calibri\" ss:Size=\"11\"/>"
	},
	{
		id: "sTitle",
		xml: "<Font ss:FontName=\"Calibri\" ss:Size=\"18\" ss:Bold=\"1\" ss:Color=\"#123A63\"/><Alignment ss:Vertical=\"Center\"/>"
	},
	{
		id: "sSubtitle",
		xml: "<Font ss:FontName=\"Calibri\" ss:Size=\"10\" ss:Color=\"#5B6B7F\"/><Alignment ss:Vertical=\"Center\"/>"
	},
	{
		id: "sMetaLabel",
		xml: "<Font ss:Bold=\"1\" ss:Color=\"#34495E\"/><Interior ss:Color=\"#F2F5F9\" ss:Pattern=\"Solid\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"1\" ss:Color=\"#D5DEE8\"/></Borders>"
	},
	{
		id: "sMetaValue",
		xml: "<Font ss:Color=\"#16202E\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"1\" ss:Color=\"#D5DEE8\"/></Borders>"
	},
	{
		id: "sKpiLabel",
		xml: "<Font ss:Size=\"10\" ss:Bold=\"1\" ss:Color=\"#FFFFFF\"/><Interior ss:Color=\"#2F5D8A\" ss:Pattern=\"Solid\"/><Alignment ss:Horizontal=\"Center\"/>"
	},
	{
		id: "sKpiValue",
		xml: "<Font ss:Size=\"15\" ss:Bold=\"1\" ss:Color=\"#123A63\"/><Interior ss:Color=\"#EEF4FA\" ss:Pattern=\"Solid\"/><Alignment ss:Horizontal=\"Center\" ss:Vertical=\"Center\"/>"
	},
	{
		id: "sKpiValueGood",
		xml: "<Font ss:Size=\"15\" ss:Bold=\"1\" ss:Color=\"#15724B\"/><Interior ss:Color=\"#EAF7F0\" ss:Pattern=\"Solid\"/><Alignment ss:Horizontal=\"Center\" ss:Vertical=\"Center\"/>"
	},
	{
		id: "sKpiValueWarn",
		xml: "<Font ss:Size=\"15\" ss:Bold=\"1\" ss:Color=\"#A95B00\"/><Interior ss:Color=\"#FFF4E5\" ss:Pattern=\"Solid\"/><Alignment ss:Horizontal=\"Center\" ss:Vertical=\"Center\"/>"
	},
	{
		id: "sKpiNote",
		xml: "<Font ss:Size=\"9\" ss:Color=\"#6B7A8C\"/><Interior ss:Color=\"#F8FAFC\" ss:Pattern=\"Solid\"/><Alignment ss:Horizontal=\"Center\" ss:WrapText=\"1\"/>"
	},
	{
		id: "sSection",
		xml: "<Font ss:Size=\"12\" ss:Bold=\"1\" ss:Color=\"#FFFFFF\"/><Interior ss:Color=\"#123A63\" ss:Pattern=\"Solid\"/><Alignment ss:Vertical=\"Center\"/>"
	},
	{
		id: "sHeader",
		xml: "<Font ss:Bold=\"1\" ss:Color=\"#FFFFFF\"/><Interior ss:Color=\"#4A72A0\" ss:Pattern=\"Solid\"/><Alignment ss:Horizontal=\"Center\" ss:Vertical=\"Center\" ss:WrapText=\"1\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"2\" ss:Color=\"#123A63\"/></Borders>"
	},
	{
		id: "sText",
		xml: "<Alignment ss:Vertical=\"Top\" ss:WrapText=\"1\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"1\" ss:Color=\"#E1E7EE\"/></Borders>"
	},
	{
		id: "sMoney",
		xml: "<NumberFormat ss:Format=\"#,##0.00\"/><Alignment ss:Horizontal=\"Right\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"1\" ss:Color=\"#E1E7EE\"/></Borders>"
	},
	{
		id: "sNumber",
		xml: "<NumberFormat ss:Format=\"#,##0.00\"/><Alignment ss:Horizontal=\"Right\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"1\" ss:Color=\"#E1E7EE\"/></Borders>"
	},
	{
		id: "sPercent",
		xml: "<NumberFormat ss:Format=\"0.0%\"/><Alignment ss:Horizontal=\"Right\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"1\" ss:Color=\"#E1E7EE\"/></Borders>"
	},
	{
		id: "sDate",
		xml: "<Alignment ss:Horizontal=\"Center\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"1\" ss:Color=\"#E1E7EE\"/></Borders>"
	},
	{
		id: "sStatus",
		xml: "<Font ss:Bold=\"1\" ss:Color=\"#2F5D8A\"/><Alignment ss:Horizontal=\"Center\"/><Borders><Border ss:Position=\"Bottom\" ss:LineStyle=\"Continuous\" ss:Weight=\"1\" ss:Color=\"#E1E7EE\"/></Borders>"
	},
	{
		id: "sTotal",
		xml: "<Font ss:Bold=\"1\" ss:Color=\"#123A63\"/><Interior ss:Color=\"#EAF0F7\" ss:Pattern=\"Solid\"/><NumberFormat ss:Format=\"#,##0.00\"/><Alignment ss:Horizontal=\"Right\"/><Borders><Border ss:Position=\"Top\" ss:LineStyle=\"Continuous\" ss:Weight=\"2\" ss:Color=\"#4A72A0\"/></Borders>"
	},
	{
		id: "sNote",
		xml: "<Font ss:Color=\"#6B5B00\"/><Interior ss:Color=\"#FFF9E0\" ss:Pattern=\"Solid\"/><Alignment ss:WrapText=\"1\"/>"
	},
	{
		id: "sNoteWarn",
		xml: "<Font ss:Bold=\"1\" ss:Color=\"#A95B00\"/><Interior ss:Color=\"#FFF0DC\" ss:Pattern=\"Solid\"/><Alignment ss:WrapText=\"1\"/>"
	},
	{
		id: "sNoteGood",
		xml: "<Font ss:Color=\"#15724B\"/><Interior ss:Color=\"#EAF7F0\" ss:Pattern=\"Solid\"/><Alignment ss:WrapText=\"1\"/>"
	}
];
var kindStyle = (kind = "text") => ({
	text: "sText",
	number: "sNumber",
	money: "sMoney",
	percent: "sPercent",
	date: "sDate",
	status: "sStatus"
})[kind];
function cell(value, style = "sText") {
	const numeric = typeof value === "number" && Number.isFinite(value);
	return `<Cell ss:StyleID="${style}"><Data ss:Type="${numeric ? "Number" : "String"}">${escapeXml(numeric ? value : String(value ?? ""))}</Data></Cell>`;
}
function mergedRow(text, columns, style) {
	return `<Row Height="24">${`<Cell ss:MergeAcross="${Math.max(0, columns - 1)}" ss:StyleID="${style}"><Data ss:Type="String">${escapeXml(text)}</Data></Cell>`}</Row>`;
}
function sheetColumns(sheet) {
	let count = 6;
	for (const block of sheet.blocks) {
		if (block.type === "table") count = Math.max(count, block.table.columns.length);
		if (block.type === "kpis") count = Math.max(count, Math.min(3, block.items.length) * 2);
	}
	return count;
}
function renderSheetXml(sheet) {
	const width = sheetColumns(sheet);
	const columns = Array.from({ length: width }, () => `<Column ss:Width="150"/>`).join("");
	const rows = [];
	for (const block of sheet.blocks) {
		if (block.type === "heading") {
			rows.push(mergedRow(block.title, width, "sTitle"));
			if (block.subtitle) rows.push(mergedRow(block.subtitle, width, "sSubtitle"));
			rows.push("<Row Height=\"8\"/>");
		}
		if (block.type === "meta") {
			for (const [label, value] of block.rows) rows.push(`<Row>${cell(label, "sMetaLabel")}${cell(value, "sMetaValue")}${Array.from({ length: width - 2 }, () => cell("", "sText")).join("")}</Row>`);
			rows.push("<Row Height=\"8\"/>");
		}
		if (block.type === "kpis") {
			const perRow = Math.min(3, Math.max(1, block.items.length));
			for (let i = 0; i < block.items.length; i += perRow) {
				const group = block.items.slice(i, i + perRow);
				const pad = perRow - group.length;
				rows.push(`<Row Height="20">${group.map((k) => cell(k.label, "sKpiLabel")).join("")}${Array.from({ length: pad }, () => cell("", "sKpiLabel")).join("")}${Array.from({ length: width - perRow }, () => cell("", "sText")).join("")}</Row>`);
				rows.push(`<Row Height="30">${group.map((k) => cell(k.value, k.tone === "good" ? "sKpiValueGood" : k.tone === "warn" ? "sKpiValueWarn" : "sKpiValue")).join("")}${Array.from({ length: pad }, () => cell("", "sKpiValue")).join("")}${Array.from({ length: width - perRow }, () => cell("", "sText")).join("")}</Row>`);
				rows.push(`<Row Height="18">${group.map((k) => cell(k.note ?? "", "sKpiNote")).join("")}${Array.from({ length: pad }, () => cell("", "sKpiNote")).join("")}${Array.from({ length: width - perRow }, () => cell("", "sText")).join("")}</Row>`);
			}
			rows.push("<Row Height=\"8\"/>");
		}
		if (block.type === "table") {
			const { table } = block;
			rows.push(mergedRow(table.title, width, "sSection"));
			if (table.subtitle) rows.push(mergedRow(table.subtitle, width, "sSubtitle"));
			rows.push(`<Row Height="30">${table.columns.map((column) => cell(column.label, "sHeader")).join("")}${Array.from({ length: width - table.columns.length }, () => cell("", "sText")).join("")}</Row>`);
			for (const row of table.rows) rows.push(`<Row>${table.columns.map((column, index) => cell(row[index], kindStyle(column.kind))).join("")}${Array.from({ length: width - table.columns.length }, () => cell("", "sText")).join("")}</Row>`);
			if (table.totals) rows.push(`<Row>${table.totals.map((value) => cell(value, "sTotal")).join("")}${Array.from({ length: width - table.totals.length }, () => cell("", "sTotal")).join("")}</Row>`);
			rows.push("<Row Height=\"8\"/>");
		}
		if (block.type === "note") {
			const style = block.tone === "warn" ? "sNoteWarn" : block.tone === "good" ? "sNoteGood" : "sNote";
			rows.push(mergedRow(block.text, width, style));
			rows.push("<Row Height=\"8\"/>");
		}
	}
	const freeze = sheet.freezeRows ?? 0;
	const pane = freeze ? `<Pane x:TopLeftCell="R${freeze + 1}C1" x:ActivePane="BottomLeft" x:State="frozen" x:Selection="BottomLeft"/>` : "";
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
function buildSpreadsheetXml(sheets) {
	return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  ${STYLES.map((style) => `<Style ss:ID="${style.id}">${style.xml}</Style>`).join("\n  ")}
 </Styles>
 ${sheets.map(renderSheetXml).join("\n")}
</Workbook>`;
}
function renderBlockHtml(block) {
	if (block.type === "heading") return `<header class="sheet-heading"><h2>${escapeHtml(block.title)}</h2>${block.subtitle ? `<p>${escapeHtml(block.subtitle)}</p>` : ""}</header>`;
	if (block.type === "meta") return `<dl class="meta">${block.rows.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>`;
	if (block.type === "kpis") return `<div class="kpis">${block.items.map((k) => `<div class="kpi ${k.tone ?? "neutral"}"><span>${escapeHtml(k.label)}</span><strong>${escapeHtml(k.value)}</strong><small>${escapeHtml(k.note ?? "")}</small></div>`).join("")}</div>`;
	if (block.type === "table") {
		const { table } = block;
		return `<section><h3>${escapeHtml(table.title)}</h3>${table.subtitle ? `<p class="sub">${escapeHtml(table.subtitle)}</p>` : ""}<table><thead><tr>${table.columns.map((column) => `<th>${escapeHtml(column.label)}</th>`).join("")}</tr></thead><tbody>${table.rows.map((row) => `<tr>${table.columns.map((_, index) => `<td>${escapeHtml(row[index])}</td>`).join("")}</tr>`).join("")}</tbody>${table.totals ? `<tfoot><tr>${table.totals.map((value) => `<td>${escapeHtml(value)}</td>`).join("")}</tr></tfoot>` : ""}</table></section>`;
	}
	return `<p class="note ${block.tone ?? "info"}">${escapeHtml(block.text)}</p>`;
}
function buildReportHtml(title, sheets, lang = "en") {
	const body = sheets.map((sheet) => `<article><h1>${escapeHtml(sheet.name)}</h1>${sheet.blocks.map(renderBlockHtml).join("\n")}</article>`).join("\n");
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
<div class="toolbar"><button onclick="window.print()">${escapeHtml(lang === "ar" ? "طباعة / حفظ PDF" : "Print / Save as PDF")}</button></div>
${body}
</body>
</html>`;
}
function download(blob, filename) {
	const url = URL.createObjectURL(blob);
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = filename;
	document.body.appendChild(anchor);
	anchor.click();
	anchor.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function downloadExcel(filename, sheets) {
	download(new Blob([`\uFEFF${buildSpreadsheetXml(sheets)}`], { type: "application/vnd.ms-excel;charset=utf-8" }), filename.endsWith(".xls") ? filename : `${filename}.xls`);
}
function printReport(title, sheets, lang = "en") {
	const win = window.open("", "_blank");
	if (!win) throw new Error("Popup blocked");
	win.document.open();
	win.document.write(buildReportHtml(title, sheets, lang));
	win.document.close();
}
// src/components/dashboard/WorkdaysPanel.tsx
function formatDayName(dateISO, lang) {
	if (!dateISO) return "—";
	const d = /* @__PURE__ */ new Date(`${dateISO}T00:00:00`);
	if (Number.isNaN(d.getTime())) return dateISO;
	return d.toLocaleDateString(lang === "ar" ? "ar" : "en-US", {
		weekday: "long",
		month: "short",
		day: "numeric",
		year: "numeric"
	});
}
function dayCountsLine(t, bookings, orders, payments) {
	const part = (n, one, many) => n === 1 ? t(one) : t(many, { n: String(n) });
	return [
		part(bookings, "workdays.counts.apptOne", "workdays.counts.apptMany"),
		part(orders, "workdays.counts.orderOne", "workdays.counts.orderMany"),
		part(payments, "workdays.counts.payOne", "workdays.counts.payMany")
	].join(" · ");
}
function clock(iso, lang) {
	if (!iso) return "—";
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "—";
	return d.toLocaleTimeString(lang === "ar" ? "ar" : "en-US", {
		hour: "2-digit",
		minute: "2-digit"
	});
}
var round2 = (value) => Math.round((value + Number.EPSILON) * 100) / 100;
var sum = (values) => round2(values.reduce((total, value) => total + value, 0));
var ratio = (part, total) => total > 0 ? round2(part / total) : 0;
var stamp = (value, lang) => new Date(value).toLocaleString(lang === "ar" ? "ar-EG" : "en-US", {
	dateStyle: "medium",
	timeStyle: "short"
});
var col = (label, kind = "text", width = 150) => ({
	label,
	kind,
	width
});
var sourceLabel = (source, t, tOr) => tOr(`dash.orderSource.${source ?? "store"}`, source ?? "store");
var methodLabel = (method, tOr) => tOr(`checkout.method.${method}.short`, method);
var kindLabel = (kind, tOr) => tOr(`payments.kind.${kind}`, kind);
var statusLabel = (status, t, tOr) => {
	if (status === "completed") return t("dash.completed");
	if (status === "cancelled") return t("dash.cancelled");
	if (status === "pending") return t("withdraw.status.pending");
	if (status === "approved") return t("withdraw.status.approved");
	if (status === "rejected") return t("withdraw.status.rejected");
	return tOr(`workdays.status.${status ?? ""}`, status ?? "—");
};
var paymentStatusLabel = (status, t) => status === "paid" ? t("pay.paid") : status === "unpaid" ? t("pay.unpaid") : status ?? "—";
function groupRows(rows, keyOf) {
	const groups = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const key = keyOf(row) || "—";
		groups.set(key, [...groups.get(key) ?? [], row]);
	}
	return [...groups.entries()].map(([key, items]) => ({
		key,
		items
	}));
}
function tableBlock(id, title, columns, rows, subtitle, totals) {
	const table = {
		id,
		title,
		columns,
		rows
	};
	if (subtitle !== void 0) table.subtitle = subtitle;
	if (totals !== void 0) table.totals = totals;
	return {
		type: "table",
		table
	};
}
function dayReportSections(workDay, withdrawals, currency, clinicName, t, tOr, lang) {
	const generatedAt = stamp((/* @__PURE__ */ new Date()).toISOString(), lang);
	const latest = workDay.sessions?.at(-1) ?? workDay.session;
	const sessionLine = latest ? latest.endedAt ? t("workdays.sessionRange", {
		from: clock(latest.startedAt, lang),
		to: clock(latest.endedAt, lang)
	}) : t("workdays.sessionOpen") : t("workdays.noSession");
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
	const approvedWithdrawals = sum((withdrawals?.withdrawals ?? []).filter((item) => item.status === "approved").map((item) => item.amount));
	const netPosition = round2(paymentsReceived - approvedWithdrawals);
	const aov = activeOrders.length ? round2(salesTotal / activeOrders.length) : 0;
	const collectionRate = ratio(paymentsReceived, salesTotal);
	const totalHours = round2(staff.reduce((total, member) => total + member.hours, 0));
	const totalActions = staff.reduce((total, member) => total + member.activityCount, 0);
	const paidOrders = activeOrders.filter((order) => order.paymentStatus === "paid").length;
	const variance = finance.cashDrawer.variance;
	const varianceResult = variance === null ? t("workdays.export.notCounted") : Math.abs(variance) <= .01 ? t("workdays.export.reconciled") : t("workdays.export.investigate");
	const commonMeta = [
		[t("workdays.export.clinic"), clinicName || "—"],
		[t("dash.date"), formatDayName(workDay.date, lang)],
		[t("workdays.export.generatedAt"), generatedAt],
		[t("workdays.export.sourceSystem"), "PawM Clinic OS"],
		[t("workdays.export.basis"), `${t("workdays.export.period")}: ${sessionLine}`]
	];
	const executive = {
		name: `01 ${t("workdays.export.executive")}`,
		tabColor: "123A63",
		freezeRows: 1,
		blocks: [
			{
				type: "heading",
				title: `${t("workdays.export.titleDay")} — ${formatDayName(workDay.date, lang)}`,
				subtitle: `${clinicName} · ${currency}`
			},
			{
				type: "meta",
				rows: commonMeta
			},
			{
				type: "kpis",
				items: [
					{
						label: t("workdays.export.grossSales"),
						value: salesTotal,
						note: `${currency} · ${activeOrders.length} ${t("workdays.orders")}`,
						tone: "good"
					},
					{
						label: t("workdays.paymentsReceived"),
						value: paymentsReceived,
						note: `${paidPayments.length} ${t("workdays.payments")}`,
						tone: "good"
					},
					{
						label: t("workdays.export.aov"),
						value: aov,
						note: currency
					},
					{
						label: t("workdays.export.collectionRate"),
						value: collectionRate,
						note: `${t("workdays.pending")}: ${formatMoney(pendingTotal, currency)}`,
						tone: collectionRate >= .95 ? "good" : "warn"
					}
				]
			},
			tableBlock("day-key-results", t("workdays.export.summary"), [
				col(t("workdays.export.item"), "text", 220),
				col(t("workdays.count"), "number", 110),
				col(`${t("workdays.amount")} (${currency})`, "money", 150),
				col(t("workdays.export.note"), "text", 280)
			], [
				[
					t("workdays.appointments"),
					workDay.bookings.length,
					null,
					""
				],
				[
					t("workdays.orders"),
					workDay.orders.length,
					null,
					`${activeOrders.length} ${t("workdays.export.activeOrders")} · ${cancelledOrders.length} ${t("dash.cancelled")}`
				],
				[
					t("workdays.payments"),
					finance.counts.payments,
					null,
					`${finance.counts.paidPayments} ${t("pay.paid")}`
				],
				[
					t("workdays.export.totalHours"),
					totalHours,
					null,
					""
				],
				[
					t("workdays.staff"),
					staff.length,
					null,
					`${t("workdays.shifts")}: ${staff.reduce((total, member) => total + member.shiftCount, 0)}`
				],
				[
					t("workdays.pending"),
					null,
					pendingTotal,
					t("workdays.export.paymentStatus")
				],
				[
					t("workdays.refunded"),
					null,
					refundedTotal,
					""
				],
				[
					t("workdays.export.withdrawals"),
					withdrawals?.withdrawals.length ?? 0,
					approvedWithdrawals,
					t("withdraw.status.approved")
				],
				[
					t("workdays.export.netPosition"),
					null,
					netPosition,
					t("workdays.cashDrawer")
				]
			]),
			tableBlock("day-control-checks", t("workdays.export.controlChecks"), [
				col(t("workdays.export.item"), "text", 220),
				col(t("workdays.expected"), "money", 130),
				col(t("workdays.counted"), "money", 130),
				col(t("workdays.variance"), "money", 130),
				col(t("workdays.export.result"), "status", 150)
			], [
				[
					t("workdays.cashDrawer"),
					finance.cashDrawer.expected,
					finance.cashDrawer.counted ?? "",
					finance.cashDrawer.variance ?? "",
					varianceResult
				],
				[
					t("workdays.paymentsReceived"),
					salesTotal,
					paymentsReceived,
					round2(paymentsReceived - salesTotal),
					`${t("workdays.export.collectionRate")}: ${(collectionRate * 100).toFixed(1)}%`
				],
				[
					t("workdays.pending"),
					0,
					pendingTotal,
					round2(-pendingTotal),
					pendingTotal > 0 ? t("workdays.export.investigate") : t("workdays.export.reconciled")
				],
				[
					t("workdays.export.withdrawals"),
					0,
					approvedWithdrawals,
					round2(-approvedWithdrawals),
					approvedWithdrawals > 0 ? t("workdays.export.reconciled") : "—"
				]
			]),
			{
				type: "note",
				text: `${t("workdays.export.methodology")}: ${t("workdays.export.grossSales")} = ${t("workdays.orders")} − ${t("dash.cancelled")}; ${t("workdays.paymentsReceived")} = ${t("pay.paid")} ${t("workdays.payments")}; ${t("workdays.export.collectionRate")} = ${t("workdays.paymentsReceived")} ÷ ${t("workdays.export.grossSales")}.`
			},
			pendingTotal > 0 ? {
				type: "note",
				tone: "warn",
				text: `${t("workdays.pending")}: ${formatMoney(pendingTotal, currency)}. ${t("workdays.export.investigate")}.`
			} : {
				type: "note",
				tone: "good",
				text: t("workdays.export.reconciled")
			}
		]
	};
	const channelGroups = groupRows(activeOrders, (order) => order.source ?? "store").map(({ key, items }) => {
		const revenue = sum(items.map((order) => order.total));
		return {
			key,
			count: items.length,
			revenue,
			paid: items.filter((order) => order.paymentStatus === "paid").length,
			share: ratio(revenue, salesTotal)
		};
	});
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
		col(`${t("workdays.amount")} (${currency})`, "money", 130)
	];
	const sales = {
		name: `02 ${t("workdays.sales")}`,
		tabColor: "4A72A0",
		freezeRows: 1,
		blocks: [
			{
				type: "heading",
				title: t("workdays.sales"),
				subtitle: `${formatDayName(workDay.date, lang)} · ${t("workdays.export.ledger")}`
			},
			{
				type: "kpis",
				items: [
					{
						label: t("workdays.export.grossSales"),
						value: salesTotal,
						note: currency,
						tone: "good"
					},
					{
						label: t("workdays.export.aov"),
						value: aov,
						note: currency
					},
					{
						label: t("workdays.export.paidOrders"),
						value: paidOrders,
						note: t("workdays.orders")
					},
					{
						label: t("dash.cancelled"),
						value: cancelledOrders.length,
						note: t("workdays.export.excludedFromTotals") || "Excluded from totals",
						tone: cancelledOrders.length ? "warn" : "neutral"
					}
				]
			},
			tableBlock("day-sales-ledger", t("workdays.export.ledger"), salesColumns, workDay.orders.map((order) => [
				order.id,
				clock(order.createdAt, lang),
				order.customerName || "—",
				order.phone || "—",
				sourceLabel(order.source, t, tOr),
				statusLabel(order.status, t, tOr),
				paymentStatusLabel(order.paymentStatus, t),
				methodLabel(order.paymentMethod, tOr),
				order.items?.map((item) => `${item.name} ×${item.qty}`).join(", ") || "—",
				order.total
			]), `${workDay.orders.length} ${t("workdays.orders")}`, [
				t("workdays.export.totals"),
				"",
				"",
				"",
				"",
				"",
				"",
				"",
				"",
				salesTotal
			]),
			tableBlock("day-channel-mix", t("workdays.export.source"), [
				col(t("workdays.export.source"), "status", 160),
				col(t("workdays.count"), "number", 100),
				col(`${t("workdays.revenue")} (${currency})`, "money", 140),
				col(t("workdays.export.revenueShare"), "percent", 130),
				col(t("workdays.export.paidOrders"), "number", 120),
				col(t("workdays.export.openOrders"), "number", 120)
			], channelGroups.map((group) => [
				sourceLabel(group.key, t, tOr),
				group.count,
				group.revenue,
				group.share,
				group.paid,
				group.count - group.paid
			]), t("workdays.export.mix"), [
				t("workdays.export.totals"),
				activeOrders.length,
				salesTotal,
				1,
				paidOrders,
				activeOrders.length - paidOrders
			]),
			tableBlock("day-order-status", t("workdays.export.statusExposure"), [
				col(t("dash.status"), "status", 180),
				col(t("workdays.count"), "number", 110),
				col(`${t("workdays.amount")} (${currency})`, "money", 150),
				col(t("workdays.export.revenueShare"), "percent", 140)
			], statusGroups.map(({ key, items }) => {
				const amount = sum(items.map((order) => order.total));
				return [
					statusLabel(key, t, tOr),
					items.length,
					amount,
					ratio(amount, salesTotal)
				];
			}), void 0, [
				t("workdays.export.totals"),
				activeOrders.length,
				salesTotal,
				1
			]),
			{
				type: "note",
				text: `${t("workdays.export.basis")}: ${t("workdays.export.grossSales")} ${t("workdays.export.excludedFromTotals") || "excludes cancelled orders"}.`
			}
		]
	};
	const bookingStatusGroups = groupRows(workDay.bookings, (booking) => booking.status ?? "");
	const completedBookings = workDay.bookings.filter((booking) => booking.status === "completed").length;
	const appointments = {
		name: `03 ${t("workdays.appointments")}`,
		tabColor: "6B8FB4",
		freezeRows: 1,
		blocks: [
			{
				type: "heading",
				title: t("workdays.appointments"),
				subtitle: formatDayName(workDay.date, lang)
			},
			{
				type: "kpis",
				items: [
					{
						label: t("workdays.appointments"),
						value: workDay.bookings.length,
						note: t("dash.date")
					},
					{
						label: t("dash.completed"),
						value: completedBookings,
						note: t("workdays.appointments")
					},
					{
						label: t("dash.cancelled"),
						value: workDay.bookings.filter((booking) => booking.status === "cancelled").length,
						note: t("workdays.appointments")
					}
				]
			},
			tableBlock("day-appointments-ledger", t("workdays.export.ledger"), [
				col(t("workdays.export.transactionId"), "text", 130),
				col(t("dash.date"), "date", 120),
				col(t("workdays.export.time"), "text", 90),
				col(t("workdays.export.customer"), "text", 180),
				col(t("workdays.export.phone"), "text", 140),
				col(t("workdays.export.pet"), "text", 140),
				col(t("workdays.export.animal"), "status", 130),
				col(t("workdays.export.doctor"), "text", 150),
				col(t("dash.status"), "status", 120),
				col(t("workdays.export.symptoms"), "text", 280)
			], workDay.bookings.map((booking) => [
				booking.id,
				booking.date,
				booking.time,
				booking.ownerName || "—",
				booking.phone || "—",
				booking.petName || "—",
				tOr(`animal.${booking.animalType}`, booking.animalType ?? ""),
				booking.doctorName || "—",
				statusLabel(booking.status, t, tOr),
				booking.symptoms || ""
			]), void 0, [
				t("workdays.export.totals"),
				"",
				"",
				"",
				"",
				"",
				"",
				"",
				workDay.bookings.length,
				""
			]),
			tableBlock("day-appointment-status", t("workdays.export.statusExposure"), [
				col(t("dash.status"), "status", 200),
				col(t("workdays.count"), "number", 120),
				col(t("workdays.export.revenueShare"), "percent", 150)
			], bookingStatusGroups.map(({ key, items }) => [
				statusLabel(key, t, tOr),
				items.length,
				ratio(items.length, workDay.bookings.length)
			]), void 0, [
				t("workdays.export.totals"),
				workDay.bookings.length,
				1
			])
		]
	};
	const payments = {
		name: `04 ${t("workdays.payments")}`,
		tabColor: "3F8C7A",
		freezeRows: 1,
		blocks: [
			{
				type: "heading",
				title: t("workdays.payments"),
				subtitle: `${formatDayName(workDay.date, lang)} · ${currency}`
			},
			{
				type: "kpis",
				items: [
					{
						label: t("workdays.paymentsReceived"),
						value: paymentsReceived,
						note: currency,
						tone: "good"
					},
					{
						label: t("workdays.pending"),
						value: pendingTotal,
						note: currency,
						tone: "warn"
					},
					{
						label: t("workdays.refunded"),
						value: refundedTotal,
						note: currency
					}
				]
			},
			tableBlock("day-payments-ledger", t("workdays.export.ledger"), [
				col(t("workdays.export.transactionId"), "text", 130),
				col(t("dash.date"), "date", 120),
				col(t("payments.title"), "text", 200),
				col(t("workdays.category"), "status", 130),
				col(t("payments.method"), "status", 120),
				col(`${t("workdays.amount")} (${currency})`, "money", 140),
				col(t("payments.status"), "status", 120),
				col(t("workdays.export.items"), "text", 260),
				col(t("workdays.export.note"), "text", 280)
			], workDay.payments.map((payment) => [
				payment.id,
				payment.date,
				payment.title,
				kindLabel(payment.kind, tOr),
				methodLabel(payment.method, tOr),
				payment.amount,
				paymentStatusLabel(payment.status, t),
				payment.items?.map((item) => item.label).join(", ") || "",
				payment.notes ?? ""
			]), `${workDay.payments.length} ${t("workdays.payments")}`, [
				t("workdays.export.totals"),
				"",
				"",
				"",
				"",
				allPaymentsTotal,
				"",
				"",
				""
			]),
			tableBlock("day-method-mix", t("workdays.export.methodMix"), [
				col(t("payments.method"), "status", 160),
				col(`${t("workdays.collected")} (${currency})`, "money", 140),
				col(`${t("workdays.pending")} (${currency})`, "money", 140),
				col(`${t("workdays.refunded")} (${currency})`, "money", 140),
				col(`${t("workdays.export.total")} (${currency})`, "money", 140)
			], finance.byMethod.map((row) => [
				methodLabel(row.method, tOr),
				row.collected,
				row.pending,
				row.refunded,
				row.net
			]), void 0, [
				t("workdays.export.totals"),
				sum(finance.byMethod.map((row) => row.collected)),
				sum(finance.byMethod.map((row) => row.pending)),
				sum(finance.byMethod.map((row) => row.refunded)),
				sum(finance.byMethod.map((row) => row.net))
			]),
			tableBlock("day-kind-mix", t("workdays.export.kindMix"), [
				col(t("workdays.category"), "status", 180),
				col(t("workdays.count"), "number", 110),
				col(`${t("workdays.amount")} (${currency})`, "money", 150)
			], finance.byKind.map((row) => [
				kindLabel(row.kind, tOr),
				row.count,
				row.collected
			]), void 0, [
				t("workdays.export.totals"),
				finance.byKind.reduce((total, row) => total + row.count, 0),
				sum(finance.byKind.map((row) => row.collected))
			]),
			tableBlock("day-item-mix", t("workdays.export.itemMix"), [
				col(t("workdays.category"), "status", 160),
				col(t("dash.name"), "text", 220),
				col(t("workdays.count"), "number", 100),
				col(`${t("workdays.amount")} (${currency})`, "money", 140)
			], finance.items.map((item) => [
				tOr(`payments.item.${item.kind}`, item.kind),
				item.label,
				item.count,
				item.amount
			])),
			{
				type: "note",
				text: `${t("workdays.export.basis")}: ${t("workdays.export.ledger")} ${t("workdays.export.includesAllStatuses") || "includes all payment statuses"}; ${t("workdays.paymentsReceived")} ${t("workdays.export.paidOnly") || "counts paid records only"}.`
			}
		]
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
		col(`${t("workdays.export.revenuePerHour")} (${currency})`, "money", 150)
	];
	const staffAndActivity = {
		name: `05 ${t("workdays.export.staff")}`,
		tabColor: "7A6FA3",
		freezeRows: 1,
		blocks: [
			{
				type: "heading",
				title: t("workdays.staff"),
				subtitle: `${formatDayName(workDay.date, lang)} · ${t("workdays.export.activity")}`
			},
			{
				type: "kpis",
				items: [
					{
						label: t("workdays.staff"),
						value: staff.length,
						note: t("workdays.shifts")
					},
					{
						label: t("workdays.export.totalHours"),
						value: totalHours,
						note: t("workdays.hours")
					},
					{
						label: t("workdays.revenue"),
						value: sum(staff.map((member) => member.revenue)),
						note: currency
					},
					{
						label: t("workdays.actionsDone"),
						value: totalActions,
						note: t("workdays.activity")
					}
				]
			},
			tableBlock("day-staff-productivity", t("workdays.export.staff"), staffColumns, staff.map((member) => [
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
				member.hours > 0 ? round2(member.revenue / member.hours) : 0
			]), void 0, [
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
				totalHours > 0 ? round2(sum(staff.map((member) => member.revenue)) / totalHours) : 0
			]),
			tableBlock("day-activity", t("workdays.export.activity"), [
				col(t("logs.time"), "text", 100),
				col(t("logs.action"), "status", 220),
				col(t("logs.detail"), "text", 360),
				col(t("workdays.count"), "number", 100)
			], workDay.logs.map((entry) => [
				clock(entry.createdAt, lang),
				tOr(`logs.action.${entry.action}`, entry.action),
				entry.detail,
				entry.count ?? 1
			]), void 0, [
				t("workdays.export.totals"),
				"",
				"",
				workDay.logs.reduce((total, entry) => total + (entry.count ?? 1), 0)
			])
		]
	};
	const cashBlocks = [
		{
			type: "meta",
			rows: [[t("workdays.export.basis"), finance.cashDrawer.note || "—"], [t("withdraw.requester"), finance.cashDrawer.countedBy || "—"]]
		},
		{
			type: "kpis",
			items: [
				{
					label: t("workdays.expected"),
					value: finance.cashDrawer.expected,
					note: currency
				},
				{
					label: t("workdays.counted"),
					value: finance.cashDrawer.counted ?? 0,
					note: finance.cashDrawer.counted === null ? t("workdays.export.notCounted") : currency
				},
				{
					label: t("workdays.export.cashVariance"),
					value: variance ?? 0,
					note: varianceResult,
					tone: variance !== null && Math.abs(variance) <= .01 ? "good" : "warn"
				},
				{
					label: t("workdays.export.withdrawals"),
					value: approvedWithdrawals,
					note: `${currency} · ${t("withdraw.status.approved")}`
				}
			]
		},
		tableBlock("day-cash-movement", t("workdays.cashDrawer"), [
			col(t("workdays.export.item"), "text", 220),
			col(`${t("workdays.amount")} (${currency})`, "money", 150),
			col(t("workdays.export.note"), "text", 320)
		], [
			[
				t("workdays.opening"),
				finance.openingAmount,
				""
			],
			[
				t("workdays.expected"),
				finance.cashDrawer.expected,
				""
			],
			[
				t("workdays.counted"),
				finance.cashDrawer.counted ?? "",
				""
			],
			[
				t("workdays.variance"),
				finance.cashDrawer.variance ?? "",
				varianceResult
			],
			[
				t("workdays.export.withdrawals"),
				approvedWithdrawals,
				`${t("withdraw.status.approved")}`
			],
			[
				t("workdays.export.netPosition"),
				netPosition,
				t("workdays.cashDrawer")
			]
		]),
		tableBlock("day-cash-methods", t("workdays.export.methodMix"), [
			col(t("payments.method"), "status", 160),
			col(`${t("workdays.collected")} (${currency})`, "money", 140),
			col(`${t("workdays.pending")} (${currency})`, "money", 140),
			col(`${t("workdays.refunded")} (${currency})`, "money", 140),
			col(`${t("workdays.export.total")} (${currency})`, "money", 140)
		], finance.byMethod.map((row) => [
			methodLabel(row.method, tOr),
			row.collected,
			row.pending,
			row.refunded,
			row.net
		]))
	];
	if (withdrawals?.withdrawals.length) cashBlocks.push(tableBlock("day-withdrawals", t("workdays.export.withdrawals"), [
		col(t("workdays.export.transactionId"), "text", 130),
		col(t("dash.date"), "date", 120),
		col(`${t("workdays.amount")} (${currency})`, "money", 140),
		col(t("withdraw.requester"), "text", 180),
		col(t("dash.status"), "status", 120),
		col(t("withdraw.note"), "text", 280),
		col(t("withdraw.reviewNote"), "text", 280)
	], withdrawals.withdrawals.map((item) => [
		item.id,
		item.date,
		item.amount,
		item.requesterUsername || item.employeeName || "",
		statusLabel(item.status, t, tOr),
		item.note,
		item.reviewNote
	]), void 0, [
		t("workdays.export.totals"),
		"",
		approvedWithdrawals,
		"",
		"",
		"",
		""
	]));
	cashBlocks.push(pendingTotal > 0 ? {
		type: "note",
		tone: "warn",
		text: `${t("workdays.pending")}: ${formatMoney(pendingTotal, currency)} — ${t("workdays.export.investigate")}.`
	} : {
		type: "note",
		tone: "good",
		text: t("workdays.export.reconciled")
	});
	return [
		executive,
		sales,
		appointments,
		payments,
		staffAndActivity,
		{
			name: `06 ${t("workdays.export.finance")}`,
			tabColor: "C08A3E",
			freezeRows: 1,
			blocks: [{
				type: "heading",
				title: t("workdays.export.finance"),
				subtitle: `${formatDayName(workDay.date, lang)} · ${t("workdays.export.controlChecks")}`
			}, ...cashBlocks]
		},
		{
			name: `07 ${t("workdays.export.notes")}`,
			tabColor: "7F8C8D",
			freezeRows: 1,
			blocks: [
				{
					type: "heading",
					title: t("workdays.export.notes"),
					subtitle: t("workdays.export.methodology")
				},
				{
					type: "meta",
					rows: commonMeta
				},
				tableBlock("day-definitions", t("workdays.export.methodology"), [col(t("workdays.export.item"), "text", 240), col(t("workdays.export.basis"), "text", 680)], [
					[t("workdays.export.grossSales"), `${t("workdays.orders")} − ${t("dash.cancelled")}`],
					[t("workdays.paymentsReceived"), `${t("pay.paid")} ${t("workdays.payments")}`],
					[t("workdays.export.collectionRate"), `${t("workdays.paymentsReceived")} ÷ ${t("workdays.export.grossSales")}`],
					[t("workdays.export.aov"), `${t("workdays.export.grossSales")} ÷ ${t("workdays.orders")}`],
					[t("workdays.export.cashVariance"), `${t("workdays.counted")} − ${t("workdays.expected")}`],
					[t("workdays.export.scope"), t("workdays.export.attribution")]
				]),
				{
					type: "note",
					text: `${t("workdays.export.sourceSystem")}: PawM Clinic OS. ${t("workdays.export.generatedAt")}: ${generatedAt}.`
				}
			]
		}
	];
}
function allDaysReportSections(days, currency, clinicName, t, tOr, lang) {
	const generatedAt = stamp((/* @__PURE__ */ new Date()).toISOString(), lang);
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
	const commonMeta = [
		[t("workdays.export.clinic"), clinicName || "—"],
		[t("workdays.export.period"), ordered.length ? `${ordered[0]?.date ?? "—"} → ${ordered[ordered.length - 1]?.date ?? "—"}` : "—"],
		[t("workdays.export.daysCount"), String(ordered.length)],
		[t("workdays.export.generatedAt"), generatedAt],
		[t("workdays.export.sourceSystem"), "PawM Clinic OS"]
	];
	const executive = {
		name: `01 ${t("workdays.export.executive")}`,
		tabColor: "123A63",
		freezeRows: 1,
		blocks: [
			{
				type: "heading",
				title: t("workdays.export.titleAll"),
				subtitle: `${clinicName} · ${ordered.length} ${t("workdays.export.daysCount")}`
			},
			{
				type: "meta",
				rows: commonMeta
			},
			{
				type: "kpis",
				items: [
					{
						label: t("workdays.export.grossSales"),
						value: totalRevenue,
						note: currency,
						tone: "good"
					},
					{
						label: t("workdays.paymentsReceived"),
						value: totalPayments,
						note: `${totalPaymentRecords} ${t("workdays.payments")}`
					},
					{
						label: t("workdays.export.avgDaily"),
						value: avgDaily,
						note: t("workdays.export.daysCount")
					},
					{
						label: t("workdays.export.collectionRate"),
						value: collectionRate,
						note: `${t("workdays.export.aov")}: ${formatMoney(aov, currency)}`,
						tone: collectionRate >= .95 ? "good" : "warn"
					}
				]
			},
			tableBlock("all-key-results", t("workdays.export.summary"), [
				col(t("workdays.export.item"), "text", 240),
				col(t("workdays.count"), "number", 120),
				col(t("workdays.export.revenueShare"), "percent", 150),
				col(t("workdays.export.note"), "text", 300)
			], [
				[
					t("workdays.export.daysCount"),
					ordered.length,
					null,
					""
				],
				[
					t("workdays.appointments"),
					totalBookings,
					null,
					""
				],
				[
					t("workdays.orders"),
					allOrders.length,
					null,
					`${totalOrders} ${t("workdays.export.activeOrders")}`
				],
				[
					t("workdays.export.paidOrders"),
					paidOrders,
					ratio(paidOrders, totalOrders),
					t("workdays.orders")
				],
				[
					t("workdays.payments"),
					totalPaymentRecords,
					null,
					`${t("pay.paid")} ${t("workdays.payments")}`
				]
			]),
			{
				type: "note",
				text: `${t("workdays.export.methodology")}: ${t("workdays.export.grossSales")} = ${t("workdays.orders")} − ${t("dash.cancelled")}; ${t("workdays.paymentsReceived")} = ${t("pay.paid")} ${t("workdays.payments")}.`
			}
		]
	};
	const daily = {
		name: `02 ${t("workdays.export.dailyTrend")}`,
		tabColor: "4A72A0",
		freezeRows: 1,
		blocks: [{
			type: "heading",
			title: t("workdays.export.dailyTrend"),
			subtitle: t("workdays.export.titleAll")
		}, tableBlock("all-daily-performance", t("workdays.export.dailyTrend"), [
			col(t("dash.date"), "date", 130),
			col(t("workdays.revenue"), "money", 140),
			col(t("workdays.paymentsReceived"), "money", 150),
			col(t("workdays.export.collectionRate"), "percent", 140),
			col(t("workdays.appointments"), "number", 120),
			col(t("workdays.orders"), "number", 110),
			col(t("workdays.payments"), "number", 110),
			col(t("workdays.export.aov"), "money", 140)
		], ordered.map((day) => {
			const active = day.orders.filter((order) => order.status !== "cancelled").length;
			return [
				day.date,
				day.revenue,
				day.paymentsTotal,
				ratio(day.paymentsTotal, day.revenue),
				day.bookings.length,
				day.orders.length,
				day.payments.length,
				active ? round2(day.revenue / active) : 0
			];
		}), void 0, [
			t("workdays.export.totals"),
			totalRevenue,
			totalPayments,
			collectionRate,
			totalBookings,
			totalOrders,
			totalPaymentRecords,
			aov
		])]
	};
	const weekdayRows = groupRows(ordered.map((day) => {
		const date = /* @__PURE__ */ new Date(`${day.date}T00:00:00`);
		return {
			label: Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", { weekday: "long" }),
			weekday: Number.isNaN(date.getTime()) ? -1 : date.getDay(),
			day
		};
	}), (row) => row.label).map(({ key, items }) => {
		const revenue = sum(items.map((row) => row.day.revenue));
		return {
			key,
			weekday: Math.min(...items.map((row) => row.weekday)),
			count: items.length,
			revenue,
			avg: items.length ? round2(revenue / items.length) : 0,
			share: ratio(revenue, totalRevenue),
			orders: items.reduce((total, row) => total + row.day.orders.length, 0),
			bookings: items.reduce((total, row) => total + row.day.bookings.length, 0)
		};
	}).sort((a, b) => a.weekday - b.weekday);
	daily.blocks.push(tableBlock("all-weekday-pattern", t("workdays.export.weekdayPattern"), [
		col(t("dash.date"), "status", 150),
		col(t("workdays.export.daysCount"), "number", 110),
		col(t("workdays.revenue"), "money", 140),
		col(t("workdays.export.avgDaily"), "money", 140),
		col(t("workdays.export.revenueShare"), "percent", 140),
		col(t("workdays.orders"), "number", 110),
		col(t("workdays.appointments"), "number", 120)
	], weekdayRows.map((row) => [
		row.key,
		row.count,
		row.revenue,
		row.avg,
		row.share,
		row.orders,
		row.bookings
	]), void 0, [
		t("workdays.export.totals"),
		ordered.length,
		totalRevenue,
		avgDaily,
		1,
		totalOrders,
		totalBookings
	]));
	const channelGroups = groupRows(activeOrders, (order) => order.source ?? "store").map(({ key, items }) => {
		const revenue = sum(items.map((order) => order.total));
		return {
			key,
			count: items.length,
			revenue,
			share: ratio(revenue, totalRevenue),
			paid: items.filter((order) => order.paymentStatus === "paid").length
		};
	});
	const salesColumns = [
		col(t("dash.date"), "date", 120),
		col(t("workdays.export.transactionId"), "text", 130),
		col(t("workdays.export.customer"), "text", 180),
		col(t("workdays.export.phone"), "text", 140),
		col(t("workdays.export.source"), "status", 140),
		col(t("dash.status"), "status", 120),
		col(t("workdays.export.paymentStatus"), "status", 130),
		col(t("payments.method"), "status", 120),
		col(`${t("workdays.amount")} (${currency})`, "money", 130)
	];
	const sales = {
		name: `03 ${t("workdays.sales")}`,
		tabColor: "6B8FB4",
		freezeRows: 1,
		blocks: [
			{
				type: "heading",
				title: t("workdays.sales"),
				subtitle: t("workdays.export.titleAll")
			},
			tableBlock("all-sales-ledger", t("workdays.export.ledger"), salesColumns, ordered.flatMap((day) => day.orders.map((order) => [
				day.date,
				order.id,
				order.customerName || "—",
				order.phone || "—",
				sourceLabel(order.source, t, tOr),
				statusLabel(order.status, t, tOr),
				paymentStatusLabel(order.paymentStatus, t),
				methodLabel(order.paymentMethod, tOr),
				order.total
			])), void 0, [
				t("workdays.export.totals"),
				"",
				"",
				"",
				"",
				"",
				"",
				"",
				totalRevenue
			]),
			tableBlock("all-channel-mix", t("workdays.export.source"), [
				col(t("workdays.export.source"), "status", 160),
				col(t("workdays.count"), "number", 110),
				col(t("workdays.revenue"), "money", 150),
				col(t("workdays.export.revenueShare"), "percent", 140),
				col(t("workdays.export.paidOrders"), "number", 130),
				col(t("workdays.export.openOrders"), "number", 130)
			], channelGroups.map((group) => [
				sourceLabel(group.key, t, tOr),
				group.count,
				group.revenue,
				group.share,
				group.paid,
				group.count - group.paid
			]), void 0, [
				t("workdays.export.totals"),
				totalOrders,
				totalRevenue,
				1,
				paidOrders,
				totalOrders - paidOrders
			])
		]
	};
	const bookingStatusGroups = groupRows(allBookings, (booking) => booking.status ?? "");
	const appointments = {
		name: `04 ${t("workdays.appointments")}`,
		tabColor: "3F8C7A",
		freezeRows: 1,
		blocks: [
			{
				type: "heading",
				title: t("workdays.appointments"),
				subtitle: t("workdays.export.titleAll")
			},
			tableBlock("all-appointments-ledger", t("workdays.export.ledger"), [
				col(t("dash.date"), "date", 120),
				col(t("workdays.export.transactionId"), "text", 130),
				col(t("workdays.export.time"), "text", 90),
				col(t("workdays.export.customer"), "text", 180),
				col(t("workdays.export.phone"), "text", 140),
				col(t("workdays.export.pet"), "text", 140),
				col(t("dash.status"), "status", 120)
			], ordered.flatMap((day) => day.bookings.map((booking) => [
				day.date,
				booking.id,
				booking.time,
				booking.ownerName || "—",
				booking.phone || "—",
				booking.petName || "—",
				statusLabel(booking.status, t, tOr)
			])), void 0, [
				t("workdays.export.totals"),
				"",
				"",
				"",
				"",
				"",
				totalBookings
			]),
			tableBlock("all-appointment-status", t("workdays.export.statusExposure"), [
				col(t("dash.status"), "status", 200),
				col(t("workdays.count"), "number", 120),
				col(t("workdays.export.revenueShare"), "percent", 150)
			], bookingStatusGroups.map(({ key, items }) => [
				statusLabel(key, t, tOr),
				items.length,
				ratio(items.length, totalBookings)
			]), void 0, [
				t("workdays.export.totals"),
				totalBookings,
				1
			])
		]
	};
	const methodGroups = groupRows(allPayments, (payment) => payment.method ?? "").map(({ key, items }) => ({
		key,
		count: items.length,
		amount: sum(items.map((payment) => payment.amount))
	}));
	const kindGroups = groupRows(allPayments, (payment) => payment.kind ?? "").map(({ key, items }) => ({
		key,
		count: items.length,
		amount: sum(items.map((payment) => payment.amount))
	}));
	return [
		executive,
		daily,
		sales,
		appointments,
		{
			name: `05 ${t("workdays.payments")}`,
			tabColor: "C08A3E",
			freezeRows: 1,
			blocks: [
				{
					type: "heading",
					title: t("workdays.payments"),
					subtitle: t("workdays.export.titleAll")
				},
				tableBlock("all-payments-ledger", t("workdays.export.ledger"), [
					col(t("dash.date"), "date", 120),
					col(t("workdays.export.transactionId"), "text", 130),
					col(t("payments.title"), "text", 200),
					col(t("workdays.category"), "status", 140),
					col(t("payments.method"), "status", 130),
					col(`${t("workdays.amount")} (${currency})`, "money", 140),
					col(t("payments.status"), "status", 130)
				], ordered.flatMap((day) => day.payments.map((payment) => [
					day.date,
					payment.id,
					payment.title,
					kindLabel(payment.kind, tOr),
					methodLabel(payment.method, tOr),
					payment.amount,
					paymentStatusLabel(payment.status, t)
				])), void 0, [
					t("workdays.export.totals"),
					"",
					"",
					"",
					"",
					sum(allPayments.map((payment) => payment.amount)),
					""
				]),
				tableBlock("all-method-mix", t("workdays.export.methodMix"), [
					col(t("payments.method"), "status", 180),
					col(t("workdays.count"), "number", 120),
					col(`${t("workdays.amount")} (${currency})`, "money", 150),
					col(t("workdays.export.revenueShare"), "percent", 150)
				], methodGroups.map((group) => [
					methodLabel(group.key, tOr),
					group.count,
					group.amount,
					ratio(group.amount, sum(allPayments.map((payment) => payment.amount)))
				])),
				tableBlock("all-kind-mix", t("workdays.export.kindMix"), [
					col(t("workdays.category"), "status", 180),
					col(t("workdays.count"), "number", 120),
					col(`${t("workdays.amount")} (${currency})`, "money", 150)
				], kindGroups.map((group) => [
					kindLabel(group.key, tOr),
					group.count,
					group.amount
				]))
			]
		},
		{
			name: `06 ${t("workdays.export.notes")}`,
			tabColor: "7F8C8D",
			freezeRows: 1,
			blocks: [
				{
					type: "heading",
					title: t("workdays.export.notes"),
					subtitle: t("workdays.export.methodology")
				},
				{
					type: "meta",
					rows: commonMeta
				},
				tableBlock("all-definitions", t("workdays.export.methodology"), [col(t("workdays.export.item"), "text", 240), col(t("workdays.export.basis"), "text", 680)], [
					[t("workdays.export.grossSales"), `${t("workdays.orders")} − ${t("dash.cancelled")}`],
					[t("workdays.paymentsReceived"), `${t("pay.paid")} ${t("workdays.payments")}`],
					[t("workdays.export.collectionRate"), `${t("workdays.paymentsReceived")} ÷ ${t("workdays.export.grossSales")}`],
					[t("workdays.export.aov"), `${t("workdays.export.grossSales")} ÷ ${t("workdays.orders")}`],
					[t("workdays.export.scope"), t("workdays.export.attribution")]
				]),
				{
					type: "note",
					text: `${t("workdays.export.sourceSystem")}: PawM Clinic OS. ${t("workdays.export.generatedAt")}: ${generatedAt}.`
				}
			]
		}
	];
}
function StaffShiftCard({ member, currency, lang, showLogs }) {
	const { t, tOr } = useI18n();
	const logs = useGrid(member.logs ?? [], "", [], 10);
	return /* @__PURE__ */ jsxs(Card, {
		"data-testid": `workday-staff-${member.id}`,
		children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
			className: "flex flex-wrap items-center gap-2 text-sm",
			children: [
				/* @__PURE__ */ jsx(Users, { className: "size-4 text-primary" }),
				member.employee?.fullName || t("workdays.noStaff"),
				/* @__PURE__ */ jsx(Badge, {
					variant: "outline",
					className: "text-muted-foreground",
					children: tOr(`staff.role.${member.employee?.role}`, member.employee?.role ?? "")
				})
			]
		}) }), /* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground",
			children: [
				/* @__PURE__ */ jsx("span", { children: member.lastCheckOut ? t("workdays.sessionRange", {
					from: clock(member.firstCheckIn ?? member.startedAt, lang),
					to: clock(member.lastCheckOut, lang)
				}) : t("workdays.sessionOpen") }),
				/* @__PURE__ */ jsxs("span", { children: [
					t("workdays.shifts"),
					": ",
					/* @__PURE__ */ jsx("b", {
						className: "text-foreground",
						children: member.shiftCount ?? 1
					})
				] }),
				/* @__PURE__ */ jsxs("span", { children: [
					t("workdays.hours"),
					": ",
					/* @__PURE__ */ jsx("b", {
						className: "text-foreground",
						children: member.hours.toFixed(2)
					})
				] }),
				/* @__PURE__ */ jsxs("span", { children: [
					t("workdays.ordersHandled"),
					": ",
					/* @__PURE__ */ jsx("b", {
						className: "text-foreground",
						children: member.ordersCount
					})
				] }),
				/* @__PURE__ */ jsxs("span", { children: [
					t("workdays.revenue"),
					":",
					" ",
					/* @__PURE__ */ jsx("b", {
						className: "text-foreground",
						children: formatMoney(member.revenue, currency)
					})
				] }),
				/* @__PURE__ */ jsxs("span", { children: [
					t("workdays.myCash"),
					":",
					" ",
					/* @__PURE__ */ jsx("b", {
						className: "text-foreground",
						children: formatMoney(member.cashCollected ?? 0, currency)
					})
				] }),
				/* @__PURE__ */ jsxs("span", { children: [
					t("workdays.actionsDone"),
					": ",
					/* @__PURE__ */ jsx("b", {
						className: "text-foreground",
						children: member.activityCount
					})
				] })
			]
		}), showLogs && logs.total > 0 && /* @__PURE__ */ jsxs("div", {
			className: "overflow-x-auto",
			children: [/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
				/* @__PURE__ */ jsx(TableHead, {
					className: "w-44",
					children: t("logs.time")
				}),
				/* @__PURE__ */ jsx(TableHead, {
					className: "w-52",
					children: t("logs.action")
				}),
				/* @__PURE__ */ jsx(TableHead, { children: t("logs.detail") }),
				/* @__PURE__ */ jsx(TableHead, {
					className: "w-20 text-end",
					children: t("workdays.count")
				})
			] }) }), /* @__PURE__ */ jsx(TableBody, { children: logs.slice.map((entry) => /* @__PURE__ */ jsxs(TableRow, {
				"data-testid": `workday-staff-log-${entry.id}`,
				children: [
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-xs text-muted-foreground",
						children: formatTime(entry.createdAt, lang)
					}),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, {
						variant: "outline",
						className: "border-transparent bg-muted text-foreground",
						children: tOr(`logs.action.${entry.action}`, entry.action)
					}) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-sm text-muted-foreground",
						children: entry.detail
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end text-xs font-semibold",
						children: t("workdays.timesRepeated", { n: String(entry.count) })
					})
				]
			}, entry.id)) })] }), /* @__PURE__ */ jsx(PaginationBar, {
				total: logs.total,
				page: logs.page,
				pageSize: logs.pageSize,
				pageCount: logs.pageCount,
				onPage: logs.setPage,
				onPageSize: logs.setPageSize,
				testId: `workday-staff-${member.id}-logs`
			})]
		})] })]
	});
}
function FinanceCard({ finance, currency }) {
	const { t, tOr } = useI18n();
	const items = useGrid(finance.items, "", [], 10);
	const methodLabel = (method) => tOr(`checkout.method.${method}.short`, method);
	return /* @__PURE__ */ jsxs(Card, {
		"data-testid": "workday-finance",
		children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				/* @__PURE__ */ jsx(Wallet, { className: "size-4 text-primary" }),
				" ",
				t("workdays.finance")
			]
		}) }), /* @__PURE__ */ jsxs(CardContent, {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
					children: [finance.byMethod.map((row) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-border p-4",
						"data-testid": `workday-finance-${row.method}`,
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: methodLabel(row.method)
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1 text-lg font-bold",
								children: formatMoney(row.collected, currency)
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									t("workdays.pending"),
									": ",
									formatMoney(row.pending, currency)
								]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "text-xs text-muted-foreground",
								children: [
									t("workdays.refunded"),
									": ",
									formatMoney(row.refunded, currency)
								]
							})
						]
					}, row.method)), /* @__PURE__ */ jsxs("div", {
						className: "rounded-xl border border-border p-4",
						"data-testid": "workday-finance-drawer",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-muted-foreground",
								children: t("workdays.cashDrawer")
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1 text-lg font-bold",
								children: formatMoney(finance.cashDrawer.counted ?? finance.cashDrawer.expected, currency)
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									t("workdays.expected"),
									": ",
									formatMoney(finance.cashDrawer.expected, currency)
								]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "text-xs text-muted-foreground",
								children: [
									t("workdays.variance"),
									":",
									" ",
									finance.cashDrawer.variance === null ? "—" : formatMoney(finance.cashDrawer.variance, currency)
								]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "text-xs text-muted-foreground",
								children: [
									t("workdays.opening"),
									": ",
									formatMoney(finance.openingAmount, currency)
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4 text-sm",
					children: [
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs text-muted-foreground",
							children: t("workdays.sales")
						}), /* @__PURE__ */ jsx("b", { children: formatMoney(finance.totals.sales, currency) })] }),
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs text-muted-foreground",
							children: t("workdays.orders")
						}), /* @__PURE__ */ jsx("b", { children: formatMoney(finance.totals.orders, currency) })] }),
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs text-muted-foreground",
							children: t("workdays.productLines")
						}), /* @__PURE__ */ jsx("b", { children: formatMoney(finance.totals.products, currency) })] }),
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs text-muted-foreground",
							children: t("workdays.payments")
						}), /* @__PURE__ */ jsx("b", { children: formatMoney(finance.totals.payments, currency) })] }),
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs text-muted-foreground",
							children: t("workdays.pending")
						}), /* @__PURE__ */ jsx("b", { children: formatMoney(finance.totals.pending, currency) })] }),
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs text-muted-foreground",
							children: t("workdays.refunded")
						}), /* @__PURE__ */ jsx("b", { children: formatMoney(finance.totals.refunded, currency) })] })
					]
				}),
				finance.byKind.length > 0 && /* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-2",
					children: finance.byKind.map((row) => /* @__PURE__ */ jsxs(Badge, {
						variant: "outline",
						className: "text-muted-foreground",
						children: [
							tOr(`payments.kind.${row.kind}`, row.kind),
							": ",
							row.count,
							" ·",
							" ",
							formatMoney(row.collected, currency)
						]
					}, row.kind))
				}),
				finance.items.length > 0 && /* @__PURE__ */ jsxs("div", {
					className: "overflow-x-auto",
					children: [/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
						/* @__PURE__ */ jsx(TableHead, { children: t("workdays.category") }),
						/* @__PURE__ */ jsx(TableHead, { children: t("dash.name") }),
						/* @__PURE__ */ jsx(TableHead, {
							className: "text-end",
							children: t("workdays.count")
						}),
						/* @__PURE__ */ jsx(TableHead, {
							className: "text-end",
							children: t("workdays.amount")
						})
					] }) }), /* @__PURE__ */ jsx(TableBody, { children: items.slice.map((item) => /* @__PURE__ */ jsxs(TableRow, {
						"data-testid": "workday-finance-item",
						children: [
							/* @__PURE__ */ jsx(TableCell, { children: tOr(`payments.item.${item.kind}`, item.kind) }),
							/* @__PURE__ */ jsx(TableCell, { children: item.label }),
							/* @__PURE__ */ jsx(TableCell, {
								className: "text-end",
								children: item.count
							}),
							/* @__PURE__ */ jsx(TableCell, {
								className: "text-end font-semibold",
								children: formatMoney(item.amount, currency)
							})
						]
					}, `${item.kind}:${item.label}`)) })] }), /* @__PURE__ */ jsx(PaginationBar, {
						total: items.total,
						page: items.page,
						pageSize: items.pageSize,
						pageCount: items.pageCount,
						onPage: items.setPage,
						onPageSize: items.setPageSize,
						testId: "workday-finance-items"
					})]
				})
			]
		})]
	});
}
function StaffSummaryCard({ workDay, currency, lang }) {
	const { t } = useI18n();
	const member = workDay.staff?.[0];
	const cash = workDay.finance?.byMethod.find((row) => row.method === "cash")?.collected ?? 0;
	const cells = [
		{
			label: t("workdays.hours"),
			value: (member?.hours ?? 0).toFixed(2)
		},
		{
			label: t("workdays.firstCheckIn"),
			value: clock(member?.firstCheckIn, lang)
		},
		{
			label: t("workdays.lastCheckOut"),
			value: clock(member?.lastCheckOut, lang)
		},
		{
			label: t("workdays.shifts"),
			value: String(member?.shiftCount ?? 0)
		},
		{
			label: t("workdays.myCash"),
			value: formatMoney(cash, currency)
		},
		{
			label: t("workdays.ordersHandled"),
			value: String(workDay.orders.length)
		},
		{
			label: t("workdays.myProducts"),
			value: formatMoney(workDay.finance?.totals.products ?? 0, currency)
		},
		{
			label: t("workdays.revenue"),
			value: formatMoney(workDay.finance?.totals.sales ?? 0, currency)
		}
	];
	return /* @__PURE__ */ jsxs(Card, {
		"data-testid": "workday-my-summary",
		children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				/* @__PURE__ */ jsx(Clock3, { className: "size-4 text-primary" }),
				" ",
				t("workdays.myDay")
			]
		}) }), /* @__PURE__ */ jsx(CardContent, {
			className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
			children: cells.map((cell) => /* @__PURE__ */ jsxs("div", {
				className: "rounded-xl border border-border p-3",
				children: [/* @__PURE__ */ jsx("p", {
					className: "text-xs text-muted-foreground",
					children: cell.label
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-1 text-sm font-bold",
					children: cell.value
				})]
			}, cell.label))
		})]
	});
}
function StaffProductsCard({ finance, currency }) {
	const { t, tOr } = useI18n();
	const items = useGrid(finance.items, "", [], 10);
	if (items.total === 0) return null;
	return /* @__PURE__ */ jsxs(Card, {
		"data-testid": "workday-my-products",
		children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				/* @__PURE__ */ jsx(Package, { className: "size-4 text-primary" }),
				" ",
				t("workdays.myProducts")
			]
		}) }), /* @__PURE__ */ jsxs(CardContent, {
			className: "overflow-x-auto",
			children: [/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
				/* @__PURE__ */ jsx(TableHead, { children: t("workdays.category") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.name") }),
				/* @__PURE__ */ jsx(TableHead, {
					className: "text-end",
					children: t("workdays.count")
				}),
				/* @__PURE__ */ jsx(TableHead, {
					className: "text-end",
					children: t("workdays.amount")
				})
			] }) }), /* @__PURE__ */ jsx(TableBody, { children: items.slice.map((item) => /* @__PURE__ */ jsxs(TableRow, {
				"data-testid": "workday-my-product",
				children: [
					/* @__PURE__ */ jsx(TableCell, { children: tOr(`payments.item.${item.kind}`, item.kind) }),
					/* @__PURE__ */ jsx(TableCell, { children: item.label }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: item.count
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end font-semibold",
						children: formatMoney(item.amount, currency)
					})
				]
			}, `${item.kind}:${item.label}`)) })] }), /* @__PURE__ */ jsx(PaginationBar, {
				total: items.total,
				page: items.page,
				pageSize: items.pageSize,
				pageCount: items.pageCount,
				onPage: items.setPage,
				onPageSize: items.setPageSize,
				testId: "workday-my-products"
			})]
		})]
	});
}
function WithdrawalCard({ date, canReview, data, loading, onChanged }) {
	const { t, lang } = useI18n();
	const { settings } = useClinicStore();
	const [amount, setAmount] = useState("");
	const [note, setNote] = useState("");
	const [reviewNotes, setReviewNotes] = useState({});
	const [busy, setBusy] = useState(null);
	const rows = useGrid(data?.withdrawals ?? [], "", [], 10);
	const submit = async (event) => {
		event.preventDefault();
		const value = Number(amount);
		if (!Number.isFinite(value) || value <= 0 || note.trim().length < 3) return;
		setBusy("submit");
		try {
			await requestCashWithdrawal(date, {
				amount: value,
				note
			});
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
	const decide = async (id, mode, reason) => {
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
	return /* @__PURE__ */ jsxs(Card, {
		"data-testid": "withdrawal-card",
		children: [/* @__PURE__ */ jsxs(CardHeader, { children: [/* @__PURE__ */ jsxs(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				/* @__PURE__ */ jsx(Wallet, { className: "size-4 text-primary" }),
				" ",
				t("withdraw.title")
			]
		}), /* @__PURE__ */ jsx("p", {
			className: "text-xs text-muted-foreground",
			children: t("withdraw.desc")
		})] }), /* @__PURE__ */ jsxs(CardContent, {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ jsxs("p", {
					className: "rounded-lg border border-primary/20 bg-primary-tint px-3 py-2 text-xs",
					children: [
						t("withdraw.available"),
						": ",
						/* @__PURE__ */ jsx("b", { children: formatMoney(data?.available ?? 0, settings.currency) })
					]
				}),
				!canReview && /* @__PURE__ */ jsxs("form", {
					onSubmit: submit,
					className: "grid gap-3 sm:grid-cols-[150px_1fr_auto] sm:items-end",
					children: [
						/* @__PURE__ */ jsxs("label", {
							className: "space-y-1 text-xs",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-muted-foreground",
								children: t("withdraw.amount")
							}), /* @__PURE__ */ jsx("input", {
								type: "number",
								min: "0.01",
								step: "0.01",
								required: true,
								value: amount,
								onChange: (event) => setAmount(event.target.value),
								"data-testid": "withdrawal-amount",
								className: "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
							})]
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "space-y-1 text-xs",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-muted-foreground",
								children: t("withdraw.note")
							}), /* @__PURE__ */ jsx("input", {
								type: "text",
								minLength: 3,
								maxLength: 500,
								required: true,
								value: note,
								onChange: (event) => setNote(event.target.value),
								"data-testid": "withdrawal-note",
								className: "h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
							})]
						}),
						/* @__PURE__ */ jsxs(Button, {
							type: "submit",
							size: "sm",
							disabled: busy === "submit",
							"data-testid": "withdrawal-submit",
							children: [
								/* @__PURE__ */ jsx(Send, { className: "size-3.5" }),
								" ",
								t("withdraw.submit")
							]
						})
					]
				}),
				loading ? /* @__PURE__ */ jsx("p", {
					className: "py-4 text-sm text-muted-foreground",
					children: t("dash.loading")
				}) : rows.total === 0 ? /* @__PURE__ */ jsx("p", {
					className: "py-4 text-sm text-muted-foreground",
					children: t("withdraw.empty")
				}) : /* @__PURE__ */ jsxs("div", {
					className: "overflow-x-auto",
					children: [/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
						/* @__PURE__ */ jsx(TableHead, { children: t("dash.date") }),
						/* @__PURE__ */ jsx(TableHead, { children: t("withdraw.requester") }),
						/* @__PURE__ */ jsx(TableHead, { children: t("withdraw.note") }),
						/* @__PURE__ */ jsx(TableHead, {
							className: "text-end",
							children: t("withdraw.amount")
						}),
						/* @__PURE__ */ jsx(TableHead, { children: t("verif.status") }),
						canReview && /* @__PURE__ */ jsx(TableHead, {
							className: "text-end",
							children: t("dash.actions")
						})
					] }) }), /* @__PURE__ */ jsx(TableBody, { children: rows.slice.map((row) => {
						const reason = reviewNotes[row.id] ?? "";
						return /* @__PURE__ */ jsxs(TableRow, {
							"data-testid": `withdrawal-row-${row.id}`,
							children: [
								/* @__PURE__ */ jsx(TableCell, {
									className: "whitespace-nowrap text-xs",
									children: formatTime(row.createdAt, lang)
								}),
								/* @__PURE__ */ jsx(TableCell, {
									className: "text-sm font-medium",
									children: row.employeeName || row.requesterUsername
								}),
								/* @__PURE__ */ jsxs(TableCell, {
									className: "max-w-[260px] text-sm text-muted-foreground",
									children: [row.note, row.reviewNote && /* @__PURE__ */ jsx("span", {
										className: "mt-0.5 block text-xs",
										children: row.reviewNote
									})]
								}),
								/* @__PURE__ */ jsx(TableCell, {
									className: "text-end font-bold",
									children: formatMoney(row.amount, settings.currency)
								}),
								/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, {
									variant: "outline",
									className: "text-muted-foreground",
									children: t(`withdraw.status.${row.status}`)
								}) }),
								canReview && /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("div", {
									className: "flex flex-wrap items-center justify-end gap-1.5",
									children: row.status === "pending" ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
										/* @__PURE__ */ jsx("input", {
											type: "text",
											maxLength: 500,
											value: reason,
											onChange: (event) => setReviewNotes((prev) => ({
												...prev,
												[row.id]: event.target.value
											})),
											placeholder: t("withdraw.reviewNote"),
											"aria-label": t("withdraw.reviewNote"),
											"data-testid": `withdrawal-review-note-${row.id}`,
											className: "h-8 w-44 rounded-lg border border-input bg-background px-2 text-xs"
										}),
										/* @__PURE__ */ jsxs(Button, {
											size: "sm",
											variant: "outline",
											className: "h-7 px-2 text-success hover:bg-success/10 hover:text-success",
											disabled: busy === row.id,
											"data-testid": `withdrawal-approve-${row.id}`,
											onClick: () => decide(row.id, "approve", reason),
											children: [
												/* @__PURE__ */ jsx(CheckCircle2, { className: "size-3.5" }),
												" ",
												t("withdraw.approve")
											]
										}),
										/* @__PURE__ */ jsxs(Button, {
											size: "sm",
											variant: "ghost",
											className: "h-7 px-2 text-destructive hover:text-destructive",
											disabled: busy === row.id || reason.trim().length < 3,
											"data-testid": `withdrawal-reject-${row.id}`,
											onClick: () => decide(row.id, "reject", reason),
											children: [
												/* @__PURE__ */ jsx(XCircle, { className: "size-3.5" }),
												" ",
												t("withdraw.reject")
											]
										})
									] }) : /* @__PURE__ */ jsx("span", {
										className: "text-xs text-muted-foreground",
										children: "—"
									})
								}) })
							]
						}, row.id);
					}) })] }), /* @__PURE__ */ jsx(PaginationBar, {
						total: rows.total,
						page: rows.page,
						pageSize: rows.pageSize,
						pageCount: rows.pageCount,
						onPage: rows.setPage,
						onPageSize: rows.setPageSize,
						testId: "withdrawals"
					})]
				})
			]
		})]
	});
}
function OrdersCard({ orders, currency, busy, onRestore }) {
	const { t } = useI18n();
	const grid = useGrid(orders, "", [], 10);
	if (orders.length === 0) return null;
	return /* @__PURE__ */ jsxs(Card, {
		"data-testid": "workday-sales",
		children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				/* @__PURE__ */ jsx(Package, { className: "size-4" }),
				" ",
				t("workdays.sales"),
				/* @__PURE__ */ jsx(Badge, {
					variant: "outline",
					className: "text-muted-foreground",
					children: orders.length
				})
			]
		}) }), /* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsx("div", {
			className: "space-y-3",
			children: grid.slice.map((order) => /* @__PURE__ */ jsx("div", {
				"data-testid": `workday-order-${order.id}`,
				className: "rounded-xl border border-border p-4",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsxs("p", {
							className: "text-sm font-semibold",
							children: [
								order.customerName,
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "font-mono text-[11px] font-normal text-muted-foreground",
									children: order.id
								})
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: order.items.map((item) => `${item.name} ×${item.qty}`).join(", ")
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm font-bold",
							children: formatMoney(order.total, currency)
						})
					] }), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ jsx(PaymentMethodBadge, { method: order.paymentMethod }),
							/* @__PURE__ */ jsx(PaymentStatusBadge, { status: order.paymentStatus }),
							/* @__PURE__ */ jsx(StatusBadge, { status: order.status }),
							order.archived && /* @__PURE__ */ jsxs(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								disabled: busy,
								onClick: () => onRestore(order.id),
								children: [
									/* @__PURE__ */ jsx(ArchiveRestore, { className: "size-3.5" }),
									" ",
									t("workdays.restore")
								]
							})
						]
					})]
				})
			}, order.id))
		}), /* @__PURE__ */ jsx(PaginationBar, {
			total: grid.total,
			page: grid.page,
			pageSize: grid.pageSize,
			pageCount: grid.pageCount,
			onPage: grid.setPage,
			onPageSize: grid.setPageSize,
			testId: "workday-sales"
		})] })]
	});
}
function WorkDayDetailView({ workDay, currency, clinicName, busy, withdrawals, withdrawalsLoading, canReviewWithdrawals, onBack, onRestoreBooking, onRestoreOrder, onWithdrawalsChanged }) {
	const { t, tOr, lang } = useI18n();
	const bookings = useGrid(workDay.bookings, "", [], 10);
	const payments = useGrid(workDay.payments, "", [], 10);
	const logs = useGrid(workDay.logs, "", [], 10);
	const isStaffView = workDay.view === "staff" && !canReviewWithdrawals;
	const hasAnything = workDay.bookings.length > 0 || workDay.orders.length > 0 || workDay.payments.length > 0 || workDay.logs.length > 0 || (workDay.staff?.length ?? 0) > 0 || (withdrawals?.withdrawals.length ?? 0) > 0;
	const latest = workDay.sessions?.at(-1) ?? workDay.session;
	const sessionLine = latest ? latest.endedAt ? t("workdays.sessionRange", {
		from: clock(latest.startedAt, lang),
		to: clock(latest.endedAt, lang)
	}) : t("workdays.sessionOpen") : t("workdays.noSession");
	const salesTotal = isStaffView ? workDay.finance?.totals.sales ?? 0 : workDay.orders.filter((order) => order.status !== "cancelled").reduce((sum, order) => sum + order.total, 0);
	const cashTotal = isStaffView ? workDay.finance?.byMethod.find((row) => row.method === "cash")?.collected ?? 0 : workDay.payments.filter((payment) => payment.status === "paid").reduce((sum, payment) => sum + payment.amount, 0);
	const reportTitle = `${t("workdays.export.titleDay")} — ${formatDayName(workDay.date, lang)}`;
	const sections = () => dayReportSections(workDay, withdrawals, currency, clinicName, t, tOr, lang);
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
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
					className: "flex items-center gap-2 text-base font-bold",
					children: [/* @__PURE__ */ jsx(FolderOpen, { className: "size-4 text-primary" }), formatDayName(workDay.date, lang)]
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-0.5 text-xs text-muted-foreground",
					children: sessionLine
				})] }), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-4 text-sm",
					children: [
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs text-muted-foreground",
							children: t("workdays.revenue")
						}), /* @__PURE__ */ jsx("span", {
							className: "font-bold",
							children: formatMoney(salesTotal, currency)
						})] }),
						/* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
							className: "block text-xs text-muted-foreground",
							children: isStaffView ? t("workdays.myCash") : t("workdays.paymentsReceived")
						}), /* @__PURE__ */ jsx("span", {
							className: "font-bold",
							children: formatMoney(cashTotal, currency)
						})] }),
						/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "outline",
							onClick: exportExcel,
							"data-testid": "workday-export-excel",
							children: [
								/* @__PURE__ */ jsx(FileSpreadsheet, { className: "me-1 size-4" }),
								" ",
								t("workdays.export.excel")
							]
						}),
						/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "outline",
							onClick: exportPdf,
							"data-testid": "workday-export-pdf",
							children: [
								/* @__PURE__ */ jsx(FileText, { className: "me-1 size-4" }),
								" ",
								t("workdays.export.pdf")
							]
						}),
						/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "outline",
							onClick: onBack,
							children: [
								/* @__PURE__ */ jsx(ChevronLeft, { className: "size-4 rtl:rotate-180" }),
								" ",
								t("workdays.back")
							]
						})
					]
				})]
			}),
			!hasAnything && /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("p", {
				className: "py-6 text-sm text-muted-foreground",
				children: t("workdays.noActivity")
			}) }) }),
			isStaffView ? /* @__PURE__ */ jsxs(Fragment$1, { children: [workDay.finance && /* @__PURE__ */ jsx(StaffSummaryCard, {
				workDay,
				currency,
				lang
			}), workDay.finance && /* @__PURE__ */ jsx(StaffProductsCard, {
				finance: workDay.finance,
				currency
			})] }) : workDay.finance && /* @__PURE__ */ jsx(FinanceCard, {
				finance: workDay.finance,
				currency
			}),
			/* @__PURE__ */ jsxs(Card, {
				"data-testid": "workday-staff",
				children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [
						/* @__PURE__ */ jsx(Clock3, { className: "size-4" }),
						" ",
						t("workdays.staff"),
						/* @__PURE__ */ jsx(Badge, {
							variant: "outline",
							className: "text-muted-foreground",
							children: workDay.staff?.length ?? 0
						})
					]
				}) }), /* @__PURE__ */ jsx(CardContent, {
					className: "space-y-4",
					children: (workDay.staff ?? []).length === 0 ? /* @__PURE__ */ jsx("p", {
						className: "py-4 text-sm text-muted-foreground",
						children: t("workdays.noStaff")
					}) : (workDay.staff ?? []).map((member) => /* @__PURE__ */ jsx(StaffShiftCard, {
						member,
						currency,
						lang,
						showLogs: !isStaffView
					}, member.id))
				})]
			}),
			/* @__PURE__ */ jsx(OrdersCard, {
				orders: workDay.orders,
				currency,
				busy,
				onRestore: onRestoreOrder
			}),
			!isStaffView && workDay.bookings.length > 0 && /* @__PURE__ */ jsxs(Card, {
				"data-testid": "workday-appointments",
				children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [
						/* @__PURE__ */ jsx(CalendarDays, { className: "size-4" }),
						" ",
						t("workdays.appointments"),
						/* @__PURE__ */ jsx(Badge, {
							variant: "outline",
							className: "text-muted-foreground",
							children: workDay.bookings.length
						})
					]
				}) }), /* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsx("div", {
					className: "space-y-3",
					children: bookings.slice.map((entry) => /* @__PURE__ */ jsx("div", {
						"data-testid": `workday-booking-${entry.id}`,
						className: "rounded-xl border border-border p-4",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("p", {
									className: "text-sm font-semibold",
									children: [
										entry.time,
										" · ",
										entry.ownerName
									]
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: [
										entry.petName,
										" (",
										tOr(`animal.${entry.animalType}`, entry.animalType),
										") —",
										" ",
										entry.doctorName
									]
								}),
								entry.symptoms && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: entry.symptoms
								})
							] }), /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx(StatusBadge, { status: entry.status }),
									entry.archived && /* @__PURE__ */ jsx(Badge, {
										variant: "outline",
										className: "border-transparent bg-muted",
										children: t("archive.title")
									}),
									entry.archived && /* @__PURE__ */ jsxs(Button, {
										size: "sm",
										variant: "outline",
										className: "h-7",
										disabled: busy,
										onClick: () => onRestoreBooking(entry.id),
										children: [
											/* @__PURE__ */ jsx(ArchiveRestore, { className: "size-3.5" }),
											" ",
											t("workdays.restore")
										]
									})
								]
							})]
						})
					}, entry.id))
				}), /* @__PURE__ */ jsx(PaginationBar, {
					total: bookings.total,
					page: bookings.page,
					pageSize: bookings.pageSize,
					pageCount: bookings.pageCount,
					onPage: bookings.setPage,
					onPageSize: bookings.setPageSize,
					testId: "workday-appointments"
				})] })]
			}),
			!isStaffView && workDay.payments.length > 0 && /* @__PURE__ */ jsxs(Card, {
				"data-testid": "workday-payments",
				children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [
						/* @__PURE__ */ jsx(Banknote, { className: "size-4" }),
						" ",
						t("workdays.payments"),
						/* @__PURE__ */ jsx(Badge, {
							variant: "outline",
							className: "text-muted-foreground",
							children: workDay.payments.length
						})
					]
				}) }), /* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsx("div", {
					className: "space-y-3",
					children: payments.slice.map((payment) => /* @__PURE__ */ jsx("div", {
						"data-testid": `workday-payment-${payment.id}`,
						className: "rounded-xl border border-border p-4",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("p", {
									className: "text-sm font-semibold",
									children: payment.title
								}),
								payment.notes && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: payment.notes
								}),
								payment.items && payment.items.length > 0 && /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: payment.items.map((item) => item.label).join(", ")
								})
							] }), /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "text-sm font-bold",
										children: formatMoney(payment.amount, currency)
									}),
									/* @__PURE__ */ jsx(PaymentMethodBadge, { method: payment.method }),
									/* @__PURE__ */ jsx(PaymentStatusBadge, { status: payment.status })
								]
							})]
						})
					}, payment.id))
				}), /* @__PURE__ */ jsx(PaginationBar, {
					total: payments.total,
					page: payments.page,
					pageSize: payments.pageSize,
					pageCount: payments.pageCount,
					onPage: payments.setPage,
					onPageSize: payments.setPageSize,
					testId: "workday-payments"
				})] })]
			}),
			!isStaffView && workDay.logs.length > 0 && /* @__PURE__ */ jsxs(Card, {
				"data-testid": "workday-activity",
				children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
					className: "flex items-center gap-2 text-base",
					children: [
						/* @__PURE__ */ jsx(History, { className: "size-4" }),
						" ",
						t("workdays.activity")
					]
				}) }), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("div", {
					className: "overflow-x-auto",
					children: [/* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
						/* @__PURE__ */ jsx(TableHead, {
							className: "w-44",
							children: t("logs.time")
						}),
						/* @__PURE__ */ jsx(TableHead, {
							className: "w-52",
							children: t("logs.action")
						}),
						/* @__PURE__ */ jsx(TableHead, { children: t("logs.detail") })
					] }) }), /* @__PURE__ */ jsx(TableBody, { children: logs.slice.map((entry) => /* @__PURE__ */ jsxs(TableRow, {
						"data-testid": `workday-log-${entry.id}`,
						children: [
							/* @__PURE__ */ jsx(TableCell, {
								className: "whitespace-nowrap text-xs text-muted-foreground",
								children: formatTime(entry.createdAt, lang)
							}),
							/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, {
								variant: "outline",
								className: "border-transparent bg-muted text-foreground",
								children: tOr(`logs.action.${entry.action}`, entry.action)
							}) }),
							/* @__PURE__ */ jsx(TableCell, {
								className: "text-sm text-muted-foreground",
								children: entry.detail
							})
						]
					}, entry.id)) })] }), /* @__PURE__ */ jsx(PaginationBar, {
						total: logs.total,
						page: logs.page,
						pageSize: logs.pageSize,
						pageCount: logs.pageCount,
						onPage: logs.setPage,
						onPageSize: logs.setPageSize,
						testId: "workday-activity"
					})]
				}) })]
			}),
			/* @__PURE__ */ jsx(WithdrawalCard, {
				date: workDay.date,
				canReview: canReviewWithdrawals,
				data: withdrawals,
				loading: withdrawalsLoading,
				onChanged: onWithdrawalsChanged
			})
		]
	});
}
function WorkDayFolders({ workDays, currency, clinicName, onOpen }) {
	const { t, tOr, lang } = useI18n();
	const grid = useGrid(workDays, "", [], 10);
	const [exporting, setExporting] = useState(false);
	const exportAll = async (format) => {
		setExporting(true);
		try {
			const sections = allDaysReportSections(await loadWorkDaysExport(), currency, clinicName, t, tOr, lang);
			if (format === "excel") downloadExcel("all-workdays.xls", sections);
			else printReport(t("workdays.export.titleAll"), sections, lang);
			toast.success(t("dash.toast.success"));
		} catch (err) {
			console.error(err);
			toast.error(t("dash.toast.error"));
		} finally {
			setExporting(false);
		}
	};
	return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs("div", {
		className: "flex flex-wrap items-center justify-between gap-3",
		children: [/* @__PURE__ */ jsxs(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				/* @__PURE__ */ jsx(FolderOpen, { className: "size-4" }),
				" ",
				t("dash.workdays")
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ jsxs(Button, {
				size: "sm",
				variant: "outline",
				disabled: exporting || workDays.length === 0,
				onClick: () => exportAll("excel"),
				"data-testid": "workdays-export-all-excel",
				children: [
					/* @__PURE__ */ jsx(FileSpreadsheet, { className: "me-1 size-4" }),
					" ",
					t("workdays.export.excel")
				]
			}), /* @__PURE__ */ jsxs(Button, {
				size: "sm",
				variant: "outline",
				disabled: exporting || workDays.length === 0,
				onClick: () => exportAll("pdf"),
				"data-testid": "workdays-export-all-pdf",
				children: [
					/* @__PURE__ */ jsx(FileText, { className: "me-1 size-4" }),
					" ",
					t("workdays.export.pdf")
				]
			})]
		})]
	}) }), /* @__PURE__ */ jsx(CardContent, { children: workDays.length === 0 ? /* @__PURE__ */ jsx("p", {
		className: "py-6 text-sm text-muted-foreground",
		children: t("workdays.noDays")
	}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
		className: "space-y-3",
		children: grid.slice.map((day) => /* @__PURE__ */ jsxs("button", {
			"data-testid": `workday-folder-${day.date}`,
			onClick: () => onOpen(day.date),
			className: "flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4 text-start transition-colors hover:bg-card/60",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ jsx("span", {
					className: "grid size-10 place-items-center rounded-xl bg-primary/10 text-primary",
					children: /* @__PURE__ */ jsx(CalendarDays, { className: "size-5" })
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					className: "text-sm font-bold",
					children: formatDayName(day.date, lang)
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-0.5 text-xs text-muted-foreground",
					children: day.session ? day.session.endedAt ? t("workdays.sessionRange", {
						from: clock(day.session.startedAt, lang),
						to: clock(day.session.endedAt, lang)
					}) : t("workdays.sessionOpen") : t("workdays.noSession")
				})] })]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-end",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-sm font-semibold",
						children: formatMoney(day.revenue, currency)
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-muted-foreground",
						children: dayCountsLine(t, day.bookings, day.orders, day.payments)
					})]
				}), /* @__PURE__ */ jsx(ChevronRight, { className: "size-4 text-muted-foreground rtl:rotate-180" })]
			})]
		}, day.date))
	}), /* @__PURE__ */ jsx(PaginationBar, {
		total: grid.total,
		page: grid.page,
		pageSize: grid.pageSize,
		pageCount: grid.pageCount,
		onPage: grid.setPage,
		onPageSize: grid.setPageSize,
		testId: "workday-folders"
	})] }) })] });
}
function WorkdaysPanel() {
	const { t } = useI18n();
	const { workDays, workDay, settings } = useClinicStore();
	const [openDay, setOpenDay] = useState(null);
	const [busy, setBusy] = useState(false);
	const [loadingDay, setLoadingDay] = useState(false);
	const [withdrawals, setWithdrawals] = useState(null);
	const [withdrawalsLoading, setWithdrawalsLoading] = useState(false);
	const canReviewWithdrawals = currentRole() === "admin";
	const loadWithdrawalsFor = async (date) => {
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
			Promise.all([loadWorkDay(openDay), loadWithdrawalsFor(openDay)]).catch(() => void 0).finally(() => {
				if (active) setLoadingDay(false);
			});
		} else loadWorkDays().catch(() => void 0);
		return () => {
			active = false;
		};
	}, [openDay]);
	const reloadCurrentDay = async () => {
		if (!openDay) return;
		await Promise.all([
			loadWorkDay(openDay),
			loadWithdrawalsFor(openDay),
			refreshClinicData()
		]);
	};
	const restoreBooking = async (id) => {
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
	const restoreOrder = async (id) => {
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
		if (loadingDay || !workDay || workDay.date !== openDay) return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				/* @__PURE__ */ jsx(FolderOpen, { className: "size-4" }),
				" ",
				t("dash.workdays")
			]
		}) }), /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("p", {
			className: "py-6 text-center text-sm text-muted-foreground",
			children: t("dash.loading")
		}) })] });
		return /* @__PURE__ */ jsx(WorkDayDetailView, {
			workDay,
			currency: settings.currency,
			clinicName: settings.name,
			busy,
			withdrawals,
			withdrawalsLoading,
			canReviewWithdrawals,
			onBack: () => {
				setOpenDay(null);
				setWithdrawals(null);
			},
			onRestoreBooking: restoreBooking,
			onRestoreOrder: restoreOrder,
			onWithdrawalsChanged: loadWithdrawalsFor.bind(null, openDay)
		}, openDay);
	}
	return /* @__PURE__ */ jsx(WorkDayFolders, {
		workDays,
		currency: settings.currency,
		clinicName: settings.name,
		onOpen: (date) => setOpenDay(date)
	});
}
// src/components/dashboard/LogsPanel.tsx
function LogsPanel() {
	const { t, tOr, lang } = useI18n();
	const { auditLogs } = useClinicStore();
	const [query, setQuery] = useState("");
	const [actionFilter, setActionFilter] = useState("all");
	const [refreshing, setRefreshing] = useState(false);
	useEffect(() => {
		loadAuditLogs().catch(() => void 0);
	}, []);
	const refresh = async () => {
		if (refreshing) return;
		setRefreshing(true);
		try {
			await loadAuditLogs();
		} catch {} finally {
			setRefreshing(false);
		}
	};
	const grid = useGrid(useMemo(() => auditLogs.filter((l) => actionFilter === "all" || l.action === actionFilter), [auditLogs, actionFilter]), query, [
		"detail",
		"target",
		"action"
	]);
	const actionOptions = useMemo(() => Array.from(new Set(auditLogs.map((l) => l.action))).sort(), [auditLogs]);
	return /* @__PURE__ */ jsxs(Card, { children: [/* @__PURE__ */ jsxs(CardHeader, {
		className: "flex flex-row items-start justify-between gap-3",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs(CardTitle, {
			className: "flex items-center gap-2 text-base",
			children: [
				/* @__PURE__ */ jsx(History, { className: "size-4" }),
				" ",
				t("logs.title")
			]
		}), /* @__PURE__ */ jsx(CardDescription, { children: t("logs.desc") })] }), /* @__PURE__ */ jsxs(Button, {
			variant: "outline",
			size: "sm",
			onClick: refresh,
			disabled: refreshing,
			className: "shrink-0 gap-1.5",
			children: [/* @__PURE__ */ jsx(RefreshCw, { className: cn("size-3.5", refreshing && "animate-spin") }), t("dash.refresh")]
		})]
	}), /* @__PURE__ */ jsxs(CardContent, { children: [/* @__PURE__ */ jsxs("div", {
		className: "mb-4 flex flex-wrap items-center gap-3",
		children: [/* @__PURE__ */ jsx(SearchBox, {
			value: query,
			onChange: setQuery,
			placeholder: t("dash.search")
		}), /* @__PURE__ */ jsxs("select", {
			value: actionFilter,
			onChange: (e) => {
				setActionFilter(e.target.value);
				grid.setPage(1);
			},
			className: "h-9 rounded-lg border border-input bg-background px-3 text-sm text-foreground",
			"aria-label": t("logs.action"),
			children: [/* @__PURE__ */ jsx("option", {
				value: "all",
				children: t("dash.filterAll")
			}), actionOptions.map((a) => /* @__PURE__ */ jsx("option", {
				value: a,
				children: tOr(`logs.action.${a}`, a)
			}, a))]
		})]
	}), grid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
		className: "py-6 text-sm text-muted-foreground",
		children: t("logs.empty")
	}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
			/* @__PURE__ */ jsx(TableHead, {
				className: "w-44",
				children: t("logs.time")
			}),
			/* @__PURE__ */ jsx(TableHead, {
				className: "w-52",
				children: t("logs.action")
			}),
			/* @__PURE__ */ jsx(TableHead, {
				className: "w-40",
				children: t("logs.entity")
			}),
			/* @__PURE__ */ jsx(TableHead, { children: t("logs.detail") })
		] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((log) => /* @__PURE__ */ jsxs(TableRow, { children: [
			/* @__PURE__ */ jsx(TableCell, {
				className: "whitespace-nowrap text-xs text-muted-foreground",
				children: formatTime(log.createdAt, lang)
			}),
			/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, {
				variant: "outline",
				className: "border-transparent bg-muted text-foreground",
				children: tOr(`logs.action.${log.action}`, log.action)
			}) }),
			/* @__PURE__ */ jsx(TableCell, {
				className: "text-sm text-muted-foreground",
				children: log.target
			}),
			/* @__PURE__ */ jsx(TableCell, {
				className: "text-sm text-muted-foreground",
				children: log.detail
			})
		] }, log.id)) })] })
	}), /* @__PURE__ */ jsx(PaginationBar, {
		total: grid.total,
		page: grid.page,
		pageSize: grid.pageSize,
		pageCount: grid.pageCount,
		onPage: grid.setPage,
		onPageSize: grid.setPageSize
	})] })] })] });
}
// src/components/dashboard/StaffPanel.tsx
var DEFAULT_FORM = {
	fullName: "",
	email: "",
	phone: "",
	username: "",
	password: "",
	role: "staff",
	isActive: true,
	payRateType: "hourly",
	hourlyRate: "0",
	monthlySalary: "0",
	roleHoursPerDay: "8",
	commissionRates: "{}"
};
var PERIODS = [
	{
		value: "today",
		label: "dash.today"
	},
	{
		value: "week",
		label: "dash.last7Days"
	},
	{
		value: "month",
		label: "dash.last30Days"
	}
];
var ROLE_FILTERS = [
	{
		value: "all",
		label: "dash.allRoles"
	},
	{
		value: "admin",
		label: "auth.role.admin"
	},
	{
		value: "payroll",
		label: "auth.role.payroll"
	},
	{
		value: "staff",
		label: "auth.role.staff"
	}
];
var STATUS_FILTERS = [
	{
		value: "all",
		label: "dash.recruitment.allStatus"
	},
	{
		value: "active",
		label: "dash.recruitment.active"
	},
	{
		value: "suspended",
		label: "dash.recruitment.suspended"
	}
];
var SEARCH_FIELDS = [
	"fullName",
	"email",
	"phone",
	"username"
];
function periodRange(period) {
	const end = /* @__PURE__ */ new Date();
	const start = new Date(end);
	if (period === "week") start.setDate(start.getDate() - 6);
	if (period === "month") start.setDate(start.getDate() - 29);
	return {
		start: localISODate(start),
		end: localISODate(end)
	};
}
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Legacy companion emails can contain two @ signs; offer a valid one on edit. */
function editableEmail(email, fallback) {
	const value = email.trim();
	if (EMAIL_RE.test(value)) return value;
	return `${fallback.replace(/[^A-Za-z0-9._-]+/g, ".").replace(/\.+/g, ".").replace(/^\.|\.$/g, "").toLowerCase() || "staff"}@paw-m.local`;
}
/** Login-less employee records are active/inactive on their profile alone. */
function isStaffActive(row) {
	return row.accountId > 0 ? row.loginIsActive && row.isActive : row.isActive;
}
function parseCommissionRates(raw) {
	try {
		const parsed = JSON.parse(raw.trim() || "{}");
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
		const result = {};
		for (const [key, value] of Object.entries(parsed)) {
			if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return null;
			result[key] = value;
		}
		return result;
	} catch {
		return null;
	}
}
function StaffPanel() {
	const { t, lang } = useI18n();
	const [rows, setRows] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);
	const [period, setPeriod] = useState("week");
	const range = useMemo(() => periodRange(period), [period]);
	const [query, setQuery] = useState("");
	const [roleFilter, setRoleFilter] = useState("all");
	const [statusFilter, setStatusFilter] = useState("all");
	const { sort, toggle } = useSortState("name", "asc");
	const [dialogOpen, setDialogOpen] = useState(false);
	const [editing, setEditing] = useState(null);
	const [form, setForm] = useState(DEFAULT_FORM);
	const [saving, setSaving] = useState(false);
	const [action, setAction] = useState(null);
	const [actionBusy, setActionBusy] = useState(false);
	const load = useCallback(async () => {
		setLoading(true);
		setError(false);
		try {
			const [accountsRes, employeesRes, kpisRes] = await Promise.all([
				api.get("/api/auth/accounts"),
				api.get("/api/employees?limit=200"),
				api.get(`/api/work-sessions/admin/kpis?periodStart=${range.start}&periodEnd=${range.end}`)
			]);
			const accounts = accountsRes.accounts ?? [];
			const employees = Array.isArray(employeesRes) ? employeesRes : employeesRes?.data ?? [];
			const kpis = Array.isArray(kpisRes) ? kpisRes : kpisRes?.data ?? [];
			const kpiByEmployee = new Map(kpis.map((k) => [String(k.employeeId), k]));
			const employeeById = new Map(employees.map((e) => [String(e.id), e]));
			const matchedIds = /* @__PURE__ */ new Set();
			const merged = accounts.map((account) => {
				let employee = account.employeeId ? employeeById.get(String(account.employeeId)) : void 0;
				if (!employee) employee = employees.find((e) => e.email === account.username || e.email.startsWith(`${account.username}@`));
				if (employee) matchedIds.add(String(employee.id));
				const kpi = employee ? kpiByEmployee.get(String(employee.id)) : void 0;
				return {
					...employee ?? {
						id: "",
						fullName: account.username,
						email: "",
						phone: null,
						role: account.role,
						payRateType: "hourly",
						hourlyRate: 0,
						monthlySalary: 0,
						roleHoursPerDay: 8,
						commissionRates: {},
						isActive: account.isActive
					},
					accountId: account.id,
					username: account.username,
					loginIsActive: account.isActive,
					createdAt: account.createdAt,
					linked: Boolean(employee),
					sessions: kpi?.sessions ?? 0,
					hours: kpi?.hours ?? 0,
					bookings: kpi?.bookings ?? 0,
					orders: kpi?.orders ?? 0,
					revenue: kpi?.revenue ?? 0,
					grossPay: kpi?.grossPay ?? 0
				};
			});
			for (const employee of employees) {
				if (matchedIds.has(String(employee.id))) continue;
				const kpi = kpiByEmployee.get(String(employee.id));
				merged.push({
					...employee,
					accountId: 0,
					username: "",
					loginIsActive: false,
					createdAt: "",
					linked: false,
					sessions: kpi?.sessions ?? 0,
					hours: kpi?.hours ?? 0,
					bookings: kpi?.bookings ?? 0,
					orders: kpi?.orders ?? 0,
					revenue: kpi?.revenue ?? 0,
					grossPay: kpi?.grossPay ?? 0
				});
			}
			setRows(merged);
		} catch (err) {
			console.error("Error loading staff:", err);
			setError(true);
		} finally {
			setLoading(false);
		}
	}, [range]);
	useEffect(() => {
		load();
	}, [load]);
	const grid = useGrid(sortedSlice(useMemo(() => rows.filter((row) => {
		if (roleFilter !== "all" && row.role !== roleFilter) return false;
		const active = isStaffActive(row);
		if (statusFilter === "active" && !active) return false;
		if (statusFilter === "suspended" && active) return false;
		return true;
	}), [
		rows,
		roleFilter,
		statusFilter
	]), sort, {
		name: (a, b) => (a.fullName ?? "").toLowerCase().localeCompare((b.fullName ?? "").toLowerCase()),
		hours: (a, b) => a.hours - b.hours,
		revenue: (a, b) => a.revenue - b.revenue,
		pay: (a, b) => a.grossPay - b.grossPay
	}), query, SEARCH_FIELDS);
	const setField = (field, value) => setForm((prev) => ({
		...prev,
		[field]: value
	}));
	const openAdd = () => {
		setEditing(null);
		setForm(DEFAULT_FORM);
		setDialogOpen(true);
	};
	const openEdit = (row) => {
		setEditing(row);
		setForm({
			fullName: row.fullName ?? "",
			email: editableEmail(row.email ?? "", row.username || row.fullName || "staff"),
			phone: row.phone ?? "",
			username: row.username,
			password: "",
			role: row.role,
			payRateType: row.payRateType,
			hourlyRate: String(row.hourlyRate ?? 0),
			monthlySalary: String(row.monthlySalary ?? 0),
			roleHoursPerDay: String(row.roleHoursPerDay ?? 8),
			commissionRates: JSON.stringify(row.commissionRates ?? {}),
			isActive: row.isActive
		});
		setDialogOpen(true);
	};
	const closeDialog = () => {
		setDialogOpen(false);
		setEditing(null);
		setForm(DEFAULT_FORM);
	};
	const validate = () => {
		const fullName = form.fullName.trim();
		const email = form.email.trim();
		if (!fullName) {
			toast.error(t("dash.recruitment.requiredName"));
			return false;
		}
		if (!EMAIL_RE.test(email)) {
			toast.error(t("dash.recruitment.invalidEmail"));
			return false;
		}
		if (form.username.trim().toLowerCase().length < 3) {
			toast.error(t("dash.recruitment.invalidUsername"));
			return false;
		}
		if (!editing && form.password.length < 6) {
			toast.error(t("auth.passTooShort"));
			return false;
		}
		if (editing && form.password && form.password.length < 6) {
			toast.error(t("auth.passTooShort"));
			return false;
		}
		const hourlyRate = Number.parseFloat(form.hourlyRate);
		const monthlySalary = Number.parseFloat(form.monthlySalary);
		if (!Number.isFinite(hourlyRate) || hourlyRate < 0 || !Number.isFinite(monthlySalary) || monthlySalary < 0) {
			toast.error(t("dash.recruitment.invalidRate"));
			return false;
		}
		const hours = Number.parseInt(form.roleHoursPerDay, 10);
		if (!Number.isFinite(hours) || hours < 1 || hours > 24) {
			toast.error(t("dash.recruitment.invalidHours"));
			return false;
		}
		if (!parseCommissionRates(form.commissionRates)) {
			toast.error(t("dash.recruitment.invalidCommission"));
			return false;
		}
		return true;
	};
	const employeePayload = () => ({
		fullName: form.fullName.trim(),
		email: form.email.trim(),
		phone: form.phone.trim() || null,
		role: form.role,
		payRateType: form.payRateType,
		hourlyRate: Number.parseFloat(form.hourlyRate),
		monthlySalary: Number.parseFloat(form.monthlySalary),
		roleHoursPerDay: Number.parseInt(form.roleHoursPerDay, 10),
		commissionRates: parseCommissionRates(form.commissionRates) ?? {},
		isActive: form.isActive
	});
	const submit = async (event) => {
		event.preventDefault();
		if (saving || !validate()) return;
		setSaving(true);
		try {
			const details = employeePayload();
			if (editing && editing.accountId) {
				await api.patch(`/api/auth/accounts/${editing.accountId}`, {
					username: form.username.trim().toLowerCase(),
					role: form.role,
					isActive: form.isActive,
					...form.password ? { password: form.password } : {}
				});
				if (editing.linked && editing.id) await api.patch(`/api/employees/${editing.id}`, details);
				toast.success(t("dash.recruitment.staffUpdated"));
			} else {
				const created = await api.post("/api/auth/accounts", {
					username: form.username.trim().toLowerCase(),
					password: form.password,
					role: form.role
				});
				if (created?.employeeId) await api.patch(`/api/employees/${created.employeeId}`, details);
				toast.success(t("dash.recruitment.staffCreated"));
			}
			closeDialog();
			await load();
		} catch (err) {
			toast.error(apiErrorMessage(err, t("dash.recruitment.error")));
			await load();
		} finally {
			setSaving(false);
		}
	};
	const runAction = async () => {
		if (!action || actionBusy) return;
		const { type, row } = action;
		setActionBusy(true);
		try {
			if (type === "delete") {
				if (row.accountId) await api.delete(`/api/auth/accounts/${row.accountId}`);
				if (row.id) try {
					await api.delete(`/api/employees/${row.id}`);
				} catch {
					await api.patch(`/api/employees/${row.id}`, { isActive: false });
				}
				toast.success(t("dash.recruitment.accountDeleted"));
			} else {
				const nextActive = type === "activate";
				if (row.accountId) await api.patch(`/api/auth/accounts/${row.accountId}`, { isActive: nextActive });
				if (row.id) await api.patch(`/api/employees/${row.id}`, { isActive: nextActive });
				toast.success(t("dash.recruitment.accountStatusUpdated"));
			}
			setAction(null);
		} catch (err) {
			toast.error(apiErrorMessage(err, type === "delete" ? t("dash.recruitment.deleteFailed") : t("dash.recruitment.updateFailed")));
		} finally {
			setActionBusy(false);
			await load();
		}
	};
	const fmt = (n) => (n ?? 0).toLocaleString();
	const fmtHours = (n) => (n ?? 0).toLocaleString(void 0, {
		minimumFractionDigits: 1,
		maximumFractionDigits: 1
	});
	const filterBtn = (active) => cn("rounded-full border px-3 py-1.5 text-xs font-medium transition-colors", active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground");
	const roleLabel = (role) => t(`auth.role.${role}`);
	const rateLabel = (row) => row.payRateType === "monthly" ? `${t("dash.egp")}${(row.monthlySalary ?? 0).toLocaleString()}/${t("dash.month")}` : `${t("dash.egp")}${(row.hourlyRate ?? 0).toLocaleString()}/${t("dash.hour")}`;
	const actionTitle = action?.type === "suspend" ? t("dash.recruitment.suspendAccountTitle") : action?.type === "activate" ? t("dash.recruitment.activateAccountTitle") : t("dash.recruitment.deleteAccountTitle");
	const actionDescription = action ? action.type === "suspend" ? t("dash.recruitment.suspendAccountConfirm", { name: action.row.fullName }) : action.type === "activate" ? t("dash.recruitment.activateAccountConfirm", { name: action.row.fullName }) : t("dash.recruitment.deleteAccountConfirm", { name: action.row.fullName }) : "";
	const formValid = form.fullName.trim().length > 0 && EMAIL_RE.test(form.email.trim()) && form.username.trim().length >= 3 && (!form.password || form.password.length >= 6);
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs(Card, {
				className: "w-full",
				children: [/* @__PURE__ */ jsxs(CardHeader, {
					className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs(CardTitle, {
						className: "flex items-center gap-2 text-base",
						children: [/* @__PURE__ */ jsx(Users, { className: "size-4 text-muted-foreground" }), t("dash.staff")]
					}), /* @__PURE__ */ jsx(CardDescription, { children: t("dash.recruitmentDesc") })] }), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ jsxs(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => void load(),
							disabled: loading,
							children: [/* @__PURE__ */ jsx(RefreshCw, { className: loading ? "me-2 size-4 animate-spin" : "me-2 size-4" }), t("dash.refresh")]
						}), /* @__PURE__ */ jsxs(Button, {
							size: "sm",
							onClick: openAdd,
							children: [/* @__PURE__ */ jsx(Plus, { className: "me-1 size-4" }), t("dash.recruitment.addStaff")]
						})]
					})]
				}), /* @__PURE__ */ jsxs(CardContent, { children: [
					/* @__PURE__ */ jsxs("div", {
						className: "mb-4 flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "flex flex-wrap gap-2",
								children: PERIODS.map((p) => /* @__PURE__ */ jsx("button", {
									type: "button",
									className: filterBtn(period === p.value),
									onClick: () => setPeriod(p.value),
									children: t(p.label)
								}, p.value))
							}),
							/* @__PURE__ */ jsx(Separator, {
								orientation: "vertical",
								className: "hidden h-6 sm:block"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex flex-wrap gap-2",
								children: ROLE_FILTERS.map((r) => /* @__PURE__ */ jsx("button", {
									type: "button",
									className: filterBtn(roleFilter === r.value),
									onClick: () => {
										setRoleFilter(r.value);
										grid.setPage(1);
									},
									children: t(r.label)
								}, r.value))
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex flex-wrap gap-2",
								children: STATUS_FILTERS.map((s) => /* @__PURE__ */ jsx("button", {
									type: "button",
									className: filterBtn(statusFilter === s.value),
									onClick: () => {
										setStatusFilter(s.value);
										grid.setPage(1);
									},
									children: t(s.label)
								}, s.value))
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mb-4 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ jsx(SearchBox, {
							value: query,
							onChange: setQuery,
							placeholder: t("dash.search")
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ jsx(SortChip, {
									label: t("dash.name"),
									active: sort.key === "name",
									dir: sort.dir,
									onToggle: () => toggle("name")
								}),
								/* @__PURE__ */ jsx(SortChip, {
									label: t("dash.hours"),
									active: sort.key === "hours",
									dir: sort.dir,
									onToggle: () => toggle("hours", true)
								}),
								/* @__PURE__ */ jsx(SortChip, {
									label: t("dash.revenue"),
									active: sort.key === "revenue",
									dir: sort.dir,
									onToggle: () => toggle("revenue", true)
								}),
								/* @__PURE__ */ jsx(SortChip, {
									label: t("dash.pay"),
									active: sort.key === "pay",
									dir: sort.dir,
									onToggle: () => toggle("pay", true)
								})
							]
						})]
					}),
					loading ? /* @__PURE__ */ jsxs("div", {
						className: "flex items-center justify-center py-12 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ jsx(Loader2, { className: "me-2 size-4 animate-spin" }), t("dash.loading")]
					}) : error ? /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col items-center gap-3 py-12",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-sm text-muted-foreground",
							children: t("dash.errorLoad")
						}), /* @__PURE__ */ jsx(Button, {
							variant: "outline",
							onClick: () => void load(),
							children: t("dash.retry")
						})]
					}) : grid.total === 0 ? /* @__PURE__ */ jsx("p", {
						className: "py-8 text-center text-sm text-muted-foreground",
						children: rows.length === 0 ? t("dash.noStaff") : t("dash.noResults")
					}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ jsxs(Table, { children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
							/* @__PURE__ */ jsx(TableHead, { children: t("dash.recruitment.addStaff") }),
							/* @__PURE__ */ jsx(TableHead, { children: t("dash.recruitment.login") }),
							/* @__PURE__ */ jsx(TableHead, { children: t("dash.recruitment.role") }),
							/* @__PURE__ */ jsx(TableHead, { children: t("dash.recruitment.payRateType") }),
							/* @__PURE__ */ jsx(TableHead, { children: t("dash.recruitment.performance") }),
							/* @__PURE__ */ jsx(TableHead, { children: t("dash.recruitment.status") }),
							/* @__PURE__ */ jsx(TableHead, {
								className: "text-end",
								children: t("dash.recruitment.actions")
							})
						] }) }), /* @__PURE__ */ jsx(TableBody, { children: grid.slice.map((row) => {
							const active = isStaffActive(row);
							return /* @__PURE__ */ jsxs(TableRow, { children: [
								/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ jsx("span", {
										className: "grid size-8 shrink-0 place-items-center rounded-lg bg-primary/15 text-xs font-semibold text-primary",
										children: (row.fullName || "?").charAt(0).toUpperCase()
									}), /* @__PURE__ */ jsxs("span", {
										className: "min-w-0",
										children: [/* @__PURE__ */ jsx("span", {
											className: "block truncate text-sm font-medium",
											children: row.fullName
										}), /* @__PURE__ */ jsx("span", {
											className: "block truncate text-xs text-muted-foreground",
											children: row.email || row.phone || "—"
										})]
									})]
								}) }),
								/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsx("span", {
									className: "block text-sm",
									children: row.username || "—"
								}), /* @__PURE__ */ jsx("span", {
									className: "block text-xs text-muted-foreground",
									children: row.createdAt ? t("dash.recruitment.createdPrefix", { date: formatDate$1(row.createdAt.slice(0, 10), lang) }) : "—"
								})] }),
								/* @__PURE__ */ jsx(TableCell, { children: roleLabel(row.role) }),
								/* @__PURE__ */ jsx(TableCell, {
									className: "whitespace-nowrap text-sm",
									children: rateLabel(row)
								}),
								/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap gap-x-3 gap-y-0.5 text-xs",
									children: [
										/* @__PURE__ */ jsxs("span", { children: [
											t("dash.hours"),
											": ",
											fmtHours(row.hours)
										] }),
										/* @__PURE__ */ jsxs("span", { children: [
											t("dash.revenue"),
											": ",
											t("dash.egp"),
											fmt(row.revenue)
										] }),
										/* @__PURE__ */ jsxs("span", { children: [
											t("dash.pay"),
											": ",
											t("dash.egp"),
											fmt(row.grossPay)
										] })
									]
								}) }),
								/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", {
									className: "flex flex-col items-start gap-1",
									children: [/* @__PURE__ */ jsx(Badge, {
										variant: "outline",
										className: row.loginIsActive ? "border-transparent bg-success/15 text-success" : "border-transparent bg-muted text-muted-foreground",
										children: row.loginIsActive ? t("dash.recruitment.active") : t("dash.recruitment.noLogin")
									}), !row.isActive && /* @__PURE__ */ jsx("span", {
										className: "text-[10px] text-muted-foreground",
										children: t("dash.recruitment.suspended")
									})]
								}) }),
								/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-end gap-1.5",
									children: [
										row.accountId > 0 && /* @__PURE__ */ jsx(Button, {
											size: "sm",
											variant: "ghost",
											className: "h-7 px-2",
											"aria-label": t("dash.recruitment.editStaff"),
											onClick: () => openEdit(row),
											children: /* @__PURE__ */ jsx(Pencil, { className: "size-3.5" })
										}),
										/* @__PURE__ */ jsx(Button, {
											size: "sm",
											variant: "ghost",
											className: "h-7 px-2",
											"aria-label": active ? t("dash.recruitment.suspend") : t("dash.recruitment.activate"),
											onClick: () => setAction({
												type: active ? "suspend" : "activate",
												row
											}),
											children: active ? /* @__PURE__ */ jsx(Ban, { className: "size-3.5" }) : /* @__PURE__ */ jsx(CheckCircle2, { className: "size-3.5" })
										}),
										/* @__PURE__ */ jsx(Button, {
											size: "sm",
											variant: "ghost",
											className: "h-7 px-2 text-muted-foreground hover:text-destructive",
											"aria-label": t("dash.delete"),
											onClick: () => setAction({
												type: "delete",
												row
											}),
											children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
										})
									]
								}) })
							] }, row.accountId || `emp-${row.id}`);
						}) })] })
					}), /* @__PURE__ */ jsx(PaginationBar, {
						total: grid.total,
						page: grid.page,
						pageSize: grid.pageSize,
						pageCount: grid.pageCount,
						onPage: grid.setPage,
						onPageSize: grid.setPageSize
					})] })
				] })]
			}),
			/* @__PURE__ */ jsx(Dialog, {
				open: dialogOpen,
				onOpenChange: (open) => open ? void 0 : closeDialog(),
				children: /* @__PURE__ */ jsx(DialogContent, {
					className: "max-h-[85vh] overflow-y-auto sm:max-w-2xl",
					children: /* @__PURE__ */ jsxs("form", {
						onSubmit: submit,
						children: [
							/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsxs(DialogTitle, {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx(UserPlus, { className: "size-4 text-muted-foreground" }), editing ? t("dash.recruitment.editStaff") : t("dash.recruitment.addStaff")]
							}), /* @__PURE__ */ jsx(DialogDescription, { children: t("dash.recruitment.staffFormDesc") })] }),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-4 space-y-5",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ jsx("p", {
												className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
												children: t("dash.recruitment.profileSection")
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "grid gap-4 sm:grid-cols-2",
												children: [
													/* @__PURE__ */ jsxs("div", {
														className: "grid gap-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-fullName",
															children: t("dash.recruitment.fullName")
														}), /* @__PURE__ */ jsx(Input, {
															id: "staff-fullName",
															value: form.fullName,
															onChange: (e) => setField("fullName", e.target.value),
															placeholder: t("dash.recruitment.fullNamePlaceholder")
														})]
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "grid gap-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-email",
															children: t("dash.recruitment.email")
														}), /* @__PURE__ */ jsx(Input, {
															id: "staff-email",
															type: "email",
															value: form.email,
															onChange: (e) => setField("email", e.target.value),
															placeholder: "ahmed@pawm.com"
														})]
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "grid gap-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-phone",
															children: t("dash.recruitment.phone")
														}), /* @__PURE__ */ jsx(Input, {
															id: "staff-phone",
															type: "tel",
															value: form.phone,
															onChange: (e) => setField("phone", e.target.value),
															placeholder: t("dash.recruitment.phonePlaceholder")
														})]
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "grid gap-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-role",
															children: t("dash.recruitment.role")
														}), /* @__PURE__ */ jsxs(Select, {
															value: form.role,
															onValueChange: (v) => setField("role", v),
															children: [/* @__PURE__ */ jsx(SelectTrigger, {
																id: "staff-role",
																children: /* @__PURE__ */ jsx(SelectValue, { placeholder: t("dash.recruitment.role") })
															}), /* @__PURE__ */ jsxs(SelectContent, { children: [
																/* @__PURE__ */ jsx(SelectItem, {
																	value: "staff",
																	children: t("auth.role.staff")
																}),
																/* @__PURE__ */ jsx(SelectItem, {
																	value: "payroll",
																	children: t("auth.role.payroll")
																}),
																/* @__PURE__ */ jsx(SelectItem, {
																	value: "admin",
																	children: t("auth.role.admin")
																})
															] })]
														})]
													})
												]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "grid gap-4 sm:grid-cols-2",
												children: [
													/* @__PURE__ */ jsxs("div", {
														className: "grid gap-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-payRateType",
															children: t("dash.recruitment.payRateType")
														}), /* @__PURE__ */ jsxs(Select, {
															value: form.payRateType,
															onValueChange: (v) => setField("payRateType", v),
															children: [/* @__PURE__ */ jsx(SelectTrigger, {
																id: "staff-payRateType",
																children: /* @__PURE__ */ jsx(SelectValue, { placeholder: t("dash.recruitment.payRateType") })
															}), /* @__PURE__ */ jsxs(SelectContent, { children: [/* @__PURE__ */ jsx(SelectItem, {
																value: "hourly",
																children: t("dash.recruitment.hourly")
															}), /* @__PURE__ */ jsx(SelectItem, {
																value: "monthly",
																children: t("dash.recruitment.monthly")
															})] })]
														})]
													}),
													form.payRateType === "hourly" ? /* @__PURE__ */ jsxs("div", {
														className: "grid gap-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-hourlyRate",
															children: t("dash.recruitment.hourlyRate")
														}), /* @__PURE__ */ jsx(Input, {
															id: "staff-hourlyRate",
															type: "number",
															min: "0",
															step: "0.01",
															value: form.hourlyRate,
															onChange: (e) => setField("hourlyRate", e.target.value)
														})]
													}) : /* @__PURE__ */ jsxs("div", {
														className: "grid gap-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-monthlySalary",
															children: t("dash.recruitment.monthlySalary")
														}), /* @__PURE__ */ jsx(Input, {
															id: "staff-monthlySalary",
															type: "number",
															min: "0",
															step: "0.01",
															value: form.monthlySalary,
															onChange: (e) => setField("monthlySalary", e.target.value)
														})]
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "grid gap-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-roleHoursPerDay",
															children: t("dash.recruitment.roleHoursPerDay")
														}), /* @__PURE__ */ jsx(Input, {
															id: "staff-roleHoursPerDay",
															type: "number",
															min: "1",
															max: "24",
															value: form.roleHoursPerDay,
															onChange: (e) => setField("roleHoursPerDay", e.target.value)
														})]
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "grid gap-2 sm:col-span-2",
														children: [/* @__PURE__ */ jsx(Label, {
															htmlFor: "staff-commissionRates",
															children: t("dash.recruitment.commissionRates")
														}), /* @__PURE__ */ jsx(Textarea, {
															id: "staff-commissionRates",
															rows: 2,
															value: form.commissionRates,
															onChange: (e) => setField("commissionRates", e.target.value),
															placeholder: t("dash.recruitment.commissionPlaceholder"),
															className: "font-mono text-xs"
														})]
													})
												]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ jsx("input", {
													id: "staff-isActive",
													type: "checkbox",
													checked: form.isActive,
													onChange: (e) => setField("isActive", e.target.checked),
													className: "size-4 rounded border-border text-primary focus:ring-primary"
												}), /* @__PURE__ */ jsx(Label, {
													htmlFor: "staff-isActive",
													className: "cursor-pointer text-sm",
													children: t("dash.recruitment.isActive")
												})]
											})
										]
									}),
									/* @__PURE__ */ jsx(Separator, {}),
									/* @__PURE__ */ jsxs("div", {
										className: "space-y-3",
										children: [/* @__PURE__ */ jsx("p", {
											className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
											children: t("dash.recruitment.loginSection")
										}), /* @__PURE__ */ jsxs("div", {
											className: "grid gap-4 sm:grid-cols-2",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "grid gap-2",
												children: [/* @__PURE__ */ jsx(Label, {
													htmlFor: "staff-username",
													children: t("dash.recruitment.username")
												}), /* @__PURE__ */ jsx(Input, {
													id: "staff-username",
													value: form.username,
													onChange: (e) => setField("username", e.target.value),
													placeholder: t("dash.recruitment.usernamePlaceholder"),
													autoComplete: "username"
												})]
											}), /* @__PURE__ */ jsxs("div", {
												className: "grid gap-2",
												children: [/* @__PURE__ */ jsx(Label, {
													htmlFor: "staff-password",
													children: editing ? t("dash.recruitment.newPassword") : t("dash.recruitment.password")
												}), /* @__PURE__ */ jsx(Input, {
													id: "staff-password",
													type: "password",
													value: form.password,
													onChange: (e) => setField("password", e.target.value),
													placeholder: editing ? t("dash.recruitment.newPasswordPlaceholder") : "••••••••",
													autoComplete: "new-password"
												})]
											})]
										})]
									})
								]
							}),
							/* @__PURE__ */ jsxs(DialogFooter, {
								className: "mt-6",
								children: [/* @__PURE__ */ jsx(Button, {
									type: "button",
									variant: "outline",
									onClick: closeDialog,
									children: t("dash.cancel")
								}), /* @__PURE__ */ jsxs(Button, {
									type: "submit",
									disabled: saving || !formValid,
									children: [saving && /* @__PURE__ */ jsx(Loader2, { className: "me-2 size-4 animate-spin" }), editing ? t("dash.recruitment.saveAccount") : t("dash.recruitment.addStaff")]
								})]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ jsx(Dialog, {
				open: action !== null,
				onOpenChange: (open) => !open && setAction(null),
				children: /* @__PURE__ */ jsxs(DialogContent, {
					className: "sm:max-w-sm",
					children: [/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: actionTitle }), /* @__PURE__ */ jsx(DialogDescription, { children: actionDescription })] }), /* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
						variant: "outline",
						disabled: actionBusy,
						onClick: () => setAction(null),
						children: t("dash.cancel")
					}), /* @__PURE__ */ jsxs(Button, {
						variant: action?.type === "activate" ? "default" : "destructive",
						disabled: actionBusy,
						onClick: () => void runAction(),
						children: [actionBusy && /* @__PURE__ */ jsx(Loader2, { className: "me-2 size-4 animate-spin" }), action?.type === "suspend" ? t("dash.recruitment.suspend") : action?.type === "activate" ? t("dash.recruitment.activate") : t("dash.delete")]
					})] })]
				})
			})
		]
	});
}
// src/lib/use-notification-sound.ts
/**
* Play a short two-tone chime on a reusable AudioContext. A fresh oscillator
* and gain node are created per chime (they are one-shot by design), but the
* context itself is shared so we never exhaust the browser's context limit.
*/
function playChime(context) {
	const oscillator = context.createOscillator();
	const gainNode = context.createGain();
	oscillator.connect(gainNode);
	gainNode.connect(context.destination);
	const now = context.currentTime;
	oscillator.type = "sine";
	oscillator.frequency.setValueAtTime(800, now);
	oscillator.frequency.exponentialRampToValueAtTime(600, now + .15);
	oscillator.frequency.exponentialRampToValueAtTime(800, now + .3);
	gainNode.gain.setValueAtTime(0, now);
	gainNode.gain.linearRampToValueAtTime(.3, now + .01);
	gainNode.gain.exponentialRampToValueAtTime(.001, now + .35);
	oscillator.start(now);
	oscillator.stop(now + .4);
	oscillator.onended = () => {
		oscillator.disconnect();
		gainNode.disconnect();
	};
}
function createAudioContext() {
	if (typeof window === "undefined") return null;
	const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
	if (!AudioContextCtor) return null;
	return new AudioContextCtor();
}
function useNotificationSound({ enabled = true, interval = 3e4, getCount, onNewItems }) {
	const getCountRef = useRef(getCount);
	const onNewItemsRef = useRef(onNewItems);
	getCountRef.current = getCount;
	onNewItemsRef.current = onNewItems;
	const prevCountRef = useRef(getCount());
	const isFirstCheck = useRef(true);
	const audioContextRef = useRef(null);
	const playSound = useCallback(() => {
		try {
			if (!audioContextRef.current) audioContextRef.current = createAudioContext();
			const context = audioContextRef.current;
			if (!context) return;
			if (context.state === "suspended") context.resume();
			playChime(context);
		} catch {}
	}, []);
	useEffect(() => {
		if (!enabled) return;
		const checkForUpdates = () => {
			const currentCount = getCountRef.current();
			if (!isFirstCheck.current && currentCount > prevCountRef.current) {
				playSound();
				onNewItemsRef.current?.(currentCount, prevCountRef.current);
			}
			prevCountRef.current = currentCount;
			isFirstCheck.current = false;
		};
		checkForUpdates();
		const id = window.setInterval(checkForUpdates, interval);
		return () => {
			window.clearInterval(id);
			audioContextRef.current?.close().catch(() => {});
			audioContextRef.current = null;
		};
	}, [
		enabled,
		interval,
		playSound
	]);
	return { play: playSound };
}
// src/components/dashboard/dashboard-shared.tsx
/** A crest metric card — paper, hairline rules, a gold cap, honest numbers. */
function StatCard({ label, value, icon: Icon, tone, status = "calm", className, testId }) {
	return /* @__PURE__ */ jsxs(GlassPanel, {
		elevation: 1,
		"data-testid": testId,
		className: cn("group overflow-hidden border-t-2 border-t-[var(--gold-500)] p-0", className),
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-start justify-between gap-3 p-5 pb-4",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ jsx("p", {
					className: "font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink-faint",
					children: label
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-3 font-data text-[length:var(--step-3)] font-bold leading-none tracking-tight text-foreground tabular-nums",
					children: value
				})]
			}), /* @__PURE__ */ jsx("span", {
				className: cn("grid size-10 shrink-0 place-items-center rounded-[var(--radius-md)] transition-transform duration-200 group-hover:scale-105", tone ?? "bg-[var(--navy-900)] text-[var(--gold-400)]"),
				children: /* @__PURE__ */ jsx(Icon, { className: "size-5" })
			})]
		}), /* @__PURE__ */ jsx("div", { className: "h-px bg-[var(--line)]" })]
	});
}
/** A framed content region with a gold rule under its heading. */
function OverviewCard({ title, description, action, children, testId }) {
	return /* @__PURE__ */ jsxs(GlassPanel, {
		elevation: 1,
		"data-testid": testId,
		className: "overflow-hidden p-0",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-3 px-5 py-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "font-display text-base font-semibold tracking-tight text-foreground",
						children: title
					}), description && /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-xs text-ink-soft",
						children: description
					})]
				}), action]
			}),
			/* @__PURE__ */ jsx("div", { className: "h-px bg-[var(--gold-500)]/60" }),
			/* @__PURE__ */ jsx("div", {
				className: "p-5",
				children
			})
		]
	});
}
// src/components/ui/sheet.tsx
var Sheet = SheetPrimitive.Root;
var SheetPortal = SheetPrimitive.Portal;
var SheetOverlay = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SheetPrimitive.Overlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = React.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ jsxs(SheetPortal, { children: [/* @__PURE__ */ jsx(SheetOverlay, {}), /* @__PURE__ */ jsxs(SheetPrimitive.Content, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ jsxs(SheetPrimitive.Close, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ jsx(X, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = SheetPrimitive.Content.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ jsx("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ jsx("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SheetPrimitive.Title, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = SheetPrimitive.Title.displayName;
var SheetDescription = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SheetPrimitive.Description, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = SheetPrimitive.Description.displayName;
// src/components/ui/tooltip.tsx
var TooltipProvider = TooltipPrimitive.Provider;
var Tooltip = TooltipPrimitive.Root;
var TooltipTrigger = TooltipPrimitive.Trigger;
var TooltipContent = React.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ jsx(TooltipPrimitive.Portal, { children: /* @__PURE__ */ jsx(TooltipPrimitive.Content, {
	ref,
	sideOffset,
	className: cn("z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)", className),
	...props
}) }));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;
// src/hooks/use-mobile.tsx
var MOBILE_BREAKPOINT = 1024;
function useIsMobile() {
	const [isMobile, setIsMobile] = React.useState(void 0);
	React.useEffect(() => {
		const mql = window.matchMedia(`(max-width: 1023px)`);
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		};
		mql.addEventListener("change", onChange);
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return !!isMobile;
}
// src/design-system/motion/presets.ts
/** Shared easing — no inline cubic-bezier strings scattered across components. */
var EASE_ENTRANCE = [
	.16,
	1,
	.3,
	1
];
// src/components/ui/scroll-area.tsx
var ScrollArea = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(ScrollAreaPrimitive.Root, {
	ref,
	className: cn("relative overflow-hidden", className),
	...props,
	children: [
		/* @__PURE__ */ jsx(ScrollAreaPrimitive.Viewport, {
			className: "h-full w-full rounded-[inherit]",
			children
		}),
		/* @__PURE__ */ jsx(ScrollBar, {}),
		/* @__PURE__ */ jsx(ScrollAreaPrimitive.Corner, {})
	]
}));
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName;
var ScrollBar = React.forwardRef(({ className, orientation = "vertical", ...props }, ref) => /* @__PURE__ */ jsx(ScrollAreaPrimitive.ScrollAreaScrollbar, {
	ref,
	orientation,
	className: cn("flex touch-none select-none transition-colors", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]", className),
	...props,
	children: /* @__PURE__ */ jsx(ScrollAreaPrimitive.ScrollAreaThumb, { className: "relative flex-1 rounded-full bg-border" })
}));
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName;
// src/components/dashboard/dashboard-nav.ts
/**
* Single source of truth for the staff sidebar. Group order is the daily
* workflow (what you do first → what you administer last); item order inside
* a group follows the same principle. `ALL_NAV_ITEMS` derives the landing tab
* from this order, so keep the most common entry points at the top.
*/
var NAV_GROUPS = [
	{
		label: "nav.group.main",
		items: [
			{
				id: "overview",
				icon: LayoutDashboard,
				roles: ["all"]
			},
			{
				id: "requests",
				icon: ListChecks,
				roles: ["all"]
			},
			{
				id: "reservations",
				icon: CalendarCheck,
				roles: [
					"staff",
					"payroll",
					"admin"
				]
			}
		]
	},
	{
		label: "nav.group.clinic",
		items: [
			{
				id: "doctors",
				icon: Stethoscope,
				roles: ["payroll", "admin"]
			},
			{
				id: "services",
				icon: HeartPulse,
				roles: ["payroll", "admin"]
			},
			{
				id: "prescriptions",
				icon: FileText,
				roles: [
					"staff",
					"payroll",
					"admin"
				]
			}
		]
	},
	{
		label: "nav.group.store",
		items: [
			{
				id: "products",
				icon: ShoppingBag,
				roles: ["payroll", "admin"]
			},
			{
				id: "orders",
				icon: Package,
				roles: ["payroll", "admin"]
			},
			{
				id: "reviews",
				icon: MessageSquareText,
				roles: ["payroll", "admin"]
			}
		]
	},
	{
		label: "nav.group.team",
		items: [{
			id: "staff",
			icon: Users,
			roles: ["admin"]
		}, {
			id: "clients",
			icon: Contact,
			roles: ["payroll", "admin"]
		}]
	},
	{
		label: "nav.group.finance",
		items: [
			{
				id: "payroll",
				icon: Banknote,
				roles: ["payroll", "admin"]
			},
			{
				id: "finance",
				icon: Wallet,
				roles: ["payroll", "admin"]
			},
			{
				id: "payment-verification",
				icon: ShieldCheck,
				roles: ["admin"]
			}
		]
	},
	{
		label: "nav.group.data",
		items: [
			{
				id: "workdays",
				icon: FolderOpen,
				roles: ["payroll", "admin"]
			},
			{
				id: "archive",
				icon: Archive,
				roles: ["payroll", "admin"]
			},
			{
				id: "logs",
				icon: History,
				roles: ["admin"]
			}
		]
	},
	{
		label: "nav.group.system",
		items: [{
			id: "settings",
			icon: Settings,
			roles: ["admin"]
		}]
	}
];
var ALL_NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);
// src/components/dashboard/DashboardSidebar.tsx
function NavBadge({ item }) {
	const store = useClinicStore();
	let count = 0;
	if (item.id === "requests") count = store.requests.filter((r) => !r.archived && r.status === "pending").length;
	else if (item.id === "orders") count = store.orders.filter((o) => !o.archived).length;
	else if (item.id === "reviews") count = store.reviews.filter((r) => r.status === "pending").length;
	if (count <= 0) return null;
	return /* @__PURE__ */ jsx("span", {
		className: "ms-auto rounded-[var(--radius-sm)] bg-[var(--gold-500)] px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums text-[var(--navy-900)]",
		children: count > 99 ? "99+" : count
	});
}
function DashboardSidebar({ activeTab, onTabChange, canAccess, collapsed }) {
	const { t } = useI18n();
	const { requests, orders } = useClinicStore();
	const attention = requests.filter((r) => !r.archived && r.status === "pending").length;
	const openOrders = orders.filter((o) => !o.archived).length;
	const systemTone = attention > 0 ? "watch" : openOrders > 0 ? "ok" : "idle";
	return /* @__PURE__ */ jsxs("aside", {
		"data-testid": "dashboard-sidebar",
		className: cn("sticky top-0 flex h-dvh shrink-0 flex-col border-e border-[var(--navy-700)] bg-[var(--navy-900)] text-white transition-[width] duration-300 ease-[var(--ease-entrance)]", collapsed ? "w-20" : "w-64"),
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: cn("flex h-14 shrink-0 items-center gap-3 border-b border-white/10", collapsed ? "justify-center px-2" : "px-4"),
				children: [/* @__PURE__ */ jsx(PawMLogoSeal, {
					size: "rail",
					animated: false
				}), !collapsed && /* @__PURE__ */ jsxs("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ jsx("p", {
						className: "truncate font-display text-base font-semibold tracking-tight text-white",
						children: "Paw-M"
					}), /* @__PURE__ */ jsx("p", {
						className: "font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--gold-400)]",
						children: "Staff Console"
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", { className: "h-px shrink-0 bg-[var(--gold-500)]/50" }),
			/* @__PURE__ */ jsx(ScrollArea, {
				className: "flex-1 py-4",
				children: /* @__PURE__ */ jsx("nav", {
					className: cn("space-y-6", collapsed ? "px-2" : "px-3"),
					"aria-label": t("header.mobileAria"),
					children: NAV_GROUPS.map((group) => {
						const visible = group.items.filter((item) => canAccess(item.id));
						if (visible.length === 0) return null;
						return /* @__PURE__ */ jsxs("div", { children: [!collapsed && /* @__PURE__ */ jsx("p", {
							className: "mb-2 px-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--gold-400)]/80",
							children: t(group.label)
						}), /* @__PURE__ */ jsx("div", {
							className: "space-y-1",
							children: visible.map((item) => /* @__PURE__ */ jsx(NavItemButton, {
								item,
								active: activeTab === item.id,
								collapsed,
								onClick: () => onTabChange(item.id)
							}, item.id))
						})] }, group.label);
					})
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "shrink-0 border-t border-white/10 p-3",
				children: /* @__PURE__ */ jsx("div", {
					className: cn("rounded-[var(--radius-md)] border border-white/10 bg-white/5 px-3 py-2", collapsed && "flex justify-center px-0"),
					children: /* @__PURE__ */ jsx(StatusOrb, {
						tone: systemTone,
						size: "sm",
						label: collapsed ? void 0 : t("story.liveStatus"),
						className: "[&>span:last-child]:text-white/75"
					})
				})
			})
		]
	});
}
function NavItemButton({ item, active, collapsed, onClick }) {
	const { t } = useI18n();
	const Icon = item.icon;
	const content = /* @__PURE__ */ jsxs("button", {
		"data-testid": `nav-${item.id}`,
		"aria-current": active ? "page" : void 0,
		onClick,
		className: cn("group relative flex w-full items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-semibold transition-colors duration-200", collapsed && "justify-center px-0", active ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"),
		children: [
			active && /* @__PURE__ */ jsx("span", { className: "absolute inset-y-1.5 start-0 w-[2px] bg-[var(--gold-500)]" }),
			/* @__PURE__ */ jsx(Icon, { className: cn("shrink-0 transition-colors", collapsed ? "size-5" : "size-4", active ? "text-[var(--gold-400)]" : "text-white/45 group-hover:text-white/80") }),
			!collapsed && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("span", {
				className: "truncate",
				children: t(`dash.${item.id}`)
			}), /* @__PURE__ */ jsx(NavBadge, { item })] })
		]
	});
	if (collapsed) return /* @__PURE__ */ jsxs(Tooltip, {
		delayDuration: 0,
		children: [/* @__PURE__ */ jsx(TooltipTrigger, {
			asChild: true,
			children: content
		}), /* @__PURE__ */ jsx(TooltipContent, {
			side: "right",
			sideOffset: 8,
			children: t(`dash.${item.id}`)
		})]
	});
	return content;
}
// src/lib/web-push.ts
function decodeVapidKey(value) {
	const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
	const raw = window.atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
	return Uint8Array.from(raw, (character) => character.charCodeAt(0));
}
async function enableWebPush() {
	if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) throw new Error("This browser does not support web push notifications.");
	if (!window.isSecureContext) throw new Error("Notifications require HTTPS.");
	if (await Notification.requestPermission() !== "granted") throw new Error("Notification permission was not granted.");
	const response = await api.get("/notifications/push/public-key");
	const subscription = await (await registerServiceWorker()).pushManager.subscribe({
		userVisibleOnly: true,
		applicationServerKey: decodeVapidKey(response.publicKey)
	});
	await api.post("/notifications/push/subscribe", { subscription: subscription.toJSON() });
}
// src/components/dashboard/NotificationBell.tsx
var POLL_INTERVAL = 3e4;
var FETCH_LIMIT = 200;
var TYPE_ICON = {
	payroll: DollarSign,
	task: ListChecks,
	system: Check,
	approval: Check,
	broadcast: Bell,
	order: ShoppingBag,
	booking: CalendarCheck,
	follow_up: CalendarCheck
};
function extractList(res) {
	if (Array.isArray(res)) return res;
	if (res && Array.isArray(res.data)) return res.data;
	return [];
}
/** Map a notification to the dashboard tab that shows the underlying record. */
function targetTabFor(notification) {
	const data = notification.data && typeof notification.data === "object" ? notification.data : {};
	if (data["orderId"] != null) return "orders";
	if (data["bookingId"] != null) return "requests";
	if (data["prescriptionId"] != null) return "prescriptions";
	if (notification.type === "order") return "orders";
	if (notification.type === "booking") return "requests";
	if (notification.type === "follow_up") return "prescriptions";
	if (notification.type === "payroll") return "payroll";
	return null;
}
function NotificationBell() {
	const { t, lang } = useI18n();
	const [notifications, setNotifications] = useState([]);
	const [open, setOpen] = useState(false);
	const [pushBusy, setPushBusy] = useState(false);
	const [pushMessage, setPushMessage] = useState("");
	const fetchNotifications = useCallback(async () => {
		try {
			const res = await api.get(`/notifications/me?limit=${FETCH_LIMIT}`);
			setNotifications(extractList(res));
		} catch {}
	}, []);
	useEffect(() => {
		let timer;
		const start = () => {
			if (timer === void 0) timer = setInterval(fetchNotifications, POLL_INTERVAL);
		};
		const stop = () => {
			if (timer !== void 0) {
				clearInterval(timer);
				timer = void 0;
			}
		};
		const onVisibilityChange = () => {
			if (document.hidden) stop();
			else {
				fetchNotifications();
				start();
			}
		};
		if (!document.hidden) {
			fetchNotifications();
			start();
		}
		document.addEventListener("visibilitychange", onVisibilityChange);
		return () => {
			stop();
			document.removeEventListener("visibilitychange", onVisibilityChange);
		};
	}, [fetchNotifications]);
	const unreadCount = notifications.filter((n) => !n.isRead).length;
	const markAsRead = async (notification) => {
		const previous = notifications;
		setNotifications((prev) => prev.map((n) => n.id === notification.id ? {
			...n,
			isRead: true
		} : n));
		const tabId = targetTabFor(notification);
		if (tabId) {
			setOpen(false);
			navigateToDashboardTab(tabId, extractRecordId(notification));
		}
		try {
			await api.patch(`/notifications/${notification.id}/read`);
		} catch {
			setNotifications(previous);
		}
	};
	const markAllAsRead = async () => {
		const unread = notifications.filter((n) => !n.isRead);
		if (unread.length === 0) return;
		const previous = notifications;
		setNotifications((prev) => prev.map((n) => ({
			...n,
			isRead: true
		})));
		try {
			await Promise.all(unread.map((n) => api.patch(`/notifications/${n.id}/read`)));
		} catch {
			setNotifications(previous);
		}
	};
	return /* @__PURE__ */ jsxs(DropdownMenu, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ jsxs(Button, {
				variant: "ghost",
				size: "icon",
				className: "relative size-8 text-muted-foreground hover:text-foreground",
				"aria-label": t("dash.notifications"),
				title: t("dash.notifications"),
				children: [/* @__PURE__ */ jsx(Bell, { className: "size-4" }), unreadCount > 0 && /* @__PURE__ */ jsx(Badge, {
					className: "absolute -end-1 -top-1 min-w-[18px] px-1 text-[10px] font-bold tabular-nums",
					children: unreadCount > 99 ? "99+" : unreadCount
				})]
			})
		}), /* @__PURE__ */ jsxs(DropdownMenuContent, {
			align: "end",
			className: "w-80 p-0",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "border-b border-border px-3 py-2",
					children: [/* @__PURE__ */ jsx(Button, {
						variant: "outline",
						size: "sm",
						className: "w-full",
						disabled: pushBusy,
						onClick: async () => {
							setPushBusy(true);
							setPushMessage("");
							try {
								await enableWebPush();
								setPushMessage("Notifications enabled on this device.");
							} catch (error) {
								setPushMessage(error instanceof Error ? error.message : "Could not enable notifications.");
							} finally {
								setPushBusy(false);
							}
						},
						children: pushBusy ? "Enabling notifications…" : "Enable device notifications"
					}), pushMessage && /* @__PURE__ */ jsx("p", {
						role: "status",
						className: "mt-2 text-xs text-muted-foreground",
						children: pushMessage
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-2 border-b border-border px-3 py-2.5",
					children: [/* @__PURE__ */ jsx("p", {
						className: "text-sm font-semibold",
						children: t("dash.notifications")
					}), unreadCount > 0 && /* @__PURE__ */ jsxs(Button, {
						variant: "ghost",
						size: "sm",
						className: "h-7 gap-1 text-xs",
						onClick: markAllAsRead,
						children: [/* @__PURE__ */ jsx(CheckCheck, { className: "size-3.5" }), t("dash.markAllRead")]
					})]
				}),
				notifications.length === 0 ? /* @__PURE__ */ jsx("div", {
					className: "grid place-items-center py-10 text-sm text-muted-foreground",
					children: t("dash.noNotifications")
				}) : /* @__PURE__ */ jsx(ScrollArea, {
					className: "max-h-[26rem]",
					children: /* @__PURE__ */ jsx("ul", {
						className: "p-1",
						children: notifications.map((notification) => {
							const Icon = TYPE_ICON[notification.type] ?? Bell;
							const unread = !notification.isRead;
							return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => markAsRead(notification),
								className: cn("flex w-full items-start gap-3 rounded-lg px-2.5 py-2.5 text-start transition-colors hover:bg-muted", unread && "bg-primary/5"),
								children: [
									/* @__PURE__ */ jsx("span", {
										className: cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg", unread ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"),
										children: /* @__PURE__ */ jsx(Icon, { className: "size-4" })
									}),
									/* @__PURE__ */ jsxs("span", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ jsxs("span", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ jsx("span", {
													className: "truncate text-sm font-medium",
													children: notification.title
												}), unread && /* @__PURE__ */ jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" })]
											}),
											/* @__PURE__ */ jsx("span", {
												className: "mt-0.5 block text-xs leading-relaxed text-muted-foreground",
												children: notification.body
											}),
											/* @__PURE__ */ jsx("span", {
												className: "mt-1 block text-[11px] text-muted-foreground/70",
												children: formatDate(notification.createdAt, lang)
											})
										]
									}),
									/* @__PURE__ */ jsx(Check, { className: cn("mt-1 size-3.5 shrink-0", unread ? "text-muted-foreground/40" : "text-success") })
								]
							}) }, notification.id);
						})
					})
				})
			]
		})]
	});
}
function extractRecordId(notification) {
	const data = notification.data && typeof notification.data === "object" ? notification.data : {};
	const value = data["orderId"] ?? data["bookingId"] ?? data["prescriptionId"];
	return typeof value === "string" || typeof value === "number" ? value : void 0;
}
// src/design-system/primitives/CommandBar.tsx
/**
* A ⌘K navigation palette, shared by the dashboard and the store.
* Pure local state — no new dependency and no route/data coupling.
*/
function CommandBar({ items, placeholder, className, shortcut = "⌘K" }) {
	const { t } = useI18n();
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [active, setActive] = useState(0);
	const inputRef = useRef(null);
	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return items;
		return items.filter((item) => item.label.toLowerCase().includes(q) || (item.hint ?? "").toLowerCase().includes(q));
	}, [items, query]);
	useEffect(() => {
		const onKey = (event) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				setOpen((value) => !value);
			}
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	useEffect(() => {
		if (open) inputRef.current?.focus();
		else {
			setQuery("");
			setActive(0);
		}
	}, [open]);
	useEffect(() => setActive(0), [query]);
	const select = (item) => {
		if (!item) return;
		item.onSelect();
		setOpen(false);
	};
	const grouped = useMemo(() => {
		const map = /* @__PURE__ */ new Map();
		filtered.forEach((item) => {
			const key = item.group ?? "";
			const bucket = map.get(key);
			if (bucket) bucket.push(item);
			else map.set(key, [item]);
		});
		return [...map.entries()];
	}, [filtered]);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("button", {
		type: "button",
		onClick: () => setOpen(true),
		className: cn("flex h-10 w-full max-w-sm items-center gap-3 rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] px-4 text-start text-sm text-ink-faint transition-colors hover:border-[var(--gold-500)] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className),
		children: [
			/* @__PURE__ */ jsx(Search, { className: "size-4 shrink-0" }),
			/* @__PURE__ */ jsx("span", {
				className: "min-w-0 flex-1 truncate",
				children: placeholder ?? t("command.placeholder")
			}),
			/* @__PURE__ */ jsx("kbd", {
				className: "hidden rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink-soft sm:inline-block",
				children: shortcut
			})
		]
	}), open && /* @__PURE__ */ jsxs("div", {
		className: "fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]",
		children: [/* @__PURE__ */ jsx("div", {
			className: "absolute inset-0 bg-[var(--navy-950)]/50",
			onClick: () => setOpen(false),
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsxs(GlassPanel, {
			elevation: 3,
			tone: "solid",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": placeholder ?? t("command.placeholder"),
			className: "pm-rise relative w-full max-w-lg overflow-hidden p-0",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3 border-b border-border px-4",
				children: [
					/* @__PURE__ */ jsx(Search, { className: "size-4 shrink-0 text-ink-faint" }),
					/* @__PURE__ */ jsx("input", {
						ref: inputRef,
						value: query,
						onChange: (event) => setQuery(event.target.value),
						onKeyDown: (event) => {
							if (event.key === "ArrowDown") {
								event.preventDefault();
								setActive((i) => Math.min(i + 1, filtered.length - 1));
							} else if (event.key === "ArrowUp") {
								event.preventDefault();
								setActive((i) => Math.max(i - 1, 0));
							} else if (event.key === "Enter") {
								event.preventDefault();
								select(filtered[active]);
							}
						},
						placeholder: placeholder ?? t("command.placeholder"),
						className: "h-14 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-ink-faint"
					}),
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setOpen(false),
						"aria-label": t("header.closeMenu"),
						className: "grid size-8 place-items-center rounded-lg text-ink-faint transition-colors hover:bg-muted hover:text-foreground",
						children: /* @__PURE__ */ jsx(X, { className: "size-4" })
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "max-h-[55vh] overflow-y-auto p-2",
				children: [filtered.length === 0 && /* @__PURE__ */ jsx("p", {
					className: "px-3 py-8 text-center text-sm text-ink-faint",
					children: t("command.empty")
				}), grouped.map(([group, groupItems]) => /* @__PURE__ */ jsxs("div", {
					className: "mb-2",
					children: [group && /* @__PURE__ */ jsx("p", {
						className: "px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-faint",
						children: group
					}), groupItems.map((item) => {
						const index = filtered.indexOf(item);
						return /* @__PURE__ */ jsxs("button", {
							type: "button",
							onMouseEnter: () => setActive(index),
							onClick: () => select(item),
							className: cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm transition-colors", index === active ? "bg-[var(--primary-tint)] text-foreground" : "text-ink-soft"),
							children: [
								item.icon && /* @__PURE__ */ jsx("span", {
									className: "shrink-0 text-primary",
									children: item.icon
								}),
								/* @__PURE__ */ jsx("span", {
									className: "min-w-0 flex-1 truncate font-medium",
									children: item.label
								}),
								item.hint && /* @__PURE__ */ jsx("span", {
									className: "shrink-0 font-mono text-[10px] text-ink-faint",
									children: item.hint
								})
							]
						}, item.id);
					})]
				}, group))]
			})]
		})]
	})] });
}
// src/components/dashboard/DashboardHeader.tsx
function RoleIcon({ role }) {
	if (role === "admin") return /* @__PURE__ */ jsx(ShieldAlert, { className: "size-3.5" });
	if (role === "payroll") return /* @__PURE__ */ jsx(ShieldCheck, { className: "size-3.5" });
	return /* @__PURE__ */ jsx(Shield, { className: "size-3.5" });
}
function RoleBadge({ role }) {
	const { t } = useI18n();
	const labels = {
		admin: t("role.admin"),
		payroll: t("role.payroll"),
		staff: t("role.staff")
	};
	const styles = {
		admin: "border-[var(--urgent)]/50 bg-[var(--urgent)]/20 text-white",
		payroll: "border-[var(--gold-500)]/50 bg-[var(--gold-500)]/15 text-[var(--gold-400)]",
		staff: "border-white/20 bg-white/10 text-white/85"
	};
	return /* @__PURE__ */ jsxs(Badge, {
		variant: "outline",
		className: cn("gap-1 px-2 py-0 text-[10px] font-semibold", styles[role] ?? styles["staff"]),
		children: [/* @__PURE__ */ jsx(RoleIcon, { role }), labels[role] ?? role]
	});
}
function DashboardHeader({ canAccess, onMobileMenuToggle, collapsed, onToggleCollapse }) {
	const { t } = useI18n();
	const { dark, toggle: toggleTheme } = useTheme();
	const username = currentUsername();
	const role = currentRole();
	const commands = ALL_NAV_ITEMS.filter((item) => canAccess(item.id)).map((item) => {
		const Icon = item.icon;
		const group = NAV_GROUPS.find((g) => g.items.some((i) => i.id === item.id));
		return {
			id: item.id,
			label: t(`dash.${item.id}`),
			group: group ? t(group.label) : void 0,
			icon: /* @__PURE__ */ jsx(Icon, { className: "size-4" }),
			onSelect: () => navigateToDashboardTab(item.id)
		};
	});
	const handleSignOut = () => {
		logout();
		window.location.reload();
	};
	const handleBackToSite = () => {
		logout();
		window.location.href = "/";
	};
	return /* @__PURE__ */ jsxs("header", {
		className: "relative z-30 flex h-14 shrink-0 items-center gap-2 border-b border-[var(--navy-700)] bg-[var(--navy-900)] px-3 text-white sm:gap-3 sm:px-6",
		children: [
			/* @__PURE__ */ jsx("span", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[var(--gold-500)]/50" }),
			onMobileMenuToggle && /* @__PURE__ */ jsx(Button, {
				variant: "ghost",
				size: "icon",
				className: "size-8 shrink-0 text-white/70 hover:bg-white/10 hover:text-white",
				onClick: onMobileMenuToggle,
				"aria-label": t("header.openMenu"),
				children: /* @__PURE__ */ jsx(Menu, { className: "size-4" })
			}),
			onToggleCollapse && /* @__PURE__ */ jsx(Button, {
				variant: "ghost",
				size: "icon",
				className: "hidden size-8 shrink-0 text-white/70 hover:bg-white/10 hover:text-white lg:inline-flex",
				onClick: onToggleCollapse,
				"aria-label": collapsed ? t("dash.expandSidebar") : t("dash.collapseSidebar"),
				title: collapsed ? t("dash.expandSidebar") : t("dash.collapseSidebar"),
				children: collapsed ? /* @__PURE__ */ jsx(PanelLeftOpen, { className: "size-4" }) : /* @__PURE__ */ jsx(PanelLeftClose, { className: "size-4" })
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "ms-auto flex items-center gap-2 sm:gap-3",
				children: [
					/* @__PURE__ */ jsx(CommandBar, {
						items: commands,
						className: "hidden h-9 max-w-[260px] border-white/15 bg-white/5 text-white/70 placeholder:text-white/40 lg:flex"
					}),
					/* @__PURE__ */ jsx(Button, {
						variant: "ghost",
						size: "sm",
						asChild: true,
						className: "hidden text-white/80 hover:bg-white/10 hover:text-white sm:inline-flex",
						children: /* @__PURE__ */ jsxs(Link, {
							to: "/cashier",
							title: t("header.cashier"),
							className: "gap-2",
							children: [/* @__PURE__ */ jsx(ScanLine, { className: "size-4 shrink-0 text-[var(--gold-400)]" }), /* @__PURE__ */ jsx("span", {
								className: "text-sm font-semibold",
								children: t("header.cashier")
							})]
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "block",
						children: /* @__PURE__ */ jsx(NotificationBell, {})
					}),
					/* @__PURE__ */ jsx(LanguageToggle, { className: "hidden size-8 sm:grid" }),
					/* @__PURE__ */ jsx(Button, {
						variant: "ghost",
						size: "icon",
						className: "hidden size-8 text-white/70 hover:bg-white/10 hover:text-white sm:inline-flex",
						onClick: toggleTheme,
						title: dark ? t("header.lightMode") : t("header.darkMode"),
						children: dark ? /* @__PURE__ */ jsx(Sun, { className: "size-4" }) : /* @__PURE__ */ jsx(Moon, { className: "size-4" })
					}),
					/* @__PURE__ */ jsxs(DropdownMenu, { children: [/* @__PURE__ */ jsx(DropdownMenuTrigger, {
						asChild: true,
						children: /* @__PURE__ */ jsxs(Button, {
							variant: "ghost",
							size: "sm",
							className: "gap-2 px-2 text-white/80 hover:bg-white/10 hover:text-white",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "grid size-7 place-items-center rounded-[var(--radius-md)] bg-[var(--gold-500)] font-data text-xs font-bold text-[var(--navy-900)]",
									children: username?.[0]?.toUpperCase() ?? "S"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "hidden text-sm font-semibold sm:inline-block",
									children: username || t("auth.staff")
								}),
								/* @__PURE__ */ jsx("span", {
									className: "hidden lg:inline-flex",
									children: /* @__PURE__ */ jsx(RoleBadge, { role })
								})
							]
						})
					}), /* @__PURE__ */ jsxs(DropdownMenuContent, {
						align: "end",
						className: "w-52",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "px-2 py-1.5",
								children: [/* @__PURE__ */ jsx("p", {
									className: "text-sm font-semibold",
									children: username || t("auth.staff")
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs text-ink-faint",
									children: t(`role.${role}`)
								})]
							}),
							/* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
							/* @__PURE__ */ jsxs(DropdownMenuItem, {
								onClick: handleBackToSite,
								className: "gap-2 text-ink-soft",
								children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "size-4 rtl:rotate-180" }), t("dash.back")]
							}),
							/* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
							/* @__PURE__ */ jsxs(DropdownMenuItem, {
								onClick: handleSignOut,
								className: "gap-2 text-status-critical",
								children: [/* @__PURE__ */ jsx(LogOut, { className: "size-4" }), t("auth.signOut")]
							})
						]
					})] })
				]
			})
		]
	});
}
// src/components/dashboard/DashboardLayout.tsx
function DashboardLayout({ activeTab, onTabChange, canAccess, children }) {
	const isMobile = useIsMobile();
	const [collapsed, setCollapsed] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);
	const handleTabChange = (tab) => {
		onTabChange(tab);
		setMobileOpen(false);
	};
	return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsx("div", {
		className: "relative flex min-h-dvh bg-[var(--canvas)]",
		children: /* @__PURE__ */ jsxs("div", {
			className: "relative flex min-h-dvh w-full",
			children: [
				!isMobile && /* @__PURE__ */ jsx(DashboardSidebar, {
					activeTab,
					onTabChange: handleTabChange,
					canAccess,
					collapsed
				}),
				isMobile && /* @__PURE__ */ jsx(Sheet, {
					open: mobileOpen,
					onOpenChange: setMobileOpen,
					children: /* @__PURE__ */ jsx(SheetContent, {
						side: "left",
						className: "w-64 border-e border-[var(--navy-700)] bg-[var(--navy-900)] p-0",
						children: /* @__PURE__ */ jsx(DashboardSidebar, {
							activeTab,
							onTabChange: handleTabChange,
							canAccess,
							collapsed: false
						})
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex min-w-0 flex-1 flex-col",
					children: [/* @__PURE__ */ jsx(DashboardHeader, {
						canAccess,
						onMobileMenuToggle: isMobile ? () => setMobileOpen(true) : void 0,
						collapsed: isMobile ? void 0 : collapsed,
						onToggleCollapse: isMobile ? void 0 : () => setCollapsed((value) => !value)
					}), /* @__PURE__ */ jsx("main", {
						className: "flex-1 overflow-auto px-4 py-8 sm:px-6 lg:px-8",
						children: /* @__PURE__ */ jsx(AnimatePresence, {
							mode: "wait",
							initial: false,
							children: /* @__PURE__ */ jsx(motion.div, {
								initial: {
									opacity: 0,
									y: 8
								},
								animate: {
									opacity: 1,
									y: 0
								},
								exit: {
									opacity: 0,
									y: -8
								},
								transition: {
									duration: .22,
									ease: EASE_ENTRANCE
								},
								children
							}, activeTab)
						})
					})]
				})
			]
		})
	}) });
}
// src/routes/dashboard.tsx?tsr-split=component
function RequestsTable({ requests, onConfirm, onCancel, onDelete, onArchive }) {
	const { t, lang } = useI18n();
	return /* @__PURE__ */ jsx("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ jsxs(Table, {
			"data-testid": "requests-table",
			children: [/* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.owner") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.pet") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.doctor") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.date") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.time") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.requestedAt") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.notes") }),
				/* @__PURE__ */ jsx(TableHead, { children: t("dash.statusCol") }),
				/* @__PURE__ */ jsx(TableHead, {
					className: "text-end",
					children: t("dash.actions")
				})
			] }) }), /* @__PURE__ */ jsxs(TableBody, { children: [requests.length === 0 && /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, {
				colSpan: 9,
				className: "h-32 text-center text-sm text-muted-foreground",
				children: t("dash.empty")
			}) }), requests.map((r) => /* @__PURE__ */ jsxs(TableRow, {
				"data-testid": `booking-row-${r.id}`,
				children: [
					/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsx("div", {
						className: "whitespace-nowrap font-medium",
						children: r.ownerName
					}), /* @__PURE__ */ jsx("div", {
						className: "whitespace-nowrap text-xs text-muted-foreground",
						children: r.phone
					})] }),
					/* @__PURE__ */ jsxs(TableCell, { children: [/* @__PURE__ */ jsx("div", {
						className: "whitespace-nowrap font-medium",
						children: r.petName
					}), /* @__PURE__ */ jsx("div", {
						className: "text-xs text-muted-foreground",
						children: r.animalType
					})] }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: r.doctorName
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: formatDate$1(r.date, lang)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-sm",
						children: r.time
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "whitespace-nowrap text-xs text-muted-foreground",
						children: formatTime(r.createdAt, lang)
					}),
					/* @__PURE__ */ jsx(TableCell, {
						className: "max-w-[220px]",
						children: /* @__PURE__ */ jsxs("div", {
							className: "truncate text-xs text-muted-foreground",
							title: r.symptoms,
							children: [r.emergency && /* @__PURE__ */ jsx("span", {
								className: "mb-1 me-1 inline-block rounded-full border border-rose-500/30 bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-600",
								children: t("dash.emergency.yes")
							}), r.symptoms]
						})
					}),
					/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusBadge, {
						status: r.status,
						"data-testid": `status-badge-${r.id}`
					}) }),
					/* @__PURE__ */ jsx(TableCell, {
						className: "text-end",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-end gap-1.5",
							children: [
								r.status === "pending" && /* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "outline",
									className: "h-7",
									"data-testid": `confirm-btn-${r.id}`,
									onClick: () => onConfirm(r.id),
									children: t("dash.confirmRow")
								}),
								r.status !== "cancelled" && /* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "outline",
									className: "h-7",
									"data-testid": `cancel-btn-${r.id}`,
									onClick: () => onCancel(r.id),
									children: t("dash.cancelRow")
								}),
								(r.status === "completed" || r.status === "cancelled") && /* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-7 px-2 text-muted-foreground hover:text-foreground",
									"aria-label": t("dash.archive"),
									title: t("dash.archive"),
									"data-testid": `archive-btn-${r.id}`,
									onClick: () => onArchive(r.id),
									children: /* @__PURE__ */ jsx(Archive, { className: "size-3.5" })
								}),
								/* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-7 px-2 text-muted-foreground hover:text-destructive",
									"aria-label": t("dash.delete"),
									"data-testid": `delete-btn-${r.id}`,
									onClick: () => onDelete(r.id),
									children: /* @__PURE__ */ jsx(Trash2, { className: "size-3.5" })
								})
							]
						})
					})
				]
			}, r.id))] })]
		})
	});
}
function OverviewTab() {
	const { t, lang, tOr } = useI18n();
	const store = useClinicStore();
	const todayISO = clinicTodayISO();
	const pendingCount = store.requests.filter((r) => !r.archived && r.status === "pending").length;
	const confirmedCount = store.requests.filter((r) => !r.archived && r.status === "confirmed").length;
	const completedCount = store.requests.filter((r) => !r.archived && r.status === "completed").length;
	const stats = [
		{
			label: t("dash.overview.stats.pending"),
			value: pendingCount,
			icon: Radio,
			tone: "bg-[var(--status-watch-bg)] text-status-watch-ink",
			status: "watch"
		},
		{
			label: t("dash.overview.stats.confirmed"),
			value: confirmedCount,
			icon: CalendarClock,
			tone: "bg-success/10 text-success",
			status: "active"
		},
		{
			label: t("dash.overview.stats.completed"),
			value: completedCount,
			icon: HeartPulse,
			tone: "bg-primary-tint text-primary",
			status: "calm"
		},
		{
			label: t("dash.overview.stats.doctors"),
			value: store.doctors.length,
			icon: Stethoscope,
			tone: "bg-accent-tint text-accent-ink",
			status: "calm"
		}
	];
	const todayAppointments = store.requests.filter((r) => !r.archived && r.date === todayISO && r.status === "confirmed").sort((a, b) => a.time.localeCompare(b.time));
	const recent = [...store.requests].filter((r) => !r.archived).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center justify-between gap-4 border-b-2 border-b-[var(--gold-500)] pb-4",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft",
					children: [
						/* @__PURE__ */ jsx("span", { className: "h-px w-6 bg-[var(--gold-500)]" }),
						/* @__PURE__ */ jsx(StatusOrb, {
							tone: pendingCount > 0 ? "watch" : "ok",
							size: "sm"
						}),
						t("story.liveStatus")
					]
				}), /* @__PURE__ */ jsx("span", {
					className: "font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint tabular-nums",
					children: formatDate$1(todayISO, lang)
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				"data-testid": "overview-stats",
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: stats.map((s) => /* @__PURE__ */ jsx(StatCard, {
					label: s.label,
					value: s.value,
					icon: s.icon,
					tone: s.tone,
					status: s.status
				}, s.label))
			}),
			/* @__PURE__ */ jsx(OverviewCard, {
				title: t("dash.overview.today"),
				testId: "today-appointments",
				children: todayAppointments.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "py-4 text-center text-sm text-muted-foreground",
					children: t("dash.overview.noData")
				}) : /* @__PURE__ */ jsx("div", {
					className: "space-y-2",
					children: todayAppointments.map((r) => /* @__PURE__ */ jsxs("div", {
						"data-testid": "today-appointment",
						className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-2/50 p-3 transition-colors hover:border-primary/30 hover:bg-primary-tint/40",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								className: "grid h-9 min-w-14 place-items-center rounded-lg border border-primary/15 bg-primary-tint px-1 font-mono text-xs font-bold text-primary-strong tabular-nums",
								children: r.time
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
								className: "text-sm font-semibold text-foreground",
								children: [
									r.petName,
									" ",
									/* @__PURE__ */ jsxs("span", {
										className: "text-ink-faint",
										children: ["— ", r.ownerName]
									})
								]
							}), /* @__PURE__ */ jsxs("p", {
								className: "text-xs text-ink-soft",
								children: [
									r.doctorName,
									" · ",
									tOr(`animal.${r.animalType}`, r.animalType)
								]
							})] })]
						}), /* @__PURE__ */ jsx(Button, {
							size: "sm",
							variant: "outline",
							onClick: async () => {
								await setBookingStatus(r.id, "completed");
								toast.success(t("dash.toast.completed"));
							},
							children: t("dash.complete")
						})]
					}, r.id))
				})
			}),
			/* @__PURE__ */ jsx(OverviewCard, {
				title: t("dash.overview.recent"),
				description: t("dash.overview.recentDesc"),
				testId: "recent-activity",
				children: recent.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "py-4 text-center text-sm text-muted-foreground",
					children: t("dash.empty")
				}) : /* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsx(Table, { children: /* @__PURE__ */ jsx(TableBody, { children: recent.map((r) => /* @__PURE__ */ jsxs(TableRow, { children: [
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap font-medium",
							children: r.ownerName
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap",
							children: r.petName
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap",
							children: formatDate$1(r.date, lang)
						}),
						/* @__PURE__ */ jsx(TableCell, {
							className: "whitespace-nowrap",
							children: r.time
						}),
						/* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(StatusBadge, { status: r.status }) })
					] }, r.id)) }) })
				})
			})
		]
	});
}
function RequestsTab() {
	const { t, lang } = useI18n();
	const store = useClinicStore();
	const [query, setQuery] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const reqGrid = useGrid(useMemo(() => {
		const q = query.trim().toLowerCase();
		return store.requests.filter((r) => {
			if (r.archived) return false;
			if (statusFilter !== "all" && r.status !== statusFilter) return false;
			if (!q) return true;
			return [
				r.ownerName,
				r.petName,
				r.doctorName,
				r.phone,
				r.symptoms
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		store.requests,
		query,
		statusFilter
	]), "", [], 10);
	const confirmReq = async (id) => {
		await setBookingStatus(id, "confirmed");
		toast.success(t("dash.toast.confirmed"));
	};
	const cancelReq = async (id) => {
		await setBookingStatus(id, "cancelled");
		toast.success(t("dash.toast.cancelled"));
	};
	const removeReq = async (id) => {
		await deleteRequest(id);
		toast.success(t("dash.toast.deleted"));
	};
	const archiveReq = async (id) => {
		await archiveBooking(id, true);
		toast.success(t("dash.toast.archived"));
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ jsx("div", {
					className: "w-full sm:max-w-xs",
					children: /* @__PURE__ */ jsx(Input, {
						placeholder: t("dash.search"),
						value: query,
						onChange: (e) => setQuery(e.target.value),
						"aria-label": t("dash.search")
					})
				}), /* @__PURE__ */ jsx(ToggleGroup, {
					type: "single",
					value: statusFilter,
					onValueChange: (v) => setStatusFilter(v ?? "all"),
					children: STATUS_OPTIONS.map((o) => /* @__PURE__ */ jsx(ToggleGroupItem, {
						value: o.value,
						className: "text-xs",
						children: t(o.key)
					}, o.value))
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-xs text-muted-foreground",
				children: t("dash.showing", {
					count: String(reqGrid.total),
					rows: t("dash.rows")
				})
			}),
			/* @__PURE__ */ jsx(RequestsTable, {
				requests: reqGrid.slice,
				onConfirm: confirmReq,
				onCancel: cancelReq,
				onDelete: removeReq,
				onArchive: archiveReq
			}),
			/* @__PURE__ */ jsx(PaginationBar, {
				total: reqGrid.total,
				page: reqGrid.page,
				pageSize: reqGrid.pageSize,
				pageCount: reqGrid.pageCount,
				onPage: reqGrid.setPage,
				onPageSize: reqGrid.setPageSize
			})
		]
	});
}
function ReservationsTab() {
	const { t, lang, tOr } = useI18n();
	const store = useClinicStore();
	const [resQuery, setResQuery] = useState("");
	const [recordFor, setRecordFor] = useState(null);
	const [rxFor, setRxFor] = useState(null);
	const [reqPayFor, setReqPayFor] = useState(null);
	const todayISO = clinicTodayISO();
	const resGrid = useGrid(useMemo(() => store.requests.filter((r) => !r.archived && r.status === "confirmed" && r.date >= todayISO).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)), [store.requests, todayISO]), resQuery, [
		"ownerName",
		"petName",
		"doctorName",
		"phone"
	]);
	const cancelReq = async (id) => {
		await setBookingStatus(id, "cancelled");
		toast.success(t("dash.toast.cancelled"));
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm text-muted-foreground",
				children: t("dash.reservationsDesc")
			}),
			/* @__PURE__ */ jsx("div", {
				className: "w-full sm:max-w-xs",
				children: /* @__PURE__ */ jsx(SearchBox, {
					value: resQuery,
					onChange: setResQuery,
					placeholder: t("dash.search")
				})
			}),
			resGrid.slice.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "py-6 text-center text-sm text-muted-foreground",
				children: t("dash.empty")
			}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
				className: "space-y-3",
				children: resGrid.slice.map((r) => /* @__PURE__ */ jsxs("div", {
					"data-testid": `reservation-${r.id}`,
					className: "rounded-xl border border-border p-4 transition-colors hover:bg-muted/50",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("p", {
									className: "text-sm font-semibold",
									children: [
										formatDate$1(r.date, lang),
										" · ",
										r.time
									]
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: [
										r.petName,
										" (",
										tOr(`animal.${r.animalType}`, r.animalType),
										") — ",
										r.ownerName
									]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-xs text-muted-foreground",
									children: r.doctorName
								}),
								r.emergency && /* @__PURE__ */ jsx("span", {
									className: "mt-2 inline-block rounded-full border border-rose-500/30 bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-600",
									children: t("dash.emergency.yes")
								})
							] }), /* @__PURE__ */ jsx(StatusBadge, { status: r.status })]
						}),
						(r.diagnosis || r.treatmentNotes) && /* @__PURE__ */ jsxs("div", {
							className: "mt-2 grid gap-2 text-xs sm:grid-cols-2",
							children: [r.diagnosis && /* @__PURE__ */ jsxs("p", {
								className: "rounded-lg bg-muted/60 p-2",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "font-semibold text-foreground",
										children: [t("dash.diagnosis"), ":"]
									}),
									" ",
									r.diagnosis
								]
							}), r.treatmentNotes && /* @__PURE__ */ jsxs("p", {
								className: "rounded-lg bg-muted/60 p-2",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "font-semibold text-foreground",
										children: [t("dash.treatment"), ":"]
									}),
									" ",
									r.treatmentNotes
								]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "outline",
									"data-testid": `complete-res-${r.id}`,
									onClick: async () => {
										await setBookingStatus(r.id, "completed");
										toast.success(t("dash.toast.completed"));
									},
									children: t("dash.complete")
								}),
								/* @__PURE__ */ jsxs(Button, {
									size: "sm",
									variant: "outline",
									"data-testid": `record-visit-${r.id}`,
									onClick: () => setRecordFor(r),
									children: [
										/* @__PURE__ */ jsx(ScrollText, { className: "size-4" }),
										" ",
										t("dash.recordVisit")
									]
								}),
								/* @__PURE__ */ jsxs(Button, {
									size: "sm",
									variant: "outline",
									"data-testid": `prescription-${r.id}`,
									onClick: () => setRxFor(r),
									children: [
										/* @__PURE__ */ jsx(Stethoscope, { className: "size-4" }),
										" ",
										t("dash.writePrescription")
									]
								}),
								/* @__PURE__ */ jsxs(Button, {
									size: "sm",
									variant: "outline",
									"data-testid": `payment-${r.id}`,
									onClick: () => setReqPayFor(r),
									children: [
										/* @__PURE__ */ jsx(Banknote, { className: "size-4" }),
										" ",
										t("reservations.reqPayment")
									]
								}),
								/* @__PURE__ */ jsx(Button, {
									size: "sm",
									variant: "ghost",
									"data-testid": `cancel-res-${r.id}`,
									onClick: () => cancelReq(r.id),
									className: "text-muted-foreground hover:text-destructive",
									children: t("dash.cancelRow")
								})
							]
						})
					]
				}, r.id))
			}), /* @__PURE__ */ jsx(PaginationBar, {
				total: resGrid.total,
				page: resGrid.page,
				pageSize: resGrid.pageSize,
				pageCount: resGrid.pageCount,
				onPage: resGrid.setPage,
				onPageSize: resGrid.setPageSize
			})] }),
			recordFor && /* @__PURE__ */ jsx(ClinicalRecordDialog, {
				booking: recordFor,
				onClose: () => setRecordFor(null),
				onSaved: () => setRecordFor(null)
			}),
			rxFor && /* @__PURE__ */ jsx(PrescriptionBuilderDialog, {
				open: true,
				onClose: () => setRxFor(null),
				onSaved: () => setRxFor(null),
				preset: {
					...rxFor.petId ? { petId: rxFor.petId } : {},
					doctorId: rxFor.doctorId,
					bookingId: rxFor.id,
					...rxFor.diagnosis ? { diagnosis: rxFor.diagnosis } : {}
				}
			}),
			reqPayFor && /* @__PURE__ */ jsx(RequestPaymentDialog, {
				booking: reqPayFor,
				onClose: () => setReqPayFor(null)
			})
		]
	});
}
function ClinicalRecordDialog({ booking, onClose, onSaved }) {
	const { t } = useI18n();
	const [diagnosis, setDiagnosis] = useState(booking.diagnosis ?? "");
	const [treatmentNotes, setTreatmentNotes] = useState(booking.treatmentNotes ?? "");
	const [followUpDate, setFollowUpDate] = useState((booking.followUpDate ?? "").slice(0, 10));
	const [busy, setBusy] = useState(false);
	const save = async () => {
		if (busy) return;
		setBusy(true);
		try {
			await saveBookingClinical(booking.id, {
				diagnosis: diagnosis.trim(),
				treatmentNotes: treatmentNotes.trim(),
				followUpDate
			});
			toast.success(t("dash.visitSaved"));
			refreshClinicData();
			onSaved();
		} catch {
			toast.error(t("dash.visitSaveError"));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "sm:max-w-lg",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsx(DialogTitle, { children: t("dash.visitRecord", { name: booking.petName }) }), /* @__PURE__ */ jsxs(DialogDescription, { children: [
					booking.ownerName,
					" · ",
					booking.doctorName,
					" · ",
					booking.date,
					" ",
					booking.time
				] })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ jsx(Label, {
								className: "text-xs font-medium text-muted-foreground",
								children: t("dash.diagnosis")
							}), /* @__PURE__ */ jsx(Textarea, {
								rows: 2,
								value: diagnosis,
								onChange: (e) => setDiagnosis(e.target.value),
								placeholder: t("dash.diagnosisPlaceholder")
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ jsx(Label, {
								className: "text-xs font-medium text-muted-foreground",
								children: t("dash.treatmentNotes")
							}), /* @__PURE__ */ jsx(Textarea, {
								rows: 3,
								value: treatmentNotes,
								onChange: (e) => setTreatmentNotes(e.target.value),
								placeholder: t("dash.treatmentPlaceholder")
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ jsx(Label, {
								className: "text-xs font-medium text-muted-foreground",
								children: t("dash.followUp")
							}), /* @__PURE__ */ jsx(Input, {
								type: "date",
								value: followUpDate,
								onChange: (e) => setFollowUpDate(e.target.value)
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					onClick: onClose,
					children: t("dash.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: save,
					disabled: busy,
					children: busy ? t("dash.saving") : t("dash.saveVisit")
				})] })
			]
		})
	});
}
function RequestPaymentDialog({ booking, onClose }) {
	const { t } = useI18n();
	const { services, settings } = useClinicStore();
	const [items, setItems] = useState([]);
	const [customLabel, setCustomLabel] = useState("");
	const [customAmount, setCustomAmount] = useState("");
	const [busy, setBusy] = useState(false);
	const pricedServices = services.filter((s) => (s.price ?? 0) > 0);
	const total = items.reduce((sum, it) => sum + it.amount, 0);
	const toggleService = (svc) => {
		setItems((prev) => {
			if (prev.find((it) => it.id === svc.slug)) return prev.filter((it) => it.id !== svc.slug);
			return [...prev, {
				id: svc.slug,
				label: svc.title,
				amount: svc.price,
				kind: "service"
			}];
		});
	};
	const addCustom = () => {
		const value = Number.parseFloat(customAmount);
		if (!customLabel.trim() || !Number.isFinite(value) || value <= 0) {
			toast.error(t("reservations.noItems"));
			return;
		}
		setItems((prev) => [...prev, {
			id: `custom-${Date.now()}`,
			label: customLabel.trim(),
			amount: value,
			kind: "other"
		}]);
		setCustomLabel("");
		setCustomAmount("");
	};
	const setAmount = (id, value) => {
		const num = Number.parseFloat(value);
		const amount = Number.isFinite(num) && num >= 0 ? num : 0;
		setItems((prev) => prev.map((it) => it.id === id ? {
			...it,
			amount
		} : it));
	};
	const send = async () => {
		if (busy) return;
		if (items.length === 0) {
			toast.error(t("reservations.noItems"));
			return;
		}
		setBusy(true);
		try {
			await createPaymentRequest({
				title: `${t("payments.kind.visit")} — ${booking.petName}`,
				bookingId: booking.id,
				kind: "visit",
				amount: total,
				method: "cash",
				status: "unpaid",
				date: clinicTodayISO(),
				items: items.map((it) => ({
					label: it.label,
					amount: it.amount,
					kind: it.kind,
					referenceId: it.kind === "service" ? it.id : void 0
				}))
			});
			toast.success(t("reservations.requestSent"));
			refreshClinicData();
			onClose();
		} catch {
			toast.error(t("dash.toast.error"));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ jsx(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ jsxs(DialogContent, {
			className: "sm:max-w-xl",
			children: [
				/* @__PURE__ */ jsxs(DialogHeader, { children: [/* @__PURE__ */ jsxs(DialogTitle, { children: [
					t("reservations.reqPayment"),
					" — ",
					booking.petName
				] }), /* @__PURE__ */ jsxs(DialogDescription, { children: [
					booking.ownerName,
					" · ",
					booking.doctorName,
					" · ",
					formatDate$1(booking.date, "en"),
					" ",
					booking.time
				] })] }),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-4",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "text-xs text-muted-foreground",
							children: t("reservations.requestPaymentDesc")
						}),
						pricedServices.length > 0 && /* @__PURE__ */ jsxs("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-xs font-semibold text-muted-foreground",
								children: t("dash.form.service.title")
							}), pricedServices.map((s) => {
								const active = items.some((it) => it.id === s.slug);
								return /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => toggleService(s),
									className: cn("flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-colors", active ? "border-primary bg-primary/10 font-medium" : "border-border hover:bg-muted/60"),
									children: [/* @__PURE__ */ jsx("span", { children: s.title }), /* @__PURE__ */ jsx("span", {
										className: "text-xs font-bold text-muted-foreground",
										children: formatMoney(s.price, settings.currency)
									})]
								}, s.slug);
							})]
						}),
						items.length > 0 && /* @__PURE__ */ jsxs("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 text-xs font-semibold text-muted-foreground",
								children: [
									/* @__PURE__ */ jsx("span", { children: t("reservations.serviceCol") }),
									/* @__PURE__ */ jsx("span", {
										className: "w-20 text-end sm:w-28",
										children: t("reservations.amountCol")
									}),
									/* @__PURE__ */ jsx("span", { className: "w-8" })
								]
							}), items.map((it) => /* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "min-w-0 truncate text-sm",
										children: it.label
									}),
									/* @__PURE__ */ jsx(Input, {
										type: "number",
										min: "0",
										step: "0.01",
										value: String(it.amount),
										onChange: (e) => setAmount(it.id, e.target.value),
										className: "h-8 w-20 text-end sm:w-28"
									}),
									/* @__PURE__ */ jsx(Button, {
										size: "icon",
										variant: "ghost",
										className: "size-8",
										onClick: () => setItems((prev) => prev.filter((x) => x.id !== it.id)),
										children: /* @__PURE__ */ jsx(Trash2, { className: "size-4" })
									})
								]
							}, it.id))]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-1.5 rounded-lg bg-muted/40 p-3",
							children: [/* @__PURE__ */ jsx("p", {
								className: "text-xs font-semibold text-muted-foreground",
								children: t("reservations.customService")
							}), /* @__PURE__ */ jsxs("div", {
								className: "grid gap-2 sm:grid-cols-[1fr_auto_auto]",
								children: [
									/* @__PURE__ */ jsx(Input, {
										placeholder: t("reservations.customLabel"),
										value: customLabel,
										onChange: (e) => setCustomLabel(e.target.value)
									}),
									/* @__PURE__ */ jsx(Input, {
										type: "number",
										min: "0",
										step: "0.01",
										placeholder: t("reservations.customAmount"),
										value: customAmount,
										onChange: (e) => setCustomAmount(e.target.value),
										className: "w-28"
									}),
									/* @__PURE__ */ jsx(Button, {
										variant: "outline",
										size: "sm",
										onClick: addCustom,
										children: t("reservations.addLine")
									})
								]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between border-t pt-3",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-sm font-semibold",
								children: t("reservations.total")
							}), /* @__PURE__ */ jsx("span", {
								className: "text-lg font-bold",
								children: formatMoney(total, settings.currency)
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs(DialogFooter, { children: [/* @__PURE__ */ jsx(Button, {
					variant: "ghost",
					onClick: onClose,
					children: t("dash.cancel")
				}), /* @__PURE__ */ jsx(Button, {
					onClick: send,
					disabled: busy,
					children: busy ? t("dash.saving") : t("reservations.sendToCashier")
				})] })
			]
		})
	});
}
function DashboardPage() {
	const { t } = useI18n();
	const store = useClinicStore();
	const [authed, setAuthed] = useState(false);
	const [role, setRole] = useState("staff");
	const search = Route.useSearch();
	const navigate = useNavigate();
	const allowedTabs = useMemo(() => allowedTabsForRole(store.settings?.rolePermissions, role), [role, store.settings?.rolePermissions]);
	const requestedTab = search.tab;
	const tab = requestedTab && allowedTabs.includes(requestedTab) ? requestedTab : ALL_NAV_ITEMS.find((i) => allowedTabs.includes(i.id))?.id ?? "overview";
	const canAccess = (tabId) => allowedTabs.includes(tabId);
	const selectTab = useCallback((tabId, recordId) => {
		if (!allowedTabsForRole(store.settings?.rolePermissions, role).includes(tabId)) return;
		navigate({
			to: "/dashboard",
			search: {
				tab: tabId,
				...recordId === void 0 ? {} : { record: String(recordId) }
			}
		});
	}, [
		navigate,
		role,
		store.settings?.rolePermissions
	]);
	const orderCount = store.orders.filter((o) => !o.archived).length;
	const pendingRequestCount = store.requests.filter((r) => !r.archived && r.status === "pending").length;
	useEffect(() => {
		if (isAuthed()) {
			setAuthed(true);
			setRole(currentRole());
		}
	}, []);
	useEffect(() => {
		if (!authed || search.tab === tab) return;
		navigate({
			to: "/dashboard",
			search: { tab },
			replace: true
		});
	}, [
		authed,
		navigate,
		search.tab,
		tab
	]);
	useEffect(() => {
		const handler = (event) => {
			const detail = event.detail;
			if (!detail?.tabId) return;
			selectTab(detail.tabId, detail.recordId);
		};
		window.addEventListener(DASHBOARD_NAVIGATE_EVENT, handler);
		return () => window.removeEventListener(DASHBOARD_NAVIGATE_EVENT, handler);
	}, [selectTab]);
	useNotificationSound({
		enabled: authed,
		interval: 3e4,
		getCount: () => orderCount + pendingRequestCount,
		onNewItems: () => {
			toast.info(t("dash.notificationNew"));
		}
	});
	if (!authed) return /* @__PURE__ */ jsx(StaffAuthGate, { onUnlocked: (r) => {
		setAuthed(true);
		setRole(r);
	} });
	return /* @__PURE__ */ jsxs(DashboardLayout, {
		activeTab: tab,
		onTabChange: selectTab,
		canAccess,
		children: [
			/* @__PURE__ */ jsx(ShiftBanner, {}),
			tab === "overview" && /* @__PURE__ */ jsx(OverviewTab, {}),
			tab === "requests" && /* @__PURE__ */ jsx(RequestsTab, {}),
			tab === "reservations" && /* @__PURE__ */ jsx(ReservationsTab, {}),
			tab === "staff" && /* @__PURE__ */ jsx(StaffPanel, {}),
			tab === "payroll" && /* @__PURE__ */ jsx(PayrollPanel, {}),
			tab === "finance" && /* @__PURE__ */ jsx(PaymentsPanel, {}),
			tab === "payment-verification" && /* @__PURE__ */ jsx(PaymentVerificationPanel, {
				focusOrderId: search.record,
				onClearFocus: () => navigate({
					to: "/dashboard",
					search: { tab: "payment-verification" }
				})
			}),
			tab === "clients" && /* @__PURE__ */ jsx(ClientsPanel, {}),
			tab === "doctors" && /* @__PURE__ */ jsx(DoctorsPanel, {}),
			tab === "services" && /* @__PURE__ */ jsx(ServicesPanel, {}),
			tab === "prescriptions" && /* @__PURE__ */ jsx(PrescriptionsPanel, {
				...search.record ? { focusPrescriptionId: search.record } : {},
				onClearFocus: () => {
					navigate({
						to: "/dashboard",
						search: { tab: "prescriptions" }
					});
				}
			}),
			tab === "products" && /* @__PURE__ */ jsx(ProductsPanel, {}),
			tab === "orders" && /* @__PURE__ */ jsx(OrdersPanel, {}),
			tab === "reviews" && /* @__PURE__ */ jsx(ReviewsPanel, {}),
			tab === "workdays" && /* @__PURE__ */ jsx(WorkdaysPanel, {}),
			tab === "archive" && /* @__PURE__ */ jsx(ArchivePanel, {}),
			tab === "logs" && /* @__PURE__ */ jsx(LogsPanel, {}),
			tab === "settings" && /* @__PURE__ */ jsx(SettingsPanel, {})
		]
	});
}
export { DashboardPage as component };
