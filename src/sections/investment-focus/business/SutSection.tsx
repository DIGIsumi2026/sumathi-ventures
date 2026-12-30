import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/business/sut.css';

const strengths = [
  'Product Sourcing & Procurement',
  'International & Local Trading',
  'Sales & Distribution',
  'Supply Chain Management',
  'Brand & Market Development',
  'Strategic Commercial Partnerships',
];

export function Sutsection() {
  return (
    <section className="sv-sp-section">
      <div className="container sv-sp-section__inner">

        <div className="sv-sp-section__media">
          <div className="sv-sp-section__image-wrap">
            <img
              src={imageAssets.investmentFocus.business.sutSection}
              alt="Sumathi Printers commercial printing facility"
              className="sv-sp-section__image"
              draggable={false}
            />

            <div
              className="sv-sp-section__image-shade"
              aria-hidden="true"
            />

            <div className="sv-sp-section__image-label">
              <p>
                Sumathi Universal Trading
              </p>
            </div>3
          </div>
        </div>

        <div className="sv-sp-section__content">

          <h2>
            Sumathi Universal Trading
          </h2>

          <h3>
            Connecting Markets. Delivering Commercial Value
          </h3>

          <div className="sv-sp-section__copy">
            <p>
              Sumathi Universal Trading strengthens the Group’s commercial portfolio through product 
              sourcing, trading, distribution and market development. 
              Combining commercial expertise with an understanding of evolving consumer needs, 
              the company focuses on connecting quality products and 
              trusted brands with market opportunities across Sri Lanka.
            </p>

            <p>
              Through strategic supplier relationships, efficient distribution channels and 
              customer-focused business practices, Sumathi Universal Trading is positioned 
              to support new commercial ventures and strengthen market reach.
            </p>
          </div>

          <div className="sv-sp-section__investment">
            <span>Investment & Growth Potential</span>

            <p>
              The business provides a platform for expanding distribution networks, 
              introducing international brands, strengthening supply-chain capabilities and 
              developing new product categories through strategic partnerships.
            </p>
          </div>

          <div className="sv-sp-section__strengths">
            {strengths.map((item) => (
              <span key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="sv-sp-section__footer">

          </div>

        </div>

      </div>
    </section>
  );
}
