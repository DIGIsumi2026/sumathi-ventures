import type { Metadata } from 'next';

import { EngineeringHero } from '@/sections/investment-focus/engineering/EngineeringHero';

export const metadata: Metadata = {
  title:'Engineering | Sumathi Ventures',
  description:'Advancing engineering excellence through precision technology, industrial expertise and strategic partnerships.',
};

export default function EngineeringPage() {
  return (
    <main>
      <EngineeringHero />
    </main>
  );
}