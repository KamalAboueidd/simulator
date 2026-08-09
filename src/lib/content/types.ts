import React from 'react';

export type ContentGeneratorArgs = {
  CodeExample: React.ComponentType<{ code: string; title?: string; onTryIt: (code: string) => void }>;
  InlineCode: React.ComponentType<{ children: React.ReactNode }>;
  InfoAlert: React.ComponentType<{ children: React.ReactNode }>;
  onTryIt: (code: string) => void;
  imgBase: string;
};
