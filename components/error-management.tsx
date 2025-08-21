"use client"

import { SelectItem } from "@/components/ui/select"

import { SelectContent } from "@/components/ui/select"

import { SelectValue } from "@/components/ui/select"

import { SelectTrigger } from "@/components/ui/select"

import { Select } from "@/components/ui/select"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ResponsiveTabs } from "@/components/responsive-tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  MoreHorizontal,
  Eye,
  MessageSquare,
  UserCheck,
  TrendingUp,
} from "lucide-react"

// Mock error data
const errors = [
  {
    id: "ERR-001",
    title: "Inverter Unit 1 Overheating",
    description: "Temperature threshold exceeded on inverter unit",
    severity: "Critical",
    status: "Open",
    installation: "Solar Farm Alpha",
    device: "DEV-001",
    reportedAt: "2024-01-15T14:30:00Z",
    assignedTo: "John Smith",
    category: "Hardware",
    impact: "High",
  },
  {
    id: "ERR-002",
    title: "Communication Timeout",
    description: "Lost communication with wind turbine control system",
    severity: "High",
    status: "In Progress",
    installation: "Wind Farm Beta",
    device: "DEV-004",
    reportedAt: "2024-01-15T12:15:00Z",
    assignedTo: "Sarah Johnson",
    category: "Network",
    impact: "Medium",
  },
  {
    id: "ERR-003",
    title: "Sensor Calibration Drift",
    description: "Weather sensor readings showing inconsistent values",
    severity: "Medium",
    status: "Resolved",
    installation: "Hydro Plant Gamma",
    device: "DEV-005",
    reportedAt: "2024-01-14T16:45:00Z",
    assignedTo: "Mike Wilson",
    category: "Sensor",
    impact: "Low",
    resolvedAt: "2024-01-15T10:20:00Z",
  },
  {
    id: "ERR-004",
    title: "Power Output Anomaly",
    description: "Unexpected drop in power generation efficiency",
    severity: "High",
    status: "Open",
    installation: "Solar Farm Alpha",
    device: "DEV-002",
    reportedAt: "2024-01-15T08:00:00Z",
    assignedTo: "Lisa Chen",
    category: "Performance",
    impact: "High",
  },
  {
    id: "ERR-005",
    title: "Maintenance Alert",
    description: "Scheduled maintenance window approaching",
    severity: "Low",
    status: "Acknowledged",
    installation: "Wind Farm Beta",
    device: "DEV-004",
    reportedAt: "2024-01-13T09:30:00Z",
    assignedTo: "Tom Brown",
    category: "Maintenance",
    impact: "Low",
  },
]

