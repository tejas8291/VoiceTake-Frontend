import { loadCharacterProfiles } from '../characters/characterProfiles'
import type { CharacterProfile } from '../characters/characterProfiles'
import type { LanguageChoice, Scene, Voice } from '../../shared/types/voiceTake'

export const legacyProjectId = '00000000-0000-0000-0000-000000000000'
const storageKey = 'voice-take.projects.v1'
const loadedSnapshots = new WeakMap<Projects, string | null>()

export type Project = {
  id: string
  name: string
  scenes: Scene[]
  language: LanguageChoice
  voice?: Voice
  keepTiming: boolean
  segmentGapMs?: number
  deliveryPreset?: Scene['style']
  takeIds: string[]
  updatedAt: string
  importDraft?: boolean
}

export type Projects = { activeId: string; items: Project[]; voicePresets?: Voice[]; characterProfiles?: CharacterProfile[] }

export function newProject(name: string, scenes: Scene[] = [{ text: '', style: 'auto' }]): Project {
  return {
    id: crypto.randomUUID(), name, scenes, language: 'auto', keepTiming: true,
    takeIds: [], updatedAt: new Date().toISOString(),
  }
}

function rememberSnapshot(projects: Projects, snapshot: string | null): Projects {
  loadedSnapshots.set(projects, snapshot)
  return projects
}

export function loadProjects(sample: Scene[]): Projects {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(storageKey)
    if (saved) {
      const data: Projects = JSON.parse(saved)
      if (Array.isArray(data.items) && data.items.some(project => project.id === data.activeId)) return rememberSnapshot({ ...data, characterProfiles: loadCharacterProfiles(data.characterProfiles) }, saved)
    }
  } catch {
    // The editor can still start when browser storage is unavailable.
  }

  const first = { ...newProject('My first project', sample), id: legacyProjectId }
  try {
    first.takeIds = ['voice-take.previous', 'voice-take.current']
      .map(key => localStorage.getItem(key)).filter((value): value is string => Boolean(value))
  } catch {
    // A restricted browser has no legacy takes to import.
  }
  return rememberSnapshot({
    activeId: first.id,
    items: [{ ...first, importDraft: first.takeIds.length > 0 }],
  }, saved)
}

export function saveProjects(projects: Projects) {
  localStorage.setItem(storageKey, JSON.stringify(projects))
}


export class ProjectSaveConflict extends Error {
  constructor() {
    super('Another tab saved newer project changes. Copy your unsaved script, then reload this tab before continuing.')
    this.name = 'ProjectSaveConflict'
  }
}

/** Refuse a stale tab's automatic save instead of replacing newer browser data. */
export function createProjectWriter(initial?: Projects) {
  let expected: string | null = null
  if (initial && loadedSnapshots.has(initial)) {
    expected = loadedSnapshots.get(initial) ?? null
  } else {
    try { expected = localStorage.getItem(storageKey) } catch { /* Retry reports storage access errors. */ }
  }
  return (projects: Projects) => {
    const next = JSON.stringify(projects)
    const current = localStorage.getItem(storageKey)
    if (current !== expected && current !== next) throw new ProjectSaveConflict()
    localStorage.setItem(storageKey, next)
    expected = next
  }
}
