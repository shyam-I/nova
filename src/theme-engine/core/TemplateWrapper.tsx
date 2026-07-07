'use client'

import React from 'react';
import NovaTemplateWrapper from '../../themes/nova/TemplateWrapper';
import { StoreData } from '../../interfaces/store';
// import { useStore } from './StoreProvider';
// import { useTheme } from './ThemeProvider';

interface TemplateWrapperProps {
  page: string;
}

export const TemplateWrapper = ({ page }: TemplateWrapperProps) => {
  // The Theme Engine is responsible for injecting StoreData, ThemeConfig, and ThemeTokens.
  // In a fully integrated backend, this would use context or fetch data based on the resolved merchant.
  
  // For now, if backend integration is not ready, we use a temporary placeholder object in this ONE location.
  const storeData = {} as StoreData;
  const themeConfig = {} as any;
  const themeTokens = {} as any;

  return (
    <NovaTemplateWrapper
      page={page}
      data={storeData}
      config={themeConfig}
      tokens={themeTokens}
    />
  );
};
