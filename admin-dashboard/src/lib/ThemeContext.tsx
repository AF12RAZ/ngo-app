import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'ngo-admin-ui';

export type ThemeMode = 'dark' | 'light' | 'auto';
/**
 * Apple SF system accent tokens.
 *
 * Each value uses Apple's actual Human Interface Guidelines pairs:
 * darker, more saturated in light mode — lifted, slightly luminous in dark.
 * No mood-board colors, no off-brand tinkering. Six confident options, picked
 * the way the macOS "General → Accent color" panel picks them.
 */
export type AccentKey =
  | 'blue'      // System Blue — default
  | 'indigo'    // System Indigo
  | 'mint'      // System Mint
  | 'brown'     // System Brown
  | 'graphite'  // System Graphite (near-monochrome)
  | 'paper';    // Off-white / inverts to ink in light mode
export type Density = 'comfortable' | 'compact';
export type SidebarStyle = 'match' | 'dark';

export type UiPreferences = {
  theme: ThemeMode;
  accent: AccentKey;
  density: Density;
  lang: string;
  sidebar: SidebarStyle;
};

const DEFAULTS: UiPreferences = {
  theme: 'dark',
  accent: 'blue',
  density: 'comfortable',
  lang: 'en',
  sidebar: 'match',
};

type AccentVar = {
  pri: string;
  prl: string;
  prd: string;
  prs: string;
  prg: string;
  bdf: string;
  /** Text color used on top of accent backgrounds (defaults to white) */
  ton?: string;
  /** Optional second-color highlight (used by split palettes for gold accents) */
  hl?: string;
  hlSoft?: string;
  /** Optional override applied when the resolved color scheme is "light".
   *  Useful for monochromatic accents like Paper Ivory that need to invert
   *  (off-white in dark → ink in light) so they stay legible in both modes. */
  light?: Partial<Omit<AccentVar, 'light'>>;
};

const ACCENT_VARS: Record<AccentKey, AccentVar> = {
  /* System Blue — Apple's iconic. Identical to iOS/macOS system blue.
     Light: #007AFF · Dark: #0A84FF (Apple's HIG dark variant is slightly lifted) */
  blue: {
    pri: '#0A84FF',
    prl: '#0A84FF',
    prd: '#0058B5',
    prs: '#001F3F',
    prg: 'rgba(10, 132, 255, 0.15)',
    bdf: '#0A84FF',
    light: {
      pri: '#007AFF',
      prl: '#007AFF',
      prd: '#0050C8',
      prs: '#E6F0FF',
      prg: 'rgba(0, 122, 255, 0.10)',
      bdf: '#007AFF',
    },
  },
  /* System Indigo — Apple's "fancy blue". Used in Reminders, Notes accent. */
  indigo: {
    pri: '#5E5CE6',
    prl: '#5E5CE6',
    prd: '#3E3CB8',
    prs: '#1A1948',
    prg: 'rgba(94, 92, 230, 0.15)',
    bdf: '#5E5CE6',
    light: {
      pri: '#5856D6',
      prl: '#5856D6',
      prd: '#3835A8',
      prs: '#EDEDFC',
      prg: 'rgba(88, 86, 214, 0.10)',
      bdf: '#5856D6',
    },
  },
  /* System Mint — soft cool teal. Low-strain. Reminders categories vibe. */
  mint: {
    pri: '#66D4CF',
    prl: '#66D4CF',
    prd: '#3FA8A3',
    prs: '#0E2A28',
    prg: 'rgba(102, 212, 207, 0.15)',
    bdf: '#66D4CF',
    ton: '#0A0D16',
    light: {
      pri: '#00C7BE',
      prl: '#00C7BE',
      prd: '#008C85',
      prs: '#E0F7F5',
      prg: 'rgba(0, 199, 190, 0.12)',
      bdf: '#00C7BE',
      ton: '#FFFFFF',
    },
  },
  /* System Brown — Apple's premium warm tan. Pairs with blue beautifully.
     Reads as "leather notebook" not "bright color." */
  brown: {
    pri: '#AC8E68',
    prl: '#AC8E68',
    prd: '#7C6347',
    prs: '#1F1812',
    prg: 'rgba(172, 142, 104, 0.15)',
    bdf: '#AC8E68',
    light: {
      pri: '#A2845E',
      prl: '#A2845E',
      prd: '#705A3F',
      prs: '#F4EEE5',
      prg: 'rgba(162, 132, 94, 0.10)',
      bdf: '#A2845E',
    },
  },
  /* System Graphite — near-monochrome. Apple Watch / Pro Display calibration target. */
  graphite: {
    pri: '#98989D',
    prl: '#AEAEB2',
    prd: '#6C6C70',
    prs: '#1C1C1E',
    prg: 'rgba(174, 174, 178, 0.10)',
    bdf: '#AEAEB2',
    light: {
      pri: '#3A3A3C',
      prl: '#48484A',
      prd: '#1C1C1E',
      prs: '#F2F2F7',
      prg: 'rgba(58, 58, 60, 0.08)',
      bdf: '#48484A',
    },
  },
  /* Paper — true off-white for dark mode, inverts to ink for light mode.
     Apple's monochromatic system-button look. */
  paper: {
    pri: '#EDEAE2',
    prl: '#F5F0E6',
    prd: '#D4D0C5',
    prs: '#1A1A18',
    prg: 'rgba(245, 240, 230, 0.10)',
    bdf: '#F5F0E6',
    ton: '#0A0D16',
    light: {
      pri: '#1C1C1E',
      prl: '#3A3A3C',
      prd: '#000000',
      prs: '#F2F2F7',
      prg: 'rgba(28, 28, 30, 0.08)',
      bdf: '#3A3A3C',
      ton: '#FFFFFF',
    },
  },
};

