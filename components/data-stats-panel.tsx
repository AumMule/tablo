"use client"

import { Users, TrendingUp, Activity } from "lucide-react"

interface DataStatsPanelProps {
  data: any[]
  selectedCount: number
}

export default function DataStatsPanel({ data, selectedCount }: DataStatsPanelProps) {
  const activeCount = data.filter((row) => row.status === "Active").length
  const pendingCount = data.filter((row) => row.status === "Pending").length
  const avgAge = Math.round(data.reduce((sum, row) => sum + row.age, 0) / Math.max(data.length, 1))

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-card border border-border rounded-lg p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs md:text-sm text-muted-foreground font-medium">Total Records</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground mt-2">{data.length}</p>
          </div>
          <Users size={24} className="text-primary opacity-20" />
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs md:text-sm text-muted-foreground font-medium">Active</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground mt-2">{activeCount}</p>
          </div>
          <Activity size={24} className="text-green-500 opacity-20" />
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 md:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs md:text-sm text-muted-foreground font-medium">Pending</p>
            <p className="text-2xl md:text-3xl font-bold text-foreground mt-2">{pendingCount}</p>
          </div>
          <TrendingUp size={24} className="text-yellow-500 opacity-20" />
        </div>
      </div>

      {selectedCount > 0 && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 md:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs md:text-sm text-foreground font-medium">Selected</p>
              <p className="text-2xl md:text-3xl font-bold text-primary mt-2">{selectedCount}</p>
            </div>
            <Users size={24} className="text-primary opacity-30" />
          </div>
        </div>
      )}
    </div>
  )
}
