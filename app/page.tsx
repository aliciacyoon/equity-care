import WhatWeDo from "@/components/WhatWeDo";
import PageHero from "@/components/PageHero";
import News from "@/components/News";
import LogoAnimation from "@/components/LogoAnimation";
import Animation from "@/components/Animation";


export default function HomePage() {
  return (
    <main className="bg-[#f7f2df] text-slate-900">
      <section className="bg-[#f7f2df] py-16 md:py-20">
        <div className="flex flex-col md:flex-row items-center px-4 gap-4">
          <div className="flex-1 flex flex-col items-center">
            <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold py-6 leading-tight">Equity<span style={{ color:"#f26f07" }}>Care</span></h1>
            <h1 className="text-[clamp(2rem,10vw,6rem)] font-bold py-6 leading-tight">Mobile Health Care</h1>
            <h3 className="text-[clamp(1rem,10vw,2rem)] italic font-bold py-6 leading-tight">Prevention • Education • Access</h3>
            <a
              href="https://forms.gle/2ThFqAEhWFUmxiCA7"
              target="_blank"
              className="text-white inline-flex rounded-md bg-[#0A26A0] px-10 py-3 text-sm font-semibold shadow-lg transition hover:bg-[#0A26A0] hover:shadow-xl"
            >
              Become a Volunteer!
            </a>
          </div>
          <div className="shrink-0 flex items-center justify-center md:scale-100 scale-75 md:-ml-12">
            <Animation />
          </div>
        </div>
      </section>
      
      {/* Mission */}
      <section className="bg-[#f7f2df] py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-semibold text-white md:text-4xl lg:text-5xl bg-[#f26f07] py-5 text-center rounded-[40px] max-w-292  mx-auto">
            Our Mission
          </h2>
          <p className="mt-8 text-xl font-medium leading-relaxed text-slate-800 md:text-2xl">
            EquityCare helps young adults in Orange County, especially from underserved and
            immigrant communities, navigate healthcare with confidence through culturally
            responsive education and resources.
          </p>
          <p className="mt-6 text-base leading-relaxed text-slate-700 md:text-lg">
            Founded by Cecilia Yoon.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-semibold text-[#0A26A0] md:text-4xl lg:text-5xl">
            What We Do
          </h2>
          <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-[#f26f07]" />
          <p className="mt-8 text-base leading-relaxed text-slate-700 md:text-lg">
            EquityCare meets people where they are. Our mobile pop-up clinics come directly to the
            spaces communities already know and trust: churches, campuses, and more. We offer basic
            physical screenings in a welcoming, judgment-free environment. We walk through your
            results together, and connect you to local resources that actually fit.
          </p>
          <p className="mt-6 text-base leading-relaxed text-slate-700 md:text-lg">
            Every visit is also a chance to build real health literacy — helping participants
            understand how to find the right care, navigate insurance, and make sense of their own
            health on their own terms. Every person who walks away from one of our clinics feels not
            just informed, but seen, supported, and ready to take the next step.
          </p>
          <div className="mt-8">
            <a
              href="/about"
              className="inline-flex rounded-md bg-[#f28b1e] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#b91f24] hover:shadow-lg"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>
      <WhatWeDo />

      {/* Thank you: Dragon Kim Foundation */}
      <section className="bg-[#f7f2df] py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-2xl font-semibold text-[#0A26A0] md:text-3xl">
            With Gratitude to the Dragon Kim Foundation
          </h2>
          <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-[#f26f07]" />
          <p className="mt-6 text-base leading-relaxed text-slate-700 md:text-lg">
            EquityCare exists because of the Dragon Kim Foundation. As part of the DKF10 Fellowship
            cohort, we received the funding, mentorship, and encouragement that turned an idea into
            free health screenings and education for families across Orange County.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-700 md:text-lg">
            Thank you to the DKF team and mentors for believing in youth-led service, and to our
            fellow DKF10 cohort members for inspiring us along the way. We&apos;re proud to carry
            forward Dragon Kim&apos;s legacy of using our passions to serve others.
          </p>
        </div>
      </section>
      {/*<img
        src="/images/flow-chart.png"
        className="max-w-150 mx-auto pt-10 pb-20"
      ></img>*/}
      {/*<News />*/}
    </main>
  );
}
