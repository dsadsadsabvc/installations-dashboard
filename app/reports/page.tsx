import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { ReportsOverview } from "@/components/reports-overview"

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="md:ml-64">
        <DashboardHeader title="Reports & Analytics" />

        <main className="p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground font-sans">Reports & Analytics</h1>
            <p className="text-muted-foreground font-serif">
              Generate insights and comprehensive reports from your installation data
            </p>
          </div>

          <ReportsOverview />
        </main>
      </div>
    </div>
  )
}
