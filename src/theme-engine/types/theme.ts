export interface ThemeManifest {
  id: string;
  name: string;
  description: string;
  author: string;
  version: string;
  category: string;
  supportedBusinesses: string[];
  supportedFeatures: string[];
  preview: string;
  thumbnail: string;
  cover: string;
  isPremium: boolean;
  tags: string[];
}

export interface SectionSettings {
  visible: boolean;
  order: number;
  enabled: boolean;
  settings: Record<string, any>;
}

export interface ThemeSettings {
  sections: Record<string, SectionSettings>;
}

export interface ThemeConfig {
  variants: Record<string, string>;
  layout: {
    maxWidth: string;
    containerPadding: string;
    containerWidth: string;
  };
  spacingMode: string;
  sectionBehaviour: string;
  defaultSettings: ThemeSettings;
}

export interface ThemeTokens {
  colors: Record<string, string>;
  typography: Record<string, string>;
  spacing: Record<string, string>;
  borderRadius: Record<string, string>;
  shadows: Record<string, string>;
  animations: Record<string, string>;
  transitions: Record<string, string>;
}

export type SectionType = string;

export interface ThemeState {
  manifest: ThemeManifest;
  config: ThemeConfig;
  tokens: ThemeTokens;
  sections: SectionType[];
  activeSettings: ThemeSettings;
  isPreviewMode: boolean;
}
