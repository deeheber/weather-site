import { readFileSync } from 'fs'

import { App } from 'aws-cdk-lib'

export function sanitizeAssetHashes(obj: unknown): unknown {
  if (typeof obj === 'string' && /^[a-f0-9]{64}\.zip$/.test(obj)) {
    return '[ASSET_HASH].zip'
  }
  if (Array.isArray(obj)) return obj.map(sanitizeAssetHashes)
  if (obj && typeof obj === 'object') {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [k, sanitizeAssetHashes(v)]),
    )
  }
  return obj
}

// Tests build the App directly, so cdk.json's feature flags must be loaded explicitly.
export function createApp(): App {
  const { context } = JSON.parse(readFileSync('cdk.json', 'utf8')) as {
    context: Record<string, unknown>
  }
  return new App({ context })
}
