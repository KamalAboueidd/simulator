import React from 'react';
import { getLessonBySlug, getAllLessons } from '@/lib/mdx';
import { notFound } from 'next/navigation';
import DashboardClient from '@/components/dashboard/DashboardClient';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { mdxComponents } from '@/components/mdx/MDXComponents';

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const lessons = getAllLessons();
  return lessons.map((lesson) => ({
    slug: lesson.slugArray,
  }));
}

export default async function LessonPage({ params }: PageProps) {
  const resolvedParams = await params;
  const lesson = getLessonBySlug(resolvedParams.slug);

  if (!lesson) {
    notFound();
  }

  return (
    <DashboardClient frontmatter={lesson.frontmatter}>
      <MDXRemote source={lesson.content} components={mdxComponents} />
    </DashboardClient>
  );
}
