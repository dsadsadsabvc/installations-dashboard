import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { InstallationDetailTabs } from "@/components/installation-detail-tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin } from "lucide-react"
import Link from "next/link"

// Mock function to get installation data
function getInstallation(id: string) {
  const installations = {
    "1": {
      id: "1",
      name: "Solar Farm Alpha",
      type: "Solar",
      location: "California, USA",
      status: "Active",
      capacity: "50 MW",
      devices: 125,
      lastUpdate: "2024-01-15T10:30:00Z",
      health: 98.5,
      description: "Large-scale solar photovoltaic installation with advanced tracking systems",
      coordinates: { lat: 36.7783, lng: -119.4179 },
      commissioned: "2022-03-15",
      operator: "Green Energy Corp",
    },
    "2": {
      id: "2",
      name: "Wind Farm Beta",
      type: "Wind",
      location: "Texas, USA",
      status: "Maintenance",
      capacity: "75 MW",
      devices: 89,
      lastUpdate: "2024-01-15T09:15:00Z",
      health: 85.2,
      description: "Offshore wind farm with high-efficiency turbines",
      coordinates: { lat: 31.9686, lng: -99.9018 },
      commissioned: "2021-08-20",
      operator: "Wind Power Solutions",
    },
  }
  return installations[id] || installations["1"]
}

export default function InstallationDetailPage({ params }: { params: { id: string } }) {
  const installation = getInstallation(params.id)

  const getStatusBadge = (status: string) => {
    const variants = {
      Active: "default",
      Maintenance: "secondary",
      Offline: "destructive",
    }
    return <Badge variant={variants[status] || "default"}>{status}</Badge>
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="md:ml-64">
        <DashboardHeader title={installation.name} />

        <main className="p-6">
          {/* Header with back button and installation info */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <Link href="/installations">
                <Button variant="ghost" className="flex items-center">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Installations
                </Button>
              </Link>
            </div>

            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground font-sans mb-2">{installation.name}</h1>
                <div className="flex items-center space-x-4 text-muted-foreground">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {installation.location}
                  </div>
                  <span>•</span>
                  <span>{installation.type} Installation</span>
                  <span>•</span>
                  <span>{installation.capacity}</span>
                </div>
                <p className="text-muted-foreground mt-2 font-serif">{installation.description}</p>
              </div>

              <div className="flex items-center space-x-4">
                {getStatusBadge(installation.status)}
                <div className="text-right">
                  <div className="text-2xl font-bold text-foreground">{installation.health}%</div>
                  <div className="text-sm text-muted-foreground">System Health</div>
                </div>
              </div>
            </div>
          </div>

          {/* Installation Detail Tabs */}
          <InstallationDetailTabs installation={installation} />
        </main>
      </div>
    </div>
  )
}
