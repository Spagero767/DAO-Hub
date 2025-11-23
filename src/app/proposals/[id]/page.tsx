import { Header } from '@/components/header';
import { proposals, members } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ThumbsUp, ThumbsDown, CircleSlash, Clock } from 'lucide-react';
import { ProposalSummary } from './proposal-summary';

export default function ProposalDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const proposal = proposals.find((p) => p.id === params.id);

  if (!proposal) {
    notFound();
  }

  const author = members.find((m) => m.name === proposal.author);

  const getVotePower = (option: 'for' | 'against' | 'abstain') =>
    proposal.votes
      .filter((v) => v.option === option)
      .reduce((sum, v) => sum + v.power, 0);

  const totalPower = proposal.votes.reduce((sum, v) => sum + v.power, 0);
  const forPercentage = totalPower > 0 ? (getVotePower('for') / totalPower) * 100 : 0;
  const againstPercentage = totalPower > 0 ? (getVotePower('against') / totalPower) * 100 : 0;

  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header title="Proposal Details" />
      <main className="flex-1 p-6 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-2xl font-bold">{proposal.title}</CardTitle>
                <Badge variant={proposal.status === 'passed' ? 'default' : proposal.status === 'failed' ? 'destructive' : 'secondary'} className="capitalize">
                  {proposal.status}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={author?.avatar} alt={author?.name} data-ai-hint="person face" />
                  <AvatarFallback>{author?.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span>{proposal.author}</span>
                <span>&middot;</span>
                <span>Created on {proposal.createdAt}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ProposalSummary proposalText={proposal.longDescription} />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Discussion</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                 <div className="flex gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="https://picsum.photos/seed/user-comment/100/100" data-ai-hint="person face" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <Textarea placeholder="Add a comment..." />
                 </div>
                 <Button className="float-right">Post Comment</Button>
               </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cast your vote</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start gap-2 bg-green-500/10 text-green-400 hover:bg-green-500/20"><ThumbsUp /> For</Button>
              <Button className="w-full justify-start gap-2 bg-red-500/10 text-red-400 hover:bg-red-500/20"><ThumbsDown /> Against</Button>
              <Button className="w-full justify-start gap-2 bg-gray-500/10 text-gray-400 hover:bg-gray-500/20"><CircleSlash /> Abstain</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Current Votes</CardTitle>
              <div className="text-sm text-muted-foreground flex items-center gap-2 pt-1">
                <Clock className="w-4 h-4" /> Ends in {proposal.endsAt}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-green-400">For</span>
                        <span>{getVotePower('for').toLocaleString()} ({forPercentage.toFixed(1)}%)</span>
                    </div>
                    <Progress value={forPercentage} className="h-2 [&>div]:bg-green-400" />
                </div>
                 <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-red-400">Against</span>
                        <span>{getVotePower('against').toLocaleString()} ({againstPercentage.toFixed(1)}%)</span>
                    </div>
                    <Progress value={againstPercentage} className="h-2 [&>div]:bg-red-400" />
                </div>
                 <div>
                    <div className="flex justify-between text-sm text-muted-foreground mb-1">
                        <span>Abstain</span>
                        <span>{getVotePower('abstain').toLocaleString()}</span>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
