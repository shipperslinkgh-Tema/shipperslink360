import logo from "@/assets/logo.png";

export const EXPENSE_CATEGORIES = [
  { value: "shipping_line", label: "Shipping Line Charges" },
  { value: "customs_duty", label: "Customs / Duty Payment" },
  { value: "port_gpha", label: "Port & GPHA Charges" },
  { value: "office", label: "Office Expenses" },
  { value: "transport", label: "Transport / Haulage" },
  { value: "other", label: "Other (specify below)" },
] as const;

export const PAYMENT_METHODS = [
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "mobile_money", label: "Mobile Money" },
  { value: "cash", label: "Cash" },
  { value: "bank_cheque", label: "Bank Cheque" },
] as const;

export interface ExpenseItem { description: string; ref: string; amount: number }

export const itemsTotal = (items: ExpenseItem[]) =>
  Math.round(items.reduce((s, i) => s + Number(i.amount || 0), 0) * 100) / 100;

const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
const under1000 = (n: number): string => {
  const h = Math.floor(n / 100), r = n % 100;
  const rest = r < 20 ? ONES[r] : `${TENS[Math.floor(r / 10)]}${r % 10 ? "-" + ONES[r % 10] : ""}`;
  return [h ? `${ONES[h]} Hundred` : "", rest].filter(Boolean).join(" and ");
};
/** Converts a GHS amount to words, e.g. 10471.87 -> "Ten Thousand Four Hundred and Seventy-One Cedis, Eighty-Seven Pesewas". */
export function amountInWords(amount: number): string {
  const cedis = Math.floor(amount), pes = Math.round((amount - cedis) * 100);
  if (!cedis && !pes) return "";
  const units = ["", " Thousand", " Million", " Billion"];
  const parts: string[] = [];
  let n = cedis, i = 0;
  while (n > 0) { const c = n % 1000; if (c) parts.unshift(under1000(c) + units[i]); n = Math.floor(n / 1000); i++; }
  const c = parts.length ? `${parts.join(" ")} Cedi${cedis === 1 ? "" : "s"}` : "";
  return [c, pes ? `${under1000(pes)} Pesewa${pes === 1 ? "" : "s"}` : ""].filter(Boolean).join(", ") + " Only";
}

const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const money = (n: number) => (n ? n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "");

