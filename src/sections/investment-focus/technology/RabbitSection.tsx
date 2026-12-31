import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/technology/rabbit.css';

import { CompanyWebsiteLink } from '../printing/CompanyWebsiteLink';

const strengths = [
  'Software & Application Development',
  'Enterprise IT Infrastructure',
  'Cybersecurity & Network Solutions',
  'Cloud Services & Web Hosting',
  'E-Commerce Solutions',
  'Digital Marketing & Business Transformation',
];

export function RabbitSection() {
  return (
    <section className="sv-sp-section">
      <div className="container sv-sp-section__inner">

        <div className="sv-sp-section__media">
          <div className="sv-sp-section__image-wrap">
            <img
              src={imageAssets.investmentFocus.technology.RabbitSection}
              alt="Sumathi Printers commercial printing facility"
              className="sv-sp-section__image sv-rabbit-section__image"
              draggable={false}
            />

            <div
              className="sv-sp-section__image-shade"
              aria-hidden="true"
            />

            <div className="sv-sp-section__image-label">
              <p>
                Rabbit Solutions
              </p>
            </div>3
          </div>
        </div>

        <div className="sv-sp-section__content">

          <h2>
            Rabbit Solutions
          </h2>

          <h3>
            Engineering Digital Solutions for Tomorrow’s Businesses
          </h3>

          <div className="sv-sp-section__copy">
            <p>
              Established in 2020, Rabbit Solutions is a technology services company 
              within the Sumathi Universal Group, delivering integrated IT solutions 
              that enable businesses to innovate, digitalise and grow in an increasingly connected world.
            </p>

            <p>
              With expertise spanning custom software development, enterprise 
              IT infrastructure, cybersecurity, cloud hosting and digital marketing,
              Rabbit Solutions combines technical excellence with practical business understanding 
              to develop secure, scalable and customer-focused technology solutions.
            </p>
          </div>

          <div className="sv-sp-section__investment">
            <span>Investment Perspective</span>

            <p>
              Rabbit Solutions provides a platform for exploring opportunities in artificial 
              intelligence, enterprise automation, cloud technologies, cybersecurity and 
              international software markets. Through strategic technology partnerships and continuous 
              innovation, the business has the potential to expand its digital capabilities and address 
              emerging enterprise requirements.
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
              href="https://rabbit.lk/"
              company="Rabbit Solutions"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
