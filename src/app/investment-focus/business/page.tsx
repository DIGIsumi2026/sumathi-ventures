import '@/styles/investment-focus/business/business.css';

import {BusinessHero} from '@/sections/investment-focus/business/BusinessHero';
import {BusinessPlatform} from '@/sections/investment-focus/business/BusinessPlatform';
import {Sutsection} from '@/sections/investment-focus/business/SutSection';
import { ThiSection } from '@/sections/investment-focus/business/ThiSection';
import { KookaburraSection } from '@/sections/investment-focus/business/KookaburraSection';

import { BusinessInvestmentCTA } from '@/sections/investment-focus/business/BusinessInvestmentCTA';


export default function BusinessPage(){
    return(
        <>
            <BusinessHero />
            <BusinessPlatform />
            <Sutsection />
            <ThiSection />
            <KookaburraSection />
            <BusinessInvestmentCTA />
        </>
    )
}
