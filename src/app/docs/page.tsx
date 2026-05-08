import React from 'react';
import { Navbar } from '@/components/Navbar';
import { BookOpen } from 'lucide-react';

export default function DocsPage() {
  return (
    <main className="flex-1 flex flex-col pt-24">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12 text-center">
        <BookOpen className="w-16 h-16 text-accent mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4">Documentation</h1>
        <p className="text-foreground/60 max-w-lg mx-auto">
          Master the art of shader programming with our comprehensive guides and API references.
        </p>
      </div>
    </main>
  );
}
