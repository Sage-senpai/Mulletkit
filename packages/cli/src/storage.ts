import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const CONFIG_DIR = join(homedir(), '.mulletkit')
const CONFIG_FILE = join(CONFIG_DIR, 'config.json')

interface Config {
  apiKey?: string
}

function ensureConfigDir(): void {
  if (!existsSync(CONFIG_DIR)) {
    mkdirSync(CONFIG_DIR, { recursive: true })
  }
}

export function getConfig(): Config {
  try {
    if (!existsSync(CONFIG_FILE)) return {}
    const raw = readFileSync(CONFIG_FILE, 'utf-8')
    return JSON.parse(raw) as Config
  } catch {
    return {}
  }
}

export function setConfig(updates: Partial<Config>): void {
  ensureConfigDir()
  const current = getConfig()
  const merged = { ...current, ...updates }
  writeFileSync(CONFIG_FILE, JSON.stringify(merged, null, 2), 'utf-8')
}

export function getApiKey(): string | undefined {
  return process.env['LIFI_API_KEY'] ?? getConfig().apiKey
}
