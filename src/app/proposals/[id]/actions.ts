'use server';

import { summarizeProposal } from '@/ai/flows/ai-summarize-proposals';

export async function generateSummary(proposalText: string) {
  try {
    const { summary } = await summarizeProposal({ proposalText });
    return { success: true, summary };
  } catch (error) {
    console.error('Error generating summary:', error);
    return {
      success: false,
      error: 'Failed to generate summary. Please try again.',
    };
  }
}
