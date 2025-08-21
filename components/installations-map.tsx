"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapFilters } from "@/components/map-filters"
import { MapMarker } from "@/components/map-marker"
import { MapPin, Layers, Maximize2 } from "lucide-react"

// Mock installation data with coordinates
const installations = [
  {
    id: "1",
    name: "Solar Farm Alpha",
    type: "Solar",
    location: "California, USA",
    status: "Active",
    capacity: "50 MW",
    health: 98.5,
    coordinates: { x: 15, y: 60 }, // Percentage positions on the map
    devices: 125,
    currentOutput: "42.3 MW",
  },
  {
    id: "2",
    name: "Wind Farm Beta",
    type: "Wind",
    location: "Texas, USA",
    status: "Maintenance",
    capacity: "75 MW",
    health: 85.2,
    coordinates: { x: 35, y: 45 },
    devices: 89,
    currentOutput: "58.1 MW",
  },
  {
    id: "3",
    name: "Hydro Plant Gamma",
    type: "Hydro",
    location: "Oregon, USA",
    status: "Active",
    capacity: "100 MW",
    health: 96.8,
    coordinates: { x: 8, y: 25 },
    devices: 67,
    currentOutput: "87.5 MW",
  },
  {
    id: "4",
    name: "Geothermal Delta",
    type: "Geothermal",
    location: "Nevada, USA",
    status: "Offline",
    capacity: "25 MW",
    health: 0,
    coordinates: { x: 12, y: 50 },
    devices: 45,
    currentOutput: "0 MW",
  },
  {
    id: "5",
    name: "Nuclear Plant Echo",
    type: "Nuclear",
    location: "Arizona, USA",
    status: "Active",
    capacity: "200 MW",
    health: 94.2,
    coordinates: { x: 25, y: 65 },
    devices: 234,
    currentOutput: "185.7 MW",
  },
]

export function InstallationsMap() {
  const [selectedInstallation, setSelectedInstallation] = useState(null)
  const [filteredInstallations, setFilteredInstallations] = useState(installations)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const handleMarkerClick = (installation) => {
    setSelectedInstallation(installation)
  }

  const handleFilterChange = (filters) => {
    let filtered = installations

    if (filters.types.length > 0) {
      filtered = filtered.filter((inst) => filters.types.includes(inst.type))
    }

    if (filters.statuses.length > 0) {
      filtered = filtered.filter((inst) => filters.statuses.includes(inst.status))
    }

    setFilteredInstallations(filtered)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-500"
      case "Maintenance":
        return "bg-accent"
      case "Offline":
        return "bg-destructive"
      default:
        return "bg-muted"
    }
  }

  return (
    <div className="space-y-6">
      {/* Map Controls */}
      <div className="flex items-center justify-between">
        <MapFilters onFilterChange={handleFilterChange} />
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Layers className="h-4 w-4 mr-2" />
            Layers
          </Button>
          <Button variant="outline" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
            <Maximize2 className="h-4 w-4 mr-2" />
            {isFullscreen ? "Exit" : "Fullscreen"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Container */}
        <div className={`${isFullscreen ? "lg:col-span-4" : "lg:col-span-3"}`}>
          <Card className="h-[600px]">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-primary" />
                Installation Locations
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative h-[520px] bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
                {/* Mock map background with geographic features */}
                <div className="absolute inset-0">
                  {/* Coastlines and geographic features */}
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path
                      d="M0,20 Q20,15 40,25 T80,30 L100,35 L100,100 L0,100 Z"
                      fill="rgba(59, 130, 246, 0.1)"
                      stroke="rgba(59, 130, 246, 0.3)"
                      strokeWidth="0.5"
                    />
                    <path
                      d="M10,40 Q30,35 50,45 T90,50 L100,55 L100,100 L0,100 Z"
                      fill="rgba(34, 197, 94, 0.1)"
                      stroke="rgba(34, 197, 94, 0.3)"
                      strokeWidth="0.5"
                    />
                  </svg>

                  {/* Grid lines */}
                  <div className="absolute inset-0 opacity-20">
                    {Array.from({ length: 11 }).map((_, i) => (
                      <div key={`v-${i}`} className="absolute h-full w-px bg-border" style={{ left: `${i * 10}%` }} />
                    ))}
                    {Array.from({ length: 11 }).map((_, i) => (
                      <div key={`h-${i}`} className="absolute w-full h-px bg-border" style={{ top: `${i * 10}%` }} />
                    ))}
                  </div>
                </div>

                {/* Installation Markers */}
                {filteredInstallations.map((installation) => (
                  <MapMarker
                    key={installation.id}
                    installation={installation}
                    onClick={() => handleMarkerClick(installation)}
                    isSelected={selectedInstallation?.id === installation.id}
                  />
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm border border-border rounded-lg p-3">
                  <h4 className="text-sm font-medium mb-2">Status Legend</h4>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span>Active</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-3 h-3 rounded-full bg-accent"></div>
                      <span>Maintenance</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs">
                      <div className="w-3 h-3 rounded-full bg-destructive"></div>
                      <span>Offline</span>
                    </div>
                  </div>
                </div>

                {/* Scale */}
                <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm border border-border rounded-lg p-2">
                  <div className="flex items-center space-x-2 text-xs">
                    <div className="w-16 h-px bg-foreground"></div>
                    <span>500 km</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Installation Details Panel */}
        {!isFullscreen && (
          <div className="lg:col-span-1">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle>Installation Details</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedInstallation ? (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">{selectedInstallation.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedInstallation.location}</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Badge
                        variant={
                          selectedInstallation.status === "Active"
                            ? "default"
                            : selectedInstallation.status === "Maintenance"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {selectedInstallation.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{selectedInstallation.type}</span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Capacity:</span>
                        <span className="text-sm font-medium">{selectedInstallation.capacity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Current Output:</span>
                        <span className="text-sm font-medium text-accent">{selectedInstallation.currentOutput}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Health:</span>
                        <span
                          className={`text-sm font-medium ${
                            selectedInstallation.health >= 95
                              ? "text-green-600"
                              : selectedInstallation.health >= 80
                                ? "text-accent"
                                : "text-destructive"
                          }`}
                        >
                          {selectedInstallation.health}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Devices:</span>
                        <span className="text-sm font-medium">{selectedInstallation.devices}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <Button className="w-full" asChild>
                        <a href={`/installations/${selectedInstallation.id}`}>View Details</a>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-center">
                    <div>
                      <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Click on a marker to view installation details</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Installations</p>
                <p className="text-2xl font-bold">{filteredInstallations.length}</p>
              </div>
              <MapPin className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-green-600">
                  {filteredInstallations.filter((i) => i.status === "Active").length}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-green-500"></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Maintenance</p>
                <p className="text-2xl font-bold text-accent">
                  {filteredInstallations.filter((i) => i.status === "Maintenance").length}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-accent"></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Capacity</p>
                <p className="text-2xl font-bold">
                  {filteredInstallations.reduce((sum, i) => sum + Number.parseInt(i.capacity), 0)} MW
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-primary"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
