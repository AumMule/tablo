"use client"

import { useState, useEffect } from "react"
import Sidebar from "@/components/sidebar"
import Header from "@/components/header"
import DataTableContainer from "@/components/data-table-container"
import Dashboard from "@/components/dashboard"
import Settings from "@/components/settings"
import ThemeProvider from "@/components/theme-provider"

export default function Home() {
  const [isDark, setIsDark] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState<"dashboard" | "data-table" | "settings">("data-table")

  useEffect(() => {
    const saved = localStorage.getItem("theme")
    if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    if (isDark) {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    } else {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    }
  }

  return (
    <ThemeProvider>
      <div className="flex h-screen bg-background">
        <div
          className={`fixed lg:relative left-0 top-0 h-full z-40 transition-transform ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <Sidebar onClose={() => setSidebarOpen(false)} onPageChange={setCurrentPage} currentPage={currentPage} />
        </div>
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
            sidebarOpen={sidebarOpen}
          />
          {currentPage === "dashboard" && <Dashboard />}
          {currentPage === "data-table" && <DataTableContainer />}
          {currentPage === "settings" && <Settings />}
        </div>
      </div>
    </ThemeProvider>
  )
}
