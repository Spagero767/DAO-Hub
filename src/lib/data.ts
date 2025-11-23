import type { Proposal, Member, Task, TreasuryAsset, Transaction } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { EthIcon, UsdcIcon, BaseIcon } from '@/components/icons';

const getAvatar = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return img ? img.imageUrl : `https://picsum.photos/seed/${id}/100/100`;
};

export const members: Member[] = [
  { id: '1', name: 'Alex Johnson', avatar: getAvatar('avatar1'), role: 'core', activityScore: 95, joinedAt: '2023-01-15' },
  { id: '2', name: 'Maria Garcia', avatar: getAvatar('avatar2'), role: 'contributor', activityScore: 82, joinedAt: '2023-03-22' },
  { id: '3', name: 'Chen Wei', avatar: getAvatar('avatar3'), role: 'member', activityScore: 67, joinedAt: '2023-05-10' },
  { id: '4', name: 'Fatima Ahmed', avatar: getAvatar('avatar4'), role: 'contributor', activityScore: 78, joinedAt: '2023-02-01' },
  { id: '5', name: 'David Smith', avatar: getAvatar('avatar5'), role: 'member', activityScore: 55, joinedAt: '2023-08-19' },
  { id: '6', name: 'Yuki Tanaka', avatar: getAvatar('avatar6'), role: 'core', activityScore: 98, joinedAt: '2022-12-05' },
];

export const proposals: Proposal[] = [
  {
    id: 'prop-001',
    title: 'Q3 2024 Budget Allocation',
    description: 'Allocate funds for development, marketing, and community grants for the third quarter of 2024.',
    longDescription: 'This proposal outlines a detailed budget for Q3 2024. We are requesting a total of 50,000 USDC to be allocated as follows: 25,000 USDC for core protocol development, 15,000 USDC for marketing initiatives and partnerships, and 10,000 USDC for community grants to encourage ecosystem growth. A full breakdown of planned expenditures is attached in the linked document. We believe this allocation will significantly advance our roadmap and strengthen our community.',
    author: 'Alex Johnson',
    status: 'active',
    createdAt: '2024-06-20',
    endsAt: '5 days',
    votes: [
        { voterId: '1', option: 'for', power: 1000 },
        { voterId: '2', option: 'for', power: 500 },
        { voterId: '3', option: 'against', power: 200 },
    ],
  },
  {
    id: 'prop-002',
    title: 'Integrate New Oracle Provider',
    description: 'Switch to a new, more reliable oracle provider for price feeds.',
    longDescription: 'Our current oracle provider has experienced several outages in the past month, affecting the reliability of our products. This proposal suggests migrating to Chainlink Price Feeds, a decentralized and highly reliable oracle network. The migration process will take approximately two weeks and will require a one-time setup fee of 2 ETH. This move is critical for the long-term stability and security of our protocol.',
    author: 'Yuki Tanaka',
    status: 'active',
    createdAt: '2024-06-22',
    endsAt: '7 days',
    votes: [
        { voterId: '6', option: 'for', power: 1200 },
    ],
  },
  {
    id: 'prop-003',
    title: 'Launch Ambassador Program',
    description: 'Create a program to reward community ambassadors.',
    longDescription: 'To increase our global reach and community engagement, we propose launching a DAO Ambassador Program. Ambassadors will be responsible for hosting local meetups, creating content, and representing the DAO in their regions. This proposal requests 5,000 USDC for the initial 3-month pilot program to cover rewards and operational costs. We will select 10 ambassadors from the community to start.',
    author: 'Maria Garcia',
    status: 'passed',
    createdAt: '2024-05-15',
    endsAt: '2024-05-22',
    votes: [],
  },
  {
    id: 'prop-004',
    title: 'Redesign DAO Hub UI/UX',
    description: 'A complete overhaul of the main dashboard for better user experience.',
    longDescription: 'The current dashboard, while functional, can be confusing for new users. This proposal is to fund a complete UI/UX redesign. We have engaged a professional design firm that has provided a quote of 15,000 USDC for the project. The project timeline is estimated at 6 weeks. The new design will be more intuitive, visually appealing, and will incorporate feedback gathered from the community over the last six months.',
    author: 'Chen Wei',
    status: 'failed',
    createdAt: '2024-04-10',
    endsAt: '2024-04-17',
    votes: [],
  },
];

export const tasks: Task[] = [
    { id: 'task-1', title: 'Draft Q3 marketing plan', assigneeId: '2', status: 'inprogress', deadline: '2024-07-05' },
    { id: 'task-2', title: 'Review oracle integration PR', assigneeId: '6', status: 'todo', deadline: '2024-07-01' },
    { id: 'task-3', title: 'Onboard new community members', assigneeId: '3', status: 'done', deadline: '2024-06-20' },
    { id: 'task-4', title: 'Prepare monthly treasury report', assigneeId: '1', status: 'todo', deadline: '2024-06-30' },
    { id: 'task-5', title: 'Fix login button CSS bug', assigneeId: '4', status: 'inprogress', deadline: '2024-06-28' },
    { id: 'task-6', title: 'Write documentation for Ambassador Program', assigneeId: '2', status: 'todo', deadline: '2024-07-15' },
];

export const treasuryAssets: TreasuryAsset[] = [
    { symbol: 'ETH', name: 'Ethereum', balance: 250.5, balanceUSD: 876750, icon: EthIcon },
    { symbol: 'USDC', name: 'USD Coin', balance: 350000, balanceUSD: 350000, icon: UsdcIcon },
    { symbol: 'BASE', name: 'Base', balance: 12359.5, balanceUSD: 23595, icon: BaseIcon },
];

export const transactions: Transaction[] = [
    { id: 'txn-1', type: 'incoming', asset: 'USDC', amount: 10000, date: '2024-06-20', toFrom: 'Partner Grant' },
    { id: 'txn-2', type: 'outgoing', asset: 'ETH', amount: 5, date: '2024-06-18', toFrom: 'Dev Team Salaries' },
    { id: 'txn-3', type: 'outgoing', asset: 'USDC', amount: 2500, date: '2024-06-15', toFrom: 'Marketing Campaign' },
    { id: 'txn-4', type: 'incoming', asset: 'ETH', amount: 2, date: '2024-06-12', toFrom: 'Community Donation' },
    { id: 'txn-5', type: 'outgoing', asset: 'BASE', amount: 500, date: '2024-06-10', toFrom: 'Infrastructure Costs' },
];
