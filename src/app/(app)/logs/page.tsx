import { logs, users } from "@/lib/data"; // mock data
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { format } from 'date-fns';

export default function LogsPage() {
    // In a real app, this would be fetched and paginated
    const userMap = new Map(users.map(u => [u.id, u.name]));
    
    return (
        <div className="container mx-auto">
            <h1 className="text-3xl font-bold mb-6 font-headline">Activity Logs</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Audit Trail</CardTitle>
                    <CardDescription>A complete log of all actions taken within your organization.</CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[250px]">Timestamp</TableHead>
                        <TableHead className="w-[150px]">User</TableHead>
                        <TableHead>Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {logs.map(log => (
                            <TableRow key={log.id}>
                                <TableCell className="font-medium">{format(new Date(log.timestamp), "MMM d, yyyy, h:mm:ss a")}</TableCell>
                                <TableCell>{userMap.get(log.userId) || 'System'}</TableCell>
                                <TableCell className="font-code">{log.action}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>
    )
}
