import { imageAssets } from '@/assets/imageAssets';

export function TechnologyHero() {
  return (
    <section className="sv-printing-hero">
      <img
        src={imageAssets.investmentFocus.technology.hero}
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
          <h1>Empowering Digital Transformation</h1>

          <p>
            Driving business growth through innovative software solutions, 
            intelligent digital infrastructure and scalable enterprise technologies.
          </p>
        </div>
      </div>
    </section>
  );
}