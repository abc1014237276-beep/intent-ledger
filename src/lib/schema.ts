import { z } from 'zod';

export const IntentStatus = z.enum([
  'draft',
  'reviewed',
  'active',
  'implemented',
  'verified',
  'archived',
]);

export const IntentType = z.enum([
  'feature',
  'bugfix',
  'refactor',
  'research',
  'docs',
  'infra',
]);

export const IntentRisk = z.enum(['low', 'medium', 'high']);

export const IntentSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: IntentStatus,
  owner: z.string().optional().default(''),
  created_at: z.string(),
  type: IntentType,
  risk: IntentRisk,
  linked_issues: z.array(z.string()).optional().default([]),
  linked_prs: z.array(z.string()).optional().default([]),
  related_adrs: z.array(z.string()).optional().default([]),
  required_checks: z.array(z.string()).optional().default([]),
});

export type Intent = z.infer<typeof IntentSchema>;
export type IntentStatus = z.infer<typeof IntentStatus>;
export type IntentType = z.infer<typeof IntentType>;
export type IntentRisk = z.infer<typeof IntentRisk>;

export const ConfigSchema = z.object({
  version: z.string().optional().default('1'),
  project: z.string().optional().default(''),
  specs_dir: z.string().optional().default('specs'),
  docs_dir: z.string().optional().default('docs'),
});

export type Config = z.infer<typeof ConfigSchema>;
