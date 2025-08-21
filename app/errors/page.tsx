import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { ErrorManagement } from "@/components/error-management"

export default function ErrorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="md:ml-64">
        <DashboardHeader title="Error Management" />

        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground font-sans">Error Management</h1>
            <p className="text-muted-foreground font-serif">Track, analyze, and resolve system errors and alerts</p>
          </div>

          <ErrorManagement />
        </main>
      </div>
    </div>
  )
}
