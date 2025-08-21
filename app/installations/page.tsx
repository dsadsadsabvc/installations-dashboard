import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { InstallationsTable } from "@/components/installations-table"

export default function InstallationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="md:ml-64">
        <DashboardHeader />

        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground font-sans">Installations</h1>
            <p className="text-muted-foreground font-serif">Manage and monitor all your installations</p>
          </div>

          <InstallationsTable />
        </main>
      </div>
    </div>
  )
}
