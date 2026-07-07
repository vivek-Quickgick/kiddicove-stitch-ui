import { Link } from "react-router-dom";

export default function ConditionsPage() {
  return (
    <>

      <main className="pt-32">
        <section className="px-margin-desktop max-w-container-max mx-auto mb-section-gap relative">
          <div className="absolute -top-10 -right-20 w-1/2 h-full -z-10 opacity-20 pointer-events-none">
            <svg className="w-full h-full text-secondary-container" fill="none" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
              <path className="path-connector" d="M50 400C100 350 150 450 250 400C350 350 400 450 450 400" stroke="currentColor" strokeLinecap="round" strokeWidth="8"></path>
            </svg>
          </div>
          <div className="max-w-3xl">
            <h1 className="font-display-lg text-display-lg md:text-display-lg text-on-surface mb-6 leading-tight">Every path is <span className="text-secondary italic">beautifully unique.</span></h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              We don't see symptoms; we see possibilities. Our therapeutic approach is rooted in compassion and understanding, ensuring every child finds their own rhythm of growth in a space that feels like home.
            </p>
          </div>
        </section>
        <section className="px-margin-desktop max-w-container-max mx-auto mb-section-gap">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 group">
              <div className="bg-surface-container rounded-kiddicove overflow-hidden kiddicove-card h-full flex flex-col md:flex-row">
                <div className="md:w-1/2 relative overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A heart-warming candid photograph of a young child with headphones on, peacefully engaged in building a complex architectural model with wooden blocks in a bright, minimalist sunlit room. The aesthetic is clean and professional with soft warm lighting and primary yellow accents in the background decor. High-end pediatric photography style with shallow depth of field." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmLJ9rrAueVj3_S5C1tpnU64Wn3cU_lcbf1UWKsghYAtVOTN_0ktUM431rTy4D5j-LQF39PnCMhdkCai-g44fJtryVP_YJZs2e2_V1Da6DliA01OI0phl2pPhmPH7aF_2sPgGYavgTlhAC9UNxQChHkDsCzGkrKOPFdaRf3AO967OFlme18rY_lySsKa2NUVcQ3JHoXxNkoKOo2Qe4Kov4EDMZ3-Hi2PPduWcVsqvXN6EgK0jUueOGlRc5Pi9zttOOLJnVZZNFH3KH"/>
                </div>
                <div className="p-10 md:w-1/2 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-primary-container text-on-primary-container font-label-bold rounded-full mb-4 w-fit">Autism Spectrum</span>
                  <h3 className="font-headline-lg text-headline-lg mb-4">Navigating the Spectrum</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">Supporting neurodiverse minds through sensory-friendly environments and strengths-based therapy that celebrates unique perspectives.</p>
                  <button className="flex items-center gap-2 font-label-bold text-secondary group/btn">
                    Learn about our approach
                    <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="md:col-span-4 group">
              <div className="bg-primary-container rounded-kiddicove p-10 kiddicove-card h-full flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-on-primary text-primary font-label-bold rounded-full mb-6 w-fit">ADHD</span>
                  <h3 className="font-headline-md text-headline-md mb-4 text-on-primary-container">Channeling Boundless Energy</h3>
                  <p className="font-body-md text-body-md text-on-primary-container/80">Transforming high energy into focused creativity through movement-based learning and executive function coaching.</p>
                </div>
                <div className="mt-8 rounded-2xl overflow-hidden aspect-video">
                  <img className="w-full h-full object-cover" data-alt="A joyful child mid-jump onto a soft sensory mat in a professional pediatric therapy studio. The room is filled with natural light, warm wooden textures, and elegant black minimal furniture. The mood is energetic yet controlled, reflecting the Kiddicove brand's balance of play and professionalism. High-quality lifestyle photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCL2qc1cc-CM08E4ZBPRpXWZIgDKuFICkcT2FBNb2iiMiVAx4L7XPaWVOwkZql6UnOKlsPXRzrFwQl0ZRxSuiS3dhpDg3wykJbmXHU1BrpNS0cxX-NQQXfbIIpbCn4euqQaqO2lhGtA__opEGWf6ltRbrMsxKuRwODY1z_pYQpUAzzQsflYvXAR4veOdUerKdzi_fZziNIcIt-jYgNqOaSFAK1hmY-EZdQD4f6yjsJljBP1z1yZF4yE1g-RxuHyuahTi4Y3Ro--RU1T"/>
                </div>
              </div>
            </div>
            <div className="md:col-span-4 group">
              <div className="bg-surface-container-high rounded-kiddicove p-8 kiddicove-card h-full">
                <div className="mb-6 rounded-2xl overflow-hidden aspect-square">
                  <img className="w-full h-full object-cover" data-alt="Close-up of a speech therapist and a young child interacting with colorful picture cards in a warm, inviting workspace. Soft-focus background shows a minimalist bookshelf. The lighting is soft and flattering, creating a serene, compassionate atmosphere. The color palette features warm whites, creams, and subtle orange accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-v2M3ee4L7NyQTNSsla-_JHT2shFWAJnJGwbl5h_lmI-p3Y2_DmxehKdulaBWYuDcW2FORQtEi6OU4TWUGpUpzejdametdiUYE-8sTfjgl9cdkkj1zo8rM1sXOke0hkZTlJeisoELKlQ-v3yBGLdVNbA664H9ASMmCHPgbQy8wEZcfS8KJG8KLZ-kjbUV1QVDA4YYvCQyJaj_sLNVTPrDoaPiuxcLMgjY16mdm7EYhPeeYIi6HKCktfv2e45avAXw7twUZ3lZOZmX"/>
                </div>
                <span className="inline-block px-3 py-1 bg-secondary-container/20 text-secondary font-label-bold rounded-full mb-4 w-fit">Speech Delay</span>
                <h3 className="font-headline-md text-headline-md mb-3">Finding Their Voice</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Gentle communication support that builds confidence and bridges the gap between thought and expression.</p>
              </div>
            </div>
            <div className="md:col-span-8 group">
              <div className="bg-surface-container rounded-kiddicove overflow-hidden kiddicove-card h-full flex flex-col-reverse md:flex-row">
                <div className="p-10 md:w-1/2 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-on-surface text-surface-bright font-label-bold rounded-full mb-4 w-fit">Learning Differences</span>
                  <h3 className="font-headline-lg text-headline-lg mb-4">Unlocking Potential</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">Specialized support for Dyslexia and other learning challenges using multisensory techniques that make literacy accessible and fun.</p>
                  <button className="flex items-center gap-2 font-label-bold text-secondary group/btn">
                    Explore educational paths
                    <span className="material-symbols-outlined transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
                  </button>
                </div>
                <div className="md:w-1/2 relative">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A child and educator leaning over a low wooden table, using tactile sand trays to draw letters. The environment is a modern Montessori-style classroom with large windows and a clean, organized layout. The shot is high-angle and artistic, highlighting the collaborative process and the professional Kiddicove branding style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnwOaSyk8xSJp0V17XV2cbLhss2IkUZD4e8y6d0STTIkPsEKPbuXn9c8nfyJ2ZPKdvHWlV2Y4qM6TtgsQZ9APKgS3Xkz-XUFUlFvLmrBTttA99Q888kW_PIsccKEVRu0Bnoz1z4kGF_57hyLiptRZMFeO8gDkJS6nIIjVQt9UQhRVV7YBqrituZH9FsnkzygF3L83b1A8iRh_xAPV-c9KlLJEE3_bHAJN_jHyIPdAV7KDXTjIaMK0X4jnkoXr_w0Hp4ZGM8JxdnnCe"/>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 group">
              <div className="bg-white border border-black/5 rounded-kiddicove overflow-hidden kiddicove-card h-full">
                <div className="h-64 relative">
                  <img className="w-full h-full object-cover" data-alt="A portrait of a smiling child with Down Syndrome being hugged by a therapist in a sun-drenched, high-end therapeutic play space. The background features the signature winding path motif as a subtle wall mural. Warm, authentic, and professionally lit photography that captures a moment of pure connection and joy." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDb-HtSMwMBsdXaD2Xd7djiYYsEgHcEzuAo4mxSWQIzTaXTCIio29b60EXfd-t5Q3uGC0m_PkGp-Dz7a2JtCMPnpk7TwO032Y1LAB6l-k8tUun0jFqcAGug7Ve9TRlq2Ie4-TDclrVG8gw1Lz3q1CgUhUgDN9FdgIJXNgbCq1zN2N7L0_yO5AOWCah0YpmWBYfijxOferEqhqfHqNNhTdWCeNdPQsPvJ0dAVE8Jl4zwMF44tOfRMjm2bMpI3owHSanOpzJVFB-yCg8l"/>
                </div>
                <div className="p-10">
                  <span className="inline-block px-3 py-1 bg-primary-container text-on-primary-container font-label-bold rounded-full mb-4 w-fit">Down Syndrome</span>
                  <h3 className="font-headline-md text-headline-md mb-3">Holistic Milestones</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Comprehensive care plans focusing on motor skills, cognitive development, and social integration in a supportive community.</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 group">
              <div className="bg-on-surface text-surface-bright rounded-kiddicove p-10 kiddicove-card h-full relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-secondary-container/20 blur-3xl rounded-full"></div>
                <div className="relative z-10 h-full flex flex-col">
                  <span className="inline-block px-3 py-1 bg-surface-bright/10 text-surface-bright font-label-bold rounded-full mb-6 w-fit">Sensory Processing</span>
                  <h3 className="font-headline-md text-headline-md mb-4">Harmony of Senses</h3>
                  <p className="font-body-lg text-body-lg mb-8 opacity-80">Helping children regulate and respond to the world around them through expert occupational therapy in state-of-the-art sensory gyms.</p>
                  <div className="mt-auto grid grid-cols-3 gap-4">
                    <div className="aspect-square bg-surface-bright/5 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-4xl text-primary-container">light_mode</span>
                    </div>
                    <div className="aspect-square bg-surface-bright/5 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-4xl text-secondary-container">graphic_eq</span>
                    </div>
                    <div className="aspect-square bg-surface-bright/5 rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-4xl text-tertiary-fixed">touch_app</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-12 group">
              <div className="bg-surface-container rounded-kiddicove p-12 kiddicove-card flex flex-col md:flex-row items-center gap-12 border-2 border-dashed border-black/10">
                <div className="md:w-1/3">
                  <h3 className="font-headline-lg text-headline-lg mb-4">Developmental Milestones</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">Catching delays early and providing the specific interventions needed to help every child reach their full potential on their own timeline.</p>
                  <button className="px-8 py-3 bg-on-surface text-surface-bright font-label-bold rounded-full transition-transform hover:scale-105 active:scale-95">Get a specialized assessment</button>
                </div>
                <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                  <div className="bg-white p-6 rounded-2xl">
                    <span className="material-symbols-outlined text-secondary text-3xl mb-4">trending_up</span>
                    <h4 className="font-label-bold text-label-bold mb-2">Early Intervention</h4>
                    <p className="font-caption text-caption text-on-surface-variant">The first three years are critical for long-term developmental outcomes.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl">
                    <span className="material-symbols-outlined text-secondary text-3xl mb-4">family_restroom</span>
                    <h4 className="font-label-bold text-label-bold mb-2">Parental Guidance</h4>
                    <p className="font-caption text-caption text-on-surface-variant">Empowering families with the tools to support growth in the home environment.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-section-gap bg-primary-container overflow-hidden relative">
          <div className="px-margin-desktop max-w-container-max mx-auto text-center relative z-10">
            <h2 className="font-display-lg text-headline-lg md:text-display-lg mb-8">Guided by "The Path"</h2>
            <p className="font-body-lg text-body-lg max-w-2xl mx-auto mb-16 text-on-primary-container">Our signature methodology isn't a straight line—it's a winding journey of discovery, resilience, and joy.</p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-on-surface text-surface-bright flex items-center justify-center font-headline-md mb-4 shadow-lg">1</div>
                <p className="font-label-bold">Observation</p>
              </div>
              <div className="hidden md:block w-32 h-1 border-t-4 border-dashed border-on-surface opacity-30"></div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-on-surface text-surface-bright flex items-center justify-center font-headline-md mb-4 shadow-lg">2</div>
                <p className="font-label-bold">Integration</p>
              </div>
              <div className="hidden md:block w-32 h-1 border-t-4 border-dashed border-on-surface opacity-30"></div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-on-surface text-surface-bright flex items-center justify-center font-headline-md mb-4 shadow-lg">3</div>
                <p className="font-label-bold">Celebration</p>
              </div>
            </div>
          </div>
          <svg className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10" fill="none" viewBox="0 0 1000 500">
            <path className="path-connector" d="M-100 250C100 100 400 400 600 200C800 0 1100 300 1100 300" stroke="black" strokeLinecap="round" strokeWidth="20"></path>
          </svg>
        </section>
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto text-center">
          <div className="bg-surface-container rounded-[48px] p-16 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="font-headline-lg text-headline-lg mb-6">Ready to find your child's path?</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl mx-auto">
                Schedule a warm, compassionate assessment with our specialists today. No labels, just understanding.
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-premium px-10 py-4 bg-secondary-container text-on-secondary-container font-headline-md rounded-full inline-block text-center shadow-lg shadow-secondary/15">Book Now</Link>
                <Link to="/contact" className="btn-premium px-10 py-4 border-2 border-on-surface text-on-surface font-headline-md rounded-full inline-block text-center hover:bg-on-surface hover:text-surface-bright">Talk to a Specialist</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
