import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import type { Proposal } from '@/lib/types';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Users, Clock } from 'lucide-react';
import { members } from '@/lib/data';

export function ProposalCard({ proposal }: { proposal: Proposal }) {
  const getVoteCount = (option: 'for' | 'against' | 'abstain') => {
    return proposal.votes.filter((v) => v.option === option).length;
  };

  const totalVotes = proposal.votes.length;
  const forPercentage = totalVotes > 0 ? (getVoteCount('for') / totalVotes) * 100 : 0;
  
  const author = members.find(m => m.name === proposal.author);

  return (
    <Link href={`/proposals/${proposal.id}`}>
      <Card className="hover:border-primary transition-colors h-full flex flex-col">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-semibold leading-snug">
              {proposal.title}
            </CardTitle>
            <Badge
              variant={
                proposal.status === 'passed'
                  ? 'default'
                  : proposal.status === 'failed'
                  ? 'destructive'
                  : 'secondary'
              }
              className="capitalize ml-4"
            >
              {proposal.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">by {proposal.author}</p>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {proposal.description}
          </p>
          {proposal.status === 'active' && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-green-400">For</span>
                <span>{forPercentage.toFixed(0)}%</span>
              </div>
              <Progress value={forPercentage} className="h-2" />
            </div>
          )}
        </CardContent>
        <CardFooter className="text-xs text-muted-foreground flex justify-between">
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" /> {totalVotes} voters
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> Ends in {proposal.endsAt}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
