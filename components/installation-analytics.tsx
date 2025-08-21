"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, Zap, Activity, AlertTriangle, CheckCircle, Target, Clock } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from "recharts"

export function InstallationAnalytics({ installation }) {
  if (!installation) {
    return <div className="text-center py-8 text-muted-foreground">Ładowanie analityki instalacji...</div>
  }

  // Mock analytics data specific to this installation
  const performanceMetrics = [
    {
      title: "Produkcja energii",
      value: "1,680 MWh",
      change: "+12.5%",
      trend: "up",
      icon: Zap,
      color: "text-accent",
    },
    {
      title: "Wydajność średnia",
      value: "94.2%",
      change: "+2.1%",
      trend: "up",
      icon: Activity,
      color: "text-green-600",
    },
    {
      title: "Czas pracy",
      value: "99.1%",
      change: "+0.3%",
      trend: "up",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Aktywne alerty",
      value: "3",
      change: "-2",
      trend: "down",
      icon: AlertTriangle,
      color: "text-destructive",
    },
  ]

  const energyProductionData = [
    { month: "Sty", production: 1200, target: 1100, efficiency: 89 },
    { month: "Lut", production: 1350, target: 1200, efficiency: 92 },
    { month: "Mar", production: 1450, target: 1300, efficiency: 94 },
    { month: "Kwi", production: 1380, target: 1350, efficiency: 91 },
    { month: "Maj", production: 1520, target: 1400, efficiency: 96 },
    { month: "Cze", production: 1680, target: 1500, efficiency: 98 },
  ]

  const efficiencyTrends = [
    { date: "2024-01-01", efficiency: 89, temperature: 22, load: 85 },
    { date: "2024-01-02", efficiency: 91, temperature: 24, load: 88 },
    { date: "2024-01-03", efficiency: 88, temperature: 19, load: 82 },
    { date: "2024-01-04", efficiency: 93, temperature: 26, load: 91 },
    { date: "2024-01-05", efficiency: 90, temperature: 23, load: 87 },
    { date: "2024-01-06", efficiency: 94, temperature: 25, load: 93 },
    { date: "2024-01-07", efficiency: 92, temperature: 24, load: 89 },
  ]

  const deviceStatusData = [
    { name: "Sprawne", value: 85, color: "hsl(var(--chart-1))" },
    { name: "Ostrzeżenie", value: 12, color: "hsl(var(--chart-2))" },
    { name: "Błąd", value: 3, color: "hsl(var(--chart-3))" },
  ]

  const performanceIndicators = [
    {
      title: "Szczytowa wydajność",
      value: "96.8%",
      change: "+2.4%",
      trend: "up",
      description: "Najwyższa wydajność w tym miesiącu",
      icon: Target,
    },
    {
      title: "Średni czas odpowiedzi",
      value: "1.2s",
      change: "-0.3s",
      trend: "down",
      description: "Poprawa czasu odpowiedzi systemu",
      icon: Clock,
    },
    {
      title: "Współczynnik konwersji",
      value: "94.2%",
      change: "+1.8%",
      trend: "up",
      description: "Ogólna wydajność konwersji energii",
      icon: Zap,
    },
    {
      title: "Wydajność operacyjna",
      value: "91.5%",
      change: "+3.2%",
      trend: "up",
      description: "Łączny wynik wydajności operacyjnej",
      icon: Activity,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Key Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-sans">{metric.value}</div>
              <p className="text-xs text-muted-foreground flex items-center mt-1">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1 text-green-600" />
                )}
                {metric.change} od ostatniego miesiąca
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceIndicators.map((indicator, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{indicator.title}</CardTitle>
              <indicator.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-sans">{indicator.value}</div>
              <p className="text-xs text-muted-foreground flex items-center mt-1">
                {indicator.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1 text-green-600" />
                )}
                {indicator.change} od ostatniego okresu
              </p>
              <p className="text-xs text-muted-foreground mt-1">{indicator.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Energy Production Trends */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Produkcja energii vs cel</CardTitle>
                <CardDescription>Miesięczna produkcja w porównaniu z celami</CardDescription>
              </div>
              <Select defaultValue="6months">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6months">6 miesięcy</SelectItem>
                  <SelectItem value="12months">12 miesięcy</SelectItem>
                  <SelectItem value="24months">24 miesiące</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                production: {
                  label: "Rzeczywista produkcja (MWh)",
                  color: "hsl(var(--chart-1))",
                },
                target: {
                  label: "Cel produkcji (MWh)",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={energyProductionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="target"
                    stackId="1"
                    stroke="hsl(var(--chart-2))"
                    fill="hsl(var(--chart-2))"
                    fillOpacity={0.3}
                  />
                  <Area
                    type="monotone"
                    dataKey="production"
                    stackId="2"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1))"
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Efficiency Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Trendy wydajności</CardTitle>
            <CardDescription>Wydajność w zależności od warunków</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                efficiency: {
                  label: "Wydajność (%)",
                  color: "hsl(var(--chart-1))",
                },
                temperature: {
                  label: "Temperatura (°C)",
                  color: "hsl(var(--chart-2))",
                },
                load: {
                  label: "Obciążenie (%)",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={efficiencyTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="efficiency" stroke="hsl(var(--chart-1))" strokeWidth={3} />
                  <Line type="monotone" dataKey="temperature" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                  <Line type="monotone" dataKey="load" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Device Status and Performance Score */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Status urządzeń</CardTitle>
            <CardDescription>Rozkład stanu urządzeń w instalacji</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Urządzenia",
                },
              }}
              className="h-[250px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {deviceStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="grid grid-cols-1 gap-2 mt-4">
              {deviceStatusData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Wynik wydajności instalacji</CardTitle>
            <CardDescription>Ogólna ocena stanu i wydajności</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold text-green-600">94.2</div>
              <div className="text-lg text-muted-foreground">Ogólny wynik wydajności</div>
              <div className="flex justify-center">
                <Badge variant="default" className="text-sm">
                  Doskonała wydajność
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-accent">98.1%</div>
                  <div className="text-xs text-muted-foreground">Czas pracy</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">96.8%</div>
                  <div className="text-xs text-muted-foreground">Wydajność</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-500">87.5%</div>
                  <div className="text-xs text-muted-foreground">Kondycja</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Szybkie akcje analityczne</CardTitle>
          <CardDescription>Najczęściej używane funkcje analityczne</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <TrendingUp className="h-4 w-4 mr-2" />
              Generuj raport wydajności
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Activity className="h-4 w-4 mr-2" />
              Analiza trendów
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Target className="h-4 w-4 mr-2" />
              Ustaw nowe cele
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Konfiguruj alerty
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
