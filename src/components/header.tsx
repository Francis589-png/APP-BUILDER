import { Layers3 } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center">
          <Layers3 className="h-6 w-6 mr-3 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-headline">
            AppForge Studio
          </h1>
        </div>
      </div>
    </header>
  );
}