export function ErrorManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedError, setSelectedError] = useState(null)
  const [filterSeverity, setFilterSeverity] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [activeTab, setActiveTab] = useState("active") // Added state for active tab

  const filteredErrors = errors.filter((error) => {
    const matchesSearch =
      error.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      error.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      error.installation.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSeverity = filterSeverity === "all" || error.severity === filterSeverity
    const matchesStatus = filterStatus === "all" || error.status === filterStatus

    return matchesSearch && matchesSeverity && matchesStatus
  })

  const getSeverityBadge = (severity) => {
    const variants = {
      Critical: "destructive",
      High: "secondary",
      Medium: "secondary",
      Low: "default",
    }
    return <Badge variant={variants[severity] || "default"}>{severity}</Badge>
  }

  const getStatusBadge = (status) => {
    const variants = {
      Open: "destructive",
      "In Progress": "secondary",
      Acknowledged: "default",
      Resolved: "default",
    }
    return <Badge variant={variants[status] || "default"}>{status}</Badge>
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Resolved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "In Progress":
        return <Clock className="h-4 w-4 text-accent" />
      case "Open":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      default:
        return <AlertTriangle className="h-4 w-4 text-muted-foreground" />
    }
  }

  // Calculate summary stats
  const totalErrors = errors.length
  const openErrors = errors.filter((e) => e.status === "Open").length
  const criticalErrors = errors.filter((e) => e.severity === "Critical").length
  const resolvedToday = errors.filter((e) => e.status === "Resolved").length

  const tabs = [
    { value: "active", label: "Aktywne błędy", icon: <AlertTriangle className="h-4 w-4" /> },
    { value: "resolved", label: "Rozwiązane", icon: <CheckCircle className="h-4 w-4" /> },
    { value: "analytics", label: "Analityka", icon: <TrendingUp className="h-4 w-4" /> },
  ]

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Errors</CardTitle>
            <AlertTriangle className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">{totalErrors}</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
              -12% from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-destructive">{openErrors}</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Critical</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-destructive">{criticalErrors}</div>
            <p className="text-xs text-muted-foreground">High priority</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Resolved Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-green-600">{resolvedToday}</div>
            <p className="text-xs text-muted-foreground">Issues closed</p>
          </CardContent>
        </Card>
      </div>

      <div className="w-full space-y-6">
        <ResponsiveTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="mt-6">
          {activeTab === "active" && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-primary" />
                    Error Tracking
                  </CardTitle>
                  <Button>Report New Error</Button>
                </div>

                <div className="flex items-center space-x-4 mt-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search errors..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severity</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Acknowledged">Acknowledged</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>

              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Error</TableHead>
                      <TableHead>Installation</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Reported</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredErrors
                      .filter((error) => error.status !== "Resolved")
                      .map((error) => (
                        <TableRow key={error.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{error.title}</div>
                              <div className="text-sm text-muted-foreground">{error.id}</div>
                            </div>
                          </TableCell>
                          <TableCell>{error.installation}</TableCell>
                          <TableCell>{getSeverityBadge(error.severity)}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {getStatusIcon(error.status)}
                              {getStatusBadge(error.status)}
                            </div>
                          </TableCell>
                          <TableCell>{error.assignedTo}</TableCell>
                          <TableCell>{new Date(error.reportedAt).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => setSelectedError(error)}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <MessageSquare className="h-4 w-4 mr-2" />
                                  Add Comment
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <UserCheck className="h-4 w-4 mr-2" />
                                  Assign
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

          {activeTab === "resolved" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                  Resolved Errors
                </CardTitle>
                <CardDescription>Recently resolved issues and their resolution details</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Error</TableHead>
                      <TableHead>Installation</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Resolved By</TableHead>
                      <TableHead>Resolution Time</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {errors
                      .filter((error) => error.status === "Resolved")
                      .map((error) => (
                        <TableRow key={error.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{error.title}</div>
                              <div className="text-sm text-muted-foreground">{error.id}</div>
                            </div>
                          </TableCell>
                          <TableCell>{error.installation}</TableCell>
                          <TableCell>{getSeverityBadge(error.severity)}</TableCell>
                          <TableCell>{error.assignedTo}</TableCell>
                          <TableCell>{error.resolvedAt && new Date(error.resolvedAt).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm" onClick={() => setSelectedError(error)}>
                              View Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {activeTab === "analytics" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Error Categories</CardTitle>
                  <CardDescription>Distribution of errors by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {["Hardware", "Network", "Performance", "Sensor", "Maintenance"].map((category) => {
                      const count = errors.filter((e) => e.category === category).length
                      const percentage = (count / errors.length) * 100
                      return (
                        <div key={category} className="flex items-center justify-between">
                          <span className="text-sm font-medium">{category}</span>
                          <div className="flex items-center space-x-2">
                            <div className="w-24 bg-muted rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
                            </div>
                            <span className="text-sm text-muted-foreground w-8">{count}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Resolution Metrics</CardTitle>
                  <CardDescription>Average resolution times by severity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <div className="font-medium">Critical</div>
                        <div className="text-sm text-muted-foreground">Avg. resolution time</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-destructive">2.4 hrs</div>
                        <div className="text-xs text-green-600">-15% improved</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <div className="font-medium">High</div>
                        <div className="text-sm text-muted-foreground">Avg. resolution time</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-accent">8.2 hrs</div>
                        <div className="text-xs text-green-600">-8% improved</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <div className="font-medium">Medium</div>
                        <div className="text-sm text-muted-foreground">Avg. resolution time</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">1.2 days</div>
                        <div className="text-xs text-green-600">-5% improved</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Error Details Modal */}
      {selectedError && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-3xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{selectedError.title}</CardTitle>
                  <CardDescription>{selectedError.id}</CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedError(null)}>
                  ×
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Error Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Installation:</span>
                          <span>{selectedError.installation}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Device:</span>
                          <span>{selectedError.device}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Category:</span>
                          <span>{selectedError.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Impact:</span>
                          <span>{selectedError.impact}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">Status Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Severity:</span>
                          {getSeverityBadge(selectedError.severity)}
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status:</span>
                          {getStatusBadge(selectedError.status)}
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Assigned To:</span>
                          <span>{selectedError.assignedTo}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Reported:</span>
                          <span>{new Date(selectedError.reportedAt).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedError.description}</p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Add Comment</h4>
                  <Textarea placeholder="Add a comment or update..." rows={3} />
                  <div className="flex justify-end mt-2">
                    <Button size="sm">Add Comment</Button>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4 border-t border-border">
                  <Button variant="outline">Assign to Me</Button>
                  <Button>Update Status</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
