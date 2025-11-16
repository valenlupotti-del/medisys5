"use client"

import { cn } from "@/lib/utils"
import { Users, BarChart3, FileText, LogOut, Workflow } from 'lucide-react'
import type { ViewType } from "./dashboard-layout"

interface SidebarProps {
  currentView: ViewType
  onViewChange: (view: ViewType) => void
  userRole: string
  onLogout: () => void
}

export function Sidebar({ currentView, onViewChange, userRole, onLogout }: SidebarProps) {
  if (userRole === "patient") {
    return (
      <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <h2 className="text-xl font-bold text-sidebar-foreground">Medisys</h2>
          <p className="text-sm text-muted-foreground mt-1">Portal del Paciente</p>
        </div>
        <nav className="flex-1 p-4">
          <button
            onClick={() => onViewChange("patient-panel")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
              currentView === "patient-panel"
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent",
            )}
          >
            <FileText className="w-5 h-5" />
            Mis Documentos
          </button>
        </nav>
        <div className="p-4 border-t border-sidebar-border">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </aside>
    )
  }

  const menuItems = [
    { id: "workflow" as ViewType, label: "Nuevo Procedimiento", icon: Workflow },
    { id: "patients" as ViewType, label: "Pacientes", icon: Users },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h2 className="text-xl font-bold text-sidebar-foreground">Medisys</h2>
        <p className="text-sm text-muted-foreground mt-1">Panel Médico</p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                currentView === item.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent",
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          )
        })}
      </nav>
      <div className="p-4 border-t border-sidebar-border">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  )
}