/** Opens a print-ready SLAC expense voucher on A5 paper (148 x 210 mm), matching the company hard copy. */
export function printExpenseVoucher(v: any, names: { preparedBy?: string; checkedBy?: string } = {}) {
  const items: ExpenseItem[] = v.items ?? [];
  const rows = [...items, ...Array(Math.max(0, 6 - items.length)).fill(null)];
  const box = (on: boolean, label: string) => `<span class="cb"><i>${on ? "✓" : ""}</i>${label}</span>`;
  const html = `<!doctype html><html><head><title>${esc(v.voucher_no ?? "Expense Voucher")}</title><style>
@page{size:148mm 210mm;margin:6mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Arial,sans-serif;font-size:9.75px;color:#111;margin:0}
.top{background:#1f2f6b;color:#fff;padding:7.5px 10.5px;display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #c9a24a;gap:9px}
.top .l{display:flex;gap:7.5px;align-items:center;min-width:0}
.top img{height:33px;flex:0 0 auto;background:#fff;border-radius:3px;padding:1.5px}
.top h1{margin:0;font-size:12.75px;line-height:1.15}
.top p{margin:1.5px 0 0;font-size:7.5px;line-height:1.2}
.top h2{margin:0;color:#e0b65a;font-size:16.5px;text-align:right;white-space:nowrap}
.top small{display:block;text-align:right;font-size:6.75px}
.sec{padding:4.5px 10.5px;border-bottom:1.5px solid #ddd}
.row{display:flex;gap:12px;align-items:flex-end}
.f{display:flex;gap:4.5px;flex:1;min-width:0}
.f b{white-space:nowrap;color:#1f2f6b}
.f span{flex:1;border-bottom:1.5px solid #555;min-height:12px;overflow:hidden}
.cb{display:inline-flex;align-items:center;gap:3px;margin-right:7.5px;white-space:nowrap}
.cb i{width:10.5px;height:10.5px;flex:0 0 auto;border:1.5px solid #333;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-size:9px;line-height:1}
.cats{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5px 9px;margin-top:3px}
table{width:100%;border-collapse:collapse}
th{background:#1f2f6b;color:#fff;padding:3px 4.5px;font-size:9px;text-align:left}
td{border-bottom:1.5px solid #ddd;padding:1.5px 4.5px;height:16.5px;font-size:9.75px}
td.n{text-align:right}
.tot{display:flex;background:#1f2f6b;color:#fff;font-weight:bold}
.tot div{padding:4.5px 10.5px;flex:1;font-size:10.5px}
.tot .a{background:#c9a24a;color:#111;flex:0 0 120px;text-align:right}
.sig{display:grid;grid-template-columns:repeat(4,1fr);gap:7.5px;padding:32px 10.5px 4.5px}
.sig div{border-top:1.5px solid #333;text-align:center;padding-top:3px;font-weight:bold;color:#1f2f6b;font-size:9px}
.sig small{display:block;font-weight:normal;color:#555;font-size:6.75px;line-height:1.2}
.sig em{display:block;font-style:normal;color:#111;font-weight:normal;margin-top:-18px;margin-bottom:9px;min-height:7.5px}
.foot{background:#1f2f6b;color:#fff;font-size:6.75px;text-align:center;padding:3px 6px;line-height:1.3}
</style></head><body>
<div class="top"><div class="l"><img src="${logo}"/><div><h1>SHIPPERS LINK AGENCIES CO., LTD</h1><p>Consolidation | Clearing | Forwarding | Warehousing | Trucking</p><p>Tema Port, Ghana &nbsp; Tel: 0209116560 | 0245525968</p></div></div>
<div>${v.voucher_type === "petty_cash" ? "<h2>PETTY CASH VOUCHER</h2><small>Petty Cash Disbursement</small>" : "<h2>EXPENSE VOUCHER</h2><small>Operational &amp; Office Expense Disbursement</small>"}</div></div>
<div class="sec row"><div class="f"><b>Voucher No:</b><span>${esc(v.voucher_no)}</span></div><div class="f"><b>Date:</b><span>${esc(v.voucher_date)}</span></div></div>
<div class="sec row"><div class="f"><b>File / Job Ref:</b><span>${esc(v.job_ref)}</span></div></div>
<div class="sec"><div class="row"><div class="f"><b>Paid To:</b><span>${esc(v.paid_to)}</span></div></div>
<div class="row" style="margin-top:2px"><b style="color:#1f2f6b">Payment:</b>&nbsp;${PAYMENT_METHODS.map((p) => box(v.payment_method === p.value, p.label)).join("")}</div>
<div class="row" style="margin-top:2px"><div class="f"><b>Account / Mobile Money No:</b><span>${esc(v.account_no)}</span></div></div></div>
<div class="sec"><b style="color:#1f2f6b">Expense Category:</b><div class="cats">${EXPENSE_CATEGORIES.map((c) => box(v.category === c.value, c.label + (c.value === "other" && v.category_other ? `: ${esc(v.category_other)}` : ""))).join("")}</div>
<div class="f" style="margin-top:2px"><b>Description / Particulars:</b><span>${esc(v.description)}</span></div></div>
<table><thead><tr><th>Item Description</th><th style="width:30%">Invoice / Ref No.</th><th style="width:20%">Amount (GHS)</th></tr></thead><tbody>
${rows.map((r) => `<tr><td>${esc(r?.description)}</td><td>${esc(r?.ref)}</td><td class="n">${r ? money(Number(r.amount)) : ""}</td></tr>`).join("")}</tbody></table>
<div class="tot"><div>TOTAL AMOUNT (GHS)</div><div class="a">${money(Number(v.total_amount))}</div></div>
<div class="sec f"><b>Total in Words (GHS):</b><span>${esc(amountInWords(Number(v.total_amount || 0)))}</span></div>
<div class="sec" style="font-weight:bold;color:#1f2f6b">AUTHORISATION &amp; ACKNOWLEDGEMENT</div>
<div class="sig"><div><em>${esc(names.preparedBy)}</em>Prepared By<small>Name &amp; Signature / Date</small></div><div><em>${esc(names.checkedBy)}</em>Checked By<small>Accounts / Name &amp; Signature</small></div><div><em></em>Approved By<small>Director of Operations / Date</small></div><div><em></em>Received / Paid By<small>Name &amp; Signature / Date</small></div></div>
<div class="foot">SLAC | Tema Port, Ghana | 0209116560 | 0245525968 | All expenses must be supported by valid receipts/invoices. Voucher must be signed before payment.</div>
<script>window.onload=()=>setTimeout(()=>window.print(),300)</script></body></html>`;
  const w = window.open("", "_blank");
  if (!w) return false;
  w.document.write(html); w.document.close();
  return true;
}
