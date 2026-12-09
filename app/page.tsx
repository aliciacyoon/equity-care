import WhatWeDo from "@/components/WhatWeDo";
import PageHero from "@/components/PageHero";
import News from "@/components/News";
import LogoAnimation from "@/components/LogoAnimation";
import Animation from "@/components/Animation";


export default function HomePage() {
  return (
    <main className="bg-cream text-navy">
      <section className="bg-cream py-16 md:py-20">
        <div className="flex flex-col md:flex-row items-center px-4 gap-4">
          <div className="flex-1 flex flex-col items-center">
            <h1 className="text-[clamp(3rem,10vw,8rem)] font-bold py-6 leading-tight">Equity<span className="text-accent">Care</span></h1>
            <h1 className="text-[clamp(2rem,10vw,6rem)] font-bold py-6 leading-tight">Mobile Health Care</h1>
            <h3 className="text-[clamp(1rem,10vw,2rem)] italic font-bold py-6 leading-tight">Prevention • Education • Access</h3>
            <a
              href="https://forms.gle/2ThFqAEhWFUmxiCA7"
              target="_blank"
              className="btn-primary"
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
      <section className="bg-cream pb-16 md:pb-20">
        {/* Full-width bar, matching the Leadership / Become a Volunteer dividers */}
        <div className="bg-accent text-white text-center py-6">
          <h2 className="text-5xl md:text-6xl font-bold">Our Mission</h2>
        </div>
        <div className="mx-auto max-w-4xl px-6 pt-12 md:pt-16 text-center">
          <p className="text-xl font-medium leading-relaxed text-navy md:text-2xl">
            EquityCare helps young adults in Orange County, especially from underserved and
            immigrant communities, navigate healthcare with confidence through culturally
            responsive education and resources.
          </p>
          <p className="mt-6 text-base leading-relaxed text-navy/80 md:text-lg">
            Founded by Cecilia Yoon.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-semibold text-navy md:text-4xl lg:text-5xl">
            What We Do
          </h2>
          <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-accent" />
          <p className="mt-8 text-base leading-relaxed text-navy/80 md:text-lg">
            EquityCare meets people where they are. Our mobile pop-up clinics come directly to the
            spaces communities already know and trust: churches, campuses, and more. We offer basic
            physical screenings in a welcoming, judgment-free environment. We walk through your
            results together, and connect you to local resources that actually fit.
          </p>
          <p className="mt-6 text-base leading-relaxed text-navy/80 md:text-lg">
            Every visit is also a chance to build real health literacy — helping participants
            understand how to find the right care, navigate insurance, and make sense of their own
            health on their own terms. Every person who walks away from one of our clinics feels not
            just informed, but seen, supported, and ready to take the next step.
          </p>
          <div className="mt-8">
            <a
              href="/about"
              className="btn-primary"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>
      {/* Impact */}
      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6 flex flex-col md:flex-row items-center gap-10 md:gap-14">
          <img
            src="/images/our-impact.png"
            alt="Three EquityCare volunteers at their health screening table outside The HUB Resource Center"
            className="w-full md:w-[380px] h-[460px] object-cover object-[center_70%] rounded-2xl shadow-md"
          />
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-semibold text-navy md:text-4xl lg:text-5xl">Our Impact</h2>
            <div className="mx-auto md:mx-0 mt-4 w-16 h-1 rounded-full bg-accent" />
            <p className="mt-6 text-base leading-relaxed text-navy/80 md:text-lg">
              From parks to school districts to community centers, our pop-up clinics bring free
              screenings and health education straight to Orange County neighborhoods.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <p className="text-accent text-5xl md:text-6xl font-bold leading-none">1,000+</p>
                <p className="mt-2 text-navy font-medium">individuals helped</p>
              </div>
              <div>
                <p className="text-accent text-5xl md:text-6xl font-bold leading-none">15</p>
                <p className="mt-2 text-navy font-medium">trained volunteers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatWeDo />

      {/* Thank you: Dragon Kim Foundation */}
      <section className="bg-black py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          {/* Logo has a pure black background, so it blends into bg-black */}
          <img
            src="/images/dragon-kim-logo.png"
            alt="The Dragon Kim Foundation logo"
            className="mx-auto mb-10 h-40 md:h-52 w-auto"
          />
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
            <img
              src="/images/dragon-kim-photo.png"
              alt="At a Dragon Kim Foundation event, in front of DKF banners, holding a red DRAGON cap"
              className="shrink-0 w-64 md:w-80 rounded-2xl shadow-lg ring-1 ring-white/10"
            />
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-semibold text-white md:text-3xl">
                With Gratitude to the Dragon Kim Foundation
              </h2>
              <div className="mx-auto md:mx-0 mt-4 w-16 h-1 rounded-full bg-accent" />
              <p className="mt-6 text-base leading-relaxed text-white/85 md:text-lg">
                EquityCare exists because of the Dragon Kim Foundation. As part of the DKF10 Fellowship
                cohort, we received the funding, mentorship, and encouragement that turned an idea into
                free health screenings and education for families across Orange County.
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/85 md:text-lg">
                Thank you to the DKF team and mentors for believing in youth-led service, and to our
                fellow DKF10 cohort members for inspiring us along the way. We&apos;re proud to carry
                forward Dragon Kim&apos;s legacy of using our passions to serve others.
              </p>
            </div>
          </div>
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
