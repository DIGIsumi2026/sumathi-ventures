import {
  ArrowUpRight,
} from 'lucide-react';

import { imageAssets } from '@/assets/imageAssets';

import MagnetLines from '@/components/ui/MagnetLines';
import '@/styles/investment-focus/technology/technology-platform.css';

const portfolioCompanies = [
  {
    number:'01',
    name:'Rabbit Solutions',
    logo:imageAssets.investmentFocus.technology.rabbit,
    href:'https://rabbit.lk/',
    description:'Enterprise technology and digital transformation',
  }
] as const;

const opportunities = [
  'Digital Transformation',
  'Enterprise Solutions',
  'Cloud Infrastructure',
  'Cybersecurity',
  'Intelligent Automation',
  'Technology Partnerships',
];

export function TechnologyPlatform() {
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
            TECHNOLOGY INVESTMENT PLATFORM
          </span>

          <h2>
            Connecting Technology
            <br />
            Innovation and Growth
          </h2>

          <div className="sv-business-platform__copy">
            <p>
              Sumathi Ventures’ technology portfolio brings together software development, 
              enterprise IT infrastructure, cybersecurity and digital business solutions 
              through Rabbit Solutions, a technology services company within the Sumathi Universal Group.
            </p>

            <p>
              By combining software engineering expertise with secure infrastructure 
              and customer-focused digital solutions, Rabbit Solutions enables businesses
              to streamline operations, accelerate digital transformation and adapt to evolving 
              market demands.
            </p>
          </div>

          <div className="sv-business-platform__investment">
            <span>Investment Perspective</span>

            <p>
              This technology platform creates opportunities to develop scalable enterprise solutions, 
              expand cloud infrastructure, strengthen cybersecurity capabilities, 
              accelerate intelligent automation and establish strategic technology partnerships with 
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
            <span>DESIGN</span>

            <i />

            <span>DEVELOP</span>

            <i />

            <span>DEPLOY</span>

            <i />

            <span>SCALE</span>
          </div>

        </div>

      </div>
    </section>
  );
}