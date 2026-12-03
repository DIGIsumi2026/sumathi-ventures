import {
  ArrowUpRight,
} from 'lucide-react';

import MagnetLines from '@/components/ui/MagnetLines';
import '@/styles/investment-focus/business/business-platform.css';

const portfolioCompanies = [
  {
    number:'01',
    name:'Sumathi Universal Trading',
    logo:'/images/investment-focus/business/brands/brand-trading.webp',
    href:undefined,
    description:'Strategic sourcing, procurement and distribution',
  },
  {
    number:'02',
    name:'THi',
    logo:'/images/investment-focus/business/brands/brand-thi.webp',
    href:'https://thi.lk/',
    description:'Technology, lifestyle retail and digital commerce',
  },
  {
    number:'03',
    name:'Kookaburra Sri Lanka',
    logo:'/images/investment-focus/business/brands/brand-kookaburra.webp',
    href:'https://kookaburrasport.com.lk/',
    description:'Premium sports distribution and branded retail',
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
      <div className="sv-business-platform__background" aria-hidden="true">
        <MagnetLines
          lineColor="#efefef"
          spacing={25}
          lineWidth={3}
          lineHeight={20}
          mode="orbit"
          shape="line"
          radius={200}
          fade={0.35}
          edgeFade={0.5}
          tiltX={55}
          tiltY={1}
          desktopOnlyInteraction
          idle
        />
      </div>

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
              Sumathi Universal Trading,
              THi and the Group&apos;s Kookaburra Sri Lanka sports business.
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
              brands, strengthen digital commerce, improve supply chain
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

          <div className="sv-business-platform__companies">
            {portfolioCompanies.map((company) => {
              const CompanyTag = company.href ? 'a' : 'div';

              return (
                <CompanyTag
                  key={company.number}
                  href={company.href}
                  target={company.href ? '_blank' : undefined}
                  rel={company.href ? 'noopener noreferrer' : undefined}
                  className="sv-business-platform__company"
                >

                  <span className="sv-business-platform__brand">
                    <img
                      src={company.logo}
                      alt=""
                      width={88}
                      height={88}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>

                  <div className="sv-business-platform__company-details">
                    <h3>{company.name}</h3>
                    <p>{company.description}</p>
                  </div>

                  {company.href && (
                    <ArrowUpRight
                      className="sv-business-platform__arrow"
                      size={18}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  )}
                </CompanyTag>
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