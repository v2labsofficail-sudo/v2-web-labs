import React from "react";
import Image from "next/image";

interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  brand: string;
  service: string;
  rating: number;
  quote: string;
  avatar?: string;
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
    <div className="inline-flex items-center gap-0.5 text-xs leading-none" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className={idx < rating ? "text-[#FBBF24]" : "text-white/25"}
        >
          &#9733;
        </span>
      ))}
    </div>
  );
}

export default function ClientTestimonials() {
  return (
    <section
      id="client-reviews"
      className="py-14 sm:py-16 bg-[#FEFEF3] border-t border-slate-200/70 relative overflow-hidden"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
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

      {/* Moving Horizontal Marquee of Overlapping-Avatar Blue Testimonial Cards */}
      <div className="relative w-full overflow-hidden pt-11 pb-4">
        {/* Soft Side Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 bg-gradient-to-r from-[#FEFEF3] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 bg-gradient-to-l from-[#FEFEF3] to-transparent z-10"
        />

        <div className="flex w-max animate-client-reviews-marquee">
          {[0, 1].map((trackIdx) => (
            <div
              key={trackIdx}
              aria-hidden={trackIdx === 1}
              className="flex shrink-0 items-stretch gap-8 pr-8"
            >
              {CLIENT_REVIEWS.map((review) => (
                <article
                  key={`${trackIdx}-${review.id}`}
                  className="group relative w-[280px] sm:w-[315px] lg:w-[335px] shrink-0 bg-[#0055DA] text-white pt-14 pb-6 px-5 sm:px-6 flex flex-col justify-between shadow-[0_14px_30px_rgba(0,85,218,0.16)] transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Overlapping Top-Left White Circular Avatar */}
                  <div className="absolute -top-9 -left-4 w-20 h-20 rounded-full border-[5px] border-[#FEFEF3] bg-white overflow-hidden flex items-center justify-center shadow-[0_6px_16px_rgba(15,23,42,0.10)]">
                    {review.avatar ? (
                      <Image
                        src={review.avatar}
                        alt={`${review.name} — ${review.brand}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    ) : (
                      <span className="text-lg font-black tracking-wider text-[#0055DA] select-none">
                        {review.initials}
                      </span>
                    )}
                  </div>

                  {/* Top-Right Rating Pill */}
                  <div className="absolute top-4 right-5 flex items-center gap-1.5">
                    <RatingStars rating={review.rating} />
                    <span className="text-[11px] font-bold text-blue-100 tabular-nums">
                      {review.rating}/5
                    </span>
                  </div>

                  {/* Client Header & Quote */}
                  <div>
                    <h3 className="text-[0.95rem] font-extrabold uppercase tracking-[0.11em] text-white leading-snug">
                      {review.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-blue-100/90 mt-0.5 mb-3">
                      {review.brand} &bull; {review.service}
                    </p>
                    <p className="text-[0.84rem] text-white/95 leading-[1.6] font-normal">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
