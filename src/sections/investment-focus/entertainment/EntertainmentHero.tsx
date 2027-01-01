import { imageAssets } from '@/assets/imageAssets';
import '@/styles/investment-focus/entertainment/entertainment.css';

export function EntertainmentHero() {
  return (
    <section className="sv-entertainment-hero">
      <img
        src={imageAssets.investmentFocus.entertainment.hero}
        alt=""
        className="sv-entertainment-hero__image"
        draggable={false}
      />

      <div
        className="sv-entertainment-hero__overlay"
        aria-hidden="true"
      />

      <div className="container sv-entertainment-hero__inner">
        <div className="sv-entertainment-hero__content">
          <h1>Empowering Creativity. Shaping the Future of Entertainment</h1>

          <p>
            Exploring new possibilities in media, entertainment 
            and creative industries through innovative ventures, strategic 
            partnerships and meaningful experiences that connect audiences and create lasting value.
          </p>
        </div>
      </div>
    </section>
  );
}