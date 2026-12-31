import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';

import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/engineering/engineering-cta.css';
import { InvestmentContactCTA } from '../InvestmentContactCta';

export function EngineeringCTA() {
  return (
    <InvestmentContactCTA
      className="sv-engineering-investment-cta"
      headingId="sv-engineering-investment-cta-title"
      heading="Engineering Stronger Partnerships Building a Better Future"
      lineBreakAfter={2}
      description="Partner with Sumathi Ventures to explore new engineering opportunities, advance industrial capabilities and deliver sustainable infrastructure solutions through strategic collaboration and technical innovation."
      image={imageAssets.investmentFocus.engineering.engineeringCta}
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
