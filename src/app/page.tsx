import { Header } from '@/components/header';
import { ProjectSection } from '@/components/project-section';
import { EditorAndAssistant } from '@/components/editor-and-assistant';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <ProjectSection />
          <EditorAndAssistant />
        </div>
      </main>
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} AppForge Studio. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
