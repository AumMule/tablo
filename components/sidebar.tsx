"use client"

import { LayoutDashboard, Table2, Settings } from "lucide-react"

interface SidebarProps {
  onClose?: () => void
  onPageChange?: (page: "dashboard" | "data-table" | "settings") => void
  currentPage?: "dashboard" | "data-table" | "settings"
}

export default function Sidebar({ onClose, onPageChange, currentPage }: SidebarProps) {
  return (
    <div className="w-20 bg-card border-r border-border flex flex-col items-center py-6 space-y-6 h-full">
      <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
        <span className="text-primary-foreground font-bold text-sm">DT</span>
      </div>

      <nav className="flex flex-col space-y-4">
        <button
          onClick={() => {
            onPageChange?.("dashboard")
            onClose?.()
          }}
          className={`p-3 rounded-lg transition-colors ${
            currentPage === "dashboard" ? "bg-accent text-accent-foreground" : "hover:bg-accent text-primary"
          }`}
          title="Dashboard"
        >
          <LayoutDashboard size={24} />
        </button>
        <button
          onClick={() => {
            onPageChange?.("data-table")
            onClose?.()
          }}
          className={`p-3 rounded-lg transition-colors ${
            currentPage === "data-table" ? "bg-accent text-accent-foreground" : "hover:bg-accent text-foreground"
          }`}
          title="Data Table"
        >
          <Table2 size={24} />
        </button>
        <button
          onClick={() => {
            onPageChange?.("settings")
            onClose?.()
          }}
          className={`p-3 rounded-lg transition-colors ${
            currentPage === "settings" ? "bg-accent text-accent-foreground" : "hover:bg-accent text-foreground"
          }`}
          title="Settings"
        >
          <Settings size={24} />
        </button>
      </nav>

      <div className="mt-auto p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer text-foreground">
        <span className="text-lg">?</span>
      </div>
    </div>
  )
}
