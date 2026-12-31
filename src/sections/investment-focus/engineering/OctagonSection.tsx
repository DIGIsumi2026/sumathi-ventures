import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/engineering/octagon-section.css';

import { CompanyWebsiteLink } from '../printing/CompanyWebsiteLink';

const strengths = [
  'Air Conditioning & HVAC',
  'Generator & Power Systems',
  'Electrical Engineering',
  'Electronics & IT',
  'Advertising Infrastructure',
  'Civil Construction',
];

export function OctagonSection() {
  return (
    <section className="sv-oct-section">
      <div className="container sv-oct-section__inner">

        <div className="sv-oct-section__media">
          <div className="sv-oct-section__image-wrap">
            <img
              src={imageAssets.investmentFocus.engineering.octagonSection}
              alt="Engineering Excellence. Delivered with Precision"
              className="sv-oct-section__image"
              draggable={false}
            />

            <div
              className="sv-oct-section__image-shade"
              aria-hidden="true"
            />

            <div className="sv-oct-section__image-label">
              <p>
                OCTAGON ENGINEERING
              </p>
            </div>3
          </div>
        </div>

        <div className="sv-oct-section__content">

          <h2>
            Octagon Engineering
          </h2>

          <h3>
            Engineering Excellence Delivering Lasting Value
          </h3>

          <div className="sv-oct-section__copy">
            <p>
              Octagon Engineering brings together multidisciplinary technical 
              expertise and integrated engineering solutions to support the 
              evolving infrastructure needs of commercial, industrial and residential 
              sectors across Sri Lanka.
            </p>

            <p>
              Through a diverse portfolio spanning mechanical and electrical systems, 
              infrastructure development and ongoing technical maintenance, the company 
              combines modern engineering practices with a commitment to quality, reliability and 
              operational efficiency.
            </p>
          </div>

          <div className="sv-oct-section__investment">
            <span>Investment Perspective</span>

            <p>
              Octagon Engineering presents opportunities for strategic collaboration, technical capability expansion, infrastructure 
              development and the introduction of advanced engineering solutions, supporting 
              long-term industrial and commercial growth.
            </p>
          </div>

          <div className="sv-oct-section__strengths">
            {strengths.map((item) => (
              <span key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="sv-oct-section__footer">

            <CompanyWebsiteLink
              href="https://octagon.lk/"
              company="Octagon Engineering"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
