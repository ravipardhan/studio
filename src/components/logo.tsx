import { BrainCircuit } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center space-x-3">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <BrainCircuit className="h-5 w-5" />
      </div>
      <span className="text-xl font-bold font-headline tracking-tight">Growth Passives</span>
    </div>
  );
}
