"use client"

import { Moon, Sun, Menu, X } from "lucide-react"

interface HeaderProps {
  isDark: boolean
  onToggleTheme: () => void
  onSidebarToggle: () => void
  sidebarOpen: boolean
}

export default function Header({ isDark, onToggleTheme, onSidebarToggle, sidebarOpen }: HeaderProps) {
  return (
    <div className="bg-card border-b border-border px-4 md:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onSidebarToggle}
          className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors text-foreground"
          title="Toggle sidebar"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-foreground">Data Table Manager</h1>
          <p className="text-xs md:text-sm text-muted-foreground hidden md:block">
            Manage and analyze your data efficiently
          </p>
        </div>
      </div>

      <button
        onClick={onToggleTheme}
        className="p-2 rounded-lg hover:bg-accent transition-colors text-foreground"
        title="Toggle theme"
      >
        {isDark ? <Sun size={24} /> : <Moon size={24} />}
      </button>
    </div>
  )
}
