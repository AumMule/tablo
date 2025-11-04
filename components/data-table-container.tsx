"use client"

import type React from "react"

import { useState, useMemo, useEffect } from "react"
import { Plus, Download, Upload, Search, Trash2 } from "lucide-react"
import DataTable from "./data-table"
import ManageColumnsModal from "./manage-columns-modal"
import FilterPanel from "./filter-panel"
import DataStatsPanel from "./data-stats-panel"
import { sampleData, defaultColumns, type Column } from "@/lib/data"

export default function DataTableContainer() {
  const [data, setData] = useState(sampleData)
  const [columns, setColumns] = useState<Column[]>(defaultColumns)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [showColumnModal, setShowColumnModal] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [editingRows, setEditingRows] = useState<Set<number>>(new Set())
  const [editedData, setEditedData] = useState<typeof sampleData>([])
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set())

  useEffect(() => {
    const saved = localStorage.getItem("columns")
    if (saved) {
      setColumns(JSON.parse(saved))
    }
  }, [])

  const filteredData = useMemo(() => {
    return data.filter((row) => {
      const matchesSearch =
        searchTerm === "" ||
        columns.some((col) =>
          String(row[col.key as keyof typeof row])
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
        )
      const matchesStatus = !selectedStatus || row.status === selectedStatus
      return matchesSearch && matchesStatus
    })
  }, [data, searchTerm, selectedStatus, columns])

  const handleAddRecord = () => {
    const newRecord = {
      id: Math.max(...data.map((d) => d.id), 0) + 1,
      name: "New User",
      email: "user@example.com",
      age: 25,
      role: "User",
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
    }
    setData([newRecord, ...data])
  }

  const handleDeleteRow = (id: number) => {
    if (confirm("Are you sure you want to delete this record?")) {
      setData(data.filter((row) => row.id !== id))
    }
  }

  const handleBulkDelete = () => {
    if (selectedRows.size === 0) return
    if (confirm(`Delete ${selectedRows.size} selected record(s)?`)) {
      setData(data.filter((row) => !selectedRows.has(row.id)))
      setSelectedRows(new Set())
    }
  }

  const handleColumnsChange = (newColumns: Column[]) => {
    setColumns(newColumns)
    localStorage.setItem("columns", JSON.stringify(newColumns))
    setShowColumnModal(false)
  }

  const handleExportCSV = () => {
    const headers = columns
      .filter((c) => c.visible)
      .map((c) => c.label)
      .join(",")
    const rows = filteredData.map((row) =>
      columns
        .filter((c) => c.visible)
        .map((c) => {
          const value = row[c.key as keyof typeof row]
          return typeof value === "string" && value.includes(",") ? `"${value}"` : value
        })
        .join(","),
    )

    const csv = [headers, ...rows].join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "data-export.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleImportCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const csv = e.target?.result as string
        const lines = csv.split("\n")
        const headers = lines[0].split(",").map((h) => h.trim())

        const newRows = lines
          .slice(1)
          .filter((line) => line.trim())
          .map((line, idx) => ({
            id: Math.max(...data.map((d) => d.id), 0) + idx + 1,
            name: line.split(",")[0]?.trim() || "Import",
            email: line.split(",")[1]?.trim() || "import@example.com",
            age: Number.parseInt(line.split(",")[2]?.trim() || "0") || 25,
            role: line.split(",")[3]?.trim() || "User",
            status: "Active",
            joinDate: new Date().toISOString().split("T")[0],
          }))

        setData([...newRows, ...data])
      } catch (error) {
        alert("Error importing CSV. Please check the format.")
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-4 md:p-8 space-y-6">
        {/* Stats Panel */}
        <DataStatsPanel data={data} selectedCount={selectedRows.size} />

        {/* Search and Filter Bar */}
        <div className="bg-card rounded-lg border border-border p-4 md:p-6 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex-1 w-full flex items-center gap-2 bg-input rounded-lg px-4 py-2">
              <Search size={20} className="text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                placeholder="Search anything..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
                className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
              />
            </div>
          </div>

          <FilterPanel selectedStatus={selectedStatus} onStatusChange={setSelectedStatus} />

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-3 flex-wrap">
            <button
              onClick={handleAddRecord}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm md:text-base"
            >
              <Plus size={20} />
              Add Record
            </button>
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors text-foreground text-sm md:text-base"
            >
              <Download size={20} />
              Export CSV
            </button>
            <label className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors text-foreground cursor-pointer text-sm md:text-base">
              <Upload size={20} />
              Import CSV
              <input type="file" accept=".csv" onChange={handleImportCSV} className="hidden" />
            </label>
            <button
              onClick={() => setShowColumnModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors text-foreground text-sm md:text-base"
            >
              Manage Columns
            </button>
            {selectedRows.size > 0 && (
              <button
                onClick={handleBulkDelete}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-200 rounded-lg hover:bg-red-500/20 transition-colors text-red-600 text-sm md:text-base font-medium ml-auto"
              >
                <Trash2 size={20} />
                Delete {selectedRows.size}
              </button>
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
          <DataTable
            data={filteredData}
            columns={columns.filter((c) => c.visible)}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onDeleteRow={handleDeleteRow}
            editingRows={editingRows}
            setEditingRows={setEditingRows}
            editedData={editedData}
            setEditedData={setEditedData}
            onDataUpdate={setData}
            selectedRows={selectedRows}
            onSelectedRowsChange={setSelectedRows}
          />
        </div>

        {/* Manage Columns Modal */}
        {showColumnModal && (
          <ManageColumnsModal
            columns={columns}
            onClose={() => setShowColumnModal(false)}
            onSave={handleColumnsChange}
          />
        )}
      </div>
    </div>
  )
}
