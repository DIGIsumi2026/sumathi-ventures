import {
  ArrowUpRight,
} from 'lucide-react';

import { imageAssets } from '@/assets/imageAssets';

import MagnetLines from '@/components/ui/MagnetLines';
import '@/styles/investment-focus/engineering/engineering-platform.css';

const portfolioCompanies = [
  {
    number:'01',
    name:'Octagon Engineering',
    logo:imageAssets.investmentFocus.engineering.octagon,
    href:'https://octagon.lk/',
    description:'Reliable Engineering Solutions Built on Experience and Precision',
  }
] as const;

const opportunities = [
  'Industrial Development',
  'Engineering Innovation',
  'Technical Partnerships',
  'Advanced Technologies',
  'Operational Efficiency',
  'Capacity Expansion',
];

export function EngineeringPlatform() {
  return (
    <section className="sv-egineering-platform">
      <div className="sv-egineering-platform__background" aria-hidden="true">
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

      <div className="container sv-egineering-platform__inner">

        <div className="sv-egineering-platform__content">

          <span className="sv-egineering-platform__eyebrow">
            ENGINEERING INVESTMENT PLATFORM
          </span>

          <h2>
            Engineering Progress
            <br />
            Building Industrial Value
          </h2>

          <div className="sv-egineering-platform__copy">
            <p>
              Sumathi Ventures’ engineering portfolio brings together technical 
              expertise, industrial capabilities and practical engineering 
              solutions through Octagon Engineering, supporting the evolving 
              needs of businesses and industries across Sri Lanka.
            </p>

            <p>
              By combining engineering knowledge, modern technologies and 
              a quality-driven approach, our platform aims to strengthen 
              industrial performance, improve operational efficiency and 
              deliver reliable solutions that support long-term business growth.
            </p>
          </div>

          <div className="sv-egineering-platform__investment">
            <span>Investment Perspective</span>

            <p>
              This engineering platform creates opportunities to expand 
              technical capabilities, introduce advanced industrial technologies, 
              develop strategic partnerships and pursue new engineering ventures that contribute to 
              sustainable industrial growth.
            </p>
          </div>

          <div className="sv-egineering-platform__opportunities">
            {opportunities.map((item) => (
              <span key={item}>
                {item}
              </span>
            ))}
          </div>

        </div>

        <div className="sv-egineering-platform__portfolio">

          <div className="sv-egineering-platform__companies">
            {portfolioCompanies.map((company) => {
              const CompanyTag = company.href ? 'a' : 'div';

              return (
                <CompanyTag
                  key={company.number}
                  href={company.href}
                  target={company.href ? '_blank' : undefined}
                  rel={company.href ? 'noopener noreferrer' : undefined}
                  className="sv-egineering-platform__company"
                >

                  <span className="sv-egineering-platform__brand">
                    <img
                      src={company.logo}
                      alt=""
                      width={88}
                      height={88}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>

                  <div className="sv-egineering-platform__company-details">
                    <h3>{company.name}</h3>
                    <p>{company.description}</p>
                  </div>

                  {company.href && (
                    <ArrowUpRight
                      className="sv-egineering-platform__arrow"
                      size={18}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  )}
                </CompanyTag>
              );
            })}
          </div>

          <div className="sv-egineering-platform__flow">
            <span>DESIGN</span>

            <i />

            <span>ENGINEER</span>

            <i />

            <span>DELIVER</span>

            <i />

            <span>GROW</span>
          </div>

        </div>

      </div>
    </section>
  );
}
