"use client"
import { useState } from "react"
import { ResponsiveTabs } from "@/components/responsive-tabs"
import { InstallationOverview } from "@/components/installation-overview"
import { InstallationDevices } from "@/components/installation-devices"
import { InstallationAnalytics } from "@/components/installation-analytics"
import { InstallationErrors } from "@/components/installation-errors"
import { InstallationUsers } from "@/components/installation-users"
import { InstallationWeather } from "@/components/installation-weather"
import { InstallationSettings } from "@/components/installation-settings"
import { LayoutDashboard, Wrench, BarChart3, AlertTriangle, Users, Cloud, Settings } from "lucide-react"

export function InstallationDetailTabs({ installation }) {
  const [activeTab, setActiveTab] = useState("overview")

  if (!installation) {
    return <div className="text-center py-8 text-muted-foreground">Ładowanie szczegółów instalacji...</div>
  }

  const tabs = [
    { value: "overview", label: "Przegląd", icon: <LayoutDashboard className="h-4 w-4" /> },
    { value: "devices", label: "Urządzenia", icon: <Wrench className="h-4 w-4" /> },
    { value: "analytics", label: "Analityka", icon: <BarChart3 className="h-4 w-4" /> },
    { value: "errors", label: "Błędy", icon: <AlertTriangle className="h-4 w-4" /> },
    { value: "users", label: "Użytkownicy", icon: <Users className="h-4 w-4" /> },
    { value: "weather", label: "Pogoda", icon: <Cloud className="h-4 w-4" /> },
    { value: "settings", label: "Ustawienia", icon: <Settings className="h-4 w-4" /> },
  ]

  return (
    <div className="w-full space-y-6">
      <ResponsiveTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="mt-6">
        {activeTab === "overview" && <InstallationOverview installation={installation} />}
        {activeTab === "devices" && <InstallationDevices installation={installation} />}
        {activeTab === "analytics" && <InstallationAnalytics installation={installation} />}
        {activeTab === "errors" && <InstallationErrors installation={installation} />}
        {activeTab === "users" && <InstallationUsers installation={installation} />}
        {activeTab === "weather" && <InstallationWeather installation={installation} />}
        {activeTab === "settings" && <InstallationSettings installation={installation} />}
      </div>
    </div>
  )
}
