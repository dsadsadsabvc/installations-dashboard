"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface ResponsiveTab {
  value: string
  label: string
  icon?: React.ReactNode
}

interface ResponsiveTabsProps {
  tabs: ResponsiveTab[]
  activeTab: string
  onTabChange: (value: string) => void
  className?: string
}

export function ResponsiveTabs({ tabs, activeTab, onTabChange, className }: ResponsiveTabsProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Mobile: Dropdown */}
      <div className="block md:hidden">
        <Select value={activeTab} onValueChange={onTabChange}>
          <SelectTrigger className="w-full">
            <div className="flex items-center">
              {tabs.find((tab) => tab.value === activeTab)?.icon}
              <span className="ml-2">{tabs.find((tab) => tab.value === activeTab)?.label}</span>
            </div>
          </SelectTrigger>
          <SelectContent>
            {tabs.map((tab) => (
              <SelectItem key={tab.value} value={tab.value}>
                <div className="flex items-center">
                  {tab.icon}
                  <span className="ml-2">{tab.label}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tablet: Horizontal scroll */}
      <div className="hidden lg:block lg:hidden">
        <div className="flex overflow-x-auto scrollbar-hide space-x-1 bg-muted p-1 rounded-lg">
          {tabs.map((tab) => (
            <Button
              key={tab.value}
              variant={activeTab === tab.value ? "default" : "ghost"}
              size="sm"
              onClick={() => onTabChange(tab.value)}
              className="flex items-center whitespace-nowrap min-w-fit px-3"
            >
              {tab.icon}
              <span className="ml-2">{tab.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Desktop: Grid layout */}
      <div className="hidden lg:block">
        <div
          className={cn(
            "inline-flex h-9 w-fit items-center justify-center rounded-lg bg-muted p-1",
            tabs.length <= 4
              ? "grid grid-cols-4 w-full"
              : tabs.length <= 6
                ? "grid grid-cols-6 w-full"
                : "grid grid-cols-7 w-full",
          )}
        >
          {tabs.map((tab) => (
            <Button
              key={tab.value}
              variant={activeTab === tab.value ? "default" : "ghost"}
              size="sm"
              onClick={() => onTabChange(tab.value)}
              className="flex items-center justify-center h-7 px-2"
            >
              {tab.icon}
              <span className="ml-1 text-xs">{tab.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
