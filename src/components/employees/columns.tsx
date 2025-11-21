"use client"

import type { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Employee, Team } from "@/lib/definitions"
import { Badge } from "@/components/ui/badge"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

export const getColumns = (
  teams: Team[],
  handleEdit: (employee: Employee) => void,
  handleDelete: (employee: Employee) => void
): ColumnDef<Employee>[] => {
  const teamMap = new Map(teams.map(team => [team.id, team.name]));

  return [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => {
        const employee = row.original;
        return `${employee.firstName} ${employee.lastName}`;
      },
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "phone",
      header: "Phone",
    },
    {
      accessorKey: "teamIds",
      header: "Teams",
      cell: ({ row }) => {
        const employeeTeams = row.original.teamIds;
        if (!employeeTeams || employeeTeams.length === 0) {
          return <span className="text-muted-foreground">Not Assigned</span>;
        }
        return (
          <div className="flex flex-wrap gap-1">
            {employeeTeams.map(teamId => (
              <Badge key={teamId} variant="secondary">{teamMap.get(teamId) || 'Unknown Team'}</Badge>
            ))}
          </div>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const employee = row.original
   
        return (
          <div className="text-right">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => handleEdit(employee)}>
                  Edit Employee
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="text-destructive focus:text-destructive focus:bg-destructive/10"
                  onClick={() => handleDelete(employee)}>
                  Delete Employee
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )
      },
    },
  ]
}
