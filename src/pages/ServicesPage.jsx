import { Link } from "react-router-dom"

export default function ServicesPage() {
  return (
    <>
      <div className="bg-background text-on-surface font-body-md overflow-x-hidden">


        <main className="pt-32">
          {/* Hero Section */}
          <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-gap text-center md:text-left">
            <div className="grid md:grid-cols-2 gap-gutter items-center">
              <div>
                <span className="inline-block bg-primary-container text-on-primary-container px-4 py-1 rounded-full text-label-bold font-label-bold mb-6">Our Care Specialties</span>
                <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg mb-6 leading-tight">Expert support for every little <span className="text-secondary italic underline decoration-primary-container">milestone</span>.</h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-10">
                  At Kiddicove, we blend evidence-based clinical expertise with the warmth of a nurturing environment. Our multidisciplinary team is dedicated to unlocking your child's unique potential through specialized, play-led therapy.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-full font-label-bold text-label-bold flex items-center justify-center gap-2 hover:scale-105 transition-all" href="#services-list">
                    Explore Services
                    <span className="material-symbols-outlined">arrow_downward</span>
                  </a>
                  <button className="border-2 border-on-surface px-8 py-4 rounded-full font-label-bold text-label-bold hover:bg-on-surface hover:text-surface transition-all">
                    Free Consultation
                  </button>
                </div>
              </div>
              <div className="relative hidden md:block">
                <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                <div className="rounded-[48px] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700 bg-surface-container shadow-2xl"><img className="w-full h-[600px] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRDijwNbi-lu3YmZICAHOS_hTGXPfcKBN3wFGzKUDtcda_JGb2dW4WmPZdUz8Hc1qV14BaYDJvFYFLNa9eREnjE9pEsAeAwzeglWzPrnG0WoSCdtr_cZkW9y0tqo919RSL-N6b1l2NXusecpvFSYlTF1wRtREgwSdhadJ3KvjYMxUPzYKmGW70eFA3iKMDRINkQji8CDyXJbF_LnuXGjFyYAzK4ea7YPvBrEWWGpU2Ol5kNwkHUoBN5GXgLg-hNoRCwyCdyqe8P5tA" alt="A friendly therapist and a young child engaged in a playful, developmental activity in a bright, modern, Montessori-inspired room." /></div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="relative pb-section-gap" id="services-list">
            {/* Winding Path Background */}
            <div className="absolute inset-0 pointer-events-none z-0 opacity-20 overflow-hidden">
              <svg className="w-full" fill="none" viewBox="0 0 1000 3000">
                <path className="path-connector" d="M500 0 C 800 300, 200 600, 500 900 C 800 1200, 200 1500, 500 1800 C 800 2100, 200 2400, 500 2700" stroke="#1b1c19" strokeWidth="4"></path>
              </svg>
            </div>
            <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-container-max mx-auto space-y-32">
              {/* Service Detail: Speech Therapy */}
              <div className="reveal-on-scroll grid md:grid-cols-2 gap-16 items-center active">
                <div className="order-2 md:order-1 rounded-[32px] overflow-hidden bg-surface-container h-[500px]">
                  <img className="w-full h-full object-cover" data-alt="A professional, high-end close-up of a child engaging in a speech therapy session using colorful phonetic cards. The lighting is soft and bright, highlighting the child's expression of concentration and joy. The setting is a clean, modern clinic with a Primary Yellow and Warm White color scheme, emphasizing professional pediatric care without typical childish clutter." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnBKFqm8O3PFgoGdhAxjD7uENCTVYIDQyYhxVv_0Vd5M0GtpTQj6xOyetLPz3qwS2jMbnVGcpSlOB23yvlpc2AWTrPHk6gebceMLgpJz4xKWfuPFGF4VeQOOGJCyWxLgjCmim51ka0M4lB4FSin5VQ-Y187ccP2kdfYXROkgP9woci86p18cA87h9Wekb0yqcvOPFykIEpWXmW-LQnLWNAwrlv4YySgUm87FGESBXdX-0QQ3EJUNDCN3gI_cSEtUTPhcLXcsGL1EIl" />
                </div>
                <div className="order-1 md:order-2">
                  <span className="text-secondary font-label-bold text-label-bold tracking-widest uppercase mb-4 block">Communication</span>
                  <h2 className="font-headline-lg text-headline-md md:text-headline-lg mb-6">Speech &amp; Language Therapy</h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                    Empowering children to find their voice and connect with the world through confident communication and social interaction.
                  </p>
                  <div className="space-y-6 mb-10">
                    <div>
                      <h4 className="font-label-bold text-label-bold text-on-surface mb-2">Who It's For</h4>
                      <p className="text-on-surface-variant">Children with articulation delays, stuttering, social communication challenges, or late-talking milestones.</p>
                    </div>
                    <div>
                      <h4 className="font-label-bold text-label-bold text-on-surface mb-2">Sample Activities</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="bg-primary-container px-3 py-1 rounded-full text-caption font-label-bold">Interactive Storytelling</span>
                        <span className="bg-primary-container px-3 py-1 rounded-full text-caption font-label-bold">Phonological Awareness Games</span>
                        <span className="bg-primary-container px-3 py-1 rounded-full text-caption font-label-bold">Mouth Muscle Exercises</span>
                      </div>
                    </div>
                  </div>
                  <button className="bg-on-surface text-surface px-8 py-4 rounded-full font-label-bold text-label-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
                    Book Assessment
                    <span className="material-symbols-outlined">calendar_today</span>
                  </button>
                </div>
              </div>

              {/* Service Detail: Occupational Therapy */}
              <div className="reveal-on-scroll grid md:grid-cols-2 gap-16 items-center active">
                <div className="order-1">
                  <span className="text-secondary font-label-bold text-label-bold tracking-widest uppercase mb-4 block">Daily Life &amp; Movement</span>
                  <h2 className="font-headline-lg text-headline-md md:text-headline-lg mb-6">Occupational Therapy</h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                    Supporting kids in mastering the "occupations" of childhood: play, self-care, and learning through sensory and motor skill development.
                  </p>
                  <div className="space-y-6 mb-10">
                    <div>
                      <h4 className="font-label-bold text-label-bold text-on-surface mb-2">Benefits</h4>
                      <ul className="list-disc list-inside text-on-surface-variant space-y-1">
                        <li>Improved fine motor skills (writing, tying laces)</li>
                        <li>Enhanced sensory regulation</li>
                        <li>Increased independence in daily routines</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-label-bold text-label-bold text-on-surface mb-2">Activities</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="bg-secondary-fixed px-3 py-1 rounded-full text-caption font-label-bold">Sensory Integration Circuits</span>
                        <span className="bg-secondary-fixed px-3 py-1 rounded-full text-caption font-label-bold">Adaptive Play</span>
                        <span className="bg-secondary-fixed px-3 py-1 rounded-full text-caption font-label-bold">Grip Training</span>
                      </div>
                    </div>
                  </div>
                  <button className="bg-on-surface text-surface px-8 py-4 rounded-full font-label-bold text-label-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
                    Book Assessment
                    <span className="material-symbols-outlined">calendar_today</span>
                  </button>
                </div>
                <div className="order-2 rounded-[32px] overflow-hidden bg-surface-container h-[500px]">
                  <img className="w-full h-full object-cover" data-alt="A brightly lit wide-angle shot of a pediatric occupational therapy room. The room features high-end natural wood climbing structures, sensory swings, and a minimalist obstacle course. A child is shown balancing on a low wooden beam, laughing. The design is elegant and Apple-inspired, using a warm white palette with soft orange accents to evoke joy and activity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9eGjsrL_3n9DH8mHYGSwBxSsYyaMe_r3vH-vSUKt9QEjnoFaJtoOOkl0p7ybnfpdO_mvBIwXxTOkKmxVC_jegkonXd5BcwraflWd3Y7dV_QIG83XbNo2Yab70Pp9X1rcq6OJmExzE3Iqy_W1bjnjwRasJTzcSnPd_Qfc7kEjd75ds0x2GmZChk4y7swqIvjBxO6f3l46xE_JfYcmw_SIqh-3zcuH7BDSbrRiLwvK9N7Uk1J53lyS7J-zeAs8zs4YoezWMQlxaxzk-" />
                </div>
              </div>

              {/* Service Detail: ABA Therapy */}
              <div className="reveal-on-scroll grid md:grid-cols-2 gap-16 items-center active">
                <div className="order-2 md:order-1 rounded-[32px] overflow-hidden bg-surface-container h-[500px]">
                  <img className="w-full h-full object-cover" data-alt="A serene and focused environment showcasing Applied Behavior Analysis (ABA) therapy. A professional therapist is using a tablet to track progress while interacting with a young child through a structured play activity. The lighting is soft and high-key, highlighting the clean lines of the furniture and the warm, welcoming atmosphere of the Montessori-inspired clinic room." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW-VwRStglUPb7rpCcimR-tyU6DLuYxGvMH89cnO7YHWNkgyzLm8K9ewOtScYvuIsHD3dap0emcLB06q8GcLAN0ujP1LrTVfPpl3aCE664aXhI8OcXzOAttBuRZwq_PU9DnMtsLHBSfXfZ9QS6Luj7sH_PE1ZEHaNxf_SSm2szppQ0kebXM6v2CMYNQEryHxqjbTAlzDQANhXZJ8Mk-DQQ3u868RSuaDrx-tpVWukc851Fh7fMlkXZLMJHkjc-DmPTh30DdE_DgfyB" />
                </div>
                <div className="order-1 md:order-2">
                  <span className="text-secondary font-label-bold text-label-bold tracking-widest uppercase mb-4 block">Behavioral Growth</span>
                  <h2 className="font-headline-lg text-headline-md md:text-headline-lg mb-6">ABA Therapy</h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                    A science-based approach to understanding behavior, focusing on positive reinforcement to build social, learning, and self-help skills.
                  </p>
                  <div className="space-y-6 mb-10">
                    <div>
                      <h4 className="font-label-bold text-label-bold text-on-surface mb-2">Our Approach</h4>
                      <p className="text-on-surface-variant">We prioritize ethical, compassionate ABA that honors every child's autonomy while fostering meaningful progress in their natural environment.</p>
                    </div>
                    <div>
                      <h4 className="font-label-bold text-label-bold text-on-surface mb-2">Key Areas</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="bg-primary-container px-3 py-1 rounded-full text-caption font-label-bold">Functional Communication</span>
                        <span className="bg-primary-container px-3 py-1 rounded-full text-caption font-label-bold">Social Integration</span>
                        <span className="bg-primary-container px-3 py-1 rounded-full text-caption font-label-bold">Skill Acquisition</span>
                      </div>
                    </div>
                  </div>
                  <button className="bg-on-surface text-surface px-8 py-4 rounded-full font-label-bold text-label-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
                    Book Assessment
                    <span className="material-symbols-outlined">calendar_today</span>
                  </button>
                </div>
              </div>

              {/* Service Detail: Counseling */}
              <div className="reveal-on-scroll grid md:grid-cols-2 gap-16 items-center active">
                <div className="order-1">
                  <span className="text-secondary font-label-bold text-label-bold tracking-widest uppercase mb-4 block">Emotional Wellness</span>
                  <h2 className="font-headline-lg text-headline-md md:text-headline-lg mb-6">Family &amp; Child Counseling</h2>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                    Nurturing emotional resilience and mental health for children and their support systems in a safe, compassionate space.
                  </p>
                  <div className="space-y-6 mb-10">
                    <div>
                      <h4 className="font-label-bold text-label-bold text-on-surface mb-2">Who It's For</h4>
                      <p className="text-on-surface-variant">Families navigating neurodiversity, anxiety, behavioral challenges, or developmental transitions.</p>
                    </div>
                    <div>
                      <h4 className="font-label-bold text-label-bold text-on-surface mb-2">Support Modes</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="bg-secondary-fixed px-3 py-1 rounded-full text-caption font-label-bold">Play Therapy</span>
                        <span className="bg-secondary-fixed px-3 py-1 rounded-full text-caption font-label-bold">Parent Coaching</span>
                        <span className="bg-secondary-fixed px-3 py-1 rounded-full text-caption font-label-bold">Group Sessions</span>
                      </div>
                    </div>
                  </div>
                  <button className="bg-on-surface text-surface px-8 py-4 rounded-full font-label-bold text-label-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
                    Book Assessment
                    <span className="material-symbols-outlined">calendar_today</span>
                  </button>
                </div>
                <div className="order-2 rounded-[32px] overflow-hidden bg-surface-container h-[500px]">
                  <img className="w-full h-full object-cover" data-alt="A cozy, inviting counseling room designed for children. Soft floor cushions, a small round wooden table, and shelves with therapeutic play toys are visible. The atmosphere is calm and serene, with high-key lighting through sheer curtains. The aesthetic is sophisticated yet comforting, avoiding harsh bright colors in favor of a warm, natural pediatric environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn6ybl3nricfPZuLvRDx-J6zCXPDW0oNlks517YF1RpNi5CTVy5m3M2L6WtASInnkk2r3aQTotHe270TTyM9JjXOuF7tGnUvOusyvPuMhXigzLqng_pDtDwl2pO0-_VVMN0Ebgk1SQsz1OAmIy3PHr7Kqot-O5VzEL7exIPL7UsAcLJOZiSuLd4u8JcBgV9TjqcnhXr1bmDMgvBkTy3ywIP0Poy8Sz8yASKAkxa7Vt0zxi6cZP3lPRLjxDBFmtsOpuHAwXpUoSbOqg" />
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="bg-surface-container py-section-gap px-margin-mobile md:px-margin-desktop">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="font-headline-lg text-headline-md md:text-headline-lg mb-4">Common Questions</h2>
                <p className="text-on-surface-variant">Everything you need to know about starting your journey with Kiddicove.</p>
              </div>
              <div className="space-y-4">
                <details className="group bg-surface rounded-3xl p-6 transition-all duration-300 open:shadow-lg">
                  <summary className="flex justify-between items-center cursor-pointer list-none font-label-bold text-label-bold text-lg">
                    How do I know which service my child needs?
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="pt-4 text-on-surface-variant font-body-md">
                    We recommend starting with a Comprehensive Developmental Assessment. Our multi-disciplinary team will evaluate your child's strengths and challenges to create a tailored therapy plan that may combine several of our services.
                  </div>
                </details>
                <details className="group bg-surface rounded-3xl p-6 transition-all duration-300 open:shadow-lg">
                  <summary className="flex justify-between items-center cursor-pointer list-none font-label-bold text-label-bold text-lg">
                    Do you accept insurance?
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="pt-4 text-on-surface-variant font-body-md">
                    Yes, we work with most major insurance providers. Our administrative team will help you verify your coverage and handle the billing process so you can focus on your child's care.
                  </div>
                </details>
                <details className="group bg-surface rounded-3xl p-6 transition-all duration-300 open:shadow-lg">
                  <summary className="flex justify-between items-center cursor-pointer list-none font-label-bold text-label-bold text-lg">
                    How long are the therapy sessions?
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="pt-4 text-on-surface-variant font-body-md">
                    Typical sessions range from 45 to 60 minutes. However, ABA sessions may be longer depending on the child's specific plan. We ensure the timing matches your child's stamina and clinical goals.
                  </div>
                </details>
                <details className="group bg-surface rounded-3xl p-6 transition-all duration-300 open:shadow-lg">
                  <summary className="flex justify-between items-center cursor-pointer list-none font-label-bold text-label-bold text-lg">
                    Can parents observe the sessions?
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                  </summary>
                  <div className="pt-4 text-on-surface-variant font-body-md">
                    Absolutely. Family involvement is key to success. We offer observation windows, co-participation sessions, and detailed post-session debriefs to ensure you're equipped to support progress at home.
                  </div>
                </details>
              </div>
              <div className="mt-16 text-center">
                <p className="font-body-md text-on-surface-variant mb-6">Still have questions? We're here to help.</p>
                <a className="text-secondary font-label-bold text-label-bold flex items-center justify-center gap-2 hover:underline" href="mailto:hello@kiddicove.com">
                  Contact Support Team
                  <span className="material-symbols-outlined">mail</span>
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
