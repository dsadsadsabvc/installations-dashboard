"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Cloud, Sun, Wind, Thermometer, Droplets, Eye, Gauge } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from "recharts"

export function InstallationWeather({ installation }) {
  if (!installation) {
    return <div className="text-center py-8 text-muted-foreground">Ładowanie danych pogodowych...</div>
  }

  // Mock weather data
  const currentWeather = {
    temperature: 22,
    humidity: 65,
    windSpeed: 12,
    windDirection: "SW",
    pressure: 1013,
    visibility: 10,
    uvIndex: 6,
    condition: "Częściowo pochmurno",
    icon: Cloud,
  }

  const weatherForecast = [
    { time: "00:00", temp: 18, humidity: 70, wind: 8, solar: 0 },
    { time: "03:00", temp: 16, humidity: 75, wind: 6, solar: 0 },
    { time: "06:00", temp: 19, humidity: 68, wind: 10, solar: 20 },
    { time: "09:00", temp: 22, humidity: 60, wind: 12, solar: 65 },
    { time: "12:00", temp: 26, humidity: 55, wind: 15, solar: 95 },
    { time: "15:00", temp: 28, humidity: 50, wind: 18, solar: 85 },
    { time: "18:00", temp: 25, humidity: 58, wind: 14, solar: 45 },
    { time: "21:00", temp: 21, humidity: 65, wind: 10, solar: 5 },
  ]

  const weatherImpact = [
    { date: "2024-01-01", production: 1680, weather: "sunny", efficiency: 96 },
    { date: "2024-01-02", production: 1420, weather: "cloudy", efficiency: 84 },
    { date: "2024-01-03", production: 890, weather: "rainy", efficiency: 52 },
    { date: "2024-01-04", production: 1580, weather: "sunny", efficiency: 94 },
    { date: "2024-01-05", production: 1320, weather: "partly_cloudy", efficiency: 78 },
    { date: "2024-01-06", production: 1750, weather: "sunny", efficiency: 98 },
    { date: "2024-01-07", production: 1650, weather: "sunny", efficiency: 95 },
  ]

  const weatherAlerts = [
    {
      type: "warning",
      title: "Silny wiatr",
      description: "Przewidywane porywy wiatru do 45 km/h w ciągu najbliższych 6 godzin",
      time: "Za 2 godziny",
      impact: "Możliwe zmniejszenie wydajności turbin wiatrowych",
    },
    {
      type: "info",
      title: "Optymalne warunki słoneczne",
      description: "Bezchmurne niebo przez następne 4 godziny",
      time: "Teraz",
      impact: "Zwiększona wydajność paneli słonecznych o 15%",
    },
  ]

  const weatherMetrics = [
    {
      title: "Temperatura",
      value: `${currentWeather.temperature}°C`,
      icon: Thermometer,
      color: "text-orange-500",
    },
    {
      title: "Wilgotność",
      value: `${currentWeather.humidity}%`,
      icon: Droplets,
      color: "text-blue-500",
    },
    {
      title: "Prędkość wiatru",
      value: `${currentWeather.windSpeed} km/h`,
      icon: Wind,
      color: "text-green-500",
    },
    {
      title: "Ciśnienie",
      value: `${currentWeather.pressure} hPa`,
      icon: Gauge,
      color: "text-purple-500",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Current Weather */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <currentWeather.icon className="h-5 w-5" />
              <span>Aktualna pogoda</span>
            </CardTitle>
            <CardDescription>Warunki meteorologiczne dla {installation.name}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-4xl font-bold">{currentWeather.temperature}°C</div>
              <div className="text-lg text-muted-foreground">{currentWeather.condition}</div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Wind className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {currentWeather.windSpeed} km/h {currentWeather.windDirection}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Droplets className="h-4 w-4 text-muted-foreground" />
                  <span>{currentWeather.humidity}%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Gauge className="h-4 w-4 text-muted-foreground" />
                  <span>{currentWeather.pressure} hPa</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span>{currentWeather.visibility} km</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Metryki pogodowe</CardTitle>
            <CardDescription>Kluczowe parametry wpływające na wydajność</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {weatherMetrics.map((metric, index) => (
                <div key={index} className="text-center p-4 border border-border rounded-lg">
                  <metric.icon className={`h-8 w-8 mx-auto mb-2 ${metric.color}`} />
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="text-sm text-muted-foreground">{metric.title}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weather Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>Prognoza 24-godzinna</CardTitle>
          <CardDescription>Temperatura, wilgotność i potencjał słoneczny</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              temp: {
                label: "Temperatura (°C)",
                color: "hsl(var(--chart-1))",
              },
              solar: {
                label: "Potencjał słoneczny (%)",
                color: "hsl(var(--chart-2))",
              },
              wind: {
                label: "Prędkość wiatru (km/h)",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weatherForecast}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="temp" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                <Line type="monotone" dataKey="solar" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                <Line type="monotone" dataKey="wind" stroke="hsl(var(--chart-3))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Weather Impact on Production */}
      <Card>
        <CardHeader>
          <CardTitle>Wpływ pogody na produkcję</CardTitle>
          <CardDescription>Korelacja między warunkami pogodowymi a wydajnością instalacji</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              production: {
                label: "Produkcja energii (MWh)",
                color: "hsl(var(--chart-1))",
              },
              efficiency: {
                label: "Wydajność (%)",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weatherImpact}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(value) => new Date(value).toLocaleDateString()} />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  type="monotone"
                  dataKey="production"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1))"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="efficiency"
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2))"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Weather Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Alerty pogodowe</CardTitle>
            <CardDescription>Ostrzeżenia i informacje o warunkach pogodowych</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weatherAlerts.map((alert, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-lg ${
                    alert.type === "warning"
                      ? "border-destructive bg-destructive/5"
                      : "border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium">{alert.title}</h4>
                        <Badge variant={alert.type === "warning" ? "destructive" : "default"} className="text-xs">
                          {alert.time}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{alert.description}</p>
                      <p className="text-xs font-medium">{alert.impact}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Optymalizacja pogodowa</CardTitle>
            <CardDescription>Rekomendacje na podstawie prognoz</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Sun className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-green-800 dark:text-green-200">Optymalne warunki słoneczne</h4>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Następne 4 godziny będą idealne dla produkcji energii słonecznej. Rozważ zwiększenie obciążenia.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Cloud className="h-4 w-4 mr-2" />
                  Pobierz raport pogodowy
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Wind className="h-4 w-4 mr-2" />
                  Konfiguruj alerty pogodowe
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Sun className="h-4 w-4 mr-2" />
                  Analiza wpływu pogody
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
