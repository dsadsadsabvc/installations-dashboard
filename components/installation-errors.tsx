"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, CheckCircle, Clock, Search } from "lucide-react"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts"

export function InstallationErrors({ installation }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  if (!installation) {
    return <div className="text-center py-8 text-muted-foreground">Ładowanie danych błędów...</div>
  }

  // Mock errors data
  const errors = [
    {
      id: "ERR-001",
      title: "Spadek wydajności paneli słonecznych",
      description: "Wykryto 15% spadek wydajności w sektorze A",
      severity: "High",
      status: "Open",
      device: "Panel Array A1-A5",
      timestamp: "2024-01-15T10:30:00Z",
      resolvedAt: null,
      assignedTo: "Jan Kowalski",
      category: "Performance",
    },
    {
      id: "ERR-002",
      title: "Błąd komunikacji z inwerterem",
      description: "Utrata połączenia z inwerterem INV-03",
      severity: "Critical",
      status: "In Progress",
      device: "Inverter INV-03",
      timestamp: "2024-01-15T09:15:00Z",
      resolvedAt: null,
      assignedTo: "Anna Nowak",
      category: "Communication",
    },
    {
      id: "ERR-003",
      title: "Przekroczenie temperatury",
      description: "Temperatura transformatora przekroczyła 85°C",
      severity: "Medium",
      status: "Resolved",
      device: "Transformer T1",
      timestamp: "2024-01-14T14:20:00Z",
      resolvedAt: "2024-01-14T16:45:00Z",
      assignedTo: "Piotr Wiśniewski",
      category: "Temperature",
    },
    {
      id: "ERR-004",
      title: "Nieprawidłowe odczyty czujnika",
      description: "Czujnik wiatru pokazuje nieprawidłowe wartości",
      severity: "Low",
      status: "Open",
      device: "Wind Sensor WS-01",
      timestamp: "2024-01-15T11:45:00Z",
      resolvedAt: null,
      assignedTo: "Maria Zielińska",
      category: "Sensor",
    },
  ]

  // Mock chart data
  const errorTrendsData = [
    { date: "2024-01-08", critical: 2, high: 5, medium: 8, low: 12 },
    { date: "2024-01-09", critical: 1, high: 4, medium: 6, low: 10 },
    { date: "2024-01-10", critical: 3, high: 6, medium: 9, low: 15 },
    { date: "2024-01-11", critical: 1, high: 3, medium: 7, low: 11 },
    { date: "2024-01-12", critical: 2, high: 4, medium: 5, low: 8 },
    { date: "2024-01-13", critical: 0, high: 2, medium: 4, low: 6 },
    { date: "2024-01-14", critical: 1, high: 3, medium: 6, low: 9 },
  ]

  const resolutionTimeData = [
    { category: "Critical", avgTime: 2.5, target: 2.0 },
    { category: "High", avgTime: 8.2, target: 8.0 },
    { category: "Medium", avgTime: 24.5, target: 24.0 },
    { category: "Low", avgTime: 72.1, target: 72.0 },
  ]

  const getSeverityBadge = (severity: string) => {
    const variants = {
      Critical: "destructive",
      High: "destructive",
      Medium: "secondary",
      Low: "outline",
    }
    const labels = {
      Critical: "Krytyczny",
      High: "Wysoki",
      Medium: "Średni",
      Low: "Niski",
    }
    return <Badge variant={variants[severity]}>{labels[severity]}</Badge>
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      Open: "destructive",
      "In Progress": "secondary",
      Resolved: "default",
    }
    const labels = {
      Open: "Otwarty",
      "In Progress": "W trakcie",
      Resolved: "Rozwiązany",
    }
    return <Badge variant={variants[status]}>{labels[status]}</Badge>
  }

  const filteredErrors = errors.filter((error) => {
    const matchesSearch =
      error.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      error.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      error.device.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = severityFilter === "all" || error.severity === severityFilter
    const matchesStatus = statusFilter === "all" || error.status === statusFilter
    return matchesSearch && matchesSeverity && matchesStatus
  })

  const errorStats = {
    total: errors.length,
    open: errors.filter((e) => e.status === "Open").length,
    inProgress: errors.filter((e) => e.status === "In Progress").length,
    resolved: errors.filter((e) => e.status === "Resolved").length,
    critical: errors.filter((e) => e.severity === "Critical").length,
  }

  return (
    <div className="space-y-6">
      {/* Error Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Wszystkie błędy</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">{errorStats.total}</div>
            <p className="text-xs text-muted-foreground">Łącznie w systemie</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Otwarte</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-destructive">{errorStats.open}</div>
            <p className="text-xs text-muted-foreground">Wymagają uwagi</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">W trakcie</CardTitle>
            <Clock className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-accent">{errorStats.inProgress}</div>
            <p className="text-xs text-muted-foreground">Są rozwiązywane</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rozwiązane</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-green-600">{errorStats.resolved}</div>
            <p className="text-xs text-muted-foreground">Ten miesiąc</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Krytyczne</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans text-destructive">{errorStats.critical}</div>
            <p className="text-xs text-muted-foreground">Najwyższy priorytet</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Trendy błędów</CardTitle>
            <CardDescription>Liczba błędów według ważności w ostatnim tygodniu</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                critical: { label: "Krytyczne", color: "hsl(var(--destructive))" },
                high: { label: "Wysokie", color: "hsl(var(--accent))" },
                medium: { label: "Średnie", color: "hsl(var(--primary))" },
                low: { label: "Niskie", color: "hsl(var(--muted-foreground))" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={errorTrendsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString("pl-PL")} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="critical" stroke="hsl(var(--destructive))" strokeWidth={3} />
                  <Line type="monotone" dataKey="high" stroke="hsl(var(--accent))" strokeWidth={2} />
                  <Line type="monotone" dataKey="medium" stroke="hsl(var(--primary))" strokeWidth={2} />
                  <Line type="monotone" dataKey="low" stroke="hsl(var(--muted-foreground))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Czas rozwiązywania</CardTitle>
            <CardDescription>Średni czas rozwiązywania błędów (godziny)</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                avgTime: { label: "Średni czas", color: "hsl(var(--primary))" },
                target: { label: "Cel", color: "hsl(var(--muted-foreground))" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={resolutionTimeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="target" fill="hsl(var(--muted-foreground))" opacity={0.3} />
                  <Bar dataKey="avgTime" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Error Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Lista błędów</CardTitle>
              <CardDescription>Błędy i alerty dla instalacji {installation.name}</CardDescription>
            </div>
            <Button className="bg-primary">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Zgłoś błąd
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Szukaj błędów..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie</SelectItem>
                <SelectItem value="Critical">Krytyczne</SelectItem>
                <SelectItem value="High">Wysokie</SelectItem>
                <SelectItem value="Medium">Średnie</SelectItem>
                <SelectItem value="Low">Niskie</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie</SelectItem>
                <SelectItem value="Open">Otwarte</SelectItem>
                <SelectItem value="In Progress">W trakcie</SelectItem>
                <SelectItem value="Resolved">Rozwiązane</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {filteredErrors.map((error) => (
              <div key={error.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-mono text-sm text-muted-foreground">{error.id}</span>
                      {getSeverityBadge(error.severity)}
                      {getStatusBadge(error.status)}
                    </div>
                    <h4 className="font-medium text-lg mb-1">{error.title}</h4>
                    <p className="text-muted-foreground text-sm mb-2">{error.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span>Urządzenie: {error.device}</span>
                      <span>•</span>
                      <span>Przypisane: {error.assignedTo}</span>
                      <span>•</span>
                      <span>{new Date(error.timestamp).toLocaleString("pl-PL")}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      Szczegóły
                    </Button>
                    {error.status !== "Resolved" && (
                      <Button size="sm" className="bg-primary">
                        {error.status === "Open" ? "Rozpocznij" : "Kontynuuj"}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
