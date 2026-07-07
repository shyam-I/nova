import React from 'react';
import { useTheme } from './ThemeProvider';
import { SectionRegistry } from './SectionRegistry';
import { SectionType } from '../types/theme';

export const ThemeRenderer = ({ sections }: { sections: SectionType[] }) => {
  const { config, activeSettings } = useTheme();

  return (
    <>
      {sections.map((sectionName, index) => {
        const Component = SectionRegistry[sectionName as keyof typeof SectionRegistry];
        if (!Component) {
          console.warn(`Component for section "${sectionName}" not found in registry.`);
          return null;
        }

        // Apply settings per section (visibility, order, etc.)
        const sectionConfig = activeSettings.sections[sectionName];
        if (sectionConfig && (!sectionConfig.visible || !sectionConfig.enabled)) {
          return null;
        }

        const variant = (config.variants as Record<string, string>)[sectionName];
        const specificSettings = sectionConfig?.settings || {};

        return <Component key={`${sectionName}-${index}`} variant={variant} {...specificSettings} />;
      })}
    </>
  );
};
