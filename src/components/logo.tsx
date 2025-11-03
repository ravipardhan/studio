import { BrainCircuit } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center space-x-3">
      <BrainCircuit className="h-5 w-5" />
      <span className="text-xl font-bold font-headline tracking-tight">Growth Passives</span>
    </div>
  );
}
