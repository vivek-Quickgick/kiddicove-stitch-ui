import { Link } from "react-router-dom";
import { useState } from "react";

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const categories = ["All Resources", "Parenting", "Development", "Activities", "Nutrition"];

  return (
    <>

      <main className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none -z-10 opacity-10">
          <svg className="w-full h-full" fill="none" viewBox="0 0 1440 3000" xmlns="http://www.w3.org/2000/svg">
            <path className="path-connector" d="M-50 100C200 150 400 50 600 200C800 350 1100 250 1300 400C1500 550 1200 800 900 750C600 700 300 900 100 1100" stroke="#1b1c19" strokeWidth="4" />
          </svg>
        </div>
        <section className="px-margin-desktop py-16 max-w-container-max mx-auto text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface mb-6">Learning for <br /><span className="text-secondary">every milestone.</span></h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">Expert insights and creative activities designed by pediatric therapists to support your child's unique journey.</p>
            </div>
            <div className="w-full md:w-auto">
              <div className="relative group">
                <input className="w-full md:w-[400px] bg-surface-container-low border-b-2 border-on-surface px-6 py-4 rounded-t-xl font-label-bold focus:outline-none focus:bg-surface-container transition-all" placeholder="Search for guides, videos..." type="text" />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((cat, index) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(index)}
                className={`px-6 py-2 rounded-full font-label-bold text-label-bold border-2 border-transparent ${
                  activeCategory === index
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-surface-container-high text-on-surface-variant hover:bg-primary-fixed transition-colors"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
        <section className="px-margin-desktop mb-section-gap max-w-container-max mx-auto">
          <div className="relative group cursor-pointer overflow-hidden rounded-[24px] bg-primary-container grid md:grid-cols-12 items-center">
            <div className="md:col-span-7 h-[400px] md:h-[600px] overflow-hidden">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" data-alt="A warm, high-end lifestyle photograph of a pediatric therapist engaging with a joyful toddler in a sun-drenched, minimalist therapy room. The child is stacking soft, primary-colored geometric blocks on a light wood floor. The atmosphere is professional yet heartwarming, with soft afternoon light highlighting the natural textures of the room. The color palette is composed of warm whites, soft yellows, and gentle oranges." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMpmJ8Hlod51JxQCEryVCEkxufs82LAZ1sNlGtqyeVrPwjAwixiCtYAlHWKsXnmjM5fX9jDsIIKXg6oJrxa1Aiqj14JbetlBFTHKdaDl3Yr9FDX5zGFdYYfVy-jUyskCEeG2ee-aqNI-ewtfd_SDIsRxDMwGOsNKAufS0PndoTynV_OvhfHpc-EYZTm9hpE5DhYhm4uXsSdEla3KYNIe88CY-xpcTEENwr07uKZYPn443uizj17w8YdZmf7Mbo2uh4DfKtTkM3oDHT" />
            </div>
            <div className="md:col-span-5 p-8 md:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-on-primary-container text-primary-container px-3 py-1 rounded-full text-caption font-label-bold uppercase tracking-wider">Featured Guide</span>
                <span className="text-on-primary-container text-caption font-label-bold">12 MIN READ</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-primary-container mb-6 leading-tight">Navigating Sensory Processing: A Parent's Compass</h2>
              <p className="font-body-lg text-body-lg text-on-primary-container/80 mb-8">Understand how your child experiences the world and learn practical strategies to create a sensory-friendly home environment.</p>
              <div className="flex items-center gap-2 font-label-bold text-on-primary-container border-b-2 border-on-primary-container w-fit pb-1 group-hover:gap-4 transition-all">
                Read the Article <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </div>
        </section>
        <section className="px-margin-desktop mb-section-gap max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface">Popular Topics</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Hand-picked by our clinical experts.</p>
            </div>
            <button className="hidden md:flex items-center gap-2 font-label-bold text-primary group">
              View all guides <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">east</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
            <div className="md:col-span-2 md:row-span-2 bg-surface-container-high rounded-[24px] overflow-hidden flex flex-col bento-hover">
              <div className="relative h-64 md:h-auto md:flex-grow">
                <img className="w-full h-full object-cover" data-alt="A serene video thumbnail showing a pair of hands demonstrating gentle pediatric massage techniques on a baby's feet. The setting is a minimalist, warm nursery with soft-focus greenery in the background. The lighting is diffused and calm, adhering to the brand's optimistic and professional aesthetic. The shot is overhead, focusing on the tactile interaction." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL0LKbmYPpdS37rWdxrw_fC2iPAyHkmWDtbvL-jKqqedN9KLLoITlQIULzvgFHLaRQUTm-ZHBdfMTBDqqEWrt_KAhoNZToomgo1jFnacx5EZd7BfJhnQhvWAxbGidAL9pey4JmueD7Etbik1XeVe155Ll8_wBvH_q12Ju68lHD9xVZDOyCzmLx00rDmQ23rFogfm-OVwCmq3szLOL9Wdzn5d7T2ExqKImZ7qumi_OBUIytaamHhtrafJOFexnXYU7pvJ3WItuY1bKE" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg text-primary">
                    <span className="material-symbols-outlined text-4xl" data-weight="fill">play_arrow</span>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-caption font-label-bold">
                  VIDEO • 8 MIN
                </div>
              </div>
              <div className="p-8 bg-surface-container-high">
                <h4 className="font-headline-md text-headline-md text-on-surface mb-4">Motor Skill Foundations: Playful Movement</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Interactive exercises you can do at home to build core strength and coordination.</p>
              </div>
            </div>
            <div className="md:col-span-2 bg-surface-container rounded-[24px] p-8 flex flex-col justify-between border-b-4 border-secondary bento-hover">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-caption font-label-bold">DOWNLOADABLE PDF</span>
                  <span className="material-symbols-outlined text-secondary text-3xl">download_for_offline</span>
                </div>
                <h4 className="font-headline-md text-headline-md text-on-surface mb-2">The Developmental Milestone Checklist</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">A comprehensive guide for tracking speech, motor, and social growth from birth to age five.</p>
              </div>
              <div className="mt-8 flex items-center gap-4 text-secondary font-label-bold">
                Get the Guide <span className="material-symbols-outlined">arrow_right_alt</span>
              </div>
            </div>
            <div className="bg-primary-fixed text-on-primary-fixed-variant rounded-[24px] p-8 flex flex-col bento-hover">
              <span className="text-caption font-label-bold mb-4">NUTRITION • 4 MIN READ</span>
              <h4 className="font-headline-md text-headline-md mb-4 text-on-primary-fixed">Picky Eaters: Making Mealtime Fun</h4>
              <p className="font-body-md text-body-md opacity-80">Simple sensory hacks to introduce new textures and flavors without the stress.</p>
            </div>
            <div className="bg-surface-container-highest rounded-[24px] p-8 flex flex-col border border-outline-variant bento-hover">
              <span className="text-caption font-label-bold mb-4">ACTIVITY • 15 MIN</span>
              <h4 className="font-headline-md text-headline-md mb-4 text-on-surface">The Outdoor Discovery Scavenger Hunt</h4>
              <p className="font-body-md text-body-md text-on-surface-variant">Boost cognitive and observational skills through nature exploration.</p>
            </div>
          </div>
        </section>
        <section className="px-margin-desktop py-section-gap bg-surface-container-low">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-secondary-container rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="material-symbols-outlined text-on-secondary-container text-4xl">mail</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">Expertise in your inbox.</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">Join 5,000+ parents who receive our bi-weekly digest of clinical insights and developmental play ideas.</p>
            <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
              <input className="flex-grow bg-white border-2 border-surface-container-highest px-6 py-4 rounded-full font-body-md focus:border-secondary outline-none transition-colors" placeholder="Your email address" type="email" />
              <button className="bg-secondary text-on-secondary px-8 py-4 rounded-full font-label-bold text-label-bold hover:scale-105 active:scale-95 transition-all" type="submit">
                Subscribe
              </button>
            </form>
            <p className="mt-6 text-caption text-on-surface-variant opacity-60">We value your privacy. Unsubscribe at any time.</p>
          </div>
        </section>
      </main>
    </>
  );
}
