import type { KttPageSpec } from '@/types/kttSpec'

const specModules = import.meta.glob('./*.json', { eager: true }) as Record<string, { default: any }>

const specByKey = new Map<string, KttPageSpec>()
const specByRoute = new Map<string, KttPageSpec>()

for (const [filePath, mod] of Object.entries(specModules)) {
  if (filePath.endsWith('/index.json')) continue
  const data = (mod?.default ?? mod) as KttPageSpec
  if (data && data.key) {
    specByKey.set(data.key, data)
    if (data.route && !specByRoute.has(data.route)) {
      specByRoute.set(data.route, data)
    }
  }
}

export function getKttSpec(key: string): KttPageSpec | undefined {
  return specByKey.get(key)
}

export function getKttSpecByRoute(routePath: string): KttPageSpec | undefined {
  return specByRoute.get(routePath)
}

export function listAllKttSpecs(): KttPageSpec[] {
  return Array.from(specByKey.values())
}