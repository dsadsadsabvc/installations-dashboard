import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Activity, Zap, Thermometer, Wind, AlertTriangle, CheckCircle, Clock } from "lucide-react"

export function InstallationOverview({ installation }) {
  if (!installation) {
    return <div className="text-center py-8 text-muted-foreground">Ładowanie danych instalacji...</div>
  }

  // Mock real-time data
  const realTimeData = {
    currentOutput: "42.3 MW",
    efficiency: 84.6,
    temperature: "25°C",
    windSpeed: "12 km/h",
    uptime: "99.2%",
    lastMaintenance: "2024-01-10",
    nextMaintenance: "2024-02-15",
  }

  const performanceMetrics = [
    { label: "Power Output", value: realTimeData.currentOutput, icon: Zap, color: "text-accent" },
    { label: "Efficiency", value: `${realTimeData.efficiency}%`, icon: Activity, color: "text-primary" },
    { label: "Temperature", value: realTimeData.temperature, icon: Thermometer, color: "text-orange-500" },
    { label: "Wind Speed", value: realTimeData.windSpeed, icon: Wind, color: "text-blue-500" },
  ]

  const alerts = [
    { id: 1, type: "Warning", message: "Device #47 requires calibration", time: "10 min ago" },
    { id: 2, type: "Info", message: "Scheduled maintenance reminder", time: "2 hours ago" },
    { id: 3, type: "Success", message: "System optimization completed", time: "1 day ago" },
  ]

  return (
    <div className="space-y-6">
      {/* Real-time Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{metric?.label || "Unknown"}</CardTitle>
              <metric.icon className={`h-4 w-4 ${metric?.color || "text-muted-foreground"}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-sans">{metric?.value || "N/A"}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-primary" />
              System Health
            </CardTitle>
            <CardDescription>Overall system performance indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Health</span>
                <span className="font-medium">{installation?.health || 0}%</span>
              </div>
              <Progress value={installation?.health || 0} className="h-2" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Uptime</span>
                <span className="font-medium">{realTimeData.uptime}</span>
              </div>
              <Progress value={99.2} className="h-2" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Efficiency</span>
                <span className="font-medium">{realTimeData.efficiency}%</span>
              </div>
              <Progress value={realTimeData.efficiency} className="h-2" />
            </div>

            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  Last Maintenance
                </div>
                <span>{realTimeData.lastMaintenance}</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  Next Maintenance
                </div>
                <span>{realTimeData.nextMaintenance}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-primary" />
              Recent Alerts
            </CardTitle>
            <CardDescription>Latest notifications for this installation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                  <div className="flex-shrink-0 mt-0.5">
                    {alert.type === "Warning" && <AlertTriangle className="h-4 w-4 text-accent" />}
                    {alert.type === "Info" && <Activity className="h-4 w-4 text-blue-500" />}
                    {alert.type === "Success" && <CheckCircle className="h-4 w-4 text-green-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <Badge variant={alert.type === "Warning" ? "secondary" : "default"} className="text-xs">
                        {alert.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Installation Details */}
      <Card>
        <CardHeader>
          <CardTitle>Installation Details</CardTitle>
          <CardDescription>Technical specifications and information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium text-foreground mb-2">Basic Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span>{installation.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Capacity:</span>
                  <span>{installation.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Commissioned:</span>
                  <span>{installation.commissioned}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Operator:</span>
                  <span>{installation.operator}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-2">Current Status</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant={installation.status === "Active" ? "default" : "secondary"}>
                    {installation.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Devices:</span>
                  <span>{installation.devices}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Update:</span>
                  <span>{new Date(installation.lastUpdate).toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-2">Performance</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current Output:</span>
                  <span className="font-medium text-accent">{realTimeData.currentOutput}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Efficiency:</span>
                  <span className="font-medium">{realTimeData.efficiency}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Uptime:</span>
                  <span className="font-medium text-green-600">{realTimeData.uptime}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
