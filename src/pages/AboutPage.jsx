import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
        }
      });
    }, observerOptions);

    document
      .querySelectorAll(".bento-item, .group, .pinterest-item")
      .forEach((el) => {
        el.classList.add(
          "opacity-0",
          "translate-y-10",
          "transition-all",
          "duration-700",
          "ease-out"
        );
        observer.observe(el);
      });

    return () => observer.disconnect();
  }, []);

  return (
    <>

      <main className="pt-32">
        {/* Hero Section */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-gap text-center md:text-left">
          <div className="grid md:grid-cols-2 gap-gutter items-center">
            <div>
              <span className="inline-block bg-primary-container text-on-primary-container px-4 py-1 rounded-full text-label-bold font-label-bold mb-6">Our Story</span>
              <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg mb-6 leading-tight">The space where <span className="text-secondary italic underline decoration-primary-container">potential</span> meets <span className="text-secondary italic underline decoration-primary-container">play</span>.</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-10">
                Kiddicove was founded on the belief that pediatric therapy shouldn't feel like a clinical chore. We've built a sanctuary where every child's unique path is celebrated and nurtured.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-full font-label-bold text-label-bold flex items-center justify-center gap-2 hover:scale-105 transition-all" href="/contact">
                  Book Assessment
                  <span className="material-symbols-outlined">arrow_forward</span>
                </a>
                <a className="border-2 border-on-surface px-8 py-4 rounded-full font-label-bold text-label-bold hover:bg-on-surface hover:text-surface transition-all" href="#team">
                  Meet Our Team
                </a>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
              <div className="rounded-[48px] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700 bg-surface-container shadow-2xl"><img className="w-full h-[600px] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjK4OaZ6yVUtjH3K1xiZA4cM2hM5xcmUgF6wjGWoso-OSK0WrC-Ao4o4FAJPULJxf6AbH8B0h9uztoHkVsshKxdgmyQ4CkztzMgaAIL2QSSkKMu3Ojy-dJz_8b_ZG2n-iNf-c-SZeGv0AflWnKIyOdnOePYoMpS0PltB9O2rYedY1UGGsVNFTbS7PgDav4bL-ls7RHqlwbIlKuMrdswUcnYLYKkEk4aP2G-lC4L0jkrnujE4J6-lHZUb8xro2yFIhTPPaQeSXVqN82" alt="A warm, brightly lit pediatric therapy room with natural wood Montessori furniture, large windows looking out to a garden, and soft primary yellow accents." /></div>
            </div>
          </div>
        </section>
        {/* Story/Mission/Vision: Oversized & Asymmetric */}
        <section className="py-section-gap px-6 md:px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-24 gap-x-gutter">
            {/* Mission */}
            <div className="lg:col-span-10 lg:col-start-2">
              <div className="flex flex-col md:flex-row gap-12 items-start">
                <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-on-primary-container"
                    style={{ fontVariationSettings: "'opsz' 40" }}
                  >
                    auto_awesome
                  </span>
                </div>
                <div>
                  <h2 className="font-headline-lg text-headline-lg mb-6">
                    Our Mission
                  </h2>
                  <p className="font-display-lg text-headline-lg text-on-surface-variant italic leading-tight">
                    "To empower children through{" "}
                    <span className="text-on-surface border-b-4 border-primary-container">
                      personalized therapeutic play
                    </span>
                    , fostering independence in a space that feels like home."
                  </p>
                </div>
              </div>
            </div>
            {/* Story Block */}
            <div className="lg:col-span-6">
              <div className="rounded-card overflow-hidden h-[500px] bg-surface-container mb-8">
                <img
                  className="w-full h-full object-cover"
                  alt="A warm, brightly lit pediatric therapy room with natural wood Montessori furniture, large windows looking out to a garden, and soft primary yellow accents. The atmosphere is professional yet deeply inviting, captured in a high-end architectural photography style with soft natural light."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjK4OaZ6yVUtjH3K1xiZA4cM2hM5xcmUgF6wjGWoso-OSK0WrC-Ao4o4FAJPULJxf6AbH8B0h9uztoHkVsshKxdgmyQ4CkztzMgaAIL2QSSkKMu3Ojy-dJz_8b_ZG2n-iNf-c-SZeGv0AflWnKIyOdnOePYoMpS0PltB9O2rYedY1UGGsVNFTbS7PgDav4bL-ls7RHqlwbIlKuMrdswUcnYLYKkEk4aP2G-lC4L0jkrnujE4J6-lHZUb8xro2yFIhTPPaQeSXVqN82"
                />
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-center">
              <h3 className="font-headline-md text-headline-md mb-6">
                A Different Approach
              </h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                In 2018, Dr. Sarah Miller noticed a gap in pediatric care.
                Clinics were often sterile and intimidating, causing stress for
                both children and parents. She envisioned a cove—a safe,
                nurturing environment where the clinical expertise of top-tier
                therapists could merge with the warmth of a Montessori
                classroom.
              </p>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Today, Kiddicove stands as a testament to that vision. We don't
                just treat symptoms; we celebrate milestones and build the
                confidence kids need to navigate their world.
              </p>
            </div>
          </div>
        </section>
        {/* Values: Playful Bento/Color Blocks */}
        <section className="py-section-gap bg-primary-container">
          <div className="px-6 md:px-margin-desktop max-w-container-max mx-auto">
            <h2 className="font-headline-lg text-headline-lg text-on-primary-container mb-16 text-center">
              The Pillars of Kiddicove
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {/* Value Card 1 */}
              <div className="bento-item bg-surface rounded-card p-10 flex flex-col h-full border border-on-surface/5">
                <span
                  className="material-symbols-outlined text-secondary mb-8"
                  style={{
                    fontVariationSettings: "'FILL' 1",
                    fontSize: "48px",
                  }}
                >
                  sentiment_very_satisfied
                </span>
                <h4 className="font-headline-md text-headline-md mb-4">
                  Joy-First
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  We believe therapy works best when children are genuinely
                  happy. Play isn't just a reward; it's our primary methodology.
                </p>
              </div>
              {/* Value Card 2 */}
              <div className="bento-item bg-secondary-container rounded-card p-10 flex flex-col h-full text-on-secondary-fixed">
                <span
                  className="material-symbols-outlined mb-8"
                  style={{
                    fontVariationSettings: "'FILL' 1",
                    fontSize: "48px",
                  }}
                >
                  family_restroom
                </span>
                <h4 className="font-headline-md text-headline-md mb-4 text-on-secondary-fixed">
                  Whole-Family
                </h4>
                <p className="font-body-md text-body-md opacity-90">
                  Progress doesn't stop at our doors. We equip parents with the
                  tools and support needed to continue growth at home.
                </p>
              </div>
              {/* Value Card 3 */}
              <div className="bento-item bg-surface rounded-card p-10 flex flex-col h-full border border-on-surface/5">
                <span
                  className="material-symbols-outlined text-primary mb-8"
                  style={{
                    fontVariationSettings: "'FILL' 1",
                    fontSize: "48px",
                  }}
                >
                  clinical_notes
                </span>
                <h4 className="font-headline-md text-headline-md mb-4">
                  Evidence-Based
                </h4>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Our methods are rooted in the latest pediatric research,
                  ensuring every session is as effective as it is fun.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Meet the Team: Large spacing, circular photos */}
        <section id="team" className="py-section-gap px-6 md:px-margin-desktop max-w-container-max mx-auto text-center">
          <h2 className="font-headline-lg text-headline-lg mb-4">
            Our Lead Explorers
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-20 max-w-2xl mx-auto">
            A world-class team of therapists dedicated to your child's journey.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">
            {/* Team Member 1 */}
            <div className="group">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary-container transition-transform duration-300 group-hover:scale-105">
                <img
                  className="w-full h-full object-cover"
                  alt="A portrait of a friendly female pediatric therapist with a warm smile, wearing professional yet approachable attire, set against a soft-focus background of a sunlit therapy room with a yellow and white color palette. Professional high-end portrait photography."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-vFYrx611M05qDga_c-HRRX47wie6ZjFv8koCaQJveTvBcuLVRaHUf9RTGBWgBgOdQJSJLviLYwG79NRejANWL4pMs_15eJ1uuu_WRrGknnIeF0KcRoM_gv1yVhN-uIaAc86N-UPaEFae04ml_GkXMHKqjRJ4xrsCLUS_LjKjko4Y5Jxi4-zJ8hf0BwTxVAzW81wAaBNZV0YQxCgFluqQ4JBDHfXoXHOGQCOT7-wm6tWXA0cAzcqlue7Nv764eKsyocUy7T6cbDim"
                />
              </div>
              <h4 className="font-headline-md text-[24px] mb-1">
                Dr. Sarah Miller
              </h4>
              <p className="font-label-bold text-label-bold text-secondary mb-4">
                Founder &amp; Director
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Expert in Developmental Psychology with 15+ years of experience.
              </p>
            </div>
            {/* Team Member 2 */}
            <div className="group">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-surface-container transition-transform duration-300 group-hover:scale-105">
                <img
                  className="w-full h-full object-cover"
                  alt="A professional male pediatric occupational therapist with an engaging, kind expression, holding a wooden Montessori toy. The lighting is soft and warm, reflecting a clean, modern clinic aesthetic with black and orange accent colors. Editorial style portrait."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMEObQWTIhUUqTLJD4Jo8P2CD-1_nyQR9_kbWQl_rXuDEuvJrXfUhTu9Cc9rKgMl7AqmVQKMP4zc8zWkBnhiEJtTX59Yj96cDy7By4FTWydad6HN4Yer32AwquXPodqo2Yulh-Md6h8enjoJredFJt8CU_TV9nxHuFkDdmH78BONd14nPQ3BWRVe4Wlbe0n9svBOc3SmVpbsNrBZ6KsIzERM_gWAVvp6S0f3qc-HbhhOdxCQmHdIIhRVFV1cZggqdYi5o82N61RatQ"
                />
              </div>
              <h4 className="font-headline-md text-[24px] mb-1">Marcus Chen</h4>
              <p className="font-label-bold text-label-bold text-secondary mb-4">
                Lead OT
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Specializing in sensory integration and motor skill development.
              </p>
            </div>
            {/* Team Member 3 */}
            <div className="group">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary-container transition-transform duration-300 group-hover:scale-105">
                <img
                  className="w-full h-full object-cover"
                  alt="A cheerful female speech therapist in a modern, minimalist setting. She has a bright, welcoming aura, captured in high-key lighting that emphasizes a light-mode UI aesthetic. The background features subtle geometric shapes and warm wood textures. High-end professional photography."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuClsdHBQCtsNTycskQonxPPOENVkzNoqMg5Hm5h_WkAGMGUy8sWVUnZPVynunLDuIZ55Pax8r1T6myvblChTtkmDL9ITGBinR9l4erB8mjHMnNnNLPBTus28MgBnJPsb602lruA48M1FZGhvAF4nDXisfPecuNi2AP1mjYqW89IouO4xKAwL-aAHZLz81Dsz_y5ekhsn4hOfvnCGNMA7rOn6DpzMmOB2FS8ZWP4ak40UJMIh-f2oMmfmI5FW4uT1eqiu3fubvq_f_Kp"
                />
              </div>
              <h4 className="font-headline-md text-[24px] mb-1">
                Elena Rodriguez
              </h4>
              <p className="font-label-bold text-label-bold text-secondary mb-4">
                Speech Pathologist
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Dedicated to unlocking communication through innovative play
                techniques.
              </p>
            </div>
            {/* Team Member 4 */}
            <div className="group">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-surface-container transition-transform duration-300 group-hover:scale-105">
                <img
                  className="w-full h-full object-cover"
                  alt="A male pediatric physical therapist with a friendly and supportive demeanor, standing in a clean, modern gym area for kids. The style is bright and airy with high-end architectural lighting and a warm white and yellow color palette. Professional editorial portrait."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUYyhC-h1y6Y3xqL-mSFPWDD050SR7ethaCjDSo8QJWPDhkl1jG9yJul84qB0gvVyTEYKUOlg9S0Sl37m8LJACPr1AXF9h-SINgC01nm6HgBSR5yJ8ESPZ1HGl-ri_YxrWZQObEspq06orxpAAk-gP-rfOUp2IemJ3263hZMdhKw4Hrl_YLcdlZ_LQcBHqecx4M42SdBZ6JoX_TMDbneABzUO1LsQY2mD2lXFuNRmVKyQp7LAQH7jYx3omEJ6kr4--VBEf7KZ1oFtX"
                />
              </div>
              <h4 className="font-headline-md text-[24px] mb-1">
                Julian Thorne
              </h4>
              <p className="font-label-bold text-label-bold text-secondary mb-4">
                Pediatric PT
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Helping kids move through the world with strength and confidence.
              </p>
            </div>
          </div>
        </section>
        {/* Facility Gallery: Pinterest Style */}
        <section className="py-section-gap px-6 md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="font-headline-lg text-headline-lg mb-4">
                Inside the Cove
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                Every corner of our facility is designed to inspire movement,
                spark curiosity, and provide comfort.
              </p>
            </div>
            <button className="border-2 border-on-surface px-8 py-4 rounded-full font-label-bold text-label-bold hover:bg-on-surface hover:text-surface transition-all duration-300">
              Schedule a Tour
            </button>
          </div>
          <div className="pinterest-grid">
            <div className="pinterest-item rounded-card overflow-hidden">
              <img
                className="w-full h-auto"
                alt="A high-angle shot of a minimalist pediatric gym featuring a low-profile climbing wall with colorful pastel holds, a soft foam pit, and natural wood balance beams. The lighting is high-key and modern, emphasizing the clean Montessori-inspired design of the Kiddicove facility. Professional architectural photography."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWC8bw8LvG3aMFjsbH429--9ENBD_atkfIHUCyK-0ICWBc10T8hYAF3xddS09eN3kc7QmGiugnVI47qLAOZIxs0FTJ46kKLnScSVnrpxCgEm2cYIWYpb1HlZRT2G5w8Foc8eiLcdFwyCXM9YRYsio5Sr7nrI1ULuri1FEoGHRJSI3F0xgsml_sZbn5td6cTTZvccVXhIkO9WOisZTKdSlAD4OlDCcBwQOxPTcJcdgWUXPb3qjymm9Sw-LbJazFLER5XxHUbyZCePc9"
              />
            </div>
            <div className="pinterest-item rounded-card overflow-hidden">
              <img
                className="w-full h-auto"
                alt="A cozy, quiet sensory room in a modern pediatric clinic. It features soft, dimmable LED lighting in warm amber tones, a bubble tube, and textured wall panels. The furniture is rounded and plush, prioritizing comfort and safety in a high-end minimalist style. Professional interior design photography."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg8GU19bI3yz3ZuqQiZEb9tr2BhCyUfMhDCUtqGGvKui-xKL5DiykXQ3WyrLcgX6MGMuRN4UvaGPUFlmm7pMJinOlvHtdc2KsKzQeqUJTWIIs6thRoCYV48-bCUZH5R4w_KwHx6hHqWtwkPzzvKfKlMHvbMm8y-TR58Sb3De9Az-eZycHe26UXXra2gILsZYartZcFDBKDeFSVxHUXkqj7ynb61wH92SPy8fvu0SJoksLGF3wcaK8PNOd0LEZGt0Qg9B4qaMTIxzm9"
              />
            </div>
            <div className="pinterest-item rounded-card overflow-hidden">
              <img
                className="w-full h-auto"
                alt="A close-up of high-quality wooden educational toys arranged on a low white shelf in a brightly lit room. The composition is artistic and editorial, highlighting the premium natural materials and the intentional, clutter-free environment of the clinic. Soft natural light and shallow depth of field."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuACN_bYKKqyfVLJANJgHU7s-IaTqvMebyKNLvpkqkrGPz9OnhTcBshnTk8px24HdI-rfKvKj95gfw6AoumwKpttXfRbNc7MJX-EPS9NW8dz2zx_Mmb2DopvOuxKshl6QVgwOuCm138uPjPFFyzYQY5kOt4mwiYURM29-cGUzjymJ3u29eBf0B6Sp2jFH0obFD4D-7oXOVGbLpxdmDF_iTTk-5Yg1WqyfS4Ne4kp37djV0Xb5S8tJA9sqb-BJaB-d1McUgB3IHsdP4xQ"
              />
            </div>
            <div className="pinterest-item rounded-card overflow-hidden">
              <img
                className="w-full h-auto"
                alt="The reception area of Kiddicove, featuring a curved wooden desk, a large digital display with welcoming graphics, and a comfortable seating area for parents with designer chairs. The color palette is warm white, primary yellow, and deep black accents. Professional architectural photography."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH79GLxq5uh-O56fiL8CLkfp4daNBsITEcl6dy7QEFevfJW0HJHgXQDuIy7lp8mbr44DRy9_IRb9PvfZqdgRYd2s_p_NXciwHKSwJWS0X44e5uoN_q1Jkpowid27e5AWWRlph5wyBGw5IX31kYKyxKz4DByfDv5shjPk58cyQKrJThH2YxuQfEPDsR21gpMVJ0tsMTeKf9rCg3WUhJKHUrKcM8D8zUNfLSqRDlyZsizMQwyQvOsR3Vc-5kocA3JTCMh6MRR-pb-srh"
              />
            </div>
            <div className="pinterest-item rounded-card overflow-hidden">
              <img
                className="w-full h-auto"
                alt="A sun-drenched group activity room with a large circular rug featuring a subtle geometric pattern. Large floor-to-ceiling windows show a peek of a green outdoor play area. The room is spacious and invites organic movement, reflecting the Montessori philosophy of the clinic. High-end interior photography."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdkcPS3O3lUkcbB9Wngz7FkyqLxR1uWCjMn_ce8kGeBdyObWrwmqeja_bC7CSslq0Web9HDD9YsfPIjtBmmOUc0rB5leKWgLeXJGW9tiKK0rAf3pqKFc_S6IFekKPoqrlTyv2wv3B1uliLPrAJDDyIF-B3JxemyMawmy-fjsaZ2lt8ZsxZJyiAYZP8tUavVKLdBXwB3ZcikRTHtvfx1-49_XMdt9aoYnQ6f8Q9dureCkUtGFokqYjQthKdQrCYP1Mr1iqOfy4Bhe3p"
              />
            </div>
            <div className="pinterest-item rounded-card overflow-hidden">
              <img
                className="w-full h-auto"
                alt="A detailed shot of a specialized speech therapy table with integrated interactive screens and tactile learning tools. The setting is clean and professional, with a focus on high-technology meeting warm human-centric design. Soft, even lighting in a modern clinical setting."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc5Ye3PR54-M2hHOrBQHDxsBp-TgrVr-uvN9-EA6V6j9C_tM_33nRSPrw7U2_5vMXs2Lt_cYzodjkKJccE6QP6iOZTxVHr7yBONaB2AnR-QS5Z8mTjmwQVJZ6IaJ8A9ldGIoNCQ8VG8sOhYyVTV4yxy34byV66DVXazwGDMAu91QBT-Q-2NjYObtu7CUqE7gwA1RQ-HsdFpLhLE2lQFb0sAhWmLx2uNi1UvHfcQnevPIWd_geXYPYWNHEpM-8UypBeLnM5roECn70d"
              />
            </div>
          </div>
        </section>
        {/* CTA Section */}
        <section className="mb-section-gap px-6 md:px-margin-desktop max-w-container-max mx-auto">
          <div className="bg-on-surface text-surface rounded-card p-12 md:p-24 relative overflow-hidden text-center">
            <div className="relative z-10">
              <h2 className="font-display-lg text-headline-lg md:text-[64px] leading-tight mb-8">
                Ready to start their journey?
              </h2>
              <p className="font-body-lg text-body-lg opacity-80 mb-12 max-w-2xl mx-auto">
                Every great progress begins with a single, thoughtful step.
                Let's explore your child's potential together.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="bg-primary-container text-on-primary-container px-10 py-5 rounded-full font-label-bold text-label-bold hover:scale-105 transition-transform duration-200">
                  Book Assessment
                </button>
                <button className="border-2 border-surface px-10 py-5 rounded-full font-label-bold text-label-bold hover:bg-surface hover:text-on-surface transition-all duration-300">
                  View Services
                </button>
              </div>
            </div>
            {/* Abstract Path Graphic */}
            <svg
              className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none"
              viewBox="0 0 800 400"
            >
              <path
                d="M0 200 Q 200 100, 400 200 T 800 200"
                fill="none"
                stroke="white"
                strokeWidth="40"
              />
            </svg>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-surface-container dark:bg-surface-container-highest">
        <div className="w-full py-section-gap px-6 md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-gutter max-w-container-max mx-auto">
          <div>
            <div className="font-headline-lg text-headline-lg font-bold text-on-surface mb-6">
              Kiddicove
            </div>
            <p className="text-on-surface-variant max-w-sm mb-8 font-body-md text-body-md">
              Creating environments where children don't just grow—they thrive.
              Premium pediatric therapy for the next generation.
            </p>
            <div className="flex gap-4">
              <a
                className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-primary-container transition-colors duration-200"
                href="#"
              >
                <span className="material-symbols-outlined text-on-surface">
                  share
                </span>
              </a>
              <a
                className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center hover:bg-primary-container transition-colors duration-200"
                href="#"
              >
                <span className="material-symbols-outlined text-on-surface">
                  mail
                </span>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <h5 className="font-label-bold text-label-bold uppercase tracking-widest text-on-surface">
                Explore
              </h5>
              <Link
                to="/"
                className="text-on-tertiary-fixed-variant hover:text-primary transition-colors duration-200 font-body-md"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-primary font-bold transition-colors duration-200 font-body-md"
              >
                About
              </Link>
              <Link
                to="/services"
                className="text-on-tertiary-fixed-variant hover:text-primary transition-colors duration-200 font-body-md"
              >
                Services
              </Link>
              <Link
                to="/resources"
                className="text-on-tertiary-fixed-variant hover:text-primary transition-colors duration-200 font-body-md"
              >
                Resources
              </Link>
              <Link
                to="/contact"
                className="text-on-tertiary-fixed-variant hover:text-primary transition-colors duration-200 font-body-md"
              >
                Contact
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="font-label-bold text-label-bold uppercase tracking-widest text-on-surface">
                Support
              </h5>
              <a
                className="text-on-tertiary-fixed-variant hover:text-primary transition-colors duration-200 font-body-md"
                href="#"
              >
                Newsletter
              </a>
              <a
                className="text-on-tertiary-fixed-variant hover:text-primary transition-colors duration-200 font-body-md"
                href="#"
              >
                Privacy Policy
              </a>
              <a
                className="text-on-tertiary-fixed-variant hover:text-primary transition-colors duration-200 font-body-md"
                href="#"
              >
                Terms of Service
              </a>
              <a
                className="text-on-tertiary-fixed-variant hover:text-primary transition-colors duration-200 font-body-md"
                href="#"
              >
                FAQ
              </a>
            </div>
          </div>
          <div className="md:col-span-2 pt-16 border-t border-on-surface/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-on-tertiary-fixed-variant font-body-md text-body-md">
              &copy; 2024 Kiddicove. Growing brighter together.
            </p>
            <div className="flex gap-8">
              <span className="text-on-surface-variant text-caption font-caption">
                Built with love for every child.
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
