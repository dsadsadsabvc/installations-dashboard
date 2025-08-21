"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ResponsiveTabs } from "@/components/responsive-tabs"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { ReportGenerator } from "@/components/report-generator"
import { PerformanceAnalytics } from "@/components/performance-analytics"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BarChart3, FileText, Download, Calendar, Clock, CheckCircle, Plus, TrendingUp, Activity } from "lucide-react"

// Mock reports data
const recentReports = [
  {
    id: "RPT-001",
    name: "Monthly Performance Summary",
    type: "Performance",
    status: "Completed",
    generatedAt: "2024-01-15T10:30:00Z",
    generatedBy: "System",
    size: "2.4 MB",
    format: "PDF",
  },
  {
    id: "RPT-002",
    name: "Device Health Analysis",
    type: "Health",
    status: "Completed",
    generatedAt: "2024-01-14T16:45:00Z",
    generatedBy: "John Smith",
    size: "1.8 MB",
    format: "Excel",
  },
  {
    id: "RPT-003",
    name: "Energy Production Report",
    type: "Production",
    status: "In Progress",
    generatedAt: "2024-01-15T14:20:00Z",
    generatedBy: "Sarah Johnson",
    size: "Pending",
    format: "PDF",
  },
  {
    id: "RPT-004",
    name: "Maintenance Schedule",
    type: "Maintenance",
    status: "Scheduled",
    generatedAt: "2024-01-16T08:00:00Z",
    generatedBy: "System",
    size: "Pending",
    format: "PDF",
  },
]

const reportTemplates = [
  {
    id: "TPL-001",
    name: "Installation Performance",
    description: "Comprehensive performance metrics and efficiency analysis",
    category: "Performance",
    frequency: "Monthly",
    lastGenerated: "2024-01-15",
  },
  {
    id: "TPL-002",
    name: "Device Health Summary",
    description: "Health status and maintenance recommendations for all devices",
    category: "Health",
    frequency: "Weekly",
    lastGenerated: "2024-01-14",
  },
  {
    id: "TPL-003",
    name: "Energy Production Analysis",
    description: "Energy output trends and production forecasting",
    category: "Production",
    frequency: "Daily",
    lastGenerated: "2024-01-15",
  },
  {
    id: "TPL-004",
    name: "Error & Incident Report",
    description: "System errors, incidents, and resolution tracking",
    category: "Incidents",
    frequency: "Weekly",
    lastGenerated: "2024-01-13",
  },
]

export function ReportsOverview() {
  const [showGenerator, setShowGenerator] = useState(false)
  const [activeTab, setActiveTab] = useState("dashboard") // Added state for active tab

  const tabs = [
    { value: "dashboard", label: "Dashboard analityczny", icon: <BarChart3 className="h-4 w-4" /> },
    { value: "reports", label: "Zarządzanie raportami", icon: <FileText className="h-4 w-4" /> },
    { value: "templates", label: "Szablony raportów", icon: <Plus className="h-4 w-4" /> },
    { value: "performance", label: "Analityka wydajności", icon: <Activity className="h-4 w-4" /> },
  ]

  const getStatusBadge = (status) => {
    const variants = {
      Completed: "default",
      "In Progress": "secondary",
      Scheduled: "default",
      Failed: "destructive",
    }
    return <Badge variant={variants[status] || "default"}>{status}</Badge>
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "In Progress":
        return <Clock className="h-4 w-4 text-accent" />
      case "Scheduled":
        return <Calendar className="h-4 w-4 text-blue-500" />
      default:
        return <FileText className="h-4 w-4 text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Reports</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">247</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
              +18% this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Scheduled</CardTitle>
            <Calendar className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-blue-500">12</div>
            <p className="text-xs text-muted-foreground">Auto-generated reports</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Week</CardTitle>
            <BarChart3 className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-accent">28</div>
            <p className="text-xs text-muted-foreground">Reports generated</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Data Processed</CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-green-600">1.2 TB</div>
            <p className="text-xs text-muted-foreground">Analytics data</p>
          </CardContent>
        </Card>
      </div>

      <div className="w-full space-y-6">
        <ResponsiveTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="mt-6">
          {activeTab === "dashboard" && <AnalyticsDashboard />}
          {activeTab === "reports" && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-primary" />
                    Recent Reports
                  </CardTitle>
                  <Button onClick={() => setShowGenerator(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
                <CardDescription>View and manage generated reports</CardDescription>
              </CardHeader>

              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Generated</TableHead>
                      <TableHead>Generated By</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{report.name}</div>
                            <div className="text-sm text-muted-foreground font-mono">{report.id}</div>
                          </div>
                        </TableCell>
                        <TableCell>{report.type}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(report.status)}
                            {getStatusBadge(report.status)}
                          </div>
                        </TableCell>
                        <TableCell>{new Date(report.generatedAt).toLocaleDateString()}</TableCell>
                        <TableCell>{report.generatedBy}</TableCell>
                        <TableCell>{report.size}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {report.status === "Completed" && (
                              <Button variant="outline" size="sm">
                                <Download className="h-4 w-4 mr-1" />
                                Download
                              </Button>
                            )}
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
          {activeTab === "templates" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {reportTemplates.map((template) => (
                <Card key={template.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <Badge variant="outline">{template.category}</Badge>
                    </div>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Frequency:</span>
                        <span>{template.frequency}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Last Generated:</span>
                        <span>{template.lastGenerated}</span>
                      </div>
                      <div className="flex justify-between pt-2">
                        <Button variant="outline" size="sm">
                          Configure
                        </Button>
                        <Button size="sm">Generate Now</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          {activeTab === "performance" && <PerformanceAnalytics />}
        </div>
      </div>

      {/* Report Generator Modal */}
      {showGenerator && <ReportGenerator onClose={() => setShowGenerator(false)} />}
    </div>
  )
}
