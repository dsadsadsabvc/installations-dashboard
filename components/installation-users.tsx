"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, UserPlus, Search, Mail, Phone, Shield, Settings, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function InstallationUsers({ installation }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")

  // Mock users data
  const users = [
    {
      id: "1",
      name: "Jan Kowalski",
      email: "jan.kowalski@example.com",
      phone: "+48 123 456 789",
      role: "Administrator",
      status: "Active",
      lastLogin: "2024-01-15T10:30:00Z",
      permissions: ["read", "write", "admin"],
      avatar: "/diverse-user-avatars.png",
    },
    {
      id: "2",
      name: "Anna Nowak",
      email: "anna.nowak@example.com",
      phone: "+48 987 654 321",
      role: "Operator",
      status: "Active",
      lastLogin: "2024-01-15T09:15:00Z",
      permissions: ["read", "write"],
      avatar: "/female-user-avatar.png",
    },
    {
      id: "3",
      name: "Piotr Wiśniewski",
      email: "piotr.wisniewski@example.com",
      phone: "+48 555 123 456",
      role: "Technik",
      status: "Inactive",
      lastLogin: "2024-01-10T14:20:00Z",
      permissions: ["read"],
      avatar: "/technician-avatar.png",
    },
    {
      id: "4",
      name: "Maria Zielińska",
      email: "maria.zielinska@example.com",
      phone: "+48 777 888 999",
      role: "Analityk",
      status: "Active",
      lastLogin: "2024-01-15T11:45:00Z",
      permissions: ["read", "analytics"],
      avatar: "/analyst-avatar.png",
    },
  ]

  const getRoleBadge = (role: string) => {
    const variants = {
      Administrator: "destructive",
      Operator: "default",
      Technik: "secondary",
      Analityk: "outline",
    }
    return <Badge variant={variants[role] || "outline"}>{role}</Badge>
  }

  const getStatusBadge = (status: string) => {
    return (
      <Badge variant={status === "Active" ? "default" : "secondary"}>
        {status === "Active" ? "Aktywny" : "Nieaktywny"}
      </Badge>
    )
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  if (!installation) {
    return <div className="text-center py-8 text-muted-foreground">Ładowanie danych użytkowników...</div>
  }

  return (
    <div className="space-y-6">
      {/* Header with stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Wszyscy użytkownicy</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">{users.length}</div>
            <p className="text-xs text-muted-foreground">Łącznie w systemie</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Aktywni użytkownicy</CardTitle>
            <Shield className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">{users.filter((u) => u.status === "Active").length}</div>
            <p className="text-xs text-muted-foreground">Obecnie zalogowani</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Administratorzy</CardTitle>
            <Settings className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">{users.filter((u) => u.role === "Administrator").length}</div>
            <p className="text-xs text-muted-foreground">Z pełnymi uprawnieniami</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ostatnie logowanie</CardTitle>
            <Users className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-sans">3</div>
            <p className="text-xs text-muted-foreground">Dzisiaj</p>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Zarządzanie użytkownikami</CardTitle>
              <CardDescription>Użytkownicy z dostępem do instalacji {installation?.name || "Unknown"}</CardDescription>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Dodaj użytkownika
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dodaj nowego użytkownika</DialogTitle>
                  <DialogDescription>Wprowadź dane nowego użytkownika systemu</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Imię i nazwisko</Label>
                    <Input id="name" placeholder="Jan Kowalski" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="jan.kowalski@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon</Label>
                    <Input id="phone" placeholder="+48 123 456 789" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">Rola</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Wybierz rolę" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Administrator">Administrator</SelectItem>
                        <SelectItem value="Operator">Operator</SelectItem>
                        <SelectItem value="Technik">Technik</SelectItem>
                        <SelectItem value="Analityk">Analityk</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">Dodaj użytkownika</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Szukaj użytkowników..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie role</SelectItem>
                <SelectItem value="Administrator">Administrator</SelectItem>
                <SelectItem value="Operator">Operator</SelectItem>
                <SelectItem value="Technik">Technik</SelectItem>
                <SelectItem value="Analityk">Analityk</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Users list */}
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback>
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-sm text-muted-foreground flex items-center space-x-4">
                      <span className="flex items-center">
                        <Mail className="h-3 w-3 mr-1" />
                        {user.email}
                      </span>
                      <span className="flex items-center">
                        <Phone className="h-3 w-3 mr-1" />
                        {user.phone}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  {getRoleBadge(user.role)}
                  {getStatusBadge(user.status)}
                  <div className="text-sm text-muted-foreground">
                    {new Date(user.lastLogin).toLocaleDateString("pl-PL")}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edytuj użytkownika</DropdownMenuItem>
                      <DropdownMenuItem>Zmień uprawnienia</DropdownMenuItem>
                      <DropdownMenuItem>Resetuj hasło</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Usuń użytkownika</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
