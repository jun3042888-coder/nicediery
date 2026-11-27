import type { CSSProperties } from 'react';
import { AtmosphereCue, EmotionTone } from '../types/diary';

export interface DiaryTheme {
  isDark: boolean;
  canvasBg: string;
  ambientBackground: string;
  surfaceBg: string;
  surfaceMutedBg: string;
  headerBg: string;
  borderSubtle: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentBg: string;
  accentHoverBg: string;
  accentText: string;
  accentInk: string;
  accentSoftBg: string;
  secondaryActiveBg: string;
  secondaryActiveText: string;
  sceneImageUrl: string;
}

const ATMOSPHERE_BASES: Record<
  AtmosphereCue,
  {
    isDark: boolean;
    canvasBg: string;
    surfaceBg: string;
    surfaceMutedBg: string;
    headerBg: string;
    borderSubtle: string;
    borderStrong: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    secondaryActiveBg: string;
    secondaryActiveText: string;
    sceneImageUrl: string;
    baseWash: string;
  }
> = {
  '햇살 스민 오후': {
    isDark: false,
    canvasBg: '#FAF5EB',
    surfaceBg: '#FFFFFF',
    surfaceMutedBg: '#F4EFE4',
    headerBg: 'rgba(250, 245, 235, 0.92)',
    borderSubtle: '#E6DFD1',
    borderStrong: '#CFC5B2',
    textPrimary: '#1F1B16',
    textSecondary: '#595145',
    textMuted: '#7C7263',
    secondaryActiveBg: '#2C241B',
    secondaryActiveText: '#FFFFFF',
    sceneImageUrl: '/src/assets/images/keepsake_morning_light_1795744059113.jpg',
    baseWash: 'rgba(244, 199, 118, 0.22)',
  },
  '비 온 뒤 맑음': {
    isDark: false,
    canvasBg: '#EDF3F3',
    surfaceBg: '#FAFDFC',
    surfaceMutedBg: '#E3ECEC',
    headerBg: 'rgba(237, 243, 243, 0.92)',
    borderSubtle: '#D3E0DF',
    borderStrong: '#B5C9C8',
    textPrimary: '#141E20',
    textSecondary: '#47585B',
    textMuted: '#687A7D',
    secondaryActiveBg: '#1D3438',
    secondaryActiveText: '#FFFFFF',
    sceneImageUrl: '/src/assets/images/keepsake_rainy_window_1795744059582.jpg',
    baseWash: 'rgba(118, 173, 178, 0.20)',
  },
  '노을 진 저녁': {
    isDark: false,
    canvasBg: '#F8ECEC',
    surfaceBg: '#FFFBFB',
    surfaceMutedBg: '#F2E2E2',
    headerBg: 'rgba(248, 236, 236, 0.92)',
    borderSubtle: '#E7D5D5',
    borderStrong: '#D1B6B7',
    textPrimary: '#24181B',
    textSecondary: '#614B50',
    textMuted: '#836A70',
    secondaryActiveBg: '#3D232A',
    secondaryActiveText: '#FFFFFF',
    sceneImageUrl: '/src/assets/images/keepsake_evening_sky_1795744059511.jpg',
    baseWash: 'rgba(222, 137, 137, 0.22)',
  },
  '고요한 밤공기': {
    isDark: true,
    canvasBg: '#111622',
    surfaceBg: '#192030',
    surfaceMutedBg: '#222B3F',
    headerBg: 'rgba(17, 22, 34, 0.92)',
    borderSubtle: '#2A344B',
    borderStrong: '#3E4C6B',
    textPrimary: '#F3F4F6',
    textSecondary: '#C2CAD8',
    textMuted: '#8F9BB0',
    secondaryActiveBg: '#E6EAF2',
    secondaryActiveText: '#111622',
    sceneImageUrl: '/src/assets/images/keepsake_evening_sky_1795744059511.jpg',
    baseWash: 'rgba(67, 94, 152, 0.24)',
  },
  '이른 새벽녘': {
    isDark: false,
    canvasBg: '#EEF1F8',
    surfaceBg: '#FCFDFE',
    surfaceMutedBg: '#E4E9F3',
    headerBg: 'rgba(238, 241, 248, 0.92)',
    borderSubtle: '#D7DDEC',
    borderStrong: '#BAC5DC',
    textPrimary: '#161B28',
    textSecondary: '#4B556B',
    textMuted: '#6E7991',
    secondaryActiveBg: '#1F2940',
    secondaryActiveText: '#FFFFFF',
    sceneImageUrl: '/src/assets/images/hero_diary_desk_1795744059043.jpg',
    baseWash: 'rgba(143, 163, 214, 0.22)',
  },
};

const EMOTION_MODS: Record<
  EmotionTone,
  {
    lightAccentBg: string;
    lightAccentHover: string;
    lightAccentInk: string;
    darkAccentBg: string;
    darkAccentHover: string;
    darkAccentInk: string;
    glowPrimary: string;
    glowSecondary: string;
  }
