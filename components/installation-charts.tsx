"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart3, TrendingUp, Zap, Activity } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts"

export function InstallationCharts({ installation }) {
  // Mock chart data
  const powerOutputData = [
    { time: "00:00", output: 0 },
    { time: "06:00", output: 15 },
    { time: "09:00", output: 35 },
    { time: "12:00", output: 42 },
    { time: "15:00", output: 38 },
    { time: "18:00", output: 20 },
    { time: "21:00", output: 5 },
    { time: "24:00", output: 0 },
  ]

  const efficiencyData = [
    { month: "Jan", efficiency: 82 },
    { month: "Feb", efficiency: 85 },
    { month: "Mar", efficiency: 88 },
    { month: "Apr", efficiency: 84 },
    { month: "May", efficiency: 87 },
    { month: "Jun", efficiency: 89 },
  ]

  const deviceHealthData = [
    { device: "Inv-1", health: 98 },
    { device: "Inv-2", health: 95 },
    { device: "Trans-A", health: 78 },
    { device: "Ctrl", health: 99 },
    { device: "Sensor", health: 92 },
  ]

  const performanceData = [
    { time: "Week 1", planned: 280, actual: 275 },
    { time: "Week 2", planned: 290, actual: 285 },
    { time: "Week 3", planned: 285, actual: 290 },
    { time: "Week 4", planned: 295, actual: 288 },
  ]

  if (!installation) {
    return <div className="text-center py-8 text-muted-foreground">Ładowanie wykresów...</div>
  }

  return (
    <div className="space-y-6">
      {/* Chart Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Peak Output Today</CardTitle>
            <Zap className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">42.3 MW</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
              +5% from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Efficiency</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">86.2%</div>
            <p className="text-xs text-muted-foreground flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1 text-green-600" />
              +2% this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Energy Generated</CardTitle>
            <BarChart3 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">1,247 MWh</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Performance</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">97.8%</div>
            <p className="text-xs text-muted-foreground">vs planned output</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Power Output Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Power Output</CardTitle>
            <CardDescription>Power generation throughout the day</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                output: {
                  label: "Power Output (MW)",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={powerOutputData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="output"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1))"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Efficiency Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Efficiency Trend</CardTitle>
            <CardDescription>Monthly efficiency performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                efficiency: {
                  label: "Efficiency (%)",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={efficiencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="efficiency" stroke="hsl(var(--chart-2))" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Device Health */}
        <Card>
          <CardHeader>
            <CardTitle>Device Health Status</CardTitle>
            <CardDescription>Health percentage by device</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                health: {
                  label: "Health (%)",
                  color: "hsl(var(--chart-3))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={deviceHealthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="device" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="health" fill="hsl(var(--chart-3))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Performance vs Planned */}
        <Card>
          <CardHeader>
            <CardTitle>Performance vs Planned</CardTitle>
            <CardDescription>Actual vs planned output comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                planned: {
                  label: "Planned (MWh)",
                  color: "hsl(var(--chart-4))",
                },
                actual: {
                  label: "Actual (MWh)",
                  color: "hsl(var(--chart-5))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="planned" fill="hsl(var(--chart-4))" />
                  <Bar dataKey="actual" fill="hsl(var(--chart-5))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
