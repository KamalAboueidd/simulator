import { redirect } from 'next/navigation';
import { getAllLessons } from '@/lib/mdx';

export default function LearnIndexPage() {
  // Redirect to the very first lesson
  const lessons = getAllLessons();
  
  if (lessons.length > 0) {
    const firstLessonUrl = `/learn/${lessons[0].slugArray.join('/')}`;
    redirect(firstLessonUrl);
  }
  
  // Fallback if no content exists
  return (
    <div className="flex flex-1 items-center justify-center p-8 text-neutral-500">
      No lessons available yet. Please add .mdx files to the content directory.
    </div>
  );
}
