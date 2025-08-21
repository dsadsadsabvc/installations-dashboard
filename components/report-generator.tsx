"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, FileText, Download, Settings } from "lucide-react"

export function ReportGenerator({ onClose }) {
  const [reportName, setReportName] = useState("")
  const [reportType, setReportType] = useState("")
  const [dateRange, setDateRange] = useState({ from: null, to: null })
  const [selectedInstallations, setSelectedInstallations] = useState([])
  const [selectedMetrics, setSelectedMetrics] = useState([])
  const [format, setFormat] = useState("pdf")
  const [description, setDescription] = useState("")

  const installations = [
    { id: "1", name: "Solar Farm Alpha" },
    { id: "2", name: "Wind Farm Beta" },
    { id: "3", name: "Hydro Plant Gamma" },
    { id: "4", name: "Geothermal Delta" },
  ]

  const metrics = [
    { id: "energy", label: "Energy Production" },
    { id: "efficiency", label: "System Efficiency" },
    { id: "health", label: "Device Health" },
    { id: "uptime", label: "System Uptime" },
    { id: "errors", label: "Error Analysis" },
    { id: "maintenance", label: "Maintenance Records" },
    { id: "weather", label: "Weather Impact" },
    { id: "performance", label: "Performance Trends" },
  ]

  const handleInstallationChange = (installationId, checked) => {
    if (checked) {
      setSelectedInstallations([...selectedInstallations, installationId])
    } else {
      setSelectedInstallations(selectedInstallations.filter((id) => id !== installationId))
    }
  }

  const handleMetricChange = (metricId, checked) => {
    if (checked) {
      setSelectedMetrics([...selectedMetrics, metricId])
    } else {
      setSelectedMetrics(selectedMetrics.filter((id) => id !== metricId))
    }
  }

  const handleGenerate = () => {
    // Mock report generation
    console.log("Generating report with:", {
      reportName,
      reportType,
      dateRange,
      selectedInstallations,
      selectedMetrics,
      format,
      description,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2 text-primary" />
                Generate Custom Report
              </CardTitle>
              <CardDescription>Create a customized report with specific data and metrics</CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              ×
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="reportName">Report Name</Label>
                <Input
                  id="reportName"
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                  placeholder="Enter report name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reportType">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="performance">Performance Analysis</SelectItem>
                    <SelectItem value="health">Health Summary</SelectItem>
                    <SelectItem value="production">Production Report</SelectItem>
                    <SelectItem value="maintenance">Maintenance Report</SelectItem>
                    <SelectItem value="incidents">Incident Analysis</SelectItem>
                    <SelectItem value="custom">Custom Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Output Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                    <SelectItem value="csv">CSV Data</SelectItem>
                    <SelectItem value="json">JSON Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Date Range</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.from ? format(dateRange.from, "PPP") : "From date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dateRange.from}
                        onSelect={(date) => setDateRange({ ...dateRange, from: date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.to ? format(dateRange.to, "PPP") : "To date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={dateRange.to}
                        onSelect={(date) => setDateRange({ ...dateRange, to: date })}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add a description for this report..."
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Installation Selection */}
          <div className="space-y-4">
            <div>
              <Label className="text-base font-medium">Select Installations</Label>
              <p className="text-sm text-muted-foreground">Choose which installations to include in the report</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {installations.map((installation) => (
                <div key={installation.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`installation-${installation.id}`}
                    checked={selectedInstallations.includes(installation.id)}
                    onCheckedChange={(checked) => handleInstallationChange(installation.id, checked)}
                  />
                  <Label htmlFor={`installation-${installation.id}`} className="text-sm">
                    {installation.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics Selection */}
          <div className="space-y-4">
            <div>
              <Label className="text-base font-medium">Select Metrics</Label>
              <p className="text-sm text-muted-foreground">Choose which data points to include in the report</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {metrics.map((metric) => (
                <div key={metric.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`metric-${metric.id}`}
                    checked={selectedMetrics.includes(metric.id)}
                    onCheckedChange={(checked) => handleMetricChange(metric.id, checked)}
                  />
                  <Label htmlFor={`metric-${metric.id}`} className="text-sm">
                    {metric.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Advanced Options */}
          <div className="space-y-4">
            <div>
              <Label className="text-base font-medium">Advanced Options</Label>
              <p className="text-sm text-muted-foreground">Additional report configuration</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="include-charts" defaultChecked />
                <Label htmlFor="include-charts" className="text-sm">
                  Include Charts & Graphs
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="include-raw-data" />
                <Label htmlFor="include-raw-data" className="text-sm">
                  Include Raw Data
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="schedule-recurring" />
                <Label htmlFor="schedule-recurring" className="text-sm">
                  Schedule Recurring
                </Label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-border">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Save Template
            </Button>
            <Button onClick={handleGenerate}>
              <Download className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
