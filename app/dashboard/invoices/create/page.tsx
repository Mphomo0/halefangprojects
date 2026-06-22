"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Send } from "lucide-react";
import { generateId, type InvoiceItem } from "@/lib/dashboard-data";

export default function CreateInvoicePage() {
  const router = useRouter();
  const [type, setType] = useState<"invoice" | "quote">("invoice");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: "", quantity: 1, unitPrice: 0 },
  ]);

  const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

  const addItem = () => {
    setItems([...items, { description: "", quantity: 1, unitPrice: 0 }]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const updateItem = (
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => {
    const updated = items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    setItems(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newInvoice = {
      id: generateId(type === "invoice" ? "inv" : "qte"),
      number: `${type === "invoice" ? "INV" : "QTE"}-2026-${String(Date.now()).slice(-3)}`,
      clientName,
      clientEmail,
      type,
      amount: total,
      status: "draft" as const,
      issueDate: new Date().toISOString().split("T")[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      items,
    };

    console.log("Created:", newInvoice);
    alert(`${type === "invoice" ? "Invoice" : "Quote"} created successfully!`);
    router.push("/dashboard/invoices");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-border p-6 space-y-5">
        <h2 className="font-semibold text-foreground">Document Details</h2>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setType("invoice")}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
              type === "invoice"
                ? "bg-accent text-white border-accent"
                : "bg-white text-muted border-border hover:border-accent"
            }`}
          >
            Invoice
          </button>
          <button
            type="button"
            onClick={() => setType("quote")}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
              type === "quote"
                ? "bg-accent text-white border-accent"
                : "bg-white text-muted border-border hover:border-accent"
            }`}
          >
            Quote
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Client Name
            </label>
            <input
              type="text"
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
              placeholder="e.g. John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Client Email
            </label>
            <input
              type="email"
              required
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
              placeholder="e.g. john@email.com"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Line Items</h2>
          <button
            type="button"
            onClick={addItem}
            className="flex items-center gap-1.5 text-sm text-accent hover:text-accent-dark font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        </div>

        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 pb-3 border-b border-border last:border-0"
            >
              <div className="flex-1">
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateItem(index, "description", e.target.value)}
                  placeholder="Description"
                  required
                  className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent mb-2"
                />
                <div className="flex gap-3">
                  <div className="w-20">
                    <label className="block text-xs text-muted mb-1">Qty</label>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(index, "quantity", Number(e.target.value))
                      }
                      className="w-full px-2 py-1.5 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs text-muted mb-1">Unit Price (ZAR)</label>
                    <input
                      type="number"
                      min="0"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateItem(index, "unitPrice", Number(e.target.value))
                      }
                      className="w-full px-2 py-1.5 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    />
                  </div>
                  <div className="w-24 pt-5 text-right">
                    <p className="text-sm font-medium text-foreground">
                      R{(item.quantity * item.unitPrice).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeItem(index)}
                className="pt-5 text-muted hover:text-red-500 transition-colors"
                aria-label="Remove item"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <div className="text-right">
            <span className="text-sm text-muted">Total</span>
            <p className="text-xl font-bold text-foreground">
              R{total.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-5 py-2.5 text-sm font-medium text-muted hover:text-foreground border border-border rounded-lg hover:bg-cream transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-dark transition-colors"
        >
          <Send className="w-4 h-4" />
          Save as Draft
        </button>
      </div>
    </form>
  );
}
