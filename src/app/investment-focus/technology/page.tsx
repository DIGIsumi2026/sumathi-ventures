import '@/styles/investment-focus/technology/technology.css';

import { TechnologyHero } from '@/sections/investment-focus/technology/TechnologyHero';
import { TechnologyPlatform } from '@/sections/investment-focus/technology/TechnologyPlatform';
import { RabbitSection } from '@/sections/investment-focus/technology/RabbitSection';
import { RabbitTechnologyExcellence } from '@/sections/investment-focus/technology/RabbitTechnologyExcellence';

export default function TechnologyPage() {
    return (
        <>
        <TechnologyHero/>
        <TechnologyPlatform />
        <RabbitSection />
        <RabbitTechnologyExcellence />
        
        </>
    )
}
