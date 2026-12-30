import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/printing/napco.css';

import { CompanyWebsiteLink } from '../printing/CompanyWebsiteLink';

const strengths = [
  'Consumer Electronics & Smart Devices',
  'Home & Lifestyle Appliances',
  'Computer & Communication Technology',
  'Digital Commerce & Retail',
  'International Brand Partnerships',
  'Customer Care & After-Sales Support',
];

export function ThiSection() {
  return (
    <section className="sv-napco-section">
      <div className="container sv-napco-section__inner">

        <div className="sv-napco-section__content">

          <h2>
            THi - Tech Without Limits
          </h2>

          <h3>
            Connecting Technology with Everyday Life.
          </h3>

          <div className="sv-napco-section__copy">
            <p>
              THi brings together modern consumer electronics, internationally recognised 
              brands and digital retail solutions to meet the evolving needs
              of Sri Lankan consumers and businesses.
            </p>

            <p>
              Operated by Sumathi Universal Trading, THi combines a diverse product 
              portfolio with customer-focused retail experiences, digital commerce 
              and dependable after-sales support, making technology more accessible to a growing market.
            </p>
          </div>

          <div className="sv-napco-section__investment">
            <span>
              Investment Perspective
            </span>

            <p>
              THi presents opportunities to strengthen digital commerce, 
              expand retail networks, introduce emerging technology brands and 
              diversify its product portfolio through strategic commercial partnerships.
            </p>
          </div>

          <div className="sv-napco-section__strengths">
            {strengths.map((item) => (
              <span key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="sv-napco-section__footer">

            <CompanyWebsiteLink
              href="https://thi.lk/"
              company="THi"
              textColor="#000000"
              lineColor="#d3b452"
            />
          </div>

        </div>

        <div className="sv-napco-section__media">
          <div className="sv-napco-section__image-wrap">
            <img
              src={imageAssets.investmentFocus.business.thiSection}
              alt="NAPCO specialised print production facility"
              className="sv-napco-section__image"
              draggable={false}
            />

            <div
              className="sv-napco-section__image-shade"
              aria-hidden="true"
            />

            <div className="sv-napco-section__image-label">

              <p>
                THi
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
