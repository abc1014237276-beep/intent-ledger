import * as path from 'path';
import * as yaml from 'js-yaml';
import { ZodError } from 'zod';
import { readFile, fileExists, writeFile } from './fs';
import { IntentSchema, type Intent } from './schema';

export async function loadIntent(intentDir: string): Promise<Intent | null> {
  const intentPath = path.join(intentDir, 'intent.yml');
  if (!(await fileExists(intentPath))) {
    return null;
  }
  try {
    const raw = await readFile(intentPath);
    const parsed = yaml.load(raw);
    return IntentSchema.parse(parsed);
  } catch {
    return null;
  }
}

export interface LoadIntentResult {
  intent: Intent | null;
  errors: string[];
}

export async function loadIntentWithErrors(intentDir: string): Promise<LoadIntentResult> {
  const intentPath = path.join(intentDir, 'intent.yml');
  if (!(await fileExists(intentPath))) {
    return { intent: null, errors: [] };
  }
  try {
    const raw = await readFile(intentPath);
    const parsed = yaml.load(raw);
    const intent = IntentSchema.parse(parsed);
    return { intent, errors: [] };
  } catch (err) {
    if (err instanceof ZodError) {
      const errors = err.errors.map((e) => {
        const field = e.path.join('.');
        return field ? `"${field}": ${e.message}` : e.message;
      });
      return { intent: null, errors };
    }
    return { intent: null, errors: [(err as Error).message] };
  }
}

export async function saveIntent(intentDir: string, intent: Intent): Promise<void> {
  const intentPath = path.join(intentDir, 'intent.yml');
  const content = yaml.dump(intent, { lineWidth: -1 });
  await writeFile(intentPath, content);
}

export const REQUIRED_FILES = [
  'intent.yml',
  'spec.md',
  'plan.md',
  'tasks.md',
  'acceptance.md',
  'decisions.md',
  'tests.md',
];
