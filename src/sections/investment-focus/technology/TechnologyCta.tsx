import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/technology/technology-cta.css';

import { InvestmentContactCTA } from '../InvestmentContactCta';

export function TechnologyCTA() {
  return (
    <InvestmentContactCTA
      className="sv-technology-cta"
      headingId="sv-technology-cta-title"
      heading="Invest in the Future of Technology"
      description="Partner with us to develop scalable digital solutions, strengthen enterprise infrastructure and create long-term value through technology."
      image={imageAssets.investmentFocus.technology.technologyCta}
    />
  );
}
