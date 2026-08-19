import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import GithubSlugger from 'github-slugger';

const contentDirectory = path.join(process.cwd(), 'content');

export interface LessonSection {
  id: string;
  title: string;
}

export interface LessonFrontmatter {
  title: string;
  slug: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number;
  order: number;
  description: string;
}

export interface LessonData {
  frontmatter: LessonFrontmatter;
  content: string;
  filePath: string;
  slugArray: string[];
  sections: LessonSection[];
}

function getMdxFiles(dir: string, fileList: string[] = []): string[] {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getMdxFiles(filePath, fileList);
    } else if (filePath.endsWith('.mdx')) {
      fileList.push(filePath);
    }
  }

  return fileList;
}

export function getAllLessons(): LessonData[] {
  const files = getMdxFiles(contentDirectory);

  const lessons = files.map(filePath => {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    
    // Extract slug array based on folder structure inside content/
    const relativePath = path.relative(contentDirectory, filePath);
    // Remove .mdx and split
    const slugArray = relativePath.replace(/\.mdx$/, '').split(path.sep);

    // Extract H2 headings for TOC / Sections
    const slugger = new GithubSlugger();
    const sections: LessonSection[] = [];
    const headingRegex = /^##\s+(.+)$/gm;
    let match;
    while ((match = headingRegex.exec(content)) !== null) {
      const title = match[1].trim();
      sections.push({
        id: slugger.slug(title),
        title
      });
    }

    return {
      frontmatter: data as LessonFrontmatter,
      content,
      filePath,
      slugArray,
      sections
    };
  });

  return lessons.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

export function getLessonBySlug(slugArray: string[]): LessonData | undefined {
  const allLessons = getAllLessons();
  return allLessons.find(
    lesson => lesson.slugArray.join('/') === slugArray.join('/')
  );
}

export function getSidebarConfig() {
  const allLessons = getAllLessons();
  
  // Group by category based on frontmatter
  const grouped = allLessons.reduce((acc, lesson) => {
    const category = lesson.frontmatter.category || 'Uncategorized';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(lesson);
    return acc;
  }, {} as Record<string, LessonData[]>);

  // Define category order as requested
  const categoryOrder = [
    'JS ENGINE & RUNTIME',
    'CLOSURES & FUNCTIONS',
    'ASYNC JAVASCRIPT',
    'OBJECTS & PROTOTYPES',
    'ADVANCED LANGUAGE FEATURES',
    'MODULES',
    'ADVANCED BEHAVIOR'
  ];

  const sortedCategories = Object.keys(grouped).sort((a, b) => {
    const aIndex = categoryOrder.indexOf(a);
    const bIndex = categoryOrder.indexOf(b);
    if (aIndex === -1 && bIndex === -1) return 0;
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;
    return aIndex - bIndex;
  });

  return sortedCategories.map(group => ({
    group,
    items: grouped[group].sort((a, b) => a.frontmatter.order - b.frontmatter.order).map(lesson => ({
      id: lesson.slugArray.join('/'),
      title: lesson.frontmatter.title,
      slugArray: lesson.slugArray,
      sections: lesson.sections
    }))
  }));
}
