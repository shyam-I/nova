import { ThemeState } from '../types/theme';

// Import Nova Theme
import { novaConfig } from '../../themes/nova/config';
import { novaTokens } from '../../themes/nova/tokens';
import { sections as novaSections } from '../../themes/nova/sections';
import { manifest as novaManifest } from '../../themes/nova/manifest';

class ThemeRegistry {
  private themes: Map<string, ThemeState> = new Map();

  constructor() {
    this.registerTheme('nova', {
      manifest: novaManifest,
      config: novaConfig,
      tokens: novaTokens,
      sections: novaSections,
      activeSettings: novaConfig.defaultSettings,
      isPreviewMode: false
    });
    // Future themes (Aura, Harvest, etc.) will be registered here.
  }

  registerTheme(themeId: string, themeState: ThemeState) {
    this.themes.set(themeId, themeState);
  }

  getTheme(themeId: string): ThemeState {
    const theme = this.themes.get(themeId);
    if (!theme) {
      console.warn(`Theme ${themeId} not found, falling back to nova.`);
      return this.themes.get('nova')!;
    }
    return theme;
  }
}

export const themeRegistry = new ThemeRegistry();
