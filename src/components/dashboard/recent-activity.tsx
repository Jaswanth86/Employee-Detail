import Link from "next/link";
import { ArrowUpRight, User, UsersRound } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Log, User as UserType } from "@/lib/definitions";

interface RecentActivityProps {
  logs: Log[];
  users: UserType[];
}

export function RecentActivity({ logs, users }: RecentActivityProps) {
    const userMap = new Map(users.map(user => [user.id, user]));

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            An overview of the latest actions in your organization.
          </CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/logs">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="grid gap-6">
        {logs.slice(0, 5).map((log) => {
          const user = userMap.get(log.userId);
          return (
            <div key={log.id} className="flex items-center gap-4">
              <Avatar className="hidden h-9 w-9 sm:flex">
                <AvatarImage src={user?.avatarUrl} alt="Avatar" data-ai-hint="person face" />
                <AvatarFallback>{user?.name.charAt(0) ?? 'U'}</AvatarFallback>
              </Avatar>
              <div className="grid gap-1">
                <p className="text-sm font-medium leading-none font-code">{log.action}</p>
                <p className="text-sm text-muted-foreground">
                  by {user?.name ?? 'Unknown User'}
                </p>
              </div>
              <div className="ml-auto text-sm text-muted-foreground">
                {formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
