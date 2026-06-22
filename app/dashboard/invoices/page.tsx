"use client";

import { useState } from "react";
import {
  invoices,
  formatCurrency,
  statusColors,
  type Invoice,
} from "@/lib/dashboard-data";
import { Search, FileText, Plus } from "lucide-react";
import Link from "next/link";

export default function InvoicesPage() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<"all" | "invoice" | "quote">("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const filtered = invoices.filter((inv) => {
    const matchesSearch =
      inv.number.toLowerCase().includes(search.toLowerCase()) ||
      inv.clientName.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || inv.type === filterType;
    const matchesStatus = filterStatus === "all" || inv.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const statuses = Array.from(new Set(invoices.map((i) => i.status)));

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search invoices or clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          />
        </div>
        <Link
          href="/dashboard/invoices/create"
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:bg-accent-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Invoice / Quote
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { setFilterType("all"); setFilterStatus("all"); }}
          className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
            filterType === "all" && filterStatus === "all"
              ? "bg-accent text-white border-accent"
              : "bg-white text-muted border-border hover:border-accent"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilterType("invoice")}
          className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
            filterType === "invoice" && filterStatus === "all"
              ? "bg-accent text-white border-accent"
              : "bg-white text-muted border-border hover:border-accent"
          }`}
        >
          Invoices
        </button>
        <button
          onClick={() => setFilterType("quote")}
          className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
            filterType === "quote" && filterStatus === "all"
              ? "bg-accent text-white border-accent"
              : "bg-white text-muted border-border hover:border-accent"
          }`}
        >
          Quotes
        </button>
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => { setFilterStatus(s); setFilterType("all"); }}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border capitalize transition-colors ${
              filterStatus === s && filterType === "all"
                ? "bg-accent text-white border-accent"
                : "bg-white text-muted border-border hover:border-accent"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-cream/50">
                <th className="text-left px-5 py-3 font-medium text-muted">Number</th>
                <th className="text-left px-5 py-3 font-medium text-muted">Client</th>
                <th className="text-left px-5 py-3 font-medium text-muted">Type</th>
                <th className="text-left px-5 py-3 font-medium text-muted">Amount</th>
                <th className="text-left px-5 py-3 font-medium text-muted">Status</th>
                <th className="text-left px-5 py-3 font-medium text-muted">Due Date</th>
                <th className="text-right px-5 py-3 font-medium text-muted">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((inv) => (
                <tr key={inv.id} className="hover:bg-cream/30 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-foreground">{inv.number}</td>
                  <td className="px-5 py-3.5 text-muted">{inv.clientName}</td>
                  <td className="px-5 py-3.5 capitalize text-muted">{inv.type}</td>
                  <td className="px-5 py-3.5 font-semibold text-foreground">
                    {formatCurrency(inv.amount)}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded-full capitalize ${statusColors[inv.status]}`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-muted">{inv.dueDate}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => setSelectedInvoice(inv)}
                      className="text-accent hover:text-accent-dark text-xs font-medium"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-muted">
                    <FileText className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p>No invoices or quotes found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedInvoice && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setSelectedInvoice(null)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto">
              <div className="px-6 py-5 border-b border-border flex items-center justify-between">
                <h2 className="font-semibold text-foreground">{selectedInvoice.number}</h2>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="text-muted hover:text-foreground text-sm"
                >
                  Close
                </button>
              </div>
              <div className="px-6 py-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted mb-1">Client</p>
                    <p className="text-sm font-medium text-foreground">{selectedInvoice.clientName}</p>
                    <p className="text-xs text-muted">{selectedInvoice.clientEmail}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted mb-1">Status</p>
                    <span
                      className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded-full capitalize ${statusColors[selectedInvoice.status]}`}
                    >
                      {selectedInvoice.status}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted mb-1">Issue Date</p>
                    <p className="text-sm text-foreground">{selectedInvoice.issueDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-1">Due Date</p>
                    <p className="text-sm text-foreground">{selectedInvoice.dueDate}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-muted mb-2">Line Items</p>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 font-medium text-muted">Description</th>
                        <th className="text-right py-2 font-medium text-muted">Qty</th>
                        <th className="text-right py-2 font-medium text-muted">Price</th>
                        <th className="text-right py-2 font-medium text-muted">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInvoice.items.map((item, i) => (
                        <tr key={i} className="border-b border-border/50">
                          <td className="py-2 text-foreground">{item.description}</td>
                          <td className="py-2 text-right text-muted">{item.quantity}</td>
                          <td className="py-2 text-right text-muted">{formatCurrency(item.unitPrice)}</td>
                          <td className="py-2 text-right font-medium text-foreground">
                            {formatCurrency(item.quantity * item.unitPrice)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colSpan={3} className="py-2 text-right font-semibold text-foreground">
                          Total
                        </td>
                        <td className="py-2 text-right font-bold text-foreground">
                          {formatCurrency(selectedInvoice.amount)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
