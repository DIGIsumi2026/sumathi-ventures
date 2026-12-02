import {
  ArrowUpRight,
  Boxes,
  MonitorSmartphone,
  Trophy,
} from 'lucide-react';

import '@/styles/investment-focus/business/business-platform.css';

const portfolioCompanies = [
  {
    number:'01',
    name:'Sumathi Universal Trading',
    description:'Strategic sourcing, procurement and distribution',
    icon:Boxes,
  },
  {
    number:'02',
    name:'THi',
    description:'Technology, lifestyle retail and digital commerce',
    icon:MonitorSmartphone,
  },
  {
    number:'03',
    name:'Kookaburra Sri Lanka',
    description:'Premium sports distribution and branded retail',
    icon:Trophy,
  },
] as const;

const opportunities = [
  'Distribution Expansion',
  'International Brands',
  'Digital Commerce',
  'Supply-Chain Efficiency',
  'New Consumer Categories',
  'Market Development',
];

export function BusinessPlatform() {
  return (
    <section className="sv-business-platform">
      <div
        className="sv-business-platform__glow"
        aria-hidden="true"
      />

      <div className="container sv-business-platform__inner">

        <div className="sv-business-platform__content">

          <span className="sv-business-platform__eyebrow">
            Business Investment Platform
          </span>

          <h2>
            Connecting Products
            <br />
            Brands and Markets
          </h2>

          <div className="sv-business-platform__copy">
            <p>
              Sumathi Ventures&apos; business portfolio brings together
              sourcing, distribution, digital commerce and branded retail
              capabilities through
              <strong> Sumathi Universal Trading</strong>,
              <strong> THi</strong> and the Group&apos;s
              <strong> Kookaburra Sri Lanka</strong> sports business.
            </p>

            <p>
              Together, these operations form a connected commercial
              platform capable of identifying market opportunities,
              sourcing products locally and internationally, developing
              trusted consumer channels and bringing established brands
              closer to customers across Sri Lanka.
            </p>
          </div>

          <div className="sv-business-platform__investment">
            <span>Investment Perspective</span>

            <p>
              This established operating platform creates opportunities
              to expand distribution networks, introduce new international
              brands, strengthen digital commerce, improve supply-chain
              efficiency and develop new consumer categories with
              long-term growth potential.
            </p>
          </div>

          <div className="sv-business-platform__opportunities">
            {opportunities.map((item) => (
              <span key={item}>
                {item}
              </span>
            ))}
          </div>

        </div>

        <div className="sv-business-platform__portfolio">

          <div className="sv-business-platform__portfolio-head">
            <span>Portfolio Businesses</span>

            <p>
              A connected route from sourcing to market.
            </p>
          </div>

          <div className="sv-business-platform__companies">
            {portfolioCompanies.map((company) => {
              const Icon = company.icon;

              return (
                <div
                  key={company.number}
                  className="sv-business-platform__company"
                >
                  <div className="sv-business-platform__company-top">
                    <span className="sv-business-platform__number">
                      {company.number}
                    </span>

                    <div className="sv-business-platform__icon">
                      <Icon
                        size={19}
                        strokeWidth={1.6}
                      />
                    </div>
                  </div>

                  <h3>
                    {company.name}
                  </h3>

                  <p>
                    {company.description}
                  </p>

                  <ArrowUpRight
                    className="sv-business-platform__arrow"
                    size={18}
                    strokeWidth={1.7}
                  />
                </div>
              );
            })}
          </div>

          <div className="sv-business-platform__flow">
            <span>Source</span>

            <i />

            <span>Distribute</span>

            <i />

            <span>Retail</span>

            <i />

            <span>Grow</span>
          </div>

        </div>

      </div>
    </section>
  );
}