import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/engineering/engineering.css';

export function EngineeringHero() {
  return (
    <section className="sv-engineering-hero">
      <img
        src={imageAssets.investmentFocus.engineering.hero}
        alt=""
        className="sv-engineering-hero__image"
        draggable={false}
      />

      <div
        className="sv-engineering-hero__overlay"
        aria-hidden="true"
      />

      <div className="container sv-engineering-hero__inner">
        <div className="sv-engineering-hero__content">
          <h1>Engineering Progress Building Industrial Capability</h1>

          <p>
            Advancing engineering excellence through precision technology, 
            industrial expertise and strategic partnerships that support innovation, 
            operational efficiency and sustainable growth.
          </p>
        </div>
      </div>
    </section>
  );
}