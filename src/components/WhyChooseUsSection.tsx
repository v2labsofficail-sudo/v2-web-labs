import React from "react";

interface WhyItem {
  num: string;
  title: string;
  desc: string;
  badgeColor: string;
}

const WHY_ITEMS: WhyItem[] = [
  {
    num: "1",
    title: "Fast, High-Converting Websites",
    desc: "Built for instant loading, mobile responsiveness, and strong Google SEO so more visitors become paying customers.",
    badgeColor: "bg-[#0055DA]",
  },
  {
    num: "2",
    title: "100% Website & Brand Ownership",
    desc: "Full ownership of your website, domain, and custom digital assets with zero agency lock-in or hidden dependencies.",
    badgeColor: "bg-[#1E6BFF]",
  },
  {
    num: "3",
    title: "Clear Fixed Pricing & On-Time Launch",
    desc: "Transparent one-time project pricing with regular progress previews and reliable launch timelines—no surprise costs.",
    badgeColor: "bg-[#0A3D91]",
  },
  {
    num: "4",
    title: "Dedicated Web Support & Direct Access",
    desc: "Work directly with our web team from strategy to launch and ongoing growth, with fast and responsive support.",
    badgeColor: "bg-[#3B82F6]",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full border-t border-slate-200/80 bg-white overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-[40%_60%] lg:grid-cols-[42%_58%]">
        {/* Left Brand-Blue Panel */}
        <div className="bg-[#0055DA] text-white px-6 sm:px-10 md:pl-12 lg:pl-16 md:pr-16 py-12 sm:py-16 md:py-20 flex flex-col justify-center">
          <div className="w-full md:max-w-[380px] md:ml-auto">
            <h2 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.06] text-white mb-4">
              Why
              <br />
              Choose
              <br />
              Us?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base font-medium leading-relaxed max-w-[280px]">
              Websites built for speed, growth, and lasting business results.
            </p>
          </div>
        </div>

        {/* Right White Panel with Seam-Overlapping Numbered Circles */}
        <div className="bg-white py-10 sm:py-12 md:py-16 px-5 sm:px-8 md:pl-0 md:pr-10 lg:pr-16 flex flex-col justify-center">
          <div className="w-full md:max-w-[660px] flex flex-col gap-7 sm:gap-8">
            {WHY_ITEMS.map((item) => (
              <div
                key={item.num}
                className="flex items-start sm:items-center gap-4 sm:gap-6 md:gap-7"
              >
                {/* Number Circle (inline on mobile, centered on panel seam on md+) */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 md:w-[72px] md:h-[72px] md:-ml-[36px] rounded-full border-[5px] border-white ${item.badgeColor} text-white flex items-center justify-center shrink-0 shadow-[0_6px_18px_rgba(0,85,218,0.22)] relative z-10`}
                >
                  <span className="text-xl sm:text-2xl font-extrabold leading-none select-none">
                    {item.num}
                  </span>
                </div>

                {/* Content */}
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-950 tracking-tight leading-snug mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
