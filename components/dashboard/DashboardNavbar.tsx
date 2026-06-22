"use client";

import { Menu, Bell, Search } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  onMenuClick: () => void;
  title: string;
}

export default function DashboardNavbar({ onMenuClick, title }: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 border-b border-border bg-white flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-foreground/60 hover:text-foreground rounded-lg hover:bg-accent-light/50"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
      </div>

      <div className="hidden sm:flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="w-56 lg:w-72 pl-9 pr-4 py-2 text-sm border border-border rounded-lg bg-cream/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-foreground/60 hover:text-foreground rounded-lg hover:bg-accent-light/50 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
          </button>

          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-lg border border-border py-2 z-20">
                <p className="px-4 py-2 text-sm font-medium text-foreground">Notifications</p>
                <div className="px-4 py-3 text-sm text-muted border-t border-border">
                  <p>Invoice INV-2026-003 is overdue</p>
                  <p className="text-xs text-accent mt-1">2 days ago</p>
                </div>
                <div className="px-4 py-3 text-sm text-muted border-t border-border">
                  <p>Quote QTE-2026-001 was accepted</p>
                  <p className="text-xs text-accent mt-1">5 days ago</p>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white text-sm font-semibold">
          HP
        </div>
      </div>
    </header>
  );
}
