import { Layers } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center space-x-2">
      <Layers className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold font-headline">CourseCraft</span>
    </div>
  );
}
