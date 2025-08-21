import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Wrench, Activity, AlertTriangle, CheckCircle } from "lucide-react"

export function InstallationDevices({ installation }) {
  // Mock device data
  const devices = [
    {
      id: "DEV-001",
      name: "Inverter Unit 1",
      type: "Inverter",
      status: "Active",
      health: 98,
      lastMaintenance: "2024-01-10",
      output: "8.5 MW",
    },
    {
      id: "DEV-002",
      name: "Inverter Unit 2",
      type: "Inverter",
      status: "Active",
      health: 95,
      lastMaintenance: "2024-01-08",
      output: "8.2 MW",
    },
    {
      id: "DEV-003",
      name: "Transformer A",
      type: "Transformer",
      status: "Warning",
      health: 78,
      lastMaintenance: "2023-12-15",
      output: "N/A",
    },
    {
      id: "DEV-004",
      name: "Control System",
      type: "Controller",
      status: "Active",
      health: 99,
      lastMaintenance: "2024-01-12",
      output: "N/A",
    },
    {
      id: "DEV-005",
      name: "Weather Station",
      type: "Sensor",
      status: "Active",
      health: 92,
      lastMaintenance: "2024-01-05",
      output: "N/A",
    },
  ]

  const getStatusBadge = (status) => {
    const variants = {
      Active: "default",
      Warning: "secondary",
      Offline: "destructive",
    }
    return <Badge variant={variants[status] || "default"}>{status}</Badge>
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Active":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "Warning":
        return <AlertTriangle className="h-4 w-4 text-accent" />
      case "Offline":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      default:
        return <Activity className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getHealthColor = (health) => {
    if (health >= 95) return "text-green-600"
    if (health >= 80) return "text-accent"
    if (health >= 60) return "text-orange-500"
    return "text-destructive"
  }

  return (
    <div className="space-y-6">
      {/* Device Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Devices</CardTitle>
            <Wrench className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">{devices.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-green-600">
              {devices.filter((d) => d.status === "Active").length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Warnings</CardTitle>
            <AlertTriangle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-accent">
              {devices.filter((d) => d.status === "Warning").length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Health</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">
              {Math.round(devices.reduce((acc, d) => acc + d.health, 0) / devices.length)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Devices Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Wrench className="h-5 w-5 mr-2 text-primary" />
              Device Management
            </CardTitle>
            <Button>Add Device</Button>
          </div>

          <div className="flex items-center space-x-4 mt-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="Search devices..." className="pl-10" />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Output</TableHead>
                <TableHead>Last Maintenance</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {devices.map((device) => (
                <TableRow key={device.id}>
                  <TableCell className="font-mono text-sm">{device.id}</TableCell>
                  <TableCell className="font-medium">{device.name}</TableCell>
                  <TableCell>{device.type}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(device.status)}
                      {getStatusBadge(device.status)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`font-medium ${getHealthColor(device.health)}`}>{device.health}%</span>
                  </TableCell>
                  <TableCell>{device.output}</TableCell>
                  <TableCell>{device.lastMaintenance}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        Maintain
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
