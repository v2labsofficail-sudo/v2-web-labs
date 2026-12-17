import React from "react";
import { Star } from "lucide-react";

interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  brand: string;
  service: string;
  rating: number;
  quote: string;
}

const CLIENT_REVIEWS: TestimonialItem[] = [
  {
    id: "rajesh-pal",
    name: "Rajesh Pal",
    initials: "RP",
    brand: "Prince Collection",
    service: "WordPress Development",
    rating: 5,
    quote:
      "I really appreciated the clear communication and prompt support throughout our WordPress development project. The team understood Prince Collection's requirements perfectly and delivered a smooth, responsive website on time. Overall, it was a great experience working with V2 Labs Global.",
  },
  {
    id: "gaurav-jotva",
    name: "Gaurav Hardas Jotva",
    initials: "GJ",
    brand: "GH Technology",
    service: "UI/UX Design",
    rating: 5,
    quote:
      "V2 Labs Global provided a very good experience throughout the project. I particularly appreciated their excellent after-sales support and commitment to helping clients even after project delivery. Highly satisfied with their service.",
  },
  {
    id: "krisha-janyani",
    name: "Krisha Janyani",
    initials: "KJ",
    brand: "Elvaya Stores",
    service: "Verified Client",
    rating: 5,
    quote:
      "The entire process was incredibly smooth and hassle-free. The team was professional, supportive and attentive throughout. I genuinely appreciate the overall experience and would definitely recommend V2 Labs Global.",
  },
  {
    id: "vansh-balaji",
    name: "Vansh",
    initials: "VB",
    brand: "Balaji",
    service: "Website Development",
    rating: 4,
    quote:
      "V2 Labs Global did a good job developing our website. The team was supportive and professional throughout the process. The website design and overall experience were good. I appreciate their efforts and look forward to working with them again.",
  },
];

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, idx) => {
        const filled = idx < rating;
        return (
          <Star
            key={idx}
            className={`w-3.5 h-3.5 ${
              filled
                ? "fill-[#F59E0B] text-[#F59E0B]"
                : "fill-slate-200 text-slate-200"
            }`}
          />
        );
      })}
    </div>
  );
}

export default function ClientTestimonials() {
  return (
    <section
      id="client-reviews"
      className="py-16 sm:py-22 bg-[#FEFEF3] border-t border-slate-200/70 relative overflow-hidden select-none"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0055DA] mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-slate-950 tracking-[-0.025em] leading-[1.1]">
            What Our Clients{" "}
            <em className="font-serif italic font-normal tracking-normal pr-0.5 text-[#0055DA]">
              Say
            </em>
          </h2>
        </div>
      </div>

      {/* Continuous Seamless Running Marquee (2x loop, pauses on hover) */}
      <div className="relative flex w-full overflow-hidden">
        <div className="hidden sm:block absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#FEFEF3] via-[#FEFEF3]/85 to-transparent z-10 pointer-events-none" />
        <div className="hidden sm:block absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#FEFEF3] via-[#FEFEF3]/85 to-transparent z-10 pointer-events-none" />

        <div className="flex w-max items-stretch py-6 animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((pass) =>
            CLIENT_REVIEWS.map((review) => (
              <article
                key={`${pass}-${review.id}`}
                aria-hidden={pass === 1 ? true : undefined}
                className="w-[310px] sm:w-[380px] lg:w-[410px] mr-6 shrink-0 flex flex-col justify-between"
                style={{
                  filter: "drop-shadow(0 12px 28px rgba(15, 23, 42, 0.06))",
                }}
              >
                {/* Upper Card Body */}
                <div className="flex-1 bg-white rounded-t-[24px] rounded-bl-[22px] p-6 sm:p-7 pb-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      aria-hidden="true"
                      className="text-4xl leading-none font-serif font-bold text-slate-300 select-none"
                    >
                      &ldquo;
                    </span>
                    <div className="flex items-center gap-2">
                      <RatingStars rating={review.rating} />
                      <span className="text-[11px] font-bold text-slate-500 tabular-nums">
                        {review.rating}/5
                      </span>
                    </div>
                  </div>

                  <p className="text-[0.92rem] text-slate-800 leading-[1.65] font-medium whitespace-normal">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                {/* Stepped Bottom Row: Cutout Author Info on Left + White Tail on Right */}
                <div className="flex items-stretch min-h-[76px]">
                  <div className="shrink-0 max-w-[78%] pt-3 pr-4 pb-1 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#0055DA] text-white font-bold text-xs tracking-wider flex items-center justify-center shrink-0 shadow-xs">
                      {review.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-extrabold text-slate-950 leading-tight truncate">
                        {review.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 leading-tight truncate mt-0.5">
                        {review.brand} &bull; {review.service}
                      </p>
                    </div>
                  </div>

                  {/* Seamless White Right Tail with Concave Inner Corner */}
                  <div className="flex-1 min-w-[44px] bg-white rounded-bl-[22px] rounded-br-[24px] relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 -left-[20px] w-[20px] h-[20px] pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(circle at 0% 100%, transparent 20px, #ffffff 20.5px)",
                      }}
                    />
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
