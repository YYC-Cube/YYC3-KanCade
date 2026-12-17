import { useEffect, useRef, useState, type FormEvent } from 'react'
import { archivedAnnouncements, archivedChanges, archivedGames, archivedVideos } from './kancade-archive'

const paths = {
  home: 'm3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 21v-7h6v7',
  games: 'M6 7h12c2 0 3 2 3.5 5l.5 3c.5 3-2 4-4 2l-2-2H8l-2 2c-2 2-4.5 1-4-2l.5-3C3 9 4 7 6 7z M7 9v5 M4.5 11.5h5 M16 11h.01 M19 13h.01',
  music: 'M9 18V5l12-2v13 M9 9l12-2 M9 18c0 1.2-1.4 2-3 2s-3-.8-3-2 1.4-2 3-2 3 .8 3 2z M21 16c0 1.2-1.4 2-3 2s-3-.8-3-2 1.4-2 3-2 3 .8 3 2z',
  movies: 'M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z M4 10l-1-4 16-4 1 4z M7 5l3 3 M13 3.5l3 3 M4 14h16',
  ai: 'M6 5h12l1 1v12l-1 1H6l-1-1V6z M9 9h6v6H9z M9 2v3 M15 2v3 M9 19v3 M15 19v3 M2 9h3 M2 15h3 M19 9h3 M19 15h3',
  chat: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8z',
  vms: 'M3 4h18v12H3z M8 21h8 M12 16v5',
  link: 'M10 13a4 4 0 0 0 6 .5l4-4a4 4 0 0 0-5.7-5.7L12 6 M14 11a4 4 0 0 0-6-.5l-4 4a4 4 0 0 0 5.7 5.7L12 18',
  shop: 'M4 10v10h16V10 M3 10l2-6h14l2 6 M3 10c0 3 4 3 4.5 0 .5 3 4 3 4.5 0 .5 3 4 3 4.5 0 .5 3 4.5 3 4.5 0 M10 20v-5h4v5',
  settings: 'm10 3-1 3-3 1-2 3 2 2-1 3 2 3 3-.3 2 2.3 3-1 1-3 3-1 1-3-2-2 0-3-3-2-3 1z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  panel: 'M3 4h18v16H3z M9 4v16',
  back: 'm12 5-7 7 7 7 M5 12h14',
  forward: 'm12 5 7 7-7 7 M5 12h14',
  reload: 'M20 10a8 8 0 1 0 0 5 M20 4v6h-6',
  expand: 'M8 3H3v5 M16 3h5v5 M3 16v5h5 M21 16v5h-5',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0z M15 15l5 5',
  plus: 'M12 5v14 M5 12h14',
  close: 'm6 6 12 12 M18 6 6 18',
  down: 'm6 9 6 6 6-6',
  star: 'm12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  external: 'M13 5h6v6 M19 5l-9 9 M10 5H5v14h14v-5',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M3 12h18 M15.5 12c0 5-1.6 9-3.5 9s-3.5-4-3.5-9 1.6-9 3.5-9 3.5 4 3.5 9z',
  copy: 'M8 8h12v12H8z M16 8V4H4v12h4',
  grid: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
}
type IconName = keyof typeof paths
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={paths[name]} /></svg>
}

const sections = [
  { id: 'games', title: 'Games' }, { id: 'music', title: 'Music' }, { id: 'movies', title: 'Movies' },
  { id: 'ai', title: 'Clai' }, { id: 'chat', title: 'Chat' }, { id: 'vms', title: 'VMs' },
  { id: 'link', title: 'Linkgen' }, { id: 'shop', title: 'Shop', badge: true }, { id: 'settings', title: 'Settings', badge: true },
  { id: 'videos', title: 'Videos', icon: 'movies' },
  { id: 'leaderboard', title: 'Leaderboard', icon: 'star' },
  { id: 'friends', title: 'Friends', icon: 'user' },
  { id: 'people', title: 'People', icon: 'user' },
  { id: 'requests', title: 'Requests', icon: 'chat' },
  { id: 'profile', title: 'Profile', icon: 'user' },
  { id: 'browser', title: 'Helios', icon: 'globe' },
  { id: 'announcements', title: 'Announcements', icon: 'chat' },
  { id: 'changelog', title: 'Change Log', icon: 'grid' },
  { id: 'proxy', title: 'Unblocked Proxies', icon: 'globe' },
  { id: 'unblocker', title: 'Unblocker', icon: 'globe' },
  { id: 'apps', title: 'All Tabs', icon: 'grid' },
] as const
type Section = typeof sections[number]['id']
type Game = typeof archivedGames[number]
type Page = { kind: 'home' } | { kind: 'section'; section: Section } | { kind: 'game'; game: Game } | { kind: 'web'; title: string; url: string; query?: string }
type Tab = { id: number; history: Page[]; cursor: number }
type Shortcut = { name: string; url: string; brand?: string }
const home: Page = { kind: 'home' }
const defaultShortcuts: Shortcut[] = [
  { name: 'YouTube', url: 'https://www.youtube.com/', brand: 'youtube' },
  { name: 'Discord', url: 'https://discord.com/app', brand: 'discord' },
  { name: 'Google', url: 'https://www.google.com/', brand: 'google' },
  { name: 'Spotify', url: 'https://open.spotify.com/', brand: 'spotify' },
  { name: 'Instagram', url: 'https://www.instagram.com/', brand: 'instagram' },
]
const destinations = {
  music: [{ name: 'Spotify', url: 'https://open.spotify.com/', detail: 'Find music and playlists' }, { name: 'YouTube Music', url: 'https://music.youtube.com/', detail: 'Discover songs and mixes' }],
  movies: [{ name: 'Meowly', url: 'https://meowly.qzz.io/', detail: 'The original KanCade movie catalog' }, { name: 'JustWatch', url: 'https://www.justwatch.com/', detail: 'Find where to watch' }],
  ai: [{ name: 'Gemini', url: 'https://gemini.google.com/', detail: 'Ask, write, and explore with Google Gemini' }],
  chat: [{ name: 'KanCade Discord', url: 'https://discord.gg/5dtrGGBkU', detail: 'Join the original KanCade community' }],
  vms: [{ name: 'v86', url: 'https://copy.sh/v86/', detail: 'Explore operating systems in an emulator' }],
}
const legacyDetails: Partial<Record<Section, string>> = {
  leaderboard: 'Points, time rankings, and shared scores live on the original KanCade server.',
  friends: 'Friend lists, requests, and activity are tied to your original KanCade account.',
  people: 'Search for people and view their activity on the original KanCade site.',
  requests: 'Game requests, bug reports, and their replies are managed on the original site.',
  profile: 'Your original avatar, badges, play history, and KanCade Wrapped live on the original site.',
  chat: 'Direct messages and Global Chat require the original KanCade server.',
  music: 'Original playlists and Listen Together sessions are available on the original site.',
  ai: 'The original on-device Clai model runner is separate from this preview.',
  shop: 'Points, daily quests, and the original Rewards Shop are tied to your original KanCade account.',
  proxy: 'This tab is listed for reference. The redesigned workspace uses standard browser links and does not run a proxy.',
  unblocker: 'This tab is listed for reference. The redesigned workspace opens websites in a regular browser tab.',
}

