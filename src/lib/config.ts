import * as path from 'path';
import * as yaml from 'js-yaml';
import { readFile, fileExists } from './fs';
import { ConfigSchema, type Config } from './schema';

export function getConfigPath(root: string): string {
  return path.join(root, '.intentledger', 'config.yml');
}

export async function loadConfig(root: string): Promise<Config | null> {
  const configPath = getConfigPath(root);
  if (!(await fileExists(configPath))) {
    return null;
  }
  try {
    const raw = await readFile(configPath);
    const parsed = yaml.load(raw);
    return ConfigSchema.parse(parsed);
  } catch {
    return null;
  }
}

export function getSpecsDir(root: string, config?: Config | null): string {
  const specsDir = config?.specs_dir ?? 'specs';
  return path.join(root, specsDir);
}

export function getActiveDir(root: string, config?: Config | null): string {
  return path.join(getSpecsDir(root, config), 'active');
}

export function getArchivedDir(root: string, config?: Config | null): string {
  return path.join(getSpecsDir(root, config), 'archived');
}
