"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { InstallationForm } from "@/components/installation-form"
import { Plus, Search, MoreHorizontal, Edit, Trash2, MapPin, Eye } from "lucide-react"

// Mock data for installations
const mockInstallations = [
  {
    id: "1",
    name: "Solar Farm Alpha",
    type: "Solar",
    location: "California, USA",
    status: "Active",
    capacity: "50 MW",
    devices: 125,
    lastUpdate: "2024-01-15T10:30:00Z",
    health: 98.5,
  },
  {
    id: "2",
    name: "Wind Farm Beta",
    type: "Wind",
    location: "Texas, USA",
    status: "Maintenance",
    capacity: "75 MW",
    devices: 89,
    lastUpdate: "2024-01-15T09:15:00Z",
    health: 85.2,
  },
  {
    id: "3",
    name: "Hydro Plant Gamma",
    type: "Hydro",
    location: "Oregon, USA",
    status: "Active",
    capacity: "100 MW",
    devices: 67,
    lastUpdate: "2024-01-15T11:45:00Z",
    health: 96.8,
  },
  {
    id: "4",
    name: "Geothermal Delta",
    type: "Geothermal",
    location: "Nevada, USA",
    status: "Offline",
    capacity: "25 MW",
    devices: 45,
    lastUpdate: "2024-01-14T16:20:00Z",
    health: 0,
  },
]

export function InstallationsTable() {
  const [installations, setInstallations] = useState(mockInstallations)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [editingInstallation, setEditingInstallation] = useState(null)

  const filteredInstallations = installations.filter(
    (installation) =>
      installation.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      installation.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      installation.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleCreate = (data) => {
    const newInstallation = {
      ...data,
      id: Date.now().toString(),
      devices: Math.floor(Math.random() * 200) + 20,
      lastUpdate: new Date().toISOString(),
      health: Math.floor(Math.random() * 20) + 80,
    }
    setInstallations([...installations, newInstallation])
    setShowForm(false)
  }

  const handleEdit = (installation) => {
    setEditingInstallation(installation)
    setShowForm(true)
  }

  const handleUpdate = (data) => {
    setInstallations(installations.map((inst) => (inst.id === editingInstallation.id ? { ...inst, ...data } : inst)))
    setShowForm(false)
    setEditingInstallation(null)
  }

  const handleDelete = (id) => {
    setInstallations(installations.filter((inst) => inst.id !== id))
  }

  const getStatusBadge = (status) => {
    const variants = {
      Active: "default",
      Maintenance: "secondary",
      Offline: "destructive",
    }
    return <Badge variant={variants[status] || "default"}>{status}</Badge>
  }

  const getHealthColor = (health) => {
    if (health >= 95) return "text-green-600"
    if (health >= 80) return "text-accent"
    if (health >= 60) return "text-orange-500"
    return "text-destructive"
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-primary" />
            All Installations
          </CardTitle>
          <Button onClick={() => setShowForm(true)} className="flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Add Installation
          </Button>
        </div>

        <div className="flex items-center space-x-4 mt-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search installations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Devices</TableHead>
              <TableHead>Health</TableHead>
              <TableHead>Last Update</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInstallations.map((installation) => (
              <TableRow key={installation.id}>
                <TableCell className="font-medium">
                  <Link href={`/installations/${installation.id}`} className="hover:text-primary hover:underline">
                    {installation.name}
                  </Link>
                </TableCell>
                <TableCell>{installation.type}</TableCell>
                <TableCell>{installation.location}</TableCell>
                <TableCell>{getStatusBadge(installation.status)}</TableCell>
                <TableCell>{installation.capacity}</TableCell>
                <TableCell>{installation.devices}</TableCell>
                <TableCell>
                  <span className={`font-medium ${getHealthColor(installation.health)}`}>{installation.health}%</span>
                </TableCell>
                <TableCell>{new Date(installation.lastUpdate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/installations/${installation.id}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleEdit(installation)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(installation.id)} className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {filteredInstallations.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">No installations found matching your search.</div>
        )}
      </CardContent>

      {showForm && (
        <InstallationForm
          installation={editingInstallation}
          onSubmit={editingInstallation ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowForm(false)
            setEditingInstallation(null)
          }}
        />
      )}
    </Card>
  )
}