function resolveColorScheme(mode: ThemeMode): 'dark' | 'light' {
  if (mode === 'dark') return 'dark';
  if (mode === 'light') return 'light';
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyAccentToRoot(accent: AccentKey, scheme: 'dark' | 'light') {
  const base = ACCENT_VARS[accent];
  const v: AccentVar = scheme === 'light' && base.light ? { ...base, ...base.light } : base;
  const root = document.documentElement;
  root.dataset.accent = accent;
  root.style.setProperty('--pri', v.pri);
  root.style.setProperty('--prl', v.prl);
  root.style.setProperty('--prd', v.prd);
  root.style.setProperty('--prs', v.prs);
  root.style.setProperty('--prg', v.prg);
  root.style.setProperty('--bdf', v.bdf);
  /* "On accent" text color — falls back to white if not specified */
  root.style.setProperty('--ton', v.ton ?? '#FFFFFF');
  /* Split palettes: broadcast highlight; otherwise fall back to primary */
  root.style.setProperty('--hl', v.hl ?? v.pri);
  root.style.setProperty('--hl-soft', v.hlSoft ?? v.prg);
  if (v.hl) root.dataset.split = 'true';
  else delete root.dataset.split;
}

function applyColorSchemeToRoot(scheme: 'dark' | 'light') {
  document.documentElement.dataset.colorScheme = scheme;
}

function applyDensityToRoot(density: Density) {
  document.documentElement.dataset.density = density;
}

function applySidebarToRoot(style: SidebarStyle) {
  if (style === 'dark') document.documentElement.dataset.sidebar = 'dark';
  else delete document.documentElement.dataset.sidebar;
}

function applyLangToRoot(lang: string) {
  document.documentElement.lang = lang === 'en' ? 'en' : lang;
}

/** Map any deprecated accent keys onto current keys so existing browsers don't break */
const ACCENT_MIGRATIONS: Record<string, AccentKey> = {
  // legacy mood-board attempts
  sunset: 'blue',
  amber: 'blue',
  gold: 'brown',
  cream: 'paper',
  pink: 'indigo',
  orange: 'brown',
  yellow: 'brown',
  teal: 'mint',
  pacific: 'mint',
  sage: 'mint',
  slate: 'graphite',
  ivory: 'paper',
  velvet: 'indigo',
  purple: 'indigo',
  terracotta: 'brown',
  // split palettes removed — fold into closest core
  roseGold: 'indigo',
  aubergineCognac: 'brown',
  indigoGold: 'indigo',
  forestGold: 'mint',
};

function readStored(): Partial<UiPreferences> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Partial<UiPreferences> & { accent?: string };
    if (parsed.accent && !(parsed.accent in ACCENT_VARS)) {
      const next = ACCENT_MIGRATIONS[parsed.accent];
      parsed.accent = (next ?? DEFAULTS.accent) as AccentKey;
    }
    return parsed as Partial<UiPreferences>;
  } catch {
    return {};
  }
}

function writeStored(prefs: UiPreferences) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
}

function applyAll(prefs: UiPreferences) {
  const scheme = resolveColorScheme(prefs.theme);
  applyColorSchemeToRoot(scheme);
  applyAccentToRoot(prefs.accent, scheme);
  applyDensityToRoot(prefs.density);
  applySidebarToRoot(prefs.sidebar);
  applyLangToRoot(prefs.lang);
}

type ThemeContextValue = {
  prefs: UiPreferences;
  /** Resolved dark/light when theme is auto */
  resolvedScheme: 'dark' | 'light';
  setPrefs: (next: UiPreferences) => void;
  applyPrefs: (next: UiPreferences) => void;
  resetAppearance: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefsState] = useState<UiPreferences>(() => {
    const s = readStored();
    return { ...DEFAULTS, ...s };
  });
  const [resolvedScheme, setResolvedScheme] = useState<'dark' | 'light'>(() =>
    resolveColorScheme(prefs.theme),
  );

  useEffect(() => {
    applyAll(prefs);
    setResolvedScheme(resolveColorScheme(prefs.theme));
  }, [prefs]);

  useEffect(() => {
    if (prefs.theme !== 'auto') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      const scheme = mq.matches ? 'dark' : 'light';
      setResolvedScheme(scheme);
      applyColorSchemeToRoot(scheme);
      /* Re-apply accent so monochrome accents (e.g. Paper Ivory) flip cleanly */
      applyAccentToRoot(prefs.accent, scheme);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [prefs.theme, prefs.accent]);

  const setPrefs = useCallback((next: UiPreferences) => {
    setPrefsState(next);
    writeStored(next);
  }, []);

  const applyPrefs = useCallback((next: UiPreferences) => {
    setPrefsState(next);
    writeStored(next);
  }, []);

  const resetAppearance = useCallback(() => {
    const next: UiPreferences = {
      ...prefs,
      theme: DEFAULTS.theme,
      accent: DEFAULTS.accent,
      density: DEFAULTS.density,
      sidebar: DEFAULTS.sidebar,
    };
    setPrefsState(next);
    writeStored(next);
  }, [prefs]);

  const value = useMemo(
    () => ({ prefs, resolvedScheme, setPrefs, applyPrefs, resetAppearance }),
    [prefs, resolvedScheme, setPrefs, applyPrefs, resetAppearance],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

export { DEFAULTS as UI_DEFAULTS, ACCENT_VARS };
