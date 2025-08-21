"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Zap, Activity, AlertTriangle, CheckCircle } from "lucide-react"
import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts"

export function AnalyticsDashboard() {
  // Mock analytics data
  const energyProductionData = [
    { month: "Jan", production: 1200, target: 1100, efficiency: 89 },
    { month: "Feb", production: 1350, target: 1200, efficiency: 92 },
    { month: "Mar", production: 1450, target: 1300, efficiency: 94 },
    { month: "Apr", production: 1380, target: 1350, efficiency: 91 },
    { month: "May", production: 1520, target: 1400, efficiency: 96 },
    { month: "Jun", production: 1680, target: 1500, efficiency: 98 },
  ]

  const installationTypeData = [
    { name: "Solar", value: 45, color: "hsl(var(--chart-1))" },
    { name: "Wind", value: 30, color: "hsl(var(--chart-2))" },
    { name: "Hydro", value: 15, color: "hsl(var(--chart-3))" },
    { name: "Geothermal", value: 10, color: "hsl(var(--chart-4))" },
  ]

  const deviceHealthData = [
    { category: "Excellent (95-100%)", count: 156, percentage: 62 },
    { category: "Good (80-94%)", count: 78, percentage: 31 },
    { category: "Fair (60-79%)", count: 12, percentage: 5 },
    { category: "Poor (<60%)", count: 5, percentage: 2 },
  ]

  const performanceMetrics = [
    {
      title: "Total Energy Generated",
      value: "8,247 MWh",
      change: "+12.5%",
      trend: "up",
      icon: Zap,
      color: "text-accent",
    },
    {
      title: "Average Efficiency",
      value: "94.2%",
      change: "+2.1%",
      trend: "up",
      icon: Activity,
      color: "text-green-600",
    },
    {
      title: "System Uptime",
      value: "99.1%",
      change: "+0.3%",
      trend: "up",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Active Alerts",
      value: "23",
      change: "-18%",
      trend: "down",
      icon: AlertTriangle,
      color: "text-destructive",
    },
  ]

  const recentTrends = [
    {
      metric: "Energy Production",
      current: "1,680 MWh",
      previous: "1,520 MWh",
      change: "+10.5%",
      trend: "up",
    },
    {
      metric: "Device Health Score",
      current: "94.2%",
      previous: "92.8%",
      change: "+1.4%",
      trend: "up",
    },
    {
      metric: "Error Resolution Time",
      current: "4.2 hrs",
      previous: "5.1 hrs",
      change: "-17.6%",
      trend: "down",
    },
    {
      metric: "Maintenance Efficiency",
      current: "96.8%",
      previous: "94.2%",
      change: "+2.6%",
      trend: "up",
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
                {metric.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Energy Production Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Energy Production vs Target</CardTitle>
            <CardDescription>Monthly energy production compared to targets</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                production: {
                  label: "Actual Production (MWh)",
                  color: "hsl(var(--chart-1))",
                },
                target: {
                  label: "Target Production (MWh)",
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

        {/* Installation Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Installation Distribution</CardTitle>
            <CardDescription>Breakdown by installation type</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Installations",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={installationTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {installationTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {installationTypeData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm">{item.name}</span>
                  <span className="text-sm text-muted-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Device Health Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Device Health Distribution</CardTitle>
            <CardDescription>Health status across all devices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deviceHealthData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.category}</span>
                    <span className="font-medium">{item.count} devices</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Trends</CardTitle>
          <CardDescription>Key metrics comparison with previous period</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentTrends.map((trend, index) => (
              <div key={index} className="p-4 border border-border rounded-lg">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">{trend.metric}</h4>
                  <div className="text-2xl font-bold">{trend.current}</div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Previous: {trend.previous}</span>
                    <div className="flex items-center space-x-1">
                      {trend.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-green-600" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-green-600" />
                      )}
                      <span className="text-green-600 font-medium">{trend.change}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Real-time Alerts Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Alert Summary</CardTitle>
            <CardDescription>Current system alerts by severity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border border-destructive rounded-lg">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <div>
                    <div className="font-medium">Critical Alerts</div>
                    <div className="text-sm text-muted-foreground">Require immediate attention</div>
                  </div>
                </div>
                <Badge variant="destructive">3</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border border-accent rounded-lg">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-5 w-5 text-accent" />
                  <div>
                    <div className="font-medium">High Priority</div>
                    <div className="text-sm text-muted-foreground">Should be addressed soon</div>
                  </div>
                </div>
                <Badge variant="secondary">8</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Activity className="h-5 w-5 text-blue-500" />
                  <div>
                    <div className="font-medium">Medium Priority</div>
                    <div className="text-sm text-muted-foreground">Monitor and plan resolution</div>
                  </div>
                </div>
                <Badge variant="outline">12</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Performance Score</CardTitle>
            <CardDescription>Overall system health and performance rating</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-6xl font-bold text-green-600">94.2</div>
              <div className="text-lg text-muted-foreground">Overall Performance Score</div>
              <div className="flex justify-center">
                <Badge variant="default" className="text-sm">
                  Excellent Performance
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-accent">98.1%</div>
                  <div className="text-xs text-muted-foreground">Uptime</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">96.8%</div>
                  <div className="text-xs text-muted-foreground">Efficiency</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-500">87.5%</div>
                  <div className="text-xs text-muted-foreground">Health</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
