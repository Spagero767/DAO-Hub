import { Header } from '@/components/header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { members, tasks } from '@/lib/data';
import type { TaskStatus } from '@/lib/types';
import { Clock, PlusCircle } from 'lucide-react';

const statusMap: { [key in TaskStatus]: string } = {
  todo: 'To Do',
  inprogress: 'In Progress',
  done: 'Done',
};

const statusColors: { [key in TaskStatus]: string } = {
  todo: 'border-blue-500',
  inprogress: 'border-yellow-500',
  done: 'border-green-500',
};

export default function TasksPage() {
  const taskStatuses: TaskStatus[] = ['todo', 'inprogress', 'done'];

  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header title="Tasks" />
      <main className="flex-1 p-6 space-y-6">
        <div className="flex justify-end">
            <Button><PlusCircle className="w-4 h-4 mr-2" /> Assign Task</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {taskStatuses.map((status) => (
            <div key={status} className="space-y-4">
              <h2 className="text-lg font-semibold tracking-tight">{statusMap[status]}</h2>
              <div className="space-y-4 rounded-lg border-2 border-dashed border-border p-4 h-full min-h-[200px]">
                {tasks
                  .filter((task) => task.status === status)
                  .map((task) => {
                    const assignee = members.find(m => m.id === task.assigneeId);
                    return (
                      <Card key={task.id} className={`border-l-4 ${statusColors[status]}`}>
                        <CardHeader className="p-4">
                           <CardTitle className="text-base">{task.title}</CardTitle>
                        </CardHeader>
                        <CardFooter className="p-4 flex justify-between items-center">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock className="w-3 h-3" />
                                <span>{task.deadline}</span>
                            </div>
                           <Avatar className="h-8 w-8">
                            <AvatarImage src={assignee?.avatar} alt={assignee?.name} data-ai-hint="person face"/>
                            <AvatarFallback>{assignee?.name.charAt(0)}</AvatarFallback>
                           </Avatar>
                        </CardFooter>
                      </Card>
                    );
                })}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
