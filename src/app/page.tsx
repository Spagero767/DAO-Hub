import { Header } from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Activity,
  CheckCircle,
  CircleDollarSign,
  FileText,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { proposals, tasks } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { members } from '@/lib/data';

export default function Dashboard() {
  const myTasks = tasks.slice(0, 3);
  const recentProposals = proposals.slice(0, 4);

  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header title="Dashboard" />
      <main className="flex-1 p-6 space-y-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Treasury
              </CardTitle>
              <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$1,250,345.00</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+235</div>
              <p className="text-xs text-muted-foreground">
                +180.1% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active Proposals
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                +19% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Avg. Participation
              </CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">68%</div>
              <p className="text-xs text-muted-foreground">
                +2% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Recent Proposals</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Proposal</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ends In</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentProposals.map((proposal) => (
                    <TableRow key={proposal.id}>
                      <TableCell>
                        <Link
                          href={`/proposals/${proposal.id}`}
                          className="font-medium hover:underline"
                        >
                          {proposal.title}
                        </Link>
                        <div className="text-sm text-muted-foreground">
                          by {proposal.author}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            proposal.status === 'passed'
                              ? 'default'
                              : proposal.status === 'failed'
                              ? 'destructive'
                              : 'secondary'
                          }
                          className="capitalize"
                        >
                          {proposal.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        {proposal.endsAt}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>My Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myTasks.map((task) => {
                  const assignee = members.find(
                    (m) => m.id === task.assigneeId
                  );
                  return (
                    <div key={task.id} className="flex items-start gap-4">
                      <Avatar className="w-10 h-10 border">
                        <AvatarImage
                          src={assignee?.avatar}
                          alt={assignee?.name}
                          data-ai-hint="person face"
                        />
                        <AvatarFallback>
                          {assignee?.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-muted-foreground">
                          Due: {task.deadline}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      </Button>
                    </div>
                  );
                })}
                 <Button variant="outline" className="w-full mt-4">
                    <Link href="/tasks">View All Tasks</Link>
                 </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
