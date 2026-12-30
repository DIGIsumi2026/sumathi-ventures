import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';

import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/business/business-investment-cta.css';
import { InvestmentContactCTA } from '../InvestmentContactCta';

export function BusinessInvestmentCTA() {
  return (
    <InvestmentContactCTA
      className="sv-business-investment-cta"
      headingId="sv-business-investment-cta-title"
      heading="Building Partnerships. Expanding Business Horizons."
      lineBreakAfter={2}
      description="Partner with Sumathi Ventures to unlock new commercial opportunities, expand market reach and create lasting value through strategic collaboration, innovative business solutions and sustainable growth."
      image={imageAssets.investmentFocus.business.businessCta}
      actions={
        <>
          <Link
            href="/contact"
            className="sv-investment-contact__button sv-investment-contact__button--primary"
          >
            <span>Explore Partnership Opportunities</span>
            <span className="sv-investment-contact__arrow">
              <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </span>
          </Link>

          <a
            href="mailto:info@sumathiventures.com"
            className="sv-investment-contact__button sv-investment-contact__button--glass"
          >
            <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>Email Us</span>
          </a>
        </>
      }
    />
  );
}
