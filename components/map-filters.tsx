"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Filter, X } from "lucide-react"

const installationTypes = ["Solar", "Wind", "Hydro", "Geothermal", "Nuclear", "Gas", "Coal"]
const statusOptions = ["Active", "Maintenance", "Offline", "Planning"]

export function MapFilters({ onFilterChange }) {
  const [selectedTypes, setSelectedTypes] = useState([])
  const [selectedStatuses, setSelectedStatuses] = useState([])

  const handleTypeChange = (type, checked) => {
    const newTypes = checked ? [...selectedTypes, type] : selectedTypes.filter((t) => t !== type)
    setSelectedTypes(newTypes)
    onFilterChange({ types: newTypes, statuses: selectedStatuses })
  }

  const handleStatusChange = (status, checked) => {
    const newStatuses = checked ? [...selectedStatuses, status] : selectedStatuses.filter((s) => s !== status)
    setSelectedStatuses(newStatuses)
    onFilterChange({ types: selectedTypes, statuses: newStatuses })
  }

  const clearFilters = () => {
    setSelectedTypes([])
    setSelectedStatuses([])
    onFilterChange({ types: [], statuses: [] })
  }

  const hasActiveFilters = selectedTypes.length > 0 || selectedStatuses.length > 0

  return (
    <div className="flex items-center space-x-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center bg-transparent">
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {hasActiveFilters && (
              <Badge variant="secondary" className="ml-2 text-xs">
                {selectedTypes.length + selectedStatuses.length}
              </Badge>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>Installation Type</DropdownMenuLabel>
          {installationTypes.map((type) => (
            <DropdownMenuCheckboxItem
              key={type}
              checked={selectedTypes.includes(type)}
              onCheckedChange={(checked) => handleTypeChange(type, checked)}
            >
              {type}
            </DropdownMenuCheckboxItem>
          ))}

          <DropdownMenuSeparator />

          <DropdownMenuLabel>Status</DropdownMenuLabel>
          {statusOptions.map((status) => (
            <DropdownMenuCheckboxItem
              key={status}
              checked={selectedStatuses.includes(status)}
              onCheckedChange={(checked) => handleStatusChange(status, checked)}
            >
              {status}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Active Filters */}
      {selectedTypes.map((type) => (
        <Badge key={type} variant="secondary" className="flex items-center">
          {type}
          <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => handleTypeChange(type, false)} />
        </Badge>
      ))}

      {selectedStatuses.map((status) => (
        <Badge key={status} variant="secondary" className="flex items-center">
          {status}
          <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => handleStatusChange(status, false)} />
        </Badge>
      ))}

      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          Clear All
        </Button>
      )}
    </div>
  )
}
