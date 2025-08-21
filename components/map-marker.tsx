"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"

export function MapMarker({ installation, onClick, isSelected }) {
  const [isHovered, setIsHovered] = useState(false)

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-500 border-green-600"
      case "Maintenance":
        return "bg-accent border-accent"
      case "Offline":
        return "bg-destructive border-destructive"
      default:
        return "bg-muted border-muted"
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case "Solar":
        return "☀️"
      case "Wind":
        return "💨"
      case "Hydro":
        return "💧"
      case "Geothermal":
        return "🌋"
      case "Nuclear":
        return "⚛️"
      default:
        return "⚡"
    }
  }

  return (
    <div
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
      style={{
        left: `${installation.coordinates.x}%`,
        top: `${installation.coordinates.y}%`,
      }}
      onClick={() => onClick(installation)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Marker */}
      <div
        className={`
          w-6 h-6 rounded-full border-2 transition-all duration-200 flex items-center justify-center text-xs
          ${getStatusColor(installation.status)}
          ${isSelected ? "scale-125 shadow-lg" : ""}
          ${isHovered ? "scale-110" : ""}
        `}
      >
        <span className="text-white text-xs">{getTypeIcon(installation.type)}</span>
      </div>

      {/* Pulse animation for active installations */}
      {installation.status === "Active" && (
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
      )}

      {/* Tooltip on hover */}
      {isHovered && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-background border border-border rounded-lg shadow-lg p-3 min-w-48 z-10">
          <div className="space-y-2">
            <div>
              <h4 className="font-semibold text-sm">{installation.name}</h4>
              <p className="text-xs text-muted-foreground">{installation.location}</p>
            </div>

            <div className="flex items-center justify-between">
              <Badge
                variant={
                  installation.status === "Active"
                    ? "default"
                    : installation.status === "Maintenance"
                      ? "secondary"
                      : "destructive"
                }
                className="text-xs"
              >
                {installation.status}
              </Badge>
              <span className="text-xs text-muted-foreground">{installation.type}</span>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Output:</span>
                <span className="font-medium text-accent">{installation.currentOutput}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Health:</span>
                <span
                  className={`font-medium ${
                    installation.health >= 95
                      ? "text-green-600"
                      : installation.health >= 80
                        ? "text-accent"
                        : "text-destructive"
                  }`}
                >
                  {installation.health}%
                </span>
              </div>
            </div>
          </div>

          {/* Tooltip arrow */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
        </div>
      )}
    </div>
  )
}
