"use client"

import { Users, BarChart3, TrendingUp, Settings2 } from "lucide-react"
import { sampleData } from "@/lib/data"

export default function Dashboard() {
  const totalUsers = sampleData.length
  const activeUsers = sampleData.filter((u) => u.status === "Active").length
  const adminCount = sampleData.filter((u) => u.role === "Admin").length
  const averageAge = Math.round(sampleData.reduce((sum, u) => sum + u.age, 0) / sampleData.length)

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-4 md:p-8 space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your data management system</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Users Card */}
          <div className="bg-card rounded-lg border border-border p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <Users size={24} className="text-blue-600" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Total Users</p>
              <p className="text-3xl font-bold text-foreground">{totalUsers}</p>
            </div>
          </div>

          {/* Active Users Card */}
          <div className="bg-card rounded-lg border border-border p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                <TrendingUp size={24} className="text-green-600" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Active Users</p>
              <p className="text-3xl font-bold text-foreground">{activeUsers}</p>
            </div>
          </div>

          {/* Admin Count Card */}
          <div className="bg-card rounded-lg border border-border p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                <Settings2 size={24} className="text-purple-600" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Admins</p>
              <p className="text-3xl font-bold text-foreground">{adminCount}</p>
            </div>
          </div>

          {/* Average Age Card */}
          <div className="bg-card rounded-lg border border-border p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                <BarChart3 size={24} className="text-orange-600" />
              </div>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Average Age</p>
              <p className="text-3xl font-bold text-foreground">{averageAge}</p>
            </div>
          </div>
        </div>

        {/* Role Distribution */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Role Distribution</h2>
          <div className="space-y-3">
            {["Admin", "Editor", "User", "Moderator"].map((role) => {
              const count = sampleData.filter((u) => u.role === role).length
              const percentage = Math.round((count / totalUsers) * 100)
              return (
                <div key={role}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-foreground">{role}</span>
                    <span className="text-sm font-medium text-foreground">
                      {count} ({percentage}%)
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all" style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
