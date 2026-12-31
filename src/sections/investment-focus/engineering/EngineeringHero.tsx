import { imageAssets } from '@/assets/imageAssets';

export function EngineeringHero() {
  return (
    <section className="sv-printing-hero">
      <img
        src={imageAssets.investmentFocus.engineering.hero}
        alt=""
        className="sv-printing-hero__image"
        draggable={false}
      />

      <div
        className="sv-printing-hero__overlay"
        aria-hidden="true"
      />

      <div className="container sv-printing-hero__inner">
        <div className="sv-printing-hero__content">
          <h1>Engineering Progress. Building Industrial Capability</h1>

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