import Link from "next/link";
import { League_Spartan, Plus_Jakarta_Sans } from "next/font/google";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league-spartan",
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
})


export default function AboutPage() {
  return (
    <main className="bg-cream">
      {/* Hero */}
      <section
        className="relative h-[480px] md:h-[550px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/equitycare-ourstory-bg.png')" }}
      >
        {/* Same black tint as the Get Involved header on the Apply page */}
        <div className="absolute inset-0 bg-black/55" />
        <h1 className="relative z-10 text-white font-bold text-center px-6 text-[4.83rem] leading-[1.09] tracking-[0.09px] font-[family-name:var(--font-heading)]">
          EquityCare: Our Story
        </h1>
      </section>

      {/*Our Mission */}
      <section className="bg-cream py-16 px-6">
        <div className="mx-auto max-w-6xl flex gap-12 items-start">
          <img src="/images/ourmission.jpeg" alt="Our Mission" className="shrink-0 w-[412px] h-[510px] object-cover rounded-lg" />
          <div className="flex-1 pt-4">
            <h2 className="text-[3.16rem] font-bold text-center mb-4 text-navy leading-[3.51rem] tracking-[0.03px] font-[family-name:var(--font-heading)]">
              Our Mission
            </h2>
            <h3 className="text-[2.1rem] font-medium text-center mb-4 text-navy leading-[1.2] tracking-[0.006px] font-[family-name:var(--font-body)]">
              Quality of Care
            </h3>
            <p className="text-center text-navy text-[1.58rem] leading-[2.57rem] tracking-[-0.04px] font-[family-name:var(--font-body)]">
              At EquityCare, we believe where you come from should never determine the 
                quality of care you receive. We work alongside young adults in Orange County---particularly
                those from underserved and immigrant communities---to break down the barriers between them 
                and the healthcare system. Through accessible, culturally responsive education and resources,
                we help people understand their options, speak up for their needs, and build the foundation
                for lasting physical and mental well-being.
            </p>
          </div>
        </div>
      </section>

       <section className="bg-cream py-16 px-6">
        <div className="mx-auto max-w-6xl flex gap-12 items-start">
          <img src="/images/ourapproach.jpeg" alt="Our Approach" className="shrink-0 w-[412px] h-[510px] object-cover rounded-lg" />
          <div className="flex-1 pt-4">
            <h2 className="text-[3.16rem] font-bold text-center mb-4 text-navy leading-[3.51rem] tracking-[0.03px] font-[family-name:var(--font-heading)]">
              Our Approach
            </h2>
            <h3 className="text-[2.1rem] font-medium text-center mb-4 text-navy leading-[1.2] tracking-[0.006px] font-[family-name:var(--font-body)]">
             Familiarity and Support
            </h3>
            <p className="text-center text-navy text-[1.58rem] leading-[2.57rem] tracking-[-0.04px] font-[family-name:var(--font-body)]">
              EquityCare meets people where they are. Our mobile pop-up clinics come directly
                to the spaces communities already know and trust: churches, campuses, etc. We offer
                basic physical and mental health screenings in a welcoming, judgement-free environment.
                We walk you through your results together and connect you to local resources that actually fit. 
                Every visit is also a chance to build real health literacy---helping participants
                understand how to find the right care, navigate insurance, and make sense of their own
                health on their own terms. Every person who walks away from one of our clinics feels not just
                informed, but seen, supported, and ready to take the next step.
            </p>
          </div>
        </div>
      </section>


      {/**News button — h-[102px], rounded-[40px] 
      <div className="mx-auto max-w-6xl px-6 pb-12">
        <Link
          href="/events"
          className="flex items-center justify-center w-full h-[102px] bg-accent text-white font-bold text-center rounded-[40px] hover:bg-accent-dark transition-colors text-[3.16rem] leading-[1.76rem] tracking-[-0.013px] font-[family-name:var(--font-heading)]"
        >
          News
        </Link>
         
      </div>*/ }

      {/* Leadership */}
      <div className="bg-accent text-white text-center py-6">
        <h2 className={`${leagueSpartan.className} text-6xl font-bold`}>Leadership</h2>
      </div>

      <div className="w-full px-8 py-16 flex flex-col items-center gap-16">

        {/* Founder: featured */}
        <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-center gap-10 md:gap-14">
          {/* Zoomed in a bit (scale + origin) so her face fills the circle */}
          <div className="shrink-0 w-64 h-64 md:w-[22rem] md:h-[22rem] rounded-full overflow-hidden ring-8 ring-accent/20 shadow-lg">
            <img
              className="w-full h-full object-cover scale-150 origin-[47%_52%]"
              src="/images/equitycarephotoes/founder_headshot.png"
              alt="Cecilia Yoon"
            />
          </div>
          <div className="text-center md:text-left">
            <p className="text-accent font-semibold text-sm uppercase tracking-[0.2em] font-[family-name:var(--font-body)]">
              Founder
            </p>
            <h3 className="mt-2 text-navy font-bold text-[2.75rem] md:text-[3.4rem] leading-tight font-[family-name:var(--font-heading)]">
              Cecilia Yoon
            </h3>
            <div className="mx-auto md:mx-0 mt-4 w-16 h-1 rounded-full bg-accent" />
            <p className="mt-6 text-navy/80 text-lg leading-relaxed font-[family-name:var(--font-body)]">
              Cecilia is a student in the Culinary Conservatory at Orange County School of the Arts
              and a Dragon Kim Foundation DKF10 Fellow. She has a deep passion for health care and
              for helping others, and she founded EquityCare to spread health equity across Orange
              County. She plans to study to one day work proactively in the healthcare field.
            </p>
          </div>
        </div>

        {/* Rest of the team */}
        <div className="flex flex-wrap justify-center gap-12">
          <div className="flex flex-col items-center gap-2 max-w-xs">
            <img className="w-56 h-56 rounded-full object-cover object-top shadow-md" src="/images/vice-president.jpeg" alt="Joseph" />
            <p className="mt-3 text-navy font-semibold text-xl leading-snug font-[family-name:var(--font-heading)]">
              Joseph
            </p>
            <p className="text-accent font-medium text-xs uppercase tracking-[0.15em] font-[family-name:var(--font-body)]">
              Vice President
            </p>
          </div>
        </div>
      </div>
{/**
       { Administration}
      <div className="bg-accent text-white text-center py-6">
        <h2 className={`${leagueSpartan.className} text-6xl font-bold`}>Administration</h2>
      </div>

      <div className="w-full px-8 py-12 flex flex-col items-center gap-12">
        { Description text }
        <p className="text-2xl text-gray-800 text-center max-w-3xl">
          Lorem ipsum dolor sit amet consectetur. Ut duis enim donec odio leo nam hendrerit ullamcorper elementum. Laoreet interdum mattis varius varius condimentum elit adipiscing sed non. Libero ipsum vitae
        </p>

        { Images row with captions }
        <div className="flex flex-row justify-center items-start gap-10">
          <div className="flex flex-col items-center gap-3">
            <img className="w-80 h-80 bg-gray-300 rounded-full border border-gray-400 object-cover" src="#" />
            <p className="mt-3 text-accent font-semibold text-[0.95rem] leading-snug font-[family-name:var(--font-body)]">
              NAME
            </p>
            <p className="mt-0.5 text-gray-600 font-medium text-[0.72rem] uppercase tracking-wide font-[family-name:var(--font-body)]">
              TITLE
            </p>
            <p className="mt-0.5 text-accent text-[0.78rem] font-[family-name:var(--font-body)]">
              Location
            </p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <img className="w-80 h-80 bg-gray-300 rounded-full border border-gray-400 object-cover" src="#" />
            <p className="mt-3 text-accent font-semibold text-[0.95rem] leading-snug font-[family-name:var(--font-body)]">
              NAME
            </p>
            <p className="mt-0.5 text-gray-600 font-medium text-[0.72rem] uppercase tracking-wide font-[family-name:var(--font-body)]">
              TITLE
            </p>
            <p className="mt-0.5 text-accent text-[0.78rem] font-[family-name:var(--font-body)]">
              Location
            </p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <img className="w-80 h-80 bg-gray-300 rounded-full border border-gray-400 object-cover" src="#" />
            <p className="mt-3 text-accent font-semibold text-[0.95rem] leading-snug font-[family-name:var(--font-body)]">
              NAME
            </p>
            <p className="mt-0.5 text-gray-600 font-medium text-[0.72rem] uppercase tracking-wide font-[family-name:var(--font-body)]">
              TITLE
            </p>
            <p className="mt-0.5 text-accent text-[0.78rem] font-[family-name:var(--font-body)]">
              Location
            </p>
          </div>
        </div>
      </div>
   **/}
      {/** 
       {Partners section }
      <div className = "bg-[#D08A8C] py-14 px-6">
          <h2 className = "mx-auto max-w-6xl text-white font-bold text-center mb-8 text-[3.16rem] leading-[3.51rem] tracking-[0.03px] font-[family-name:var(--font-heading)]">
            Our Partners
          </h2>
          <p className="text-white text-center text-[1.23rem] leading-[1.85rem] max-w-xl mx-auto mb-10 font-[family-name:var(--font-body)]">
            EquityCare  is committed to solidifying partnerships to give delegates the means to 
            achieve their ambitions and uplift youth voices.
          </p>

          <div className="grid grid-cols-3 gap-4 mb-14">
          {["Partner 1", "Partner 2", "Partner 3"].map((name) => (
            <div
              key={name}
              className="bg-white border border-[#dee2e6] flex items-center justify-center h-[60px] text-[#4a5565] text-[1.23rem] font-[family-name:var(--font-body)]"
            >
              {name}
            </div>
            ))}
             </div>

            <h3 className="text-white font-bold text-[1.75rem] leading-[2rem] mb-8 font-[family-name:var(--font-heading)] underline">
              Working with EquityCare
            </h3>

        <div className="flex flex-col gap-8 mb-14">
          <div className="flex gap-6">
            <div className="shrink-0 w-[428px] h-[263px] bg-[#d9d9d9]" />
            <div>
              <h4 className="text-white font-bold text-[1.5626rem] leading-[1.6rem] mb-2 font-[family-name:var(--font-body)] underline">
                Access to networking opportunities with young leaders and current decision-makers
              </h4>
              <p className="text-white text-[1.1875rem] leading-[1.6rem] font-[family-name:var(--font-body)]">
                Many of the youth who engage with YDC are leaders in their communities in virtually all
                spaces. Investing in YDC is investing in youth who have an impact.
              </p>
            </div>
          </div>

        <div className="flex gap-6 mb-14">
      <div>
        <h4 className="text-white font-bold text-[1.5625rem] leading-[1.6rem] mb-2 font-[family-name:var(--font-body)] underline">
          Opportunity to share your vision of how you're changing the world and bringing solutions
          to policy challenges
        </h4>
        <p className="text-white text-[1.1875rem] leading-[1.6rem] font-[family-name:var(--font-body)]">
          YDC delegations reach youth in Canada and around the world. This provides your
          organization an opportunity to showcase your work and the positive impact you have in
          solving society's challenges.
        </p>
      </div>
      <div className="shrink-0 w-[428px] h-[263px] bg-[#d9d9d9]" />
    </div>
          <div className="flex gap-6">
          <div className="shrink-0 w-[428px] h-[263px] bg-[#d9d9d9]" />
          <div>
            <h4 className="text-white font-bold text-[1.5625em] leading-[1.6rem] mb-2 font-[family-name:var(--font-body)] underline">
              Supporting today's business leaders, community leaders, and future decision-makers
            </h4>
            <p className="text-white text-[1.1875rem] leading-[1.6rem] font-[family-name:var(--font-body)]">
              With a reach of 22,000 people on social media, YDC attracts a lot of attention not just
              from youth but elected officials and other leaders.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-cream py-10">
        <div className="bg-navy rounded-[20px] py-10 px-10 text-center max-w-lg mx-auto">
        <h3 className="text-white font-bold text-[3.16rem] leading-[3.51rem] mb-4 font-[family-name:var(--font-heading)]">
          Partner with us
        </h3>
        <p className="text-white text-[1.3rem] leading-[1.9rem] mb-4 font-[family-name:var(--font-body)]">
          Are you interested in partnering or collaborating with YDC? Send us an email to learn more
          about our partnerships.
        </p>
        
        <a href="mailto:partnerships.partenariats@youngdiplomats.ca"
          className="text-white text-[1.1rem] underline font-[family-name:var(--font-body)]">
          partnerships.partenariats@youngdiplomats.ca </a>
          </div>
      </div>
      */}
   </main>
  );
}
