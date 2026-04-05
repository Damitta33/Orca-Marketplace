'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating elegant and evocative product descriptions
 * for handmade wooden products, adhering to a 'luxury & minimalist' aesthetic.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the wooden product.'),
  keywords: z.array(z.string()).describe('A list of keywords describing the product.'),
  attributes: z.array(z.string()).describe('Key attributes or features of the product.'),
  targetAudience: z.string().optional().describe('Optional: The target audience for the product.'),
  length: z.enum(['short', 'medium', 'long']).default('medium').describe('The desired length of the description.'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('The AI-generated elegant and evocative product description.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(
  input: GenerateProductDescriptionInput
): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const descriptionPrompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating elegant, evocative, and minimalist product descriptions for luxury handmade wooden products.

Your task is to craft a compelling product description for the product named '{{{productName}}}'.

The description should appeal to a sophisticated audience and highlight the craftsmanship, natural beauty, and unique qualities of the wood, while maintaining a luxury and minimalist tone.

Consider the following details:
Product Name: {{{productName}}}
Keywords: {{#each keywords}}- {{{this}}}
{{/each}}Attributes: {{#each attributes}}- {{{this}}}
{{/each}}{{ #if targetAudience }}Target Audience: {{{targetAudience}}}
{{/if}}Desired Length: {{{length}}}

Focus on sensory details, the origin of the materials, the story behind the craft, and the feeling the product evokes. Ensure the language is refined and avoids overly casual or generic terms.

Generate only the product description.`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await descriptionPrompt(input);
    return output!;
  }
);
