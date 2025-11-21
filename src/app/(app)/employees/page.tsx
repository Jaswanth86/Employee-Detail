"use client";

import React from "react";
import { DataTable } from "@/components/employees/data-table"
import { getColumns } from "@/components/employees/columns"
import { employees, teams } from "@/lib/data"; // mock data
import type { Employee } from "@/lib/definitions";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { EmployeeForm } from "@/components/employees/employee-form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast";


export default function EmployeesPage() {
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
  const [selectedEmployee, setSelectedEmployee] = React.useState<Employee | null>(null);

  const { toast } = useToast();
  
  // In a real application, you would fetch this data from an API.
  const data = employees;

  const handleAdd = () => {
    setSelectedEmployee(null);
    setIsFormOpen(true);
  }

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsFormOpen(true);
  }

  const handleDelete = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsDeleteAlertOpen(true);
  }

  const confirmDelete = () => {
    if (selectedEmployee) {
      // In a real app, this would be a server action to delete the employee.
      toast({
        title: "Employee Deleted",
        description: `${selectedEmployee.firstName} ${selectedEmployee.lastName} has been deleted.`,
        variant: "destructive"
      });
      setIsDeleteAlertOpen(false);
      setSelectedEmployee(null);
    }
  };

  const columns = getColumns(teams, handleEdit, handleDelete);

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-6 font-headline">Employee Directory</h1>
      <DataTable columns={columns} data={data} onAdd={handleAdd} />

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle className="font-headline">{selectedEmployee ? "Edit Employee" : "Add New Employee"}</DialogTitle>
            <DialogDescription>
              {selectedEmployee ? "Update the details for this employee." : "Fill out the form to add a new employee to your organization."}
            </DialogDescription>
          </DialogHeader>
          <EmployeeForm 
            employee={selectedEmployee} 
            teams={teams}
            onSuccess={() => setIsFormOpen(false)} 
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the employee record for{' '}
              <span className="font-medium">{selectedEmployee?.firstName} {selectedEmployee?.lastName}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
