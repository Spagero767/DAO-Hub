export type ProposalStatus = 'active' | 'passed' | 'failed' | 'draft';

export interface Vote {
  voterId: string;
  option: 'for' | 'against' | 'abstain';
  power: number;
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  author: string;
  status: ProposalStatus;
  createdAt: string;
  endsAt: string;
  votes: Vote[];
}

export type MemberRole = 'core' | 'contributor' | 'member';

export interface Member {
  id: string;
  name: string;
  avatar: string;
  role: MemberRole;
  activityScore: number;
  joinedAt: string;
}

export type TaskStatus = 'todo' | 'inprogress' | 'done';

export interface Task {
  id: string;
  title: string;
  assigneeId: string;
  status: TaskStatus;
  deadline: string;
}

export interface TreasuryAsset {
  symbol: 'ETH' | 'USDC' | 'BASE';
  name: string;
  balance: number;
  balanceUSD: number;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Transaction {
  id: string;
  type: 'incoming' | 'outgoing';
  asset: 'ETH' | 'USDC' | 'BASE';
  amount: number;
  date: string;
  toFrom: string;
}
