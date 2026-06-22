"use client";

import { invoices, dashboardProjects, formatCurrency } from "@/lib/dashboard-data";
import { FileText, DollarSign, TrendingUp, FolderKanban } from "lucide-react";

export default function DashboardOverview() {
  const totalInvoiced = invoices
    .filter((i) => i.type === "invoice")
    .reduce((sum, i) => sum + i.amount, 0);
  const totalQuoted = invoices
    .filter((i) => i.type === "quote")
    .reduce((sum, i) => sum + i.amount, 0);
  const pendingInvoices = invoices.filter(
    (i) => i.type === "invoice" && (i.status === "sent" || i.status === "overdue")
  ).length;
  const activeProjects = dashboardProjects.filter(
    (p) => p.status === "in-progress"
  ).length;

  const stats = [
    {
      label: "Total Invoiced",
      value: formatCurrency(totalInvoiced),
      icon: DollarSign,
      color: "text-green-600 bg-green-100",
    },
    {
      label: "Total Quoted",
      value: formatCurrency(totalQuoted),
      icon: FileText,
      color: "text-blue-600 bg-blue-100",
    },
    {
      label: "Pending Invoices",
      value: pendingInvoices,
      icon: TrendingUp,
      color: "text-amber-600 bg-amber-100",
    },
    {
      label: "Active Projects",
      value: activeProjects,
      icon: FolderKanban,
      color: "text-purple-600 bg-purple-100",
    },
  ];

  const recentInvoices = invoices.slice(0, 4);
  const recentProjects = dashboardProjects.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-xl border border-border p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-muted">{stat.label}</span>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-border">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-foreground">Recent Invoices / Quotes</h2>
            <span className="text-xs text-muted">{recentInvoices.length} items</span>
          </div>
          <div className="divide-y divide-border">
            {recentInvoices.map((inv) => (
              <div key={inv.id} className="px-5 py-3.5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{inv.number}</p>
                  <p className="text-xs text-muted mt-0.5">{inv.clientName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">
                    {formatCurrency(inv.amount)}
                  </p>
                  <span
                    className={`inline-block mt-1 text-[11px] font-medium px-2 py-0.5 rounded-full capitalize ${
                      inv.status === "paid" || inv.status === "accepted"
                        ? "bg-green-100 text-green-700"
                        : inv.status === "overdue" || inv.status === "declined"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {inv.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-foreground">Active Projects</h2>
            <span className="text-xs text-muted">{recentProjects.length} items</span>
          </div>
          <div className="divide-y divide-border">
            {recentProjects.map((project) => (
              <div key={project.id} className="px-5 py-3.5">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-foreground">{project.title}</p>
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded-full capitalize ${
                      project.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : project.status === "in-progress"
                          ? "bg-blue-100 text-blue-700"
                          : project.status === "on-hold"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="text-xs text-muted">
                  {project.category} &middot; {project.location}
                </p>
                <p className="text-xs text-muted mt-1">
                  Budget: {formatCurrency(project.budget)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
