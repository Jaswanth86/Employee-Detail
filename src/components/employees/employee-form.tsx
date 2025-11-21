"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Check, ChevronsUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import type { Employee, Team } from "@/lib/definitions"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { cn } from "@/lib/utils"
import { Badge } from "../ui/badge"

const formSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters." }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters." }),
  email: z.string().email(),
  phone: z.string().optional(),
  teamIds: z.array(z.string()).optional(),
})

type EmployeeFormValues = z.infer<typeof formSchema>;

interface EmployeeFormProps {
  employee?: Employee | null;
  teams: Team[];
  onSuccess: () => void;
}

export function EmployeeForm({ employee, teams, onSuccess }: EmployeeFormProps) {
  const { toast } = useToast()
  
  const form = useForm<EmployeeFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: employee?.firstName || "",
      lastName: employee?.lastName || "",
      email: employee?.email || "",
      phone: employee?.phone || "",
      teamIds: employee?.teamIds || [],
    },
  });

  function onSubmit(values: EmployeeFormValues) {
    // In a real app, this would be a server action.
    toast({
      title: employee ? "Employee Updated" : "Employee Created",
      description: `${values.firstName} ${values.lastName}'s record has been saved.`,
    })
    onSuccess();
  }

  const selectedTeams = form.watch("teamIds") || [];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input placeholder="Samantha" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input placeholder="Carter" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="s.carter@innovate.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input placeholder="555-0101" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="teamIds"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Teams</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between",
                        !field.value?.length && "text-muted-foreground"
                      )}
                    >
                      <div className="flex gap-1 flex-wrap">
                        {selectedTeams.length > 0 ? (
                            selectedTeams.map(teamId => (
                                <Badge variant="secondary" key={teamId}>{teams.find(t => t.id === teamId)?.name}</Badge>
                            ))
                        ) : "Select Teams"}
                      </div>
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                  <Command>
                    <CommandInput placeholder="Search teams..." />
                    <CommandEmpty>No team found.</CommandEmpty>
                    <CommandList>
                        <CommandGroup>
                        {teams.map((team) => (
                            <CommandItem
                            value={team.name}
                            key={team.id}
                            onSelect={() => {
                                const currentTeams = field.value || [];
                                const newTeams = currentTeams.includes(team.id)
                                ? currentTeams.filter((id) => id !== team.id)
                                : [...currentTeams, team.id];
                                form.setValue("teamIds", newTeams);
                            }}
                            >
                            <Check
                                className={cn(
                                "mr-2 h-4 w-4",
                                (field.value || []).includes(team.id) ? "opacity-100" : "opacity-0"
                                )}
                            />
                            {team.name}
                            </CommandItem>
                        ))}
                        </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          {employee ? "Save Changes" : "Create Employee"}
        </Button>
      </form>
    </Form>
  )
}
