"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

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
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import type { Team } from "@/lib/definitions"

const formSchema = z.object({
  name: z.string().min(2, { message: "Team name must be at least 2 characters." }),
  description: z.string().optional(),
})

type TeamFormValues = z.infer<typeof formSchema>;

interface TeamFormProps {
  team?: Team | null;
  onSuccess: () => void;
}

export function TeamForm({ team, onSuccess }: TeamFormProps) {
  const { toast } = useToast();
  
  const form = useForm<TeamFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: team?.name || "",
      description: team?.description || "",
    },
  });

  function onSubmit(values: TeamFormValues) {
    // In a real app, this would be a server action.
    toast({
      title: team ? "Team Updated" : "Team Created",
      description: `The '${values.name}' team has been saved.`,
    })
    onSuccess();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Team Name</FormLabel>
              <FormControl>
                <Input placeholder="Engineering" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea placeholder="What is this team responsible for?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          {team ? "Save Changes" : "Create Team"}
        </Button>
      </form>
    </Form>
  )
}
