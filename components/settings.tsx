"use client"

import { Bell, Lock, Palette, Database } from "lucide-react"
import { useState } from "react"

export default function Settings() {
  const [notifications, setNotifications] = useState(true)
  const [darkTheme, setDarkTheme] = useState(false)
  const [autoSave, setAutoSave] = useState(true)

  const handleSave = () => {
    alert("Settings saved successfully!")
  }

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-4 md:p-8 space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your application preferences</p>
        </div>

        {/* Notifications Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Bell size={20} className="text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground">Enable notifications</p>
              <p className="text-xs text-muted-foreground">Get alerts for important events</p>
            </div>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="w-5 h-5 cursor-pointer rounded"
            />
          </div>
        </div>

        {/* Privacy & Security Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <Lock size={20} className="text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Privacy & Security</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground">Two-factor authentication</p>
                <p className="text-xs text-muted-foreground">Secure your account with 2FA</p>
              </div>
              <button className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90">
                Enable
              </button>
            </div>
          </div>
        </div>

        {/* Display Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <Palette size={20} className="text-purple-600" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Display</h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground">Dark theme</p>
              <p className="text-xs text-muted-foreground">Switch to dark mode appearance</p>
            </div>
            <input
              type="checkbox"
              checked={darkTheme}
              onChange={(e) => setDarkTheme(e.target.checked)}
              className="w-5 h-5 cursor-pointer rounded"
            />
          </div>
        </div>

        {/* Data Management Section */}
        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
              <Database size={20} className="text-orange-600" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Data Management</h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground">Auto-save</p>
              <p className="text-xs text-muted-foreground">Automatically save your changes</p>
            </div>
            <input
              type="checkbox"
              checked={autoSave}
              onChange={(e) => setAutoSave(e.target.checked)}
              className="w-5 h-5 cursor-pointer rounded"
            />
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
        >
          Save Settings
        </button>
      </div>
    </div>
  )
}
