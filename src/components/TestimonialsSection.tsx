import { Quote, Star } from 'lucide-react';

const BRIEF_REVIEWS = [
  {
    name: 'Kwame Boateng',
    location: 'Adenta, Accra',
    text: 'Ordered the 24-piece golden meat pie tray and red velvet loaf for our office briefing—arrived warm, flaky, and gone in ten minutes.',
  },
  {
    name: 'Nana Yaa A.',
    location: 'East Legon',
    text: 'Our daughter’s unicorn birthday cake looked even better in person than the photos. Super moist vanilla sponge and not overly sweet.',
  },
  {
    name: 'Efua K.',
    location: 'Airport Residential',
    text: 'Booked a 3-tier engagement cake and chilled parfait cups via WhatsApp. Smooth MoMo confirmation and punctual setup at the venue.',
  },
];

function FiveStars() {
  return (
    <div
      className="flex items-center gap-0.5 text-[#C89B54]"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} className="h-3.5 w-3.5 fill-current" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section id="our-craft" className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: One Featured Editorial Quote */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-[#C6E2F7] bg-[#FFFFFF] p-7 shadow-patisserie sm:p-9 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DCEEFB] text-[#A83B57]">
                  <Quote className="h-5 w-5" />
                </span>
                <FiveStars />
              </div>

              <blockquote className="mt-6 font-display text-3xl font-semibold leading-snug text-[#2C1810] sm:text-4xl">
                &ldquo;Jovisha made our mum’s 80th birthday unforgettable. The
                gold-pearl citrus cake stayed spotless in Accra’s afternoon heat
                and every single guest asked for seconds.&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#C6E2F7] pt-4">
              <div>
                <p className="text-sm font-bold text-[#2C1810]">
                  Akosua Mensah
                </p>
                <p className="text-xs text-[#6B4A3D]">
                  Cantonments, Accra · Milestone Celebration Cake
                </p>
              </div>
              <span className="rounded-full bg-[#DCEEFB] px-3 py-1 text-[11px] font-semibold text-[#966B2B]">
                Verified Client
              </span>
            </div>
          </div>

          {/* Right: Three Brief Star-Rated Reviews */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            {BRIEF_REVIEWS.map((review) => (
              <article
                key={review.name}
                className="rounded-2xl border border-[#C6E2F7] bg-[#FFFFFF]/95 p-5 shadow-xs transition-shadow hover:shadow-patisserie"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#2C1810]">
                      {review.name}
                    </p>
                    <p className="text-[11px] text-[#725042]">
                      {review.location}
                    </p>
                  </div>
                  <FiveStars />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A2B1F]">
                  &ldquo;{review.text}&rdquo;
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
