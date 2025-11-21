import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  import { Button } from "@/components/ui/button";
  import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
  import type { Employee, Team } from "@/lib/definitions";
  import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
  
  interface TeamCardProps {
    team: Team;
    members: Employee[];
    onEdit: (team: Team) => void;
    onDelete: (team: Team) => void;
  }
  
  export function TeamCard({ team, members, onEdit, onDelete }: TeamCardProps) {
    return (
      <Card className="flex flex-col">
        <CardHeader className="flex flex-row items-start gap-4">
            <div className="flex-1">
                <CardTitle className="font-headline">{team.name}</CardTitle>
                <CardDescription>{team.description}</CardDescription>
            </div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button size="icon" variant="ghost" className="h-8 w-8 shrink-0">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">More</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(team)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDelete(team)} className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </CardHeader>
        <CardContent className="flex-1">
            <h4 className="text-sm font-semibold mb-2">Members ({members.length})</h4>
            <div className="flex -space-x-2 overflow-hidden">
            {members.slice(0, 5).map((member, index) => (
                <Avatar key={member.id} className="h-8 w-8 border-2 border-card">
                    <AvatarImage src={`https://picsum.photos/seed/${member.id}/40/40`} data-ai-hint="person face"/>
                    <AvatarFallback>{member.firstName[0]}{member.lastName[0]}</AvatarFallback>
                </Avatar>
            ))}
            {members.length > 5 && (
                <Avatar className="h-8 w-8 border-2 border-card">
                    <AvatarFallback>+{members.length - 5}</AvatarFallback>
                </Avatar>
            )}
            </div>
        </CardContent>
        <CardFooter>
            <Button variant="outline" className="w-full">View Team</Button>
        </CardFooter>
      </Card>
    );
  }
  