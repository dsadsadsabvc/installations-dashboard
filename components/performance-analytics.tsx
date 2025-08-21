"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, Zap, Activity, Clock, Target } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts"

export function PerformanceAnalytics() {
  // Mock performance data
  const efficiencyTrends = [
    { date: "2024-01-01", solar: 89, wind: 85, hydro: 92, overall: 88.7 },
    { date: "2024-01-02", solar: 91, wind: 87, hydro: 94, overall: 90.7 },
    { date: "2024-01-03", solar: 88, wind: 89, hydro: 91, overall: 89.3 },
    { date: "2024-01-04", solar: 93, wind: 86, hydro: 95, overall: 91.3 },
    { date: "2024-01-05", solar: 90, wind: 88, hydro: 93, overall: 90.3 },
    { date: "2024-01-06", solar: 94, wind: 90, hydro: 96, overall: 93.3 },
    { date: "2024-01-07", solar: 92, wind: 89, hydro: 94, overall: 91.7 },
  ]

  const productionComparison = [
    { installation: "Solar Farm Alpha", current: 1680, target: 1500, lastMonth: 1520 },
    { installation: "Wind Farm Beta", current: 1240, target: 1200, lastMonth: 1180 },
    { installation: "Hydro Plant Gamma", current: 980, target: 950, lastMonth: 920 },
    { installation: "Geothermal Delta", current: 420, target: 400, lastMonth: 380 },
  ]

  const performanceIndicators = [
    {
      title: "Peak Performance",
      value: "96.8%",
      change: "+2.4%",
      trend: "up",
      description: "Highest efficiency achieved this month",
      icon: Target,
    },
    {
      title: "Average Response Time",
      value: "1.2s",
      change: "-0.3s",
      trend: "down",
      description: "System response time improvement",
      icon: Clock,
    },
    {
      title: "Energy Conversion Rate",
      value: "94.2%",
      change: "+1.8%",
      trend: "up",
      description: "Overall energy conversion efficiency",
      icon: Zap,
    },
    {
      title: "Operational Efficiency",
      value: "91.5%",
      change: "+3.2%",
      trend: "up",
      description: "Combined operational performance score",
      icon: Activity,
    },
  ]

  const benchmarkData = [
    { metric: "Energy Output", current: 94.2, industry: 87.5, target: 95.0 },
    { metric: "Uptime", current: 99.1, industry: 96.8, target: 99.5 },
    { metric: "Efficiency", current: 91.8, industry: 89.2, target: 93.0 },
    { metric: "Response Time", current: 88.5, industry: 85.0, target: 90.0 },
  ]

  return (
    <div className="space-y-6">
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
                {indicator.change} from last period
              </p>
              <p className="text-xs text-muted-foreground mt-1">{indicator.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Efficiency Trends */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Efficiency Trends</CardTitle>
                <CardDescription>Daily efficiency by installation type</CardDescription>
              </div>
              <Select defaultValue="7days">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                solar: {
                  label: "Solar",
                  color: "hsl(var(--chart-1))",
                },
                wind: {
                  label: "Wind",
                  color: "hsl(var(--chart-2))",
                },
                hydro: {
                  label: "Hydro",
                  color: "hsl(var(--chart-3))",
                },
                overall: {
                  label: "Overall",
                  color: "hsl(var(--chart-4))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={efficiencyTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
                  <YAxis domain={[80, 100]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="solar" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                  <Line type="monotone" dataKey="wind" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                  <Line type="monotone" dataKey="hydro" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                  <Line
                    type="monotone"
                    dataKey="overall"
                    stroke="hsl(var(--chart-4))"
                    strokeWidth={3}
                    strokeDasharray="5 5"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Production vs Target */}
        <Card>
          <CardHeader>
            <CardTitle>Production vs Target</CardTitle>
            <CardDescription>Current month performance against targets</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                current: {
                  label: "Current Production (MWh)",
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
                <BarChart data={productionComparison} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="installation" type="category" width={120} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="target" fill="hsl(var(--chart-2))" opacity={0.6} />
                  <Bar dataKey="current" fill="hsl(var(--chart-1))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Benchmark Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Benchmarks</CardTitle>
          <CardDescription>Compare your performance against industry standards and targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {benchmarkData.map((benchmark, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{benchmark.metric}</span>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-muted-foreground">Industry: {benchmark.industry}%</span>
                    <span className="text-muted-foreground">Target: {benchmark.target}%</span>
                    <span className="font-medium">Current: {benchmark.current}%</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full bg-muted rounded-full h-3">
                    <div
                      className="bg-primary h-3 rounded-full transition-all duration-500"
                      style={{ width: `${benchmark.current}%` }}
                    ></div>
                  </div>
                  <div
                    className="absolute top-0 h-3 w-1 bg-accent rounded-full"
                    style={{ left: `${benchmark.industry}%` }}
                    title={`Industry Average: ${benchmark.industry}%`}
                  ></div>
                  <div
                    className="absolute top-0 h-3 w-1 bg-green-600 rounded-full"
                    style={{ left: `${benchmark.target}%` }}
                    title={`Target: ${benchmark.target}%`}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Insights</CardTitle>
            <CardDescription>AI-powered recommendations for optimization</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800 rounded-lg">
                <div className="flex items-start space-x-3">
                  <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-800 dark:text-green-200">Efficiency Improvement</h4>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Solar Farm Alpha shows 15% efficiency gain after recent maintenance. Consider applying similar
                      optimization to other solar installations.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-accent/20 bg-accent/5 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Activity className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <h4 className="font-medium">Predictive Maintenance</h4>
                    <p className="text-sm text-muted-foreground">
                      Wind Farm Beta turbines show early signs of wear. Schedule maintenance in the next 2 weeks to
                      prevent efficiency loss.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Target className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-800 dark:text-blue-200">Target Achievement</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300">
                      All installations are exceeding monthly targets by an average of 8.5%. Consider raising targets
                      for next quarter.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common performance optimization tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Generate Performance Report
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Activity className="h-4 w-4 mr-2" />
                Schedule Optimization Review
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Target className="h-4 w-4 mr-2" />
                Update Performance Targets
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Clock className="h-4 w-4 mr-2" />
                Configure Alert Thresholds
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
