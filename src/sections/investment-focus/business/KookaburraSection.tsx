import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/business/kookaburra.css';
import { CompanyWebsiteLink } from '../printing/CompanyWebsiteLink';

const strengths = [
  'International Brand Distribution',
  'Premium Cricket Equipment',
  'Sportswear & Performance Footwear',
  'Specialist Sports Retail',
  'Digital Commerce & Market Expansion',
  'Sports Industry Partnerships',
];

export function KookaburraSection() {
  return (
    <section className="sv-sp-section">
      <div className="container sv-sp-section__inner">

        <div className="sv-sp-section__media">
          <div className="sv-sp-section__image-wrap">
            <img
              src={imageAssets.investmentFocus.business.kookburraSection}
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
                Kookaburra Sri lanka
              </p>
            </div>3
          </div>
        </div>

        <div className="sv-sp-section__content">

          <h2>
            Kookaburra Sri lanka
          </h2>

          <h3>
            Bringing Global Sporting Excellence to Sri Lanka
          </h3>

          <div className="sv-sp-section__copy">
            <p>
              Through Sumathi Sports, the Group connects Sri Lanka’s passionate sporting community with
              Kookaburra, an internationally recognised Australian sporting brand with over 130 years 
              of heritage.
            </p>

            <p>
              As the official exclusive distributor of Kookaburra in Sri Lanka, 
              Sumathi Sports delivers premium cricket equipment, performance apparel, 
              footwear and sporting accessories, catering to professional athletes, 
              emerging talent and sports enthusiasts.
            </p>

            <p>
              Combining international brand strength with local market expertise, 
              the business supports the development of Sri Lanka’s sporting 
              retail industry through quality products and customer-focused retail experiences.
            </p>
          </div>

          <div className="sv-sp-section__investment">
            <span>Investment & Growth Potential</span>

            <p>
              Kookaburra Sri Lanka provides opportunities to expand premium sports 
              retail, strengthen distribution channels, develop digital commerce and 
              establish strategic relationships with sporting institutions,
              clubs and cricket academies.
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
                <CompanyWebsiteLink
                    href="https://kookaburrasport.com.lk/"
                    company="Sumathi Printers"
                />
          </div>

        </div>

      </div>
    </section>      
  );
}