function Brand({ brand }: { brand?: string }) {
  if (brand === 'youtube') return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24"><rect x="1" y="4.5" width="22" height="15" rx="4.5" fill="#ff334c"/><path d="m10 8.5 6 3.5-6 3.5z" fill="#fff"/></svg>
  if (brand === 'google') return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.6 12.2c0-.7-.1-1.4-.2-2.1H12v4.1h6a5 5 0 0 1-2.2 3.2l3.4 2.6c2-1.9 3.4-4.6 3.4-7.8z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-3l-3.4-2.6c-1 .7-2.3 1.1-3.8 1.1-3 0-5.4-2-6.3-4.6l-3.5 2.7A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.7 14a6.5 6.5 0 0 1 0-4l-3.5-2.7a11 11 0 0 0 0 9.4z"/><path fill="#EA4335" d="M12 5.5c1.7 0 3 .6 4 1.6l3-3A10 10 0 0 0 12 1 11 11 0 0 0 2.2 7.3L5.7 10C6.6 7.5 9 5.5 12 5.5z"/></svg>
  if (brand === 'discord') return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path fill="#858aff" d="M19.8 5.4a18 18 0 0 0-4.4-1.4l-.6 1.2a16 16 0 0 0-5.6 0L8.6 4c-1.6.3-3.1.8-4.4 1.4C1.4 9.5.7 13.5 1.1 17.4a18 18 0 0 0 5.4 2.7l1.2-2c-.6-.2-1.2-.5-1.8-.9l.4-.3a13 13 0 0 0 11.4 0l.4.3-1.8.9 1.2 2a18 18 0 0 0 5.4-2.7c.5-4.5-.8-8.4-3.1-12zM8.5 14.9c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm7 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/></svg>
  if (brand === 'spotify') return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#34db75"/><path d="M6 9c4-1.1 8-.8 12 1.4M7 12.3c3.6-.8 7-.4 10 1.1M8 15.4c2.9-.6 5.4-.4 8 .9" fill="none" stroke="#10261a" strokeWidth="1.65" strokeLinecap="round"/></svg>
  if (brand === 'instagram') return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff658e" strokeWidth="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.6" r="1" fill="#ff658e" stroke="none"/></svg>
  return <Icon name="globe" size={21} />
}

