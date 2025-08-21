"use client"

import { Progress } from "@/components/ui/progress"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ResponsiveTabs } from "@/components/responsive-tabs"
import { DeviceMaintenance } from "@/components/device-maintenance"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Search,
  Wrench,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  MoreHorizontal,
  Settings,
  Calendar,
  Zap,
  Thermometer,
} from "lucide-react"

// Mock device data
const devices = [
  {
    id: "DEV-001",
    name: "Inverter Unit 1",
    type: "Inverter",
    installation: "Solar Farm Alpha",
    installationId: "1",
    status: "Active",
    health: 98,
    temperature: 45,
    output: "8.5 MW",
    efficiency: 94.2,
    lastMaintenance: "2024-01-10",
    nextMaintenance: "2024-04-10",
    alerts: 0,
    uptime: 99.8,
  },
  {
    id: "DEV-002",
    name: "Inverter Unit 2",
    type: "Inverter",
    installation: "Solar Farm Alpha",
    installationId: "1",
    status: "Active",
    health: 95,
    temperature: 47,
    output: "8.2 MW",
    efficiency: 92.8,
    lastMaintenance: "2024-01-08",
    nextMaintenance: "2024-04-08",
    alerts: 1,
    uptime: 98.5,
  },
  {
    id: "DEV-003",
    name: "Transformer A",
    type: "Transformer",
    installation: "Solar Farm Alpha",
    installationId: "1",
    status: "Warning",
    health: 78,
    temperature: 65,
    output: "N/A",
    efficiency: 88.1,
    lastMaintenance: "2023-12-15",
    nextMaintenance: "2024-02-15",
    alerts: 3,
    uptime: 95.2,
  },
  {
    id: "DEV-004",
    name: "Wind Turbine 1",
    type: "Turbine",
    installation: "Wind Farm Beta",
    installationId: "2",
    status: "Maintenance",
    health: 85,
    temperature: 32,
    output: "0 MW",
    efficiency: 0,
    lastMaintenance: "2024-01-15",
    nextMaintenance: "2024-01-20",
    alerts: 2,
    uptime: 92.1,
  },
  {
    id: "DEV-005",
    name: "Control System",
    type: "Controller",
    installation: "Hydro Plant Gamma",
    installationId: "3",
    status: "Active",
    health: 99,
    temperature: 28,
    output: "N/A",
    efficiency: 99.1,
    lastMaintenance: "2024-01-12",
    nextMaintenance: "2024-07-12",
    alerts: 0,
    uptime: 99.9,
  },
]

