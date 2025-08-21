import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { InstallationsMap } from "@/components/installations-map"

export default function MapPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="md:ml-64">
        <DashboardHeader title="Map View" />

        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground font-sans">Installation Map</h1>
            <p className="text-muted-foreground font-serif">
              Geographic view of all installations with real-time status
            </p>
          </div>

          <InstallationsMap />
        </main>
      </div>
    </div>
  )
}
