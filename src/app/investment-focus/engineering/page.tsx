import type { Metadata } from 'next';

import { EngineeringHero } from '@/sections/investment-focus/engineering/EngineeringHero';
import { EngineeringPlatform } from '@/sections/investment-focus/engineering/EngineeringPlatform';
import { OctagonSection } from '@/sections/investment-focus/engineering/OctagonSection';
import { EngineeringCTA } from '@/sections/investment-focus/engineering/EngineeringCta';


export const metadata: Metadata = {
  title:'Engineering | Sumathi Ventures',
  description:'Advancing engineering excellence through precision technology, industrial expertise and strategic partnerships.',
};

export default function EngineeringPage() {
  return (
    <main>
      <EngineeringHero />
      <EngineeringPlatform/>
      <OctagonSection/>
      <EngineeringCTA/>
    </main>
  );
}