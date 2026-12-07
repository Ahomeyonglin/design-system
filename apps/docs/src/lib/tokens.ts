import tokensFile from '@ahomeyonglin/tokens/dist/tokens.json';

export interface TokenEntry {
  $type: string;
  $description?: string;
  $value: unknown;
  hex?: string;
}

export interface TokensFile {
  version: string;
  themes: string[];
  brands: string[];
  combinations: Record<string, Record<string, TokenEntry>>;
}

export const tokens = tokensFile as TokensFile;

export const SEMANTIC_GROUPS = [
  { key: 'bg', label: 'Background' },
  { key: 'text', label: 'Text' },
  { key: 'border', label: 'Border' },
  { key: 'action', label: 'Action' },
  { key: 'status', label: 'Status' },
] as const;

export const RAW_GROUPS = ['brand', 'neutral', 'success', 'warning', 'danger', 'info'];

export function cssVar(id: string): string {
  return `--${id.replaceAll('.', '-')}`;
}

function naturalSort(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true });
}

export function getCombination(theme: string, brand: string): Record<string, TokenEntry> {
  return (
    tokens.combinations[`${theme}/${brand}`] ??
    tokens.combinations[`light/${tokens.brands[0]}`] ??
    {}
  );
}

export interface ColorToken {
  id: string;
  description: string;
}

export function semanticGroups(combination: Record<string, TokenEntry>) {
  return SEMANTIC_GROUPS.map((group) => ({
    ...group,
    tokens: Object.keys(combination)
      .filter((id) => id.startsWith(`semantic.color.${group.key}.`))
      .sort(naturalSort)
      .map<ColorToken>((id) => ({
        id,
        description: combination[id].$description ?? '',
      })),
  })).filter((group) => group.tokens.length > 0);
}

export interface RawScale {
  group: string;
  steps: { id: string; step: string }[];
}

export function rawColorScales(combination: Record<string, TokenEntry>): RawScale[] {
  return RAW_GROUPS.map((group) => ({
    group,
    steps: Object.keys(combination)
      .filter((id) => id.startsWith(`raw.color.${group}.`))
      .sort(naturalSort)
      .map((id) => ({ id, step: id.split('.').pop() ?? id })),
  })).filter((scale) => scale.steps.length > 0);
}

export interface DimensionValue {
  value: number;
  unit: string;
}

export interface TypographyValue {
  fontFamily: string[];
  fontSize: DimensionValue;
  fontWeight: number;
  lineHeight: DimensionValue;
  letterSpacing: DimensionValue;
}

export interface DimensionToken {
  id: string;
  description: string;
  value: DimensionValue;
}

export interface TypographyToken {
  id: string;
  description: string;
  value: TypographyValue;
}

export const SPACE_GROUPS = [
  { key: 'inline', label: 'Inline' },
  { key: 'stack', label: 'Stack' },
  { key: 'inset', label: 'Inset' },
] as const;

const RADIUS_ORDER = ['none', 'control', 'surface', 'pill'];
const TYPOGRAPHY_ORDER = ['display.lg', 'heading.md', 'body.md', 'body.sm', 'label.md', 'code.md'];

export function formatDimension(value: DimensionValue): string {
  return `${value.value}${value.unit}`;
}

export function spaceGroups(combination: Record<string, TokenEntry>) {
  return SPACE_GROUPS.map((group) => ({
    ...group,
    tokens: Object.keys(combination)
      .filter((id) => id.startsWith(`semantic.space.${group.key}.`))
      .sort(naturalSort)
      .map<DimensionToken>((id) => ({
        id,
        description: combination[id].$description ?? '',
        value: combination[id].$value as DimensionValue,
      })),
  })).filter((group) => group.tokens.length > 0);
}

export function radiusTokens(combination: Record<string, TokenEntry>): DimensionToken[] {
  return Object.keys(combination)
    .filter((id) => id.startsWith('semantic.radius.'))
    .sort((a, b) => {
      const rank = (id: string) => {
        const index = RADIUS_ORDER.indexOf(id.split('.').pop() ?? '');
        return index === -1 ? RADIUS_ORDER.length : index;
      };
      return rank(a) - rank(b) || naturalSort(a, b);
    })
    .map((id) => ({
      id,
      description: combination[id].$description ?? '',
      value: combination[id].$value as DimensionValue,
    }));
}

export function anchorOf(id: string): string {
  return id.replaceAll('.', '-');
}

const ELEVATION_ORDER = ['overlay', 'modal', 'toast'];
const Z_INDEX_ORDER = ['dropdown', 'sticky', 'overlay', 'toast'];
const MOTION_DURATION_ORDER = ['fast', 'base', 'slow'];
const MOTION_EASING_ORDER = ['standard', 'enter', 'exit'];

function orderedIds(
  combination: Record<string, TokenEntry>,
  prefix: string,
  order: string[],
): string[] {
  return Object.keys(combination)
    .filter((id) => id.startsWith(prefix))
    .sort((a, b) => {
      const rank = (id: string) => {
        const index = order.indexOf(id.slice(prefix.length));
        return index === -1 ? order.length : index;
      };
      return rank(a) - rank(b) || naturalSort(a, b);
    });
}

