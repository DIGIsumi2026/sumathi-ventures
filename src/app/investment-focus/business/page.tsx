import '@/styles/investment-focus/business/business.css';

import {BusinessHero} from '@/sections/investment-focus/business/BusinessHero';
import {BusinessPlatform} from '@/sections/investment-focus/business/BusinessPlatform';
import {Sutsection} from '@/sections/investment-focus/business/SutSection';
import { BusinessInvestmentCTA } from '@/sections/investment-focus/business/BusinessInvestmentCTA';

export default function BusinessPage(){
    return(
        <>
            <BusinessHero />
            <BusinessPlatform />
            <Sutsection />
            <BusinessInvestmentCTA />
        </>
    )
}
