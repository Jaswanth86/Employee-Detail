"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { TeamCard } from "@/components/teams/team-card";
import { employees, teams } from "@/lib/data"; // mock data
import type { Team } from "@/lib/definitions";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { TeamForm } from "@/components/teams/team-form";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export default function TeamsPage() {
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
  const [selectedTeam, setSelectedTeam] = React.useState<Team | null>(null);

  const { toast } = useToast();

  const getTeamMembers = (teamId: string) => {
    return employees.filter(emp => emp.teamIds.includes(teamId));
  }

  const handleAdd = () => {
    setSelectedTeam(null);
    setIsFormOpen(true);
  }

  const handleEdit = (team: Team) => {
    setSelectedTeam(team);
    setIsFormOpen(true);
  }

  const handleDelete = (team: Team) => {
    setSelectedTeam(team);
    setIsDeleteAlertOpen(true);
  }

  const confirmDelete = () => {
    if (selectedTeam) {
      // In a real app, this would be a server action to delete the team.
      toast({
        title: "Team Deleted",
        description: `The '${selectedTeam.name}' team has been deleted.`,
        variant: "destructive"
      });
      setIsDeleteAlertOpen(false);
      setSelectedTeam(null);
    }
  };

  return (
    <div className="container mx-auto">
        <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold font-headline">Team Directory</h1>
            <Button onClick={handleAdd}>Add New Team</Button>
        </div>
      
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map(team => (
                <TeamCard 
                    key={team.id} 
                    team={team} 
                    members={getTeamMembers(team.id)}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            ))}
        </div>

        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline">{selectedTeam ? "Edit Team" : "Add New Team"}</DialogTitle>
            <DialogDescription>
              {selectedTeam ? "Update the details for this team." : "Fill out the form to add a new team to your organization."}
            </DialogDescription>
          </DialogHeader>
          <TeamForm 
            team={selectedTeam} 
            onSuccess={() => setIsFormOpen(false)} 
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the team record for{' '}
              <span className="font-medium">{selectedTeam?.name}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
