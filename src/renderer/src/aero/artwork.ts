const artwork = import.meta.glob<string>('./icons/*.svg', { eager: true, import: 'default' })

export const iconUrl = (name: string) => artwork['./icons/' + name + '.svg']

export const tabIcons: Record<string, string> = {
  home: 'chat',
  store: 'agents',
  paintings: 'paintings',
  translate: 'translate',
  apps: 'apps',
  knowledge: 'knowledge',
  files: 'files',
  notes: 'notes',
  code: 'terminal',
  settings: 'settings',
  mcp: 'mcp',
  launchpad: 'launchpad'
}
