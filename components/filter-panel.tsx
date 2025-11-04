"use client"

import { ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"

interface FilterPanelProps {
  selectedStatus: string | null
  onStatusChange: (status: string | null) => void
}

export default function FilterPanel({ selectedStatus, onStatusChange }: FilterPanelProps) {
  const [showFilters, setShowFilters] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const statuses = ["Active", "Pending", "Rejected", "Draft"]

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowFilters(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="flex items-center gap-3 flex-wrap relative" ref={dropdownRef}>
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="flex items-center gap-2 px-4 py-2 bg-input rounded-lg text-foreground hover:bg-muted transition-colors text-sm md:text-base"
      >
        Status: {selectedStatus || "All"}
        <ChevronDown size={18} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
      </button>

      {showFilters && (
        <div className="absolute top-full left-0 mt-2 bg-card border border-border rounded-lg shadow-lg p-2 z-20 min-w-max">
          <button
            onClick={() => {
              onStatusChange(null)
              setShowFilters(false)
            }}
            className="block w-full text-left px-3 py-2 rounded hover:bg-accent text-foreground text-sm transition-colors"
          >
            All
          </button>
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => {
                onStatusChange(status)
                setShowFilters(false)
              }}
              className={`block w-full text-left px-3 py-2 rounded transition-colors text-sm ${
                selectedStatus === status ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-accent"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