export function DevicesOverview() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDevice, setSelectedDevice] = useState(null)
  const [showMaintenance, setShowMaintenance] = useState(false)
  const [activeTab, setActiveTab] = useState("overview") // Added state for active tab

  const tabs = [
    { value: "overview", label: "Przegląd urządzeń", icon: <Wrench className="h-4 w-4" /> },
    { value: "performance", label: "Wydajność", icon: <Activity className="h-4 w-4" /> },
    { value: "maintenance", label: "Konserwacja", icon: <Calendar className="h-4 w-4" /> },
  ]

  const filteredDevices = devices.filter(
    (device) =>
      device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.installation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status) => {
    const variants = {
      Active: "default",
      Warning: "secondary",
      Maintenance: "secondary",
      Offline: "destructive",
    }
    return <Badge variant={variants[status] || "default"}>{status}</Badge>
  }

  const getHealthColor = (health) => {
    if (health >= 95) return "text-green-600"
    if (health >= 80) return "text-accent"
    if (health >= 60) return "text-orange-500"
    return "text-destructive"
  }

  const getTemperatureColor = (temp) => {
    if (temp >= 60) return "text-destructive"
    if (temp >= 45) return "text-accent"
    return "text-green-600"
  }

  // Calculate summary stats
  const totalDevices = devices.length
  const activeDevices = devices.filter((d) => d.status === "Active").length
  const warningDevices = devices.filter((d) => d.status === "Warning").length
  const maintenanceDevices = devices.filter((d) => d.status === "Maintenance").length
  const avgHealth = Math.round(devices.reduce((sum, d) => sum + d.health, 0) / devices.length)
  const totalAlerts = devices.reduce((sum, d) => sum + d.alerts, 0)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Devices</CardTitle>
            <Wrench className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">{totalDevices}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-green-600">{activeDevices}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Warnings</CardTitle>
            <AlertTriangle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-accent">{warningDevices}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Maintenance</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-orange-500">{maintenanceDevices}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Health</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">{avgHealth}%</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-destructive">{totalAlerts}</div>
          </CardContent>
        </Card>
      </div>

      <div className="w-full space-y-6">
        <ResponsiveTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="mt-6">
          {activeTab === "overview" && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Wrench className="h-5 w-5 mr-2 text-primary" />
                    All Devices
                  </CardTitle>
                  <Button>Add Device</Button>
                </div>

                <div className="flex items-center space-x-4 mt-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search devices..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Device</TableHead>
                      <TableHead>Installation</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Health</TableHead>
                      <TableHead>Temperature</TableHead>
                      <TableHead>Output</TableHead>
                      <TableHead>Alerts</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDevices.map((device) => (
                      <TableRow key={device.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{device.name}</div>
                            <div className="text-sm text-muted-foreground font-mono">{device.id}</div>
                          </div>
                        </TableCell>
                        <TableCell>{device.installation}</TableCell>
                        <TableCell>{device.type}</TableCell>
                        <TableCell>{getStatusBadge(device.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span className={`font-medium ${getHealthColor(device.health)}`}>{device.health}%</span>
                            <Progress value={device.health} className="w-16 h-2" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Thermometer className={`h-4 w-4 ${getTemperatureColor(device.temperature)}`} />
                            <span className={getTemperatureColor(device.temperature)}>{device.temperature}°C</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Zap className="h-4 w-4 text-accent" />
                            <span>{device.output}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {device.alerts > 0 ? (
                            <Badge variant="destructive">{device.alerts}</Badge>
                          ) : (
                            <span className="text-muted-foreground">None</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => setSelectedDevice(device)}>
                                <Activity className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Settings className="h-4 w-4 mr-2" />
                                Configure
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => {
                                  setSelectedDevice(device)
                                  setShowMaintenance(true)
                                }}
                              >
                                <Calendar className="h-4 w-4 mr-2" />
                                Schedule Maintenance
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {activeTab === "performance" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Device Performance Metrics</CardTitle>
                  <CardDescription>Real-time performance indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {devices.slice(0, 5).map((device) => (
                      <div
                        key={device.id}
                        className="flex items-center justify-between p-3 border border-border rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="font-medium">{device.name}</div>
                          <div className="text-sm text-muted-foreground">{device.installation}</div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="text-sm font-medium">Efficiency</div>
                            <div className="text-lg font-bold text-accent">{device.efficiency}%</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">Uptime</div>
                            <div className="text-lg font-bold text-green-600">{device.uptime}%</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Temperature Monitoring</CardTitle>
                  <CardDescription>Device temperature status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {devices
                      .filter((d) => d.temperature > 0)
                      .map((device) => (
                        <div
                          key={device.id}
                          className="flex items-center justify-between p-3 border border-border rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <Thermometer className={`h-5 w-5 ${getTemperatureColor(device.temperature)}`} />
                            <div>
                              <div className="font-medium">{device.name}</div>
                              <div className="text-sm text-muted-foreground">{device.type}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`text-lg font-bold ${getTemperatureColor(device.temperature)}`}>
                              {device.temperature}°C
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {device.temperature >= 60 ? "Critical" : device.temperature >= 45 ? "Warning" : "Normal"}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "maintenance" && <DeviceMaintenance devices={devices} />}
        </div>
      </div>

      {/* Device Details Modal */}
      {selectedDevice && !showMaintenance && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedDevice.name}</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setSelectedDevice(null)}>
                  ×
                </Button>
              </div>
              <CardDescription>{selectedDevice.installation}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Device Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Device ID:</span>
                        <span className="font-mono">{selectedDevice.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <span>{selectedDevice.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status:</span>
                        {getStatusBadge(selectedDevice.status)}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Performance</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Health:</span>
                        <span className={getHealthColor(selectedDevice.health)}>{selectedDevice.health}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Efficiency:</span>
                        <span>{selectedDevice.efficiency}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Uptime:</span>
                        <span>{selectedDevice.uptime}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Current Status</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Output:</span>
                        <span className="font-medium text-accent">{selectedDevice.output}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Temperature:</span>
                        <span className={getTemperatureColor(selectedDevice.temperature)}>
                          {selectedDevice.temperature}°C
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Active Alerts:</span>
                        <span className={selectedDevice.alerts > 0 ? "text-destructive" : "text-green-600"}>
                          {selectedDevice.alerts}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Maintenance</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Maintenance:</span>
                        <span>{selectedDevice.lastMaintenance}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Next Maintenance:</span>
                        <span>{selectedDevice.nextMaintenance}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Maintenance Modal */}
      {showMaintenance && selectedDevice && (
        <DeviceMaintenance
          device={selectedDevice}
          onClose={() => {
            setShowMaintenance(false)
            setSelectedDevice(null)
          }}
        />
      )}
    </div>
  )
}
