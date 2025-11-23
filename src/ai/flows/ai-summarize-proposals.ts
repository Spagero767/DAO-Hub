'use server';

/**
 * @fileOverview AI-powered proposal summarization flow.
 *
 * - summarizeProposal - A function that summarizes a given proposal.
 * - SummarizeProposalInput - The input type for the summarizeProposal function.
 * - SummarizeProposalOutput - The return type for the summarizeProposal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProposalInputSchema = z.object({
  proposalText: z
    .string()
    .describe('The full text of the proposal to be summarized.'),
});
export type SummarizeProposalInput = z.infer<typeof SummarizeProposalInputSchema>;

const SummarizeProposalOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the proposal.'),
});
export type SummarizeProposalOutput = z.infer<typeof SummarizeProposalOutputSchema>;

export async function summarizeProposal(input: SummarizeProposalInput): Promise<SummarizeProposalOutput> {
  return summarizeProposalFlow(input);
}

const summarizeProposalPrompt = ai.definePrompt({
  name: 'summarizeProposalPrompt',
  input: {schema: SummarizeProposalInputSchema},
  output: {schema: SummarizeProposalOutputSchema},
  prompt: `Summarize the following proposal text, focusing on the key points and main objectives:\n\n{{{proposalText}}}`, 
});

const summarizeProposalFlow = ai.defineFlow(
  {
    name: 'summarizeProposalFlow',
    inputSchema: SummarizeProposalInputSchema,
    outputSchema: SummarizeProposalOutputSchema,
  },
  async input => {
    const {output} = await summarizeProposalPrompt(input);
    return output!;
  }
);
