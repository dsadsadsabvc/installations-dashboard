import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { DevicesOverview } from "@/components/devices-overview"

export default function DevicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="md:ml-64">
        <DashboardHeader title="Device Management" />

        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground font-sans">Device Management</h1>
            <p className="text-muted-foreground font-serif">Monitor and manage all devices across your installations</p>
          </div>

          <DevicesOverview />
        </main>
      </div>
    </div>
  )
}
