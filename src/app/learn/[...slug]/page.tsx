import React from 'react';
import { getLessonBySlug, getAllLessons } from '@/lib/mdx';
import { notFound } from 'next/navigation';
import DashboardClient from '@/components/dashboard/DashboardClient';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { mdxComponents } from '@/components/mdx/MDXComponents';
import rehypeSlug from 'rehype-slug';

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const lessons = getAllLessons();
  return lessons.map((lesson) => ({
    slug: lesson.slugArray,
  }));
}

const mdxOptions: any = {};

export default async function LessonPage({ params }: PageProps) {
  const resolvedParams = await params;
  const lesson = getLessonBySlug(resolvedParams.slug);

  if (!lesson) {
    notFound();
  }

  // Define Next/Prev navigation
  const allLessons = getAllLessons();
  const currentIndex = allLessons.findIndex(
    l => l.slugArray.join('/') === resolvedParams.slug.join('/')
  );
  
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  const navigationData = {
    prev: prevLesson ? { title: prevLesson.frontmatter.title, url: `/learn/${prevLesson.slugArray.join('/')}` } : null,
    next: nextLesson ? { title: nextLesson.frontmatter.title, url: `/learn/${nextLesson.slugArray.join('/')}` } : null
  };

  return (
    <DashboardClient frontmatter={lesson.frontmatter} navigation={navigationData}>
      <MDXRemote 
        source={lesson.content} 
        components={mdxComponents} 
        options={mdxOptions}
      />
    </DashboardClient>
  );
}