function Aurora() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050509]">
    <svg className="absolute inset-0 size-full" viewBox="0 0 1200 820" preserveAspectRatio="none">
      <defs>
        <linearGradient id="ribbon"><stop stopColor="#8e55fa"/><stop offset=".24" stopColor="#5375ff"/><stop offset=".42" stopColor="#7955ed"/><stop offset=".61" stopColor="#443584"/><stop offset=".78" stopColor="#4662ed"/><stop offset="1" stopColor="#9464ff"/></linearGradient>
        <linearGradient id="current"><stop stopColor="#7f5cff"/><stop offset=".2" stopColor="#39cfff"/><stop offset=".43" stopColor="#775aff"/><stop offset=".62" stopColor="#323e9b"/><stop offset=".84" stopColor="#32ceff"/><stop offset="1" stopColor="#9b68ff"/></linearGradient>
        <linearGradient id="floor" x2="0" y2="1"><stop offset=".54" stopColor="#070711" stopOpacity="0"/><stop offset="1" stopColor="#070711" stopOpacity=".84"/></linearGradient>
        <filter id="fog" x="-35%" y="-100%" width="170%" height="300%"><feGaussianBlur stdDeviation="44"/></filter>
        <filter id="soft" x="-35%" y="-100%" width="170%" height="300%"><feGaussianBlur stdDeviation="20"/></filter>
        <filter id="edge" x="-35%" y="-100%" width="170%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
      </defs>
      <path fill="none" stroke="url(#ribbon)" strokeWidth="184" opacity=".68" filter="url(#fog)" d="M-80 497C154 557 219 755 435 698S679 646 759 702s276-34 520-370"/>
      <path fill="none" stroke="url(#ribbon)" strokeWidth="89" opacity=".93" filter="url(#soft)" d="M-85 479C166 601 269 658 437 641s216-63 342-37S1031 563 1275 325"/>
      <path fill="none" stroke="url(#current)" strokeWidth="54" opacity=".88" filter="url(#soft)" d="M-60 531C143 565 256 703 430 660s218-54 347-34S1062 558 1249 356"/>
      <path fill="none" stroke="url(#ribbon)" strokeWidth="17" opacity=".86" filter="url(#edge)" d="M-40 489C157 573 271 623 425 616s200-53 344-40 295-48 465-222"/>
      <path fill="none" stroke="url(#current)" strokeWidth="75" opacity=".5" filter="url(#fog)" d="M-42 665C148 638 251 752 427 751s224-96 358-58 260 26 467-84"/>
      <rect width="1200" height="820" fill="url(#floor)"/>
    </svg>
    <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(194,189,248,0.17)_0.75px,transparent_1px)] bg-size-[19px_19px] opacity-60" />
  </div>
}

const iconButton = 'inline-grid size-11 shrink-0 place-items-center rounded-lg text-[#b3b2c3] hover:bg-white/10 hover:text-white disabled:opacity-35 disabled:hover:bg-transparent'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#eeeaff] px-4 font-semibold text-[#171128] hover:bg-[#dcd1ff]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#11111b] px-4 text-[#eeedf7] hover:bg-[#222035]'
const field = 'min-h-11 w-full rounded-xl border border-white/20 bg-[#0a0a12] px-3 text-white placeholder:text-[#aaa8bb]'

function SearchBox({ address, onSearch, hero = false }: { address?: string; onSearch: (value: string) => void; hero?: boolean }) {
  const [value, setValue] = useState(address ?? '')
  function submit(event: FormEvent) {
    event.preventDefault()
    if (value.trim()) onSearch(value.trim())
  }
  return <form role="search" aria-label={hero ? 'Home search' : 'Address bar'} onSubmit={submit} className={`flex min-w-0 items-center gap-3 border bg-[#0b0b12]/95 focus-within:border-[#c2afff] ${hero ? 'h-15 w-full max-w-[548px] rounded-2xl border-[#343244] pl-5 pr-2 shadow-[0_12px_40px_#03030a55]' : 'h-11 flex-1 rounded-xl border-[#252432] pl-3 pr-1'}`}>
    <span className="text-[#aaa9bd]"><Icon name="search" size={hero ? 20 : 17} /></span>
    <input aria-label="Search or enter a website address" autoComplete="off" spellCheck={false} value={value} onChange={event => setValue(event.target.value)} placeholder={hero ? 'Search anything…' : 'Search or enter a website address'} className="h-full min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-[#b0aebf] focus-visible:outline-none" />
    <button className={`${iconButton} ${hero ? 'bg-[#1c1a2b]' : ''}`} type="submit" aria-label="Go"><Icon name="forward" size={17} /></button>
  </form>
}

function getUrl(value: string) {
  if (!/^https?:\/\//i.test(value) && !/^[\w-]+(?:\.[\w-]+)+(?:[/:?#]\S*)?$/.test(value)) return null
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null
  } catch { return null }
}

function titleFor(page: Page) {
  return page.kind === 'home' ? 'Home' : page.kind === 'game' ? page.game.name : page.kind === 'web' ? page.title : sections.find(s => s.id === page.section)!.title
}
function sectionIcon(section: typeof sections[number]): IconName { return 'icon' in section ? section.icon : section.id }
function iconFor(page: Page): IconName {
  return page.kind === 'home' ? 'home' : page.kind === 'game' ? 'games' : page.kind === 'web' ? 'globe' : sectionIcon(sections.find(s => s.id === page.section)!)
}