> = {
  '잔잔한 울림': {
    lightAccentBg: '#1E3A5F',
    lightAccentHover: '#162C49',
    lightAccentInk: '#1E3A5F',
    darkAccentBg: '#3D5F92',
    darkAccentHover: '#4C71A8',
    darkAccentInk: '#A7C3EE',
    glowPrimary: 'rgba(59, 98, 150, 0.18)',
    glowSecondary: 'rgba(130, 158, 196, 0.16)',
  },
  '따스한 고마움': {
    lightAccentBg: '#874D19',
    lightAccentHover: '#6E3E13',
    lightAccentInk: '#874D19',
    darkAccentBg: '#9B612A',
    darkAccentHover: '#B07034',
    darkAccentInk: '#F0C28D',
    glowPrimary: 'rgba(218, 145, 63, 0.20)',
    glowSecondary: 'rgba(241, 195, 130, 0.18)',
  },
  '벅찬 뭉클함': {
    lightAccentBg: '#843147',
    lightAccentHover: '#6C2538',
    lightAccentInk: '#843147',
    darkAccentBg: '#9E455C',
    darkAccentHover: '#B3536B',
    darkAccentInk: '#F2AEBF',
    glowPrimary: 'rgba(196, 86, 115, 0.19)',
    glowSecondary: 'rgba(232, 152, 168, 0.17)',
  },
  '고요한 위로': {
    lightAccentBg: '#2C5843',
    lightAccentHover: '#224534',
    lightAccentInk: '#2C5843',
    darkAccentBg: '#3A7056',
    darkAccentHover: '#468567',
    darkAccentInk: '#9ED4B9',
    glowPrimary: 'rgba(69, 128, 98, 0.19)',
    glowSecondary: 'rgba(148, 194, 168, 0.17)',
  },
  '반짝이는 기쁨': {
    lightAccentBg: '#7A5410',
    lightAccentHover: '#61420B',
    lightAccentInk: '#7A5410',
    darkAccentBg: '#92691C',
    darkAccentHover: '#A87923',
    darkAccentInk: '#F4D58D',
    glowPrimary: 'rgba(229, 179, 54, 0.22)',
    glowSecondary: 'rgba(138, 189, 224, 0.18)',
  },
};

export function resolveDiaryTheme(
  emotion: EmotionTone,
  atmosphere: AtmosphereCue
): DiaryTheme {
  const base = ATMOSPHERE_BASES[atmosphere];
  const mod = EMOTION_MODS[emotion];

  const accentBg = base.isDark ? mod.darkAccentBg : mod.lightAccentBg;
  const accentHoverBg = base.isDark ? mod.darkAccentHover : mod.lightAccentHover;
  const accentInk = base.isDark ? mod.darkAccentInk : mod.lightAccentInk;
  const accentSoftBg = base.isDark
    ? 'rgba(255, 255, 255, 0.08)'
    : 'rgba(24, 24, 27, 0.05)';

  const ambientBackground = [
    `radial-gradient(62% 50% at 12% 8%, ${mod.glowPrimary} 0%, transparent 72%)`,
    `radial-gradient(56% 48% at 88% 18%, ${base.baseWash} 0%, transparent 72%)`,
    `radial-gradient(52% 45% at 62% 92%, ${mod.glowSecondary} 0%, transparent 70%)`,
  ].join(', ');

  return {
    isDark: base.isDark,
    canvasBg: base.canvasBg,
    ambientBackground,
    surfaceBg: base.surfaceBg,
    surfaceMutedBg: base.surfaceMutedBg,
    headerBg: base.headerBg,
    borderSubtle: base.borderSubtle,
    borderStrong: base.borderStrong,
    textPrimary: base.textPrimary,
    textSecondary: base.textSecondary,
    textMuted: base.textMuted,
    accentBg,
    accentHoverBg,
    accentText: '#FFFFFF',
    accentInk,
    accentSoftBg,
    secondaryActiveBg: base.secondaryActiveBg,
    secondaryActiveText: base.secondaryActiveText,
    sceneImageUrl: base.sceneImageUrl,
  };
}

export function themeToCssVars(theme: DiaryTheme): CSSProperties {
  return {
    '--bg-canvas': theme.canvasBg,
    '--bg-surface': theme.surfaceBg,
    '--bg-surface-muted': theme.surfaceMutedBg,
    '--bg-header': theme.headerBg,
    '--border-subtle': theme.borderSubtle,
    '--border-strong': theme.borderStrong,
    '--text-primary': theme.textPrimary,
    '--text-secondary': theme.textSecondary,
    '--text-muted': theme.textMuted,
    '--accent-bg': theme.accentBg,
    '--accent-hover': theme.accentHoverBg,
    '--accent-text': theme.accentText,
    '--accent-ink': theme.accentInk,
    '--accent-soft': theme.accentSoftBg,
    '--secondary-active-bg': theme.secondaryActiveBg,
    '--secondary-active-text': theme.secondaryActiveText,
    colorScheme: theme.isDark ? 'dark' : 'light',
  } as CSSProperties;
}
