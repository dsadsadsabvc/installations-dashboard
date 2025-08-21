"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Activity, AlertTriangle, CheckCircle, MapPin, TrendingUp, Wrench, Users, BarChart3 } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

// Mock data for dashboard
const getStats = (t: (key: any) => string) => [
  {
    title: t("totalInstallations"),
    value: "1,247",
    change: "+12%",
    trend: "up",
    icon: MapPin,
    color: "text-primary",
  },
  {
    title: t("activeDevices"),
    value: "3,891",
    change: "+5%",
    trend: "up",
    icon: Activity,
    color: "text-accent",
  },
  {
    title: t("criticalErrors"),
    value: "23",
    change: "-8%",
    trend: "down",
    icon: AlertTriangle,
    color: "text-destructive",
  },
  {
    title: t("systemHealth"),
    value: "98.5%",
    change: "+0.2%",
    trend: "up",
    icon: CheckCircle,
    color: "text-green-600",
  },
]

const getRecentAlerts = (t: (key: any) => string) => [
  {
    id: 1,
    installation: "Solar Farm Alpha",
    type: t("critical"),
    message: "Wykryto usterkę falownika",
    time: "2 " + t("minutesAgo"),
    status: "unresolved",
  },
  {
    id: 2,
    installation: "Wind Farm Beta",
    type: t("warning"),
    message: "Przekroczono próg prędkości wiatru",
    time: "15 " + t("minutesAgo"),
    status: "investigating",
  },
  {
    id: 3,
    installation: "Hydro Plant Gamma",
    type: t("info"),
    message: "Ukończono zaplanowaną konserwację",
    time: "1 " + t("hoursAgo"),
    status: "resolved",
  },
]

export default function DashboardPage() {
  const { t } = useLanguage()
  const stats = getStats(t)
  const recentAlerts = getRecentAlerts(t)

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />

      <div className="md:ml-64">
        <DashboardHeader title={t("dashboard")} />

        <main className="p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="glass border-border/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-sans">{stat.value}</div>
                  <p className="text-xs text-muted-foreground flex items-center mt-1">
                    <TrendingUp className={`h-3 w-3 mr-1 ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`} />
                    {stat.change} {t("fromLastMonth")}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Alerts */}
            <Card className="glass border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-primary" />
                  {t("recentAlerts")}
                </CardTitle>
                <CardDescription>{t("latestSystemNotifications")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-start justify-between p-3 border border-border/50 rounded-lg glass"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge
                            variant={
                              alert.type === t("critical")
                                ? "destructive"
                                : alert.type === t("warning")
                                  ? "secondary"
                                  : "default"
                            }
                          >
                            {alert.type}
                          </Badge>
                          <span className="font-medium text-sm">{alert.installation}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{alert.message}</p>
                        <p className="text-xs text-muted-foreground">{alert.time}</p>
                      </div>
                      <Button variant="outline" size="sm" className="glass bg-transparent">
                        {t("view")}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="glass border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wrench className="h-5 w-5 mr-2 text-accent" />
                  {t("quickActions")}
                </CardTitle>
                <CardDescription>{t("commonManagementTasks")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button className="h-20 flex flex-col items-center justify-center space-y-2 glass">
                    <MapPin className="h-6 w-6" />
                    <span className="text-sm">{t("addInstallation")}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center space-y-2 glass bg-transparent"
                  >
                    <BarChart3 className="h-6 w-6" />
                    <span className="text-sm">{t("generateReport")}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center space-y-2 glass bg-transparent"
                  >
                    <Users className="h-6 w-6" />
                    <span className="text-sm">{t("manageUsers")}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center space-y-2 glass bg-transparent"
                  >
                    <Activity className="h-6 w-6" />
                    <span className="text-sm">{t("systemHealthCheck")}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