function GamePlayer({ game, legacyUrl }: { game: Game; legacyUrl: string }) {
  const [html, setHtml] = useState('')
  const [failed, setFailed] = useState(false)
  const bundled = /^games\/[a-z0-9-]+\.html$/.test(game.url)
  const original = bundled ? legacyUrl && new URL('/' + game.url, legacyUrl).href : game.url
  useEffect(() => {
    if (!bundled) return
    const abort = new AbortController()
    async function load() {
      try {
        const filename = game.url.replace(/^games\//, '').replace(/\.html$/, '.gzdata')
        const response = await fetch(`/archived-games/${filename}`, { signal: abort.signal })
        if (!response.ok || !response.body) throw new Error('Missing archive')
        const document = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text()
        if (!abort.signal.aborted) setHtml(document)
      } catch { if (!abort.signal.aborted) setFailed(true) }
    }
    void load()
    return () => abort.abort()
  }, [bundled, game.url])
  return <div className="mt-4 space-y-3">
    {bundled && !html && <p role="status" className="rounded-xl border border-white/15 bg-[#11111b] p-4 text-[#c8c4d8]">{failed ? 'This game couldn’t load from the archive.' : 'Loading game from the archive…'}</p>}
    {html && <iframe title={game.name} srcDoc={html} sandbox="allow-scripts allow-pointer-lock" allow="fullscreen; gamepad" allowFullScreen className="h-[min(66dvh,650px)] min-h-64 w-full rounded-xl border border-white/15 bg-black" />}
    {!bundled && <p className="text-[#bdbace]">This game is hosted externally and opens in a new browser tab.</p>}
    {original && <a href={original} target="_blank" rel="noreferrer" className={secondary}>Open original game <Icon name="external" size={16} /></a>}
  </div>
}

export default function App() {
  const [tabs, setTabs] = useState<Tab[]>([{ id: 1, history: [home], cursor: 0 }])
  const [activeId, setActiveId] = useState(1)
  const nextId = useRef(2)
  const [sidebar, setSidebar] = useState(() => window.matchMedia('(min-width: 768px)').matches)
  const [expanded, setExpanded] = useState(true)
  const [wallpaper, setWallpaper] = useState(true)
  const [shortcuts, setShortcuts] = useState(defaultShortcuts)
  const [modal, setModal] = useState<'shortcut' | 'plus' | 'sync' | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('')
  const [category, setCategory] = useState('All')
  const [collection, setCollection] = useState<'all' | 'favorites' | 'recent'>('all')
  const [favorites, setFavorites] = useState<string[]>([])
  const [recent, setRecent] = useState<string[]>([])
  const [legacyUrl, setLegacyUrl] = useState('')
  const [legacyStatus, setLegacyStatus] = useState('')
  const contentScroll = useRef<HTMLDivElement>(null)
  const [copyStatus, setCopyStatus] = useState('')
  const [generated, setGenerated] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [isFullscreen, setFullscreen] = useState(false)
  const active = tabs.find(tab => tab.id === activeId) ?? tabs[0]!
  const page = active.history[active.cursor]!
  useEffect(() => { contentScroll.current?.scrollTo(0, 0) }, [page, active.id, refreshKey])
  useEffect(() => {
    if (modal && !dialog.current?.open) dialog.current?.showModal()
    if (!modal && dialog.current?.open) dialog.current.close()
  }, [modal])
  useEffect(() => {
    const update = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])

  function resetView() {
    setFilter(''); setGenerated(''); setCopyStatus('')
  }
  function navigate(next: Page) {
    resetView()
    setTabs(previous => previous.map(tab => tab.id === active.id
      ? { ...tab, history: [...tab.history.slice(0, tab.cursor + 1), next], cursor: tab.cursor + 1 } : tab))
  }
  function switchTab(id: number) { resetView(); setActiveId(id) }
  function addTab() {
    const id = nextId.current++
    setTabs(previous => [...previous, { id, history: [home], cursor: 0 }])
    switchTab(id)
  }
  function closeTab(id: number) {
    const index = tabs.findIndex(tab => tab.id === id)
    const remaining = tabs.filter(tab => tab.id !== id)
    if (!remaining.length) {
      const fresh = nextId.current++
      setTabs([{ id: fresh, history: [home], cursor: 0 }])
      switchTab(fresh)
    } else {
      setTabs(remaining)
      if (active.id === id) switchTab(remaining[Math.min(index, remaining.length - 1)]!.id)
    }
  }
  function move(delta: number) {
    resetView()
    setTabs(previous => previous.map(tab => tab.id === active.id
      ? { ...tab, cursor: Math.max(0, Math.min(tab.history.length - 1, tab.cursor + delta)) } : tab))
  }
  function showSection(section: Section) {
    navigate({ kind: 'section', section })
    if (window.matchMedia('(max-width: 767px)').matches) setSidebar(false)
  }
  function search(value: string) {
    const url = getUrl(value)
    navigate(url ? { kind: 'web', title: url.hostname.replace(/^www\./, ''), url: url.href }
      : { kind: 'web', title: value, query: value, url: `https://www.google.com/search?q=${encodeURIComponent(value)}` })
  }
  function openShortcut(item: Shortcut) {
    navigate({ kind: 'web', title: item.name, url: item.url })
    if (window.matchMedia('(max-width: 767px)').matches) setSidebar(false)
  }
  function playGame(game: Game) {
    setRecent(previous => [game.id, ...previous.filter(id => id !== game.id)].slice(0, 12))
    navigate({ kind: 'game', game })
  }
  function addShortcut(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const url = getUrl(String(data.get('url')).trim())
    if (!url) { setError('Enter a valid website address, such as example.com.'); return }
    setShortcuts(previous => [...previous, { name: String(data.get('name')).trim() || url.hostname, url: url.href }])
    setModal(null)
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch { setRefreshKey(value => value + 1) }
  }
  const isHome = page.kind === 'home'
  const section = page.kind === 'section' ? page.section : null
  const cards = section && section in destinations ? destinations[section as keyof typeof destinations] : null
  const categories = [...new Set(archivedGames.map(game => game.detail))].sort()
  const displayedGames = (collection === 'recent' ? recent.flatMap(id => archivedGames.filter(game => id === game.id)) : archivedGames)
    .filter(game => (collection !== 'favorites' || favorites.includes(game.id)) && (category === 'All' || category === game.detail) && filter.toLowerCase().trim().split(/\s+/).every(word => game.name.toLowerCase().includes(word)))
  const legacyDetail = section && legacyDetails[section]
  const modalTitle = modal === 'shortcut' ? 'Add a shortcut' : modal === 'plus' ? 'KanCade Plus' : 'Sign in to sync'

  return <div className="relative isolate flex h-dvh overflow-hidden">
    {sidebar && <aside id="workspace-sidebar" className="absolute inset-y-0 left-0 z-30 flex w-[226px] flex-col border-r border-[#242432] bg-[linear-gradient(165deg,#0a0a11_48%,#121126_69%,#0a0a12_98%)] px-3.5 md:relative md:w-[232px] md:shrink-0">
      <div className="flex h-[64px] shrink-0 items-center justify-between px-1">
        <button onClick={() => navigate(home)} className="flex min-h-11 items-center gap-2.5 rounded-lg px-1.5 font-semibold tracking-[.02em]">
          <span className="grid size-8 place-items-center rounded-[10px] border border-[#a891ff]/30 bg-[#27203e] text-[#c6b3ff]"><Icon name="star" size={17} /></span> KanCade
        </button>
        <button onClick={() => setSidebar(false)} className={iconButton + ' md:hidden'} aria-label="Hide sidebar"><Icon name="close" /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
      <section aria-label="Pinned shortcuts" className="grid grid-cols-3 gap-2 pb-3">
        {shortcuts.map((item, i) => <button key={`${item.url}-${i}`} onClick={() => openShortcut(item)} title={item.name} aria-label={`Open ${item.name}`} className="grid h-[49px] place-items-center rounded-xl border border-[#222230] bg-[#12121b] text-[#c9c8d7] hover:border-[#605380] hover:bg-[#201b30]"><Brand brand={item.brand} /></button>)}
        <button onClick={() => { setError(''); setModal('shortcut') }} aria-label="Add shortcut" title="Add shortcut" className="grid h-[49px] place-items-center rounded-xl border border-dashed border-[#373547] bg-[#111119] text-[#b7b2ca] hover:bg-[#211b30]"><Icon name="plus" size={20} /></button>
      </section>
      <section aria-label="Open tabs" className="border-y border-[#252433] pt-1 pb-3">
        <div className="flex items-center justify-between pl-1"><h2 className="text-xs font-semibold tracking-[.17em] text-[#aaa8bc]">TABS</h2><button className="flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-[#c3bed4] hover:text-white" onClick={addTab}>New Tab <Icon name="plus" size={15} /></button></div>
        <ul className="max-h-32 space-y-1 overflow-y-auto p-0.5">
          {tabs.map(tab => {
            const current = tab.history[tab.cursor]!
            const selected = tab.id === active.id
            return <li key={tab.id} className={`flex rounded-xl ${selected ? 'bg-[#f1edff] font-medium text-[#171321] shadow-[0_3px_16px_#977eff26]' : 'text-[#c1bfd2] hover:bg-white/8'}`}>
              <button aria-current={selected ? 'page' : undefined} title={titleFor(current)} className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-l-xl px-3 text-left" onClick={() => switchTab(tab.id)}><Icon name={iconFor(current)} size={16} /><span className="truncate">{titleFor(current)}</span></button>
              <button onClick={() => closeTab(tab.id)} aria-label={`Close ${titleFor(current)} tab`} className="grid size-11 shrink-0 place-items-center rounded-r-xl hover:bg-black/10"><Icon name="close" size={14} /></button>
            </li>
          })}
        </ul>
      </section>
      <nav aria-label="Workspace" className="pt-1 pb-3">
        <div className="flex items-center justify-between pl-1"><h2 className="text-xs font-semibold tracking-[.16em] text-[#aaa8bc]">WORKSPACE</h2><button className={iconButton} onClick={() => setExpanded(!expanded)} aria-label={expanded ? 'Collapse workspace' : 'Expand workspace'} aria-expanded={expanded} aria-controls="workspace-links"><span className={expanded ? 'rotate-180' : ''}><Icon name="down" size={15} /></span></button></div>
        <div id="workspace-links" hidden={!expanded}>
          {sections.slice(0, 9).map(item => <button key={item.id} aria-current={section === item.id ? 'page' : undefined} onClick={() => showSection(item.id)} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-2.5 text-left ${section === item.id ? 'bg-[#27213c] text-white' : 'text-[#c3c0d2] hover:bg-white/8 hover:text-white'}`}><Icon name={sectionIcon(item)} size={17} /><span className="flex-1">{item.title}</span>{'badge' in item && <span className="rounded-md border border-[#534473] bg-[#2e2446] px-1.5 py-0.5 text-xs font-medium text-[#e1d4ff]">New</span>}</button>)}
        </div>
      </nav>
      </div>
      <button onClick={() => showSection('apps')} aria-current={section === 'apps' ? 'page' : undefined} className="my-2 flex min-h-11 shrink-0 items-center gap-3 rounded-xl border border-[#433852] bg-[#211a32] px-3 text-left font-medium text-[#eee8ff] hover:bg-[#322645]"><Icon name="grid" size={17} /><span className="flex-1">All Tabs</span><Icon name="forward" size={15} /></button>
    </aside>}
    {sidebar && <button onClick={() => setSidebar(false)} aria-label="Dismiss sidebar" className="absolute inset-0 z-20 bg-black/65 md:hidden" />}

    <div className="flex min-w-0 flex-1 flex-col">
      <header className="relative z-10 flex min-h-[64px] shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#22212d] bg-[#090910] px-2 py-2 sm:px-3 lg:gap-x-3">
        <div className="flex shrink-0 items-center">
          <button className={iconButton} onClick={() => setSidebar(!sidebar)} aria-label={sidebar ? 'Hide sidebar' : 'Show sidebar'} aria-expanded={sidebar} aria-controls="workspace-sidebar"><Icon name="panel" size={17} /></button>
          <button className={iconButton} onClick={() => move(-1)} aria-label="Back" disabled={active.cursor === 0}><Icon name="back" size={16} /></button>
          <button className={iconButton} onClick={() => move(1)} aria-label="Forward" disabled={active.cursor === active.history.length - 1}><Icon name="forward" size={16} /></button>
          <button className={iconButton} onClick={() => { resetView(); setRefreshKey(value => value + 1) }} aria-label="Reload view"><Icon name="reload" size={16} /></button>
          <button className={iconButton + ' hidden lg:inline-grid'} onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'} aria-pressed={isFullscreen}><Icon name="expand" size={16} /></button>
        </div>
        <div className="order-3 flex w-full min-w-0 flex-1 basis-full px-1 sm:order-0 sm:basis-auto"><SearchBox key={`${active.id}-${active.cursor}-${refreshKey}-${page.kind === 'web' ? page.url : ''}`} address={page.kind === 'web' ? page.query ?? page.url : undefined} onSearch={search} /></div>
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <button className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#eeebfc] px-3 font-semibold text-[#1c152e] hover:bg-[#dcd1ff]" onClick={() => setModal('plus')} aria-label="Get KanCade Plus"><Icon name="star" size={15} /><span className="hidden xl:inline">Get KanCade Plus</span><span className="xl:hidden">Plus</span></button>
          <button className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-[#c7c4d7] hover:bg-white/10 hover:text-white" onClick={() => setModal('sync')} aria-label="Sign in to sync"><Icon name="user" size={16} /><span className="hidden xl:inline">Sign in to sync</span></button>
        </div>
      </header>

      <main className="relative isolate min-h-0 min-w-0 flex-1">
        {isHome && wallpaper ? <Aurora /> : <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,#171229,#08090e_68%)]" />}
        <div ref={contentScroll} tabIndex={0} role="region" aria-label="Page content" className="relative flex h-full flex-col overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bda8ff]">
        {isHome ? <>
          <div className="relative flex flex-1 shrink-0 flex-col items-center justify-center px-3 py-5 text-center sm:px-8">
            <h1 className="mb-3 whitespace-nowrap font-signature text-[clamp(4.25rem,10vw,9rem)] leading-[.9] font-normal text-[#fcfaff] [text-shadow:0_0_34px_#ded5ff83,0_0_75px_#b6a6ff51]">kancade</h1>
            <SearchBox key={`${active.id}-${refreshKey}`} hero onSearch={search} />
            <nav aria-label="Home shortcuts" className="mt-3.5 flex max-w-[720px] flex-wrap justify-center gap-2">
              {sections.filter((item, index) => index < 6 || item.id === 'apps').map(item => <button key={item.id} onClick={() => showSection(item.id)} className={`flex min-h-11 items-center gap-2 rounded-full border px-3 font-medium shadow-[0_5px_18px_#08071530] ${item.id === 'apps' ? 'border-[#a68dd7] bg-[#eae1ff] text-[#211637] hover:bg-white' : 'border-[#393449] bg-[#0e0d18]/95 text-[#ece9f7] hover:border-[#b8a3f7] hover:bg-[#201933]'}`}><Icon name={sectionIcon(item)} size={16} />{item.title}</button>)}
            </nav>
          </div>
          <footer className="relative flex min-h-11 shrink-0 flex-wrap items-center justify-between gap-x-4 px-4 text-[#dbd7ec] sm:px-6">
            <a className="flex min-h-11 items-center gap-2 rounded-lg px-1 hover:text-white" href="https://discord.gg/5dtrGGBkU" target="_blank" rel="noreferrer"><Icon name="chat" size={15} /> Discord</a>
            <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-[#c5b7ff]" /> KanCade <span aria-hidden="true">·</span> v1</span>
          </footer>
        </> : <div className="relative mx-auto w-full max-w-[1100px] px-4 pt-2 pb-8 sm:px-7">
          <div className="mb-3 flex flex-wrap items-center gap-x-4">
            <button onClick={() => page.kind === 'game' ? showSection('games') : navigate(home)} className="flex min-h-11 items-center gap-2 rounded-lg text-[#d6c8ff] hover:text-white"><Icon name="back" size={16} />{page.kind === 'game' ? 'Game library' : 'Home'}</button>
            {section !== 'apps' && <button onClick={() => showSection('apps')} className="flex min-h-11 items-center gap-2 rounded-lg text-[#d6c8ff] hover:text-white"><Icon name="grid" size={16} /> All Tabs</button>}
          </div>
          <div className="flex items-center gap-3"><div className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#5a497c] bg-[#252038] text-[#d5c3ff]"><Icon name={iconFor(page)} size={22} /></div>
          <h1 className="min-w-0 break-words text-2xl font-semibold tracking-tight sm:text-4xl">{titleFor(page)}</h1></div>
          {page.kind === 'game' && <GamePlayer key={`${page.game.id}-${refreshKey}`} game={page.game} legacyUrl={legacyUrl} />}
          {section === 'apps' && <nav aria-label="All KanCade tabs" className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
            {sections.filter(item => item.id !== 'apps').map(item => <button key={item.id} onClick={() => showSection(item.id)} className="flex min-h-12 items-center gap-2 rounded-xl border border-white/15 bg-[#151323] px-2.5 py-1.5 text-left leading-snug text-[#eeebfa] hover:bg-[#28213d] sm:px-3.5"><span className="text-[#c7b3ff]"><Icon name={sectionIcon(item)} size={17} /></span><span>{item.title}</span></button>)}
          </nav>}
          {section === 'games' && <>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <input aria-label="Filter games" type="search" value={filter} onChange={event => setFilter(event.target.value)} className={`${field} flex-1 basis-48`} placeholder="Find a game…" />
              <select aria-label="Game category" value={category} onChange={event => setCategory(event.target.value)} className={`${field} w-auto`}><option value="All">All categories</option>{categories.map(name => <option key={name}>{name}</option>)}</select>
              <button className={secondary} disabled={!displayedGames.length} onClick={() => playGame(displayedGames[Math.floor(Math.random() * displayedGames.length)]!)}>Random game</button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1.5" aria-label="Game collections">
              {([['all', 'All games'], ['favorites', 'Favorites'], ['recent', 'Recently played']] as const).map(([id, label]) => <button key={id} type="button" aria-pressed={collection === id} onClick={() => setCollection(id)} className={collection === id ? primary : secondary}>{label}</button>)}
              <span role="status" className="ml-1 text-[#bdbace]">{displayedGames.length} {displayedGames.length === 1 ? 'game' : 'games'}</span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {displayedGames.map(game => <article key={game.id} className="flex min-w-0 items-center rounded-xl border border-white/12 bg-[#13121f] hover:bg-[#211a34]">
                <button onClick={() => playGame(game)} className="flex min-h-15 min-w-0 flex-1 items-center gap-2.5 rounded-l-xl p-2.5 text-left"><span className="text-[#c7b3ff]"><Icon name="games" size={19} /></span><span className="min-w-0 break-words"><strong className="block font-medium leading-snug">{game.name}</strong><span className="text-[#bdbace]">{game.detail}</span></span></button>
                <button className={`${iconButton} ${favorites.includes(game.id) ? 'bg-[#372747] text-[#f1ccff]' : ''}`} type="button" aria-pressed={favorites.includes(game.id)} aria-label={`Favorite ${game.name}`} onClick={() => setFavorites(previous => previous.includes(game.id) ? previous.filter(id => id !== game.id) : [...previous, game.id])}><Icon name="star" size={16} /></button>
              </article>)}
            </div>
            {!displayedGames.length && <p className="mt-3 text-[#c0bdd0]">{filter || category !== 'All' ? 'No games match those filters.' : collection === 'favorites' ? 'Star a game to add it to Favorites.' : 'Games you open will appear here.'}</p>}
          </>}
          {section === 'videos' && <div className="mt-4 space-y-4">
            {archivedVideos.map(group => <section key={group.title} aria-label={group.title} className="rounded-xl border border-white/12 bg-[#13121f] p-3"><h2 className="font-semibold text-[#e7ddff]">{group.title}</h2>
              <div className="mt-2 flex flex-wrap gap-2">{group.ids.map((id, i) => <button key={id} className={secondary} onClick={() => openShortcut({ name: `${group.title} · Video ${i + 1}`, url: `https://www.youtube.com/watch?v=${id}` })}><Icon name="movies" size={16} /> Video {i + 1}</button>)}</div>
            </section>)}
          </div>}
          {(section === 'announcements' || section === 'changelog') && <div className="mt-4 grid gap-3">
            {(section === 'announcements' ? archivedAnnouncements : archivedChanges).map(entry => <article key={`${entry.date}-${entry.title}`} className="rounded-xl border border-white/12 bg-[#13121f] p-4">
              <p className="text-[#cbb9f3]">{'version' in entry && `v${entry.version} · `}{entry.date}</p><h2 className="my-1 text-lg font-semibold">{entry.title}</h2>
              {'text' in entry ? <p className="text-[#d0cce0]">{entry.text}</p> : <ul className="list-disc space-y-1 pl-5 text-[#d0cce0]">{entry.changes.map(change => <li key={change}>{change}</li>)}</ul>}
            </article>)}
          </div>}
          {section === 'browser' && <div className="mt-4 max-w-xl"><p className="mb-3 text-[#bdbace]">Search the web or open an address in your browser.</p><SearchBox key={refreshKey} onSearch={search} /></div>}
          {page.kind === 'web' && <div className="mt-4 max-w-xl">
            <p className="break-all text-[#c1bed3]">{page.query ? 'Continue with your preferred search tool.' : page.url}</p>
            <p className="mt-2 text-[#b9b6c9]">External websites open in a regular browser tab.</p>
            <div className="mt-6 flex flex-wrap gap-3"><a href={page.url} target="_blank" rel="noreferrer" className={primary}>{page.query ? 'Search Google' : 'Open website'}<Icon name="external" size={16} /></a>{page.query && <a href={`https://gemini.google.com/?q=${encodeURIComponent(page.query)}`} target="_blank" rel="noreferrer" className={secondary}>Open Gemini <Icon name="external" size={16} /></a>}</div>
          </div>}
          {cards && <>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">{cards.map(item => <button key={item.name} onClick={() => openShortcut(item)} className="flex min-h-22 items-center gap-3 rounded-2xl border border-white/12 bg-[#13121f] p-4 text-left hover:bg-[#211a34]">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#29213e] text-[#d5c3ff]"><Icon name={iconFor(page)} /></span><span className="min-w-0 flex-1"><strong className="block font-semibold">{item.name}</strong><span className="text-[#bdbace]">{item.detail}</span></span><Icon name="forward" size={16} />
            </button>)}</div>
          </>}
          {legacyDetail && <div className="mt-4 max-w-xl rounded-xl border border-white/12 bg-[#13121f] p-4"><h2 className="font-semibold">Original KanCade</h2><p className="my-2 text-[#c8c4d8]">{legacyDetail}</p>
            {section === 'proxy' || section === 'unblocker' ? <button className={secondary} onClick={() => showSection('browser')}>Open Helios<Icon name="forward" size={16} /></button>
              : legacyUrl ? <a className={secondary} href={legacyUrl} target="_blank" rel="noreferrer">Open original site <Icon name="external" size={16} /></a>
              : <button className={secondary} onClick={() => showSection('settings')}>Set original site address<Icon name="forward" size={16} /></button>}
          </div>}
          {section === 'link' && <form className="mt-5 max-w-xl space-y-3" onSubmit={event => {
            event.preventDefault()
            const url = getUrl(String(new FormData(event.currentTarget).get('address')).trim())
            setGenerated(url?.href ?? '')
            setCopyStatus(url ? 'Link ready to copy.' : 'Enter a valid website address.')
          }}><label className="block" htmlFor="link-address">Website address</label><input required name="address" id="link-address" className={field} placeholder="example.com" />
            <button className={primary}>Generate link</button>
            {generated && <div className="flex flex-wrap gap-2"><input aria-label="Generated link" readOnly value={generated} className={`${field} flex-1`} /><button className={secondary} type="button" onClick={async () => {
              try { await navigator.clipboard.writeText(generated); setCopyStatus('Link copied.') } catch { setCopyStatus('Select the generated link to copy it manually.') }
            }}><Icon name="copy" size={16} /> Copy</button></div>}
            <p role="status" className="text-[#d1c8e6]">{copyStatus}</p>
          </form>}
          {section === 'shop' && <div className="mt-5"><p className="mb-4 text-[#bdbace]">Explore what’s available in this preview. Purchases aren’t enabled.</p><button className={primary} onClick={() => setModal('plus')}><Icon name="star" size={17} /> About KanCade Plus</button></div>}
          {section === 'settings' && <div className="mt-6 max-w-xl space-y-3">
            <button className={`${secondary} w-full justify-between`} type="button" role="switch" aria-checked={wallpaper} onClick={() => setWallpaper(!wallpaper)}><span>Aurora wallpaper</span><span className="text-[#d6c6ff]">{wallpaper ? 'On' : 'Off'}</span></button>
            <button className={`${secondary} w-full justify-between`} type="button" role="switch" aria-checked={sidebar} onClick={() => setSidebar(!sidebar)}><span>Workspace sidebar</span><span className="text-[#d6c6ff]">{sidebar ? 'On' : 'Off'}</span></button>
            <form className="space-y-2 rounded-xl border border-white/12 bg-[#13121f] p-4" onSubmit={event => {
              event.preventDefault()
              const value = String(new FormData(event.currentTarget).get('legacy') ?? '').trim()
              const url = getUrl(value)
              if (value && !url) { setLegacyStatus('Enter a valid website address.'); return }
              setLegacyUrl(url?.href ?? '')
              setLegacyStatus(url ? 'Original site link set for this session.' : 'Original site link removed.')
            }}><label htmlFor="legacy-site" className="block font-medium">Original KanCade address</label>
              <p className="text-[#bdbace]">Add your existing site URL to reach the original account features without moving data.</p>
              <input id="legacy-site" name="legacy" className={field} defaultValue={legacyUrl} placeholder="https://…" />
              <button className={secondary} type="submit">Save site link</button><p role="status" className="text-[#d8caef]">{legacyStatus}</p>
            </form>
            <p className="text-[#bdbace]">Changes apply to this session.</p>
          </div>}
        </div>}
        </div>
      </main>
    </div>

    <dialog ref={dialog} onClose={() => setModal(null)} aria-labelledby="dialog-title" className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[#4b3e66] bg-[#151222] p-6 text-[#f6f2ff] shadow-2xl backdrop:bg-[#03020b]/80">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="dialog-title" className="text-xl font-semibold">{modalTitle}</h2><button className={iconButton} aria-label="Close dialog" onClick={() => setModal(null)}><Icon name="close" /></button></div>
      {modal === 'shortcut' ? <form onSubmit={addShortcut} className="space-y-3">
        <p className="text-[#c4bfd2]">Pin a website to your sidebar for this session.</p>
        <label className="block space-y-1.5"><span>Name</span><input name="name" className={field} maxLength={36} placeholder="My shortcut" /></label>
        <label className="block space-y-1.5"><span>Website address</span><input required name="url" className={field} placeholder="example.com" /></label>
        {error && <p role="alert" className="text-[#ffc1cc]">{error}</p>}<button type="submit" className={primary}><Icon name="plus" size={17} /> Add shortcut</button>
      </form> : <><p className="mb-5 text-[#c8c2d9]">{modal === 'plus' ? 'The KanCade workspace is available to explore. Plus subscriptions aren’t available in this preview.' : 'Accounts and sync aren’t connected in this preview. Your open tabs and custom shortcuts stay in this session only.'}</p><button className={primary} onClick={() => setModal(null)}>Got it</button></>}
    </dialog>
  </div>
}
