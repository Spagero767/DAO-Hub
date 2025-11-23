import { Header } from '@/components/header';
import { ProposalCard } from '@/components/proposal-card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { proposals } from '@/lib/data';
import type { ProposalStatus } from '@/lib/types';
import { PlusCircle } from 'lucide-react';

export default function ProposalsPage() {
  const proposalStatuses: ProposalStatus[] = ['active', 'passed', 'failed'];

  const filteredProposals = (status: ProposalStatus) =>
    proposals.filter((p) => p.status === status);

  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header title="Proposals" />
      <main className="flex-1 p-6 space-y-6">
        <Tabs defaultValue="active" className="w-full">
          <div className="flex items-center justify-between">
            <TabsList>
              {proposalStatuses.map((status) => (
                <TabsTrigger key={status} value={status} className="capitalize">
                  {status}
                </TabsTrigger>
              ))}
            </TabsList>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Proposal
            </Button>
          </div>
          {proposalStatuses.map((status) => (
            <TabsContent key={status} value={status}>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-4">
                {filteredProposals(status).length > 0 ? (
                  filteredProposals(status).map((proposal) => (
                    <ProposalCard key={proposal.id} proposal={proposal} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12 text-muted-foreground">
                    <p>No {status} proposals found.</p>
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}
