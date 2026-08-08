'use client';

import dynamic from 'next/dynamic';
import EditorSkeleton from './EditorSkeleton';

const DynamicEditor = dynamic(() => import('./CodeEditor'), {
  ssr: false,
  loading: () => <EditorSkeleton />,
});

export default DynamicEditor;