export function sizeTokens(combination: Record<string, TokenEntry>): DimensionToken[] {
  const order = ['control', 'tooltip', 'notice', 'drawer', 'modal', 'indicator'];
  return orderedIds(combination, 'semantic.size.', order).map((id) => ({
    id,
    description: combination[id].$description ?? '',
    value: combination[id].$value as DimensionValue,
  }));
}

export interface SimpleToken {
  id: string;
  description: string;
}

export function elevationTokens(combination: Record<string, TokenEntry>): SimpleToken[] {
  return orderedIds(combination, 'semantic.elevation.', ELEVATION_ORDER).map((id) => ({
    id,
    description: combination[id].$description ?? '',
  }));
}

export interface NumberToken extends SimpleToken {
  value: number;
}

export function zIndexTokens(combination: Record<string, TokenEntry>): NumberToken[] {
  return orderedIds(combination, 'semantic.z-index.', Z_INDEX_ORDER).map((id) => ({
    id,
    description: combination[id].$description ?? '',
    value: combination[id].$value as number,
  }));
}

export function motionDurationTokens(
  combination: Record<string, TokenEntry>,
): DimensionToken[] {
  return orderedIds(combination, 'semantic.motion.duration.', MOTION_DURATION_ORDER).map((id) => ({
    id,
    description: combination[id].$description ?? '',
    value: combination[id].$value as DimensionValue,
  }));
}

export interface EasingToken extends SimpleToken {
  value: number[];
}

export function motionEasingTokens(combination: Record<string, TokenEntry>): EasingToken[] {
  return orderedIds(combination, 'semantic.motion.easing.', MOTION_EASING_ORDER).map((id) => ({
    id,
    description: combination[id].$description ?? '',
    value: combination[id].$value as number[],
  }));
}

export function formatCubicBezier(value: number[]): string {
  return `cubic-bezier(${value.join(', ')})`;
}

export interface TokenLink {
  path: string;
  anchor: string;
}

export function tokenLink(id: string): TokenLink | null {
  if (id.startsWith('semantic.color.') || id.startsWith('raw.color.')) {
    return { path: '/color', anchor: anchorOf(id) };
  }
  if (id.startsWith('semantic.text.')) {
    return { path: '/type', anchor: anchorOf(id) };
  }
  if (
    id.startsWith('semantic.space.') ||
    id.startsWith('semantic.radius.') ||
    id.startsWith('semantic.size.') ||
    id.startsWith('semantic.elevation.') ||
    id.startsWith('semantic.z-index.') ||
    id.startsWith('semantic.motion.')
  ) {
    return { path: '/space', anchor: anchorOf(id) };
  }
  return null;
}

export function tokenCounts(combination: Record<string, TokenEntry>): {
  semantic: number;
  raw: number;
} {
  const ids = Object.keys(combination);
  return {
    semantic: ids.filter((id) => id.startsWith('semantic.')).length,
    raw: ids.filter((id) => id.startsWith('raw.')).length,
  };
}

export interface SearchableToken {
  id: string;
  description: string;
}

export function searchableTokens(combination: Record<string, TokenEntry>): SearchableToken[] {
  return Object.keys(combination)
    .filter((id) => id.startsWith('semantic.') || id.startsWith('raw.color.'))
    .sort(naturalSort)
    .map((id) => ({ id, description: combination[id].$description ?? '' }));
}

const DIFFERENCE_GROUPS = [
  { key: 'color', label: '颜色' },
  { key: 'text', label: '排版' },
  { key: 'space', label: '间距' },
  { key: 'radius', label: '圆角' },
] as const;

export interface ThemeDifferenceGroup {
  key: string;
  label: string;
  tokens: string[];
}

export interface ThemeDifferences {
  total: number;
  groups: ThemeDifferenceGroup[];
}

export function themeDifferences(
  light: Record<string, TokenEntry>,
  dark: Record<string, TokenEntry>,
): ThemeDifferences {
  const changed = Object.keys(light)
    .filter((id) => id.startsWith('semantic.'))
    .filter((id) => JSON.stringify(light[id]?.$value) !== JSON.stringify(dark[id]?.$value))
    .sort(naturalSort);

  const groups = DIFFERENCE_GROUPS.map((group) => ({
    ...group,
    tokens: changed.filter((id) => id.startsWith(`semantic.${group.key}.`)),
  })).filter((group) => group.tokens.length > 0);

  return { total: changed.length, groups };
}

export function typographyTokens(combination: Record<string, TokenEntry>): TypographyToken[] {
  return Object.keys(combination)
    .filter((id) => id.startsWith('semantic.text.'))
    .sort((a, b) => {
      const rank = (id: string) => {
        const index = TYPOGRAPHY_ORDER.indexOf(id.replace('semantic.text.', ''));
        return index === -1 ? TYPOGRAPHY_ORDER.length : index;
      };
      return rank(a) - rank(b) || naturalSort(a, b);
    })
    .map((id) => ({
      id,
      description: combination[id].$description ?? '',
      value: combination[id].$value as TypographyValue,
    }));
}
