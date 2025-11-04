"use client"

import { X, GripVertical } from "lucide-react"
import { useState } from "react"
import type { Column } from "@/lib/data"

interface ManageColumnsModalProps {
  columns: Column[]
  onClose: () => void
  onSave: (columns: Column[]) => void
}

export default function ManageColumnsModal({ columns, onClose, onSave }: ManageColumnsModalProps) {
  const [localColumns, setLocalColumns] = useState(columns)
  const [newFieldName, setNewFieldName] = useState("")

  const handleToggleColumn = (key: string) => {
    setLocalColumns(localColumns.map((col) => (col.key === key ? { ...col, visible: !col.visible } : col)))
  }

  const handleAddColumn = () => {
    if (!newFieldName.trim()) return
    const newKey = newFieldName.toLowerCase().replace(/\s+/g, "_")
    if (localColumns.find((c) => c.key === newKey)) {
      alert("Column already exists!")
      return
    }
    setLocalColumns([...localColumns, { key: newKey, label: newFieldName, visible: true, sortable: true }])
    setNewFieldName("")
  }

  const handleRemoveColumn = (key: string) => {
    setLocalColumns(localColumns.filter((col) => col.key !== key))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card border border-border rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-border sticky top-0 bg-card">
          <h2 className="text-lg md:text-xl font-bold text-foreground">Manage Columns</h2>
          <button onClick={onClose} className="p-2 rounded hover:bg-accent transition-colors text-foreground">
            <X size={24} />
          </button>
        </div>

        <div className="p-4 md:p-6 space-y-4">
          {/* Existing Columns */}
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground mb-3">Visible Columns</h3>
            {localColumns.map((col) => (
              <div key={col.key} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg group">
                <GripVertical size={18} className="text-muted-foreground cursor-move flex-shrink-0" />
                <input
                  type="checkbox"
                  checked={col.visible}
                  onChange={() => handleToggleColumn(col.key)}
                  className="w-4 h-4 rounded cursor-pointer flex-shrink-0"
                />
                <label className="flex-1 cursor-pointer text-foreground font-medium text-sm md:text-base">
                  {col.label}
                </label>
                {!["name", "email", "age", "role"].includes(col.key) && (
                  <button
                    onClick={() => handleRemoveColumn(col.key)}
                    className="opacity-0 group-hover:opacity-100 p-2 rounded hover:bg-red-100 text-red-700 transition-all flex-shrink-0"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Add New Column */}
          <div className="border-t border-border pt-4 space-y-3">
            <h3 className="font-semibold text-foreground">Add New Column</h3>
            <div className="flex flex-col md:flex-row gap-2">
              <input
                type="text"
                placeholder="Column name (e.g., Department)"
                value={newFieldName}
                onChange={(e) => setNewFieldName(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddColumn()}
                className="flex-1 px-3 py-2 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground outline-none focus:ring-2 focus:ring-primary text-sm"
              />
              <button
                onClick={handleAddColumn}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm md:text-base whitespace-nowrap"
              >
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-end gap-3 px-4 md:px-6 py-4 border-t border-border bg-muted/20">
          <button
            onClick={onClose}
            className="w-full md:w-auto px-4 py-2 bg-card border border-border rounded-lg hover:bg-accent transition-colors text-foreground text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(localColumns)}
            className="w-full md:w-auto px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
