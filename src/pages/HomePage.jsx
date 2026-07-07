import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-section-gap px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
          <div className="z-10">
            <h1 className="font-display-lg text-display-lg mb-6 leading-tight">Every Small Step Becomes a <span className="text-secondary text-gradient">Big Milestone.</span></h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-10">Helping children discover confidence through professional, playful therapy. Our Montessori-inspired environment nurtures natural development with evidence-based programs.</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-premium bg-secondary text-on-secondary px-8 py-4 rounded-full font-label-bold text-label-bold inline-block shadow-lg shadow-secondary/20">Book Assessment</Link>
              <Link to="/services" className="btn-premium border-2 border-on-surface text-on-surface px-8 py-4 rounded-full font-label-bold text-label-bold inline-block hover:bg-on-surface hover:text-surface">Explore Services</Link>
            </div>
          </div>
          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute w-[80%] aspect-square bg-primary-container rounded-full -z-10 animate-pulse opacity-40 blur-3xl"></div>
            <div className="relative w-[85%] aspect-[4/5] rounded-[40px] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-700 shadow-2xl">
              <img className="w-full h-full object-cover" alt="A young child and a friendly therapist are joyfully playing with modern, Montessori-style wooden building blocks on a clean, light-filled floor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcrxtmOOsXMsFpQTmu4BvEy5jG99ZzzwQXBeCn5cRQHnZqOzxALfs45y14foMRf_uK5eeUMGNC1HLKnyXDGHepbagrQ9_3ieb7kbEd-2TUOomqBwyYJkA26osX_LsSI1vgs36Wqs7SH0x_hKqUj8XHc01wnzy9zgFJTKN6Q3BzZgBfQ-f00fC1kpFJMIsC799SMKiC8wtifO9NZwswX9995u5JuuQNg17oT0TlcMTupX8Z_z3VG4yaZwv06laiHSV1A2GDz9qjB4al" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-surface-container-low py-16 px-margin-desktop overflow-hidden">
        <div className="max-w-container-max mx-auto flex flex-wrap justify-center gap-gutter">
          <div className="bg-surface p-6 rounded-card shadow-sm flex items-center gap-4 min-w-[260px] flex-1 hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-secondary text-3xl">psychology</span>
            <span className="font-label-bold text-label-bold">Experienced Therapists</span>
          </div>
          <div className="bg-surface p-6 rounded-card shadow-sm flex items-center gap-4 min-w-[260px] flex-1 hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-secondary text-3xl">favorite</span>
            <span className="font-label-bold text-label-bold">Personalized Care</span>
          </div>
          <div className="bg-surface p-6 rounded-card shadow-sm flex items-center gap-4 min-w-[260px] flex-1 hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-secondary text-3xl">verified</span>
            <span className="font-label-bold text-label-bold">Evidence-Based Programs</span>
          </div>
          <div className="bg-surface p-6 rounded-card shadow-sm flex items-center gap-4 min-w-[260px] flex-1 hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-secondary text-3xl">groups</span>
            <span className="font-label-bold text-label-bold">Family Partnership</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-16">
          <h2 className="font-headline-lg text-headline-lg mb-4">Therapy Tailored to Your Child</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">Specialized support designed to meet unique developmental needs through play-based interventions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter items-start">
          {/* Speech Therapy */}
          <div className="bg-primary-container p-8 rounded-card h-[500px] flex flex-col justify-between group cursor-pointer hover:-translate-y-2 transition-all duration-500">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="material-symbols-outlined text-4xl">record_voice_over</span>
                <span className="material-symbols-outlined text-2xl opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Speech Therapy</h3>
              <p className="font-body-md text-body-md">Building communication skills, language comprehension, and articulation through interactive play.</p>
            </div>
            <div className="h-48 w-full rounded-2xl overflow-hidden mt-6">
              <img className="w-full h-full object-cover" data-alt="A professional close-up shot of a therapist and a young child practicing speech sounds using a mirror in a modern pediatric clinic. The environment is minimalist and clean with primary yellow accents. Soft, high-key lighting creates a positive and encouraging mood. Professional photography style, clean composition, high contrast." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCADBm_daKoFgumiFWct1VSvMxc3gdin5b0NoQRtuYVupstv53W-_qR_BsU15PGJoU0HZjTbIzitRF5rHS87VascYkcCgNJLBlMniAq0ZlrhC8_-1iU2lhEb0JzoL1ZGNg7z4dlol4xBj0GARsNUzJIG5X7JOIBLXOQSqToCVi8K8ZjZh8oDuGei5zhZV20Ht9PPy9f0nA-ryaWVQJf-7KJipcY71r2BEiBq7N1132Fmfi3qMEhBVxZaHWPwkWgM_lXvWEvjOXAICCb" />
            </div>
          </div>
          {/* Occupational Therapy */}
          <div className="bg-surface-container-high p-8 rounded-card h-[450px] lg:mt-12 flex flex-col justify-between group cursor-pointer hover:-translate-y-2 transition-all duration-500">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="material-symbols-outlined text-4xl">draw</span>
                <span className="material-symbols-outlined text-2xl opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Occupational Therapy</h3>
              <p className="font-body-md text-body-md">Enhancing fine motor skills, sensory processing, and daily independence skills.</p>
            </div>
            <div className="h-40 w-full rounded-2xl overflow-hidden mt-6">
              <img className="w-full h-full object-cover" data-alt="A young child focused on a fine motor task using colorful beads and strings in a bright, modern occupational therapy studio. The aesthetic is clean and organized, following Montessori design principles with light wood textures and pristine white walls. Bright natural light, crisp focus, editorial style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxP0FLdRpbTbBUv_8VkQ6h69NrDv3o8Wu1xUvI2fj894vufxfTYOJ3RiLCcyqNmPP7Bo-G0P1Bz4BFQThfxrRboPuGuo39Jfo5DWucONgymMFI_O_2NsALcINMi-ZWfXYviE05RWrsDIAPu0U7DJVmZFHdQkZ5OaUcAE_XazixkpLDQQ8jFuRBzZnWylnu_Iww3LA3bWK9ZyCpWPSSRno7TlsLCC4mSV0wh7Z90f8k10J-2CEc3DbqcTu_7BxSFgNHH4Aix525jW6a" />
            </div>
          </div>
          {/* ABA */}
          <div className="bg-surface-container-low p-8 rounded-card h-[520px] flex flex-col justify-between group cursor-pointer hover:-translate-y-2 transition-all duration-500 border border-on-surface/5">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="material-symbols-outlined text-4xl">extension</span>
                <span className="material-symbols-outlined text-2xl opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">ABA Therapy</h3>
              <p className="font-body-md text-body-md">Applied Behavior Analysis to foster positive social interactions and learning behaviors.</p>
            </div>
            <div className="h-56 w-full rounded-2xl overflow-hidden mt-6">
              <img className="w-full h-full object-cover" data-alt="A therapist and child working together with puzzle pieces on a circular table in a minimalist setting. The room is filled with soft daylight, emphasizing a serene and focused learning environment. Modern pediatric UI design aesthetic, warm and professional atmosphere." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnR7GTKdHpuVtzy_5N3XS8DUkkz7mbfeEG8fOlpjTZE7I2XuermxHr0CswAPAcUDgqfB8rKbG6IneW7VAcpatq1vwhwfyjUfEphgBtTiXF17KDpbstdC80h0XEdskhpbhEwuCYDQcUU0VCLk8eyAchx94I4tsoqOSMtKgcyRrdJCWHY_NzGrpqtFYlBO_eCYtUfOZT8trLOj8GQRSbwPolzkPIt3RoG9Lxs6_xhkA81A14j5GNYudA6HIh2Yyr26m6P4SSPYhbWv_t" />
            </div>
          </div>
          {/* Special Ed */}
          <div className="bg-surface-container-highest p-8 rounded-card h-[480px] flex flex-col justify-between group cursor-pointer hover:-translate-y-2 transition-all duration-500">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="material-symbols-outlined text-4xl">school</span>
                <span className="material-symbols-outlined text-2xl opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Special Education</h3>
              <p className="font-body-md text-body-md">Customized learning strategies to help every child reach their full academic potential.</p>
            </div>
          </div>
          {/* Counselling */}
          <div className="bg-primary-container p-8 rounded-card h-[440px] lg:-mt-8 flex flex-col justify-between group cursor-pointer hover:-translate-y-2 transition-all duration-500">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="material-symbols-outlined text-4xl">sentiment_satisfied</span>
                <span className="material-symbols-outlined text-2xl opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Counselling</h3>
              <p className="font-body-md text-body-md">Supportive emotional guidance for children and families navigating growth challenges.</p>
            </div>
          </div>
          {/* Early Intervention */}
          <div className="bg-surface-container p-8 rounded-card h-[500px] flex flex-col justify-between group cursor-pointer hover:-translate-y-2 transition-all duration-500">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="material-symbols-outlined text-4xl">child_care</span>
                <span className="material-symbols-outlined text-2xl opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-4">Early Intervention</h3>
              <p className="font-body-md text-body-md">Proactive support during the most critical years of brain development.</p>
            </div>
            <div className="h-48 w-full rounded-2xl overflow-hidden mt-6">
              <img className="w-full h-full object-cover" data-alt="A toddler crawling through a soft-play tunnel in a bright, modern pediatric facility. The environment is safe, clean, and beautifully lit with high-key natural lighting. Playful yet sophisticated geometry in the background, professional child-focused photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNB7hDIxp7iDj5YngsTKokQ3BmDwlqNtZdpxHzLi2YZdItC3nNGKDDFO1oDZ7oOMYn1KVE_3n3dvGcZtXBQMMFvXzmYc02Ug1i22-tOCGfOMA1PW2xtG8rQx3VGm5KVxhv523CTyOJ3RdhZgsP1YmjfCOGegxu1cAtyx_brZhFuNx0kMxS3JN_CHUDKYG25lISraxbsIoKWV6M8bLzpnq4GxX73UaAmpXe-6ODtrI6vHnwQqKTzA1YKESKb4Irgls9uxNVVFeiwVDf" />
            </div>
          </div>
        </div>
      </section>

      {/* Development Journey (The Path) */}
      <section className="py-section-gap relative overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-desktop mb-24">
          <h2 className="font-headline-lg text-headline-lg text-center mb-4">The Path of Progress</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant text-center max-w-2xl mx-auto">Visualizing the transformative journey every child takes at Kiddicove.</p>
        </div>
        <div className="relative w-full max-w-5xl mx-auto px-margin-desktop py-24">
          {/* Background SVG Path */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" fill="none" viewBox="0 0 800 1200" xmlns="http://www.w3.org/2000/svg">
            <path className="path-dash" d="M400 0C400 100 100 200 100 400C100 600 700 700 700 900C700 1100 400 1150 400 1200" stroke="#1b1c19" strokeLinecap="round" strokeWidth="4"></path>
          </svg>
          {/* Milestones */}
          <div className="relative z-10 flex flex-col gap-64">
            {/* Milestone 1 */}
            <div className="flex flex-col md:flex-row items-center gap-12 self-start ml-0 md:ml-12 reveal-on-scroll active">
              <div className="w-48 h-48 rounded-full border-4 border-primary-container overflow-hidden shrink-0">
                <img className="w-full h-full object-cover" alt="A young child and a friendly therapist are joyfully playing with modern, Montessori-style wooden building blocks on a clean, light-filled floor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcrxtmOOsXMsFpQTmu4BvEy5jG99ZzzwQXBeCn5cRQHnZqOzxALfs45y14foMRf_uK5eeUMGNC1HLKnyXDGHepbagrQ9_3ieb7kbEd-2TUOomqBwyYJkA26osX_LsSI1vgs36Wqs7SH0x_hKqUj8XHc01wnzy9zgFJTKN6Q3BzZgBfQ-f00fC1kpFJMIsC799SMKiC8wtifO9NZwswX9995u5JuuQNg17oT0TlcMTupX8Z_z3VG4yaZwv06laiHSV1A2GDz9qjB4al" />
              </div>
              <div>
                <span className="font-label-bold text-label-bold text-secondary uppercase tracking-widest block mb-2">Milestone 01</span>
                <h3 className="font-headline-md text-headline-md">First Step</h3>
                <p className="font-body-md text-body-md max-w-xs text-on-surface-variant">Finding the physical confidence to explore the world.</p>
              </div>
            </div>
            {/* Milestone 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12 self-end mr-0 md:mr-12 reveal-on-scroll active">
              <div className="w-48 h-48 rounded-full border-4 border-primary-container overflow-hidden shrink-0">
                <img className="w-full h-full object-cover" alt="A young child and a friendly therapist are joyfully playing with modern, Montessori-style wooden building blocks on a clean, light-filled floor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcrxtmOOsXMsFpQTmu4BvEy5jG99ZzzwQXBeCn5cRQHnZqOzxALfs45y14foMRf_uK5eeUMGNC1HLKnyXDGHepbagrQ9_3ieb7kbEd-2TUOomqBwyYJkA26osX_LsSI1vgs36Wqs7SH0x_hKqUj8XHc01wnzy9zgFJTKN6Q3BzZgBfQ-f00fC1kpFJMIsC799SMKiC8wtifO9NZwswX9995u5JuuQNg17oT0TlcMTupX8Z_z3VG4yaZwv06laiHSV1A2GDz9qjB4al" />
              </div>
              <div className="text-right">
                <span className="font-label-bold text-label-bold text-secondary uppercase tracking-widest block mb-2">Milestone 02</span>
                <h3 className="font-headline-md text-headline-md">First Words</h3>
                <p className="font-body-md text-body-md max-w-xs text-on-surface-variant ml-auto">Breaking through barriers to express needs and joy.</p>
              </div>
            </div>
            {/* Milestone 3 */}
            <div className="flex flex-col md:flex-row items-center gap-12 self-center reveal-on-scroll active">
              <div className="w-48 h-48 rounded-full border-4 border-primary-container overflow-hidden shrink-0">
                <img className="w-full h-full object-cover" alt="A young child and a friendly therapist are joyfully playing with modern, Montessori-style wooden building blocks on a clean, light-filled floor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcrxtmOOsXMsFpQTmu4BvEy5jG99ZzzwQXBeCn5cRQHnZqOzxALfs45y14foMRf_uK5eeUMGNC1HLKnyXDGHepbagrQ9_3ieb7kbEd-2TUOomqBwyYJkA26osX_LsSI1vgs36Wqs7SH0x_hKqUj8XHc01wnzy9zgFJTKN6Q3BzZgBfQ-f00fC1kpFJMIsC799SMKiC8wtifO9NZwswX9995u5JuuQNg17oT0TlcMTupX8Z_z3VG4yaZwv06laiHSV1A2GDz9qjB4al" />
              </div>
              <div>
                <span className="font-label-bold text-label-bold text-secondary uppercase tracking-widest block mb-2">Milestone 03</span>
                <h3 className="font-headline-md text-headline-md">Connection</h3>
                <p className="font-body-md text-body-md max-w-xs text-on-surface-variant">Building social bonds and emotional intelligence.</p>
              </div>
            </div>
            {/* Milestone 4 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12 self-start ml-0 md:ml-32 reveal-on-scroll active">
              <div className="w-48 h-48 rounded-full border-4 border-primary-container overflow-hidden shrink-0">
                <img className="w-full h-full object-cover" alt="A young child and a friendly therapist are joyfully playing with modern, Montessori-style wooden building blocks on a clean, light-filled floor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcrxtmOOsXMsFpQTmu4BvEy5jG99ZzzwQXBeCn5cRQHnZqOzxALfs45y14foMRf_uK5eeUMGNC1HLKnyXDGHepbagrQ9_3ieb7kbEd-2TUOomqBwyYJkA26osX_LsSI1vgs36Wqs7SH0x_hKqUj8XHc01wnzy9zgFJTKN6Q3BzZgBfQ-f00fC1kpFJMIsC799SMKiC8wtifO9NZwswX9995u5JuuQNg17oT0TlcMTupX8Z_z3VG4yaZwv06laiHSV1A2GDz9qjB4al" />
              </div>
              <div className="text-right md:text-left">
                <span className="font-label-bold text-label-bold text-secondary uppercase tracking-widest block mb-2">Milestone 04</span>
                <h3 className="font-headline-md text-headline-md">Independence</h3>
                <p className="font-body-md text-body-md max-w-xs text-on-surface-variant">The ultimate goal: thriving on their own unique terms.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Kiddicove (Sticky Scroll) */}
      <section className="bg-on-surface text-surface py-section-gap overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-24 items-start relative">
          <div className="lg:sticky lg:top-32">
            <h2 className="font-headline-lg text-headline-lg mb-8">Why Parents Choose Kiddicove</h2>
            <div className="rounded-card overflow-hidden h-[500px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000">
              <img className="w-full h-full object-cover" data-alt="An editorial style portrait of a diverse team of pediatric therapists standing together in a modern, architecturally significant medical center. They look professional, warm, and approachable. High-contrast, clean aesthetic with deep blacks and warm whites." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtgqLN99L2wA3780o34perSkog5RYHNC_oJhAbXnECGaOlYUq7yowdB3OJlYrcgIl-btbJwkcPR-UqkX7wBDoqSS9gZ0GKkgjflD7WLJXYakxeG_9YGKpsdhHMX-9pYktfqYSQH2e-GEo2mWWvJqvk0Tt8OqCGMK-h-q7hHoBlLwW7b3gzAkhh-8Rm3itB6WhcpSj24WkjiNGCvriGOp4cK966BLwNYkqjIwEiesm_JXOL8zg_V7SOf94tNOGfjxY4bE0frwctPJ8A" />
            </div>
          </div>
          <div className="space-y-32 py-12">
            <div className="reveal-on-scroll active">
              <span className="text-primary-container font-label-bold text-label-bold mb-4 block">01 / EXPERTISE</span>
              <h3 className="font-headline-md text-headline-md mb-4">Personalized Plans</h3>
              <p className="font-body-lg text-body-lg text-surface-variant opacity-80 leading-relaxed">Every child is unique. We don't believe in one-size-fits-all. Our therapists craft bespoke development paths that align with your child's specific personality and pace.</p>
            </div>
            <div className="reveal-on-scroll active">
              <span className="text-primary-container font-label-bold text-label-bold mb-4 block">02 / ENVIRONMENT</span>
              <h3 className="font-headline-md text-headline-md mb-4">Montessori-Inspired Spaces</h3>
              <p className="font-body-lg text-body-lg text-surface-variant opacity-80 leading-relaxed">Our clinics are designed as 'calm hubs'. Low sensory stimulation, natural materials, and intentional layouts create a space where focus and growth happen naturally.</p>
            </div>
            <div className="reveal-on-scroll active">
              <span className="text-primary-container font-label-bold text-label-bold mb-4 block">03 / RESULTS</span>
              <h3 className="font-headline-md text-headline-md mb-4">Evidence-Based Progress</h3>
              <p className="font-body-lg text-body-lg text-surface-variant opacity-80 leading-relaxed">We combine the latest clinical research with compassionate care, ensuring that every session contributes measurably to your child's long-term success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-section-gap px-margin-desktop bg-surface">
        <div className="max-w-container-max mx-auto">
          <h2 className="font-headline-lg text-headline-lg text-center mb-16">Stories of Growth</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            <div className="bg-surface-container-low p-8 rounded-card relative group hover:shadow-xl transition-all">
              <div className="absolute -top-6 left-8 bg-secondary text-on-secondary p-3 rounded-full">
                <span className="material-symbols-outlined">format_quote</span>
              </div>
              <p className="font-body-md text-body-md mb-8 pt-4 leading-relaxed">"The change in our son's communication in just six months at Kiddicove has been nothing short of miraculous. The team here really 'gets' kids."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest">
                  <img className="w-full h-full object-cover" data-alt="Headshot of a smiling, grateful parent in a bright, modern setting. Professional lighting, warm skin tones, friendly expression." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGlJPPgZoEceaNO8pbLl8BglisKFR5u19Q0fZSheZwaoL5UOkav5wYTMb5_WumbzqmhAJgr8mAm1cC8EhWFPssFf72-QrlTZ8GRn_Jkf1_J2fXT75Md3hAPsQYeXK9ti8C-xmbB3uS6bxghXosKnxXgClWm5SMVjTNRes58g866_Gz_amzl15342pyGV-NfecOGrZnnBksuD8qytuWt6akATJhL9lvVQQqNJP7p4SNdddtrpEGYOR5c5LROMBStoGWyHLhJIL844-v" />
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">Ananya Sharma</p>
                  <p className="font-caption text-caption text-on-surface-variant">Mother of Aarav (4)</p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-high p-8 rounded-card relative group hover:shadow-xl transition-all md:mt-12">
              <div className="absolute -top-6 left-8 bg-secondary text-on-secondary p-3 rounded-full">
                <span className="material-symbols-outlined">format_quote</span>
              </div>
              <p className="font-body-md text-body-md mb-8 pt-4 leading-relaxed">"They don't just treat the child; they support the whole family. The home-program they gave us was easy to follow and so effective."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest">
                  <img className="w-full h-full object-cover" data-alt="Portrait of a father smiling, looking positive, in a clean light-filled living room. High-quality professional photography." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFurxmftpmSaEKu2qxuMahcns3XIuGIbr0yk92u2zyKUNCk456iTWyHMwy0HOTxZpe_CEgPu0aAGD_GX34H8gVtwbpw3b0lVDYK0WHzKSCsmeIRwMNRkzTa_AJ14MG2s21qttIzclQIJORX3s83yb9zE_uYW6az3hJgJcCn-OHJvnFWhk6t4yK_uTayuK_rIvwfzAbkQERoXnQT4fD9UOs1LWhNjMws63ZSFF8y6vd74Amj8rnMJ8K10rRm74k8zhW7igrJ8ogY-n-" />
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">Rahul Mehra</p>
                  <p className="font-caption text-caption text-on-surface-variant">Father of Dia (6)</p>
                </div>
              </div>
            </div>
            <div className="bg-primary-container/20 p-8 rounded-card border-2 border-primary-container relative group hover:shadow-xl transition-all">
              <div className="absolute -top-6 left-8 bg-secondary text-on-secondary p-3 rounded-full">
                <span className="material-symbols-outlined">format_quote</span>
              </div>
              <p className="font-body-md text-body-md mb-8 pt-4 leading-relaxed">"We were struggling to find the right ABA provider until we found Kiddicove. Their approach is gentle yet incredibly impactful."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-highest">
                  <img className="w-full h-full object-cover" data-alt="Headshot of a modern parent, smiling and confident. Soft natural lighting, professional finish." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFTNPEWBA6loTTgjJHdZaB8E64EVW8N9KgOQzeLs6nZPJejAGauohjZ8nHglVyXG4SKJKFBGmvOcjITvEcMV_wlcWEm7zuyHyXLVjgrV8dPfpZfB2x8pkYcWBRfsxLejW803wfdV2goNc2fyWCwUSCJ7eo7WWsBs_2wjrq8tcGSvFfehtIWZWU91yewmFpm17xEaybXYEIzoxOAx8Z6rKfaeotrDxhYLqzD_pWgAjasmrcPp2CoJ2E1WabzYj4eb6zIUMkyYCY2mq-" />
                </div>
                <div>
                  <p className="font-label-bold text-label-bold">Priya Verma</p>
                  <p className="font-caption text-caption text-on-surface-variant">Mother of Vivaan (5)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-section-gap px-margin-desktop bg-surface-container-low">
        <div className="max-w-container-max mx-auto">
          <h2 className="font-headline-lg text-headline-lg mb-12">Find a Cove Near You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {/* Gurugram */}
            <div className="group relative bg-surface rounded-card overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="h-64 overflow-hidden">
                <div className="w-full h-full bg-surface-container-highest flex items-center justify-center" data-location="Gurugram">
                  <img className="w-full h-full object-cover" data-alt="A clean, minimalist vector map illustration of Gurugram city with soft yellow landmarks and a highlighted location pin for Kiddicove. Modern, editorial design style, not a standard map." src="https://lh3.googleusercontent.com/aida-public/AB6AXuByUESnj9gQgGBWOIS67SEH23mpFGBcDoHN6zHYwqlcA0wUIE8xOkf0Go7D3rV7bn59jro2Em2Dq6ltID6L4lHZF8LK9t85Ep2A12LTHJDx5Bu5L8EUMj0Yxd6HVir_UIjoF8YJ8COUnQ1KpD5uahw4mHn32b0nXmrldg_z2xK5ThBVtph4mazcXIkgiikIxo7Qcli63wFc6SVtnYovP5oaXeglqA0lVJdz3vcg-neymCn5S4n4MOKZMDHuERJsKty9v0jaYaHnYSkZ" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-headline-md text-headline-md mb-2">Gurugram</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">DLF Phase 4, Medical District</p>
                <div className="flex items-center justify-between">
                  <button className="font-label-bold text-label-bold text-secondary flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                    Get Directions <span className="material-symbols-outlined">arrow_right_alt</span>
                  </button>
                  <span className="material-symbols-outlined text-primary-container text-4xl">local_hospital</span>
                </div>
              </div>
            </div>
            {/* Dehradun */}
            <div className="group relative bg-surface rounded-card overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="h-64 overflow-hidden">
                <div className="w-full h-full bg-surface-container-highest flex items-center justify-center" data-location="Dehradun">
                  <img className="w-full h-full object-cover" data-alt="A clean, minimalist vector map illustration of Dehradun with stylized mountain silhouettes in the background and a yellow marker for Kiddicove. Playful and sophisticated aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgqkDziKkEteNUT5XAmMpdbKibs4k0WHdkHIRCrwK0A58qnbQ3LImirIv1I6H-Z-KL-JxtlAgKB-tp618hTSGjbw1YAxW2HczVJ-P5JQXMvamx_CjAQ5ngBA9VxPxSf2pI8RGJajWszPQFmtLPe1TZl_vejl14TTUwcQRxjgDduUiF7cA-WRFqkoO3OZG2xAQmgTL-kuz_V5m96RnfWsgea5j5dKeX0e9p5EFXsCq1KKRyZbphFY-JYVFp3F5T0unDjiYGu3R5LMzP" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-headline-md text-headline-md mb-2">Dehradun</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">Rajpur Road, Nature Enclave</p>
                <div className="flex items-center justify-between">
                  <button className="font-label-bold text-label-bold text-secondary flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                    Get Directions <span className="material-symbols-outlined">arrow_right_alt</span>
                  </button>
                  <span className="material-symbols-outlined text-primary-container text-4xl">park</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-margin-desktop py-section-gap">
        <div className="max-w-container-max mx-auto bg-secondary rounded-[48px] p-12 md:p-24 text-center relative overflow-hidden group">
          {/* Decorative circle */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-container rounded-full opacity-20 group-hover:scale-110 transition-transform duration-700"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-on-surface rounded-full opacity-5 group-hover:scale-110 transition-transform duration-700"></div>
          <div className="relative z-10">
            <h2 className="font-display-lg text-display-lg text-on-secondary mb-8 leading-tight">Let's Take the Next<br />Step Together.</h2>
            <p className="font-body-lg text-body-lg text-on-secondary/80 max-w-xl mx-auto mb-12">Start your journey with a comprehensive developmental assessment. Our experts are ready to meet your child.</p>
            <Link to="/contact" className="btn-premium bg-on-surface text-surface px-12 py-5 rounded-full font-headline-md text-headline-md inline-block shadow-2xl">Book Assessment</Link>
          </div>
        </div>
      </section>
    </>
  );
}
