import { GROVE_THEME, type ThemeColors, type ThemeDefinition } from './t3-palettes';

// VoiceStudio Classic: a warm near-black canvas with a low dark-purple tint,
// warm off-white text and muted lavender actions.
// The light variant is a complementary adaptation; the original default is dark.
function colors(light: boolean): ThemeColors {
  const canvas = light ? '#f5f9fe' : '#0b1a2e';
  const chrome = light ? '#e8f2fc' : '#071324';
  const surface = light ? '#ffffff' : '#12263f';
  const text = light ? '#10233a' : '#eaf2fb';
  const muted = light ? '#5b6b80' : '#9db2cc';
  const action = light ? '#0056a8' : '#4da3ff';
  const border = light ? 'rgb(0 86 168 / 16%)' : 'rgb(190 220 255 / 12%)';
  const hover = light ? '#dbe9f8' : '#1a3352';
  return {
    ...(light ? GROVE_THEME.colors : GROVE_THEME.variants!.dark!),
    canvas,
    chrome,
    toolbar: chrome,
    toolbarForeground: text,
    toolbarBorder: border,
    toolbarControl: surface,
    toolbarControlForeground: text,
    toolbarControlHover: hover,
    surface,
    surfaceRaised: light ? '#ffffff' : '#173050',
    surfaceOverlay: light ? '#ffffff' : '#173050',
    text,
    textMuted: muted,
    border,
    input: border,
    focus: action,
    accent: action,
    accentForeground: light ? '#ffffff' : '#04121f',
    secondary: hover,
    secondaryForeground: text,
    muted: hover,
    mutedForeground: muted,
    placeholder: muted,
    secondaryLabel: muted,
    iconMuted: muted,
    error: light ? '#b3261e' : '#ff8a80',
    errorForeground: light ? '#b3261e' : '#ff8a80',
    errorSurface: surface,
    warning: light ? '#af3a03' : '#fabd2f',
    warningForeground: light ? '#af3a03' : '#fabd2f',
    warningSurface: surface,
    update: action,
    updateForeground: action,
    updateSurface: hover,
    accentSurface: hover,
    accentSurfaceForeground: text,
    messageSurface: surface,
    messageForeground: text,
    messageAction: action,
    messageActionForeground: light ? '#ffffff' : '#04121f',
    messageActionHover: light ? '#003f7d' : '#7dbcff',
    codeBackground: chrome,
    codeForeground: text,
    sidebar: chrome,
    sidebarForeground: text,
    sidebarMutedForeground: muted,
    sidebarControlSurface: surface,
    sidebarRowHover: hover,
    sidebarRowActive: light ? '#cfe2f7' : '#21426b',
    sidebarRowSelected: surface,
    sidebarBorder: border,
    terminalBackground: canvas,
    terminalForeground: text,
    terminalCursor: action,
    terminalSelection: hover,
    terminalScrollbar: border,
    terminalScrollbarHover: muted,
  };
}
export const TAURI_THEME: ThemeDefinition = {
  id: 'heritage',
  label: 'Siri nOnO',
  appearance: 'dark',
  colors: colors(false),
  variants: { light: colors(true) },
  sidebarArtwork: true,
};
