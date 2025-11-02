import { TrendingUp } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center space-x-2">
      <TrendingUp className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline">Growth Passives</span>
    </div>
  );
}
