import '@/styles/investment-focus/business/business.css';

import {BusinessHero} from '@/sections/investment-focus/business/BusinessHero';
import {BusinessPlatform} from '@/sections/investment-focus/business/BusinessPlatform';

export default function BusinessPage(){
    return(
        <>
            <BusinessHero />
            <BusinessPlatform />
        </>
    )
}