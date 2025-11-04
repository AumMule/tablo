"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown, Edit2, Trash2, Check, X } from "lucide-react"
import type { Column } from "@/lib/data"

interface DataTableProps {
  data: any[]
  columns: Column[]
  currentPage: number
  onPageChange: (page: number) => void
  onDeleteRow: (id: number) => void
  editingRows: Set<number>
  setEditingRows: (rows: Set<number>) => void
  editedData: any[]
  setEditedData: (data: any[]) => void
  onDataUpdate: (data: any[]) => void
  selectedRows: Set<number>
  onSelectedRowsChange: (rows: Set<number>) => void
}

const ROWS_PER_PAGE = 10

export default function DataTable({
  data,
  columns,
  currentPage,
  onPageChange,
  onDeleteRow,
  editingRows,
  setEditingRows,
  editedData,
  setEditedData,
  onDataUpdate,
  selectedRows,
  onSelectedRowsChange,
}: DataTableProps) {
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: "asc" | "desc" } | null>(null)

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig) return 0
    const aVal = a[sortConfig.key]
    const bVal = b[sortConfig.key]
    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1
    return 0
  })

  const paginatedData = sortedData.slice((currentPage - 1) * ROWS_PER_PAGE, currentPage * ROWS_PER_PAGE)

  const totalPages = Math.ceil(sortedData.length / ROWS_PER_PAGE)

  const handleSort = (key: string) => {
    setSortConfig((prev) =>
      prev?.key === key ? { key, direction: prev.direction === "asc" ? "desc" : "asc" } : { key, direction: "asc" },
    )
  }

  const handleSelectRow = (rowId: number) => {
    const newSet = new Set(selectedRows)
    if (newSet.has(rowId)) {
      newSet.delete(rowId)
    } else {
      newSet.add(rowId)
    }
    onSelectedRowsChange(newSet)
  }

  const handleSelectAll = () => {
    if (selectedRows.size === paginatedData.length && paginatedData.length > 0) {
      onSelectedRowsChange(new Set())
    } else {
      const allIds = new Set(paginatedData.map((row) => row.id))
      onSelectedRowsChange(allIds)
    }
  }

  const handleEditClick = (row: any) => {
    const newSet = new Set(editingRows)
    newSet.add(row.id)
    setEditingRows(newSet)
    setEditedData([...editedData, row])
  }

  const handleSaveEdit = (row: any) => {
    const newSet = new Set(editingRows)
    newSet.delete(row.id)
    setEditingRows(newSet)

    const updatedData = data.map((r) => (r.id === row.id ? editedData.find((e) => e.id === row.id) || r : r))
    onDataUpdate(updatedData)
  }

  const handleCancelEdit = (row: any) => {
    const newSet = new Set(editingRows)
    newSet.delete(row.id)
    setEditingRows(newSet)
    setEditedData(editedData.filter((e) => e.id !== row.id))
  }

  const handleFieldChange = (rowId: number, field: string, value: string) => {
    const updated = editedData.map((e) => (e.id === rowId ? { ...e, [field]: value } : e))
    setEditedData(updated)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      case "Draft":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-4 py-4 text-left text-sm font-semibold text-foreground">
                <input
                  type="checkbox"
                  checked={selectedRows.size === paginatedData.length && paginatedData.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded cursor-pointer"
                />
              </th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && handleSort(col.key)}
                  className={`px-6 py-4 text-left text-sm font-semibold text-foreground ${
                    col.sortable ? "cursor-pointer hover:bg-muted/60" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {col.label}
                    {col.sortable &&
                      sortConfig?.key === col.key &&
                      (sortConfig.direction === "asc" ? <ChevronUp size={16} /> : <ChevronDown size={16} />)}
                  </div>
                </th>
              ))}
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row) => (
              <tr
                key={row.id}
                className={`border-b border-border transition-colors ${
                  selectedRows.has(row.id) ? "bg-primary/5" : "hover:bg-muted/20"
                }`}
              >
                <td className="px-4 py-4 text-sm">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(row.id)}
                    onChange={() => handleSelectRow(row.id)}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                </td>
                {columns.map((col) => (
                  <td key={`${row.id}-${col.key}`} className="px-6 py-4 text-sm text-foreground">
                    {editingRows.has(row.id) ? (
                      <input
                        type="text"
                        value={editedData.find((e) => e.id === row.id)?.[col.key] || row[col.key]}
                        onChange={(e) => handleFieldChange(row.id, col.key, e.target.value)}
                        className="w-full px-2 py-1 bg-input border border-border rounded text-foreground outline-none focus:ring-2 focus:ring-primary"
                      />
                    ) : col.key === "status" ? (
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(row[col.key])}`}>
                        {row[col.key]}
                      </span>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    {editingRows.has(row.id) ? (
                      <>
                        <button
                          onClick={() => handleSaveEdit(row)}
                          className="p-2 rounded hover:bg-green-100 text-green-700 transition-colors"
                          title="Save"
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={() => handleCancelEdit(row)}
                          className="p-2 rounded hover:bg-red-100 text-red-700 transition-colors"
                          title="Cancel"
                        >
                          <X size={18} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEditClick(row)}
                          className="p-2 rounded hover:bg-blue-100 text-blue-700 transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => onDeleteRow(row.id)}
                          className="p-2 rounded hover:bg-red-100 text-red-700 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-6 py-4 border-t border-border text-sm">
        <p className="text-muted-foreground">
          Showing {paginatedData.length > 0 ? (currentPage - 1) * ROWS_PER_PAGE + 1 : 0} to{" "}
          {Math.min(currentPage * ROWS_PER_PAGE, sortedData.length)} of {sortedData.length} results
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 rounded-lg border border-border disabled:opacity-50 hover:bg-accent transition-colors text-foreground"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-2 rounded-lg border border-border disabled:opacity-50 hover:bg-accent transition-colors text-foreground"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
