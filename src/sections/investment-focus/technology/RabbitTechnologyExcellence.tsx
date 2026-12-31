'use client';

import { useInView } from 'motion/react';
import { useRef } from 'react';

import {
  Network,
  CodeXml,
  ShieldCheck,
  Headset,
} from 'lucide-react';

import MagicBento from '../printing/MagicBento';
import '@/styles/investment-focus/technology/rabbit-technology-excellence.css';

import { videoAssets } from '@/assets/videoAssets';

const priorities = [
  {
    title:'Software Quality',
    icon:CodeXml,
  },
  {
    title:'Secure Infrastructure',
    icon:ShieldCheck,
  },
  {
    title:'Reliable Support',
    icon:Headset,
  },
];

const technologyCards = [
  {
    id:'integrated-technology-services',
    fullWidth:true,
    content:(
      <div className="sv-rabbit-technology-excellence__highlight">

        <div className="sv-rabbit-technology-excellence__highlight-icon">
          <Network
            size={30}
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </div>

        <div>
          <span>Integrated Technology Services</span>

          <strong>
            End-to-End Enterprise IT Solutions
          </strong>
        </div>

      </div>
    ),
  },

  ...priorities.map(({ title, icon:Icon }) => ({
    id:title,
    content:(
      <div className="sv-rabbit-technology-excellence__priority">

        <Icon
          size={24}
          strokeWidth={1.6}
          aria-hidden="true"
        />

        <span>{title}</span>

      </div>
    ),
  })),
];

export function RabbitTechnologyExcellence() {
  const accentRef = useRef<HTMLDivElement>(null);

  const accentInView = useInView(
    accentRef,
    { once:true }
  );

  return (
    <section
      className="sv-rabbit-technology-excellence"
      aria-labelledby="rabbit-technology-excellence-title"
    >
      <div className="container sv-rabbit-technology-excellence__inner">

        <div className="sv-rabbit-technology-excellence__content">

          <h2 id="rabbit-technology-excellence-title">
            Building a Smarter, More Connected Future.
          </h2>

          <div
            ref={accentRef}
            className="sv-rabbit-technology-excellence__accent"
            data-filled={accentInView}
            aria-hidden="true"
          />

          <p className="sv-rabbit-technology-excellence__description">
            Our technology platform focuses on delivering secure,
            scalable and efficient digital solutions that strengthen
            business operations, enhance productivity and support
            long-term organisational growth.
          </p>

          <p className="sv-rabbit-technology-excellence__description sv-rabbit-technology-excellence__description--secondary">
            Through Rabbit Solutions&apos; expertise in software
            engineering, enterprise infrastructure and technical
            support, we bring together innovation, service quality
            and reliable technology to meet the evolving demands
            of modern businesses.
          </p>

          <div className="sv-rabbit-technology-excellence__priorities">

            <MagicBento
              items={technologyCards}
              columns={3}
              rowHeight={116}
              gap={12}
              radius={20}
              enableBorderGlow
              enableSpotlight
              spotlightRadius={300}
              clickEffect
            />

          </div>

        </div>

        <div className="sv-rabbit-technology-excellence__media sv-rabbit-technology-excellence__video-wrap">
          <video
            className="sv-rabbit-technology-excellence__video"
            src={videoAssets.investmentFocus.technology.rabbitTechnology}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
        />
        </div>

      </div>
    </section>
  );
}
