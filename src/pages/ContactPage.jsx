import { Link } from "react-router-dom";
import { useState } from "react";

export default function ContactPage() {
  const [faqStates, setFaqStates] = useState([false, false, false, false]);
  const [focusedInput, setFocusedInput] = useState(null);

  const toggleFaq = (index) => {
    setFaqStates((prev) => prev.map((s, i) => (i === index ? !s : false)));
  };

  const faqs = [
    {
      question: "Do I need a referral from my pediatrician?",
      answer:
        'While we don\'t always require a referral for an initial screening, many insurance providers do require one for ongoing therapy coverage. We recommend checking with your insurance provider or giving us a call to discuss your specific situation.',
    },
    {
      question: "What insurance providers do you accept?",
      answer:
        'We are currently in-network with Blue Cross Blue Shield, Aetna, and UnitedHealthcare. We also offer superbills for out-of-network reimbursement and have competitive private pay rates.',
    },
    {
      question: "How long is the typical waiting list?",
      answer:
        'Wait times vary by specialty. Currently, our Speech and Occupational therapy departments have a 2-4 week wait for initial assessments. We prioritize urgent developmental needs and offer flexible scheduling for morning sessions.',
    },
    {
      question: "Can I tour the facility before booking?",
      answer:
        'Absolutely! We host "Open Cove" tours every Wednesday at 4:30 PM. Please use the contact form above to register for a tour so we can ensure a therapist is available to answer your questions.',
    },
  ];

  const inputs = [
    { key: "guardian", label: "Guardian Name", placeholder: "Sarah Jenkins", type: "text" },
    { key: "child", label: "Child's Name", placeholder: "Leo", type: "text" },
    { key: "email", label: "Email Address", placeholder: "sarah@example.com", type: "email" },
  ];

  return (
    <>
      <main>
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter lg:gap-32 items-start">
            <div className="order-2 lg:order-1">
              <h1 className="font-headline-lg text-headline-lg text-on-surface mb-4">Let's chat.</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-md">Whether you're just starting your journey or looking for a second opinion, we're here to listen and guide your family.</p>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                  {inputs.slice(0, 2).map((input) => (
                    <div key={input.key} className="space-y-2">
                      <label className={`font-label-bold text-label-bold block transition-colors duration-200 ${focusedInput === input.key ? 'text-secondary' : ''}`}>{input.label}</label>
                      <input
                        onFocus={() => setFocusedInput(input.key)}
                        onBlur={() => setFocusedInput(null)}
                        className="w-full bg-transparent border-b-2 border-on-surface focus:border-secondary-container focus:ring-0 transition-colors py-2 outline-none"
                        placeholder={input.placeholder}
                        type={input.type}
                      />
                    </div>
                  ))}
                </div>
                {inputs.slice(2).map((input) => (
                  <div key={input.key} className="space-y-2">
                    <label className={`font-label-bold text-label-bold block transition-colors duration-200 ${focusedInput === input.key ? 'text-secondary' : ''}`}>{input.label}</label>
                    <input
                      onFocus={() => setFocusedInput(input.key)}
                      onBlur={() => setFocusedInput(null)}
                      className="w-full bg-transparent border-b-2 border-on-surface focus:border-secondary-container focus:ring-0 transition-colors py-2 outline-none"
                      placeholder={input.placeholder}
                      type={input.type}
                    />
                  </div>
                ))}
                <div className="space-y-2">
                  <label className={`font-label-bold text-label-bold block transition-colors duration-200 ${focusedInput === 'reason' ? 'text-secondary' : ''}`}>What brings you to Kiddicove?</label>
                  <select
                    onFocus={() => setFocusedInput('reason')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full bg-transparent border-b-2 border-on-surface focus:border-secondary-container focus:ring-0 transition-colors py-2 outline-none appearance-none"
                  >
                    <option>Speech &amp; Language Therapy</option>
                    <option>Occupational Therapy</option>
                    <option>Physical Therapy</option>
                    <option>Behavioral Support</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className={`font-label-bold text-label-bold block transition-colors duration-200 ${focusedInput === 'message' ? 'text-secondary' : ''}`}>Your Message</label>
                  <textarea
                    onFocus={() => setFocusedInput('message')}
                    onBlur={() => setFocusedInput(null)}
                    className="w-full bg-transparent border-b-2 border-on-surface focus:border-secondary-container focus:ring-0 transition-colors py-2 outline-none resize-none"
                    placeholder="Tell us a little bit about your child's needs..."
                    rows="4"
                  />
                </div>
                <button className="w-full md:w-auto bg-secondary-container text-on-secondary-container px-12 py-4 rounded-full font-label-bold text-label-bold hover:scale-[1.02] active:scale-[0.98] transition-all duration-200" type="submit">
                  Send Message
                </button>
              </form>
            </div>
            <div className="order-1 lg:order-2 space-y-16">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-[24px] overflow-hidden aspect-square h-64 w-full bg-surface-container">
                    <img
                      className="w-full h-full object-cover"
                      data-alt="A warm, bright pediatric therapy room designed with Montessori principles. Soft primary yellow accents, natural wood furniture, and large windows flooding the space with natural light. The room is clean, organized, and inviting, featuring plush rugs and open shelves with tactile learning toys. The photography style is airy and minimalist, reflecting a high-end medical spa aesthetic."
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMgVu5BmgW7QSl7SNHZ4Ady5FPkJvbKMFbxWHl-x2sB8YnAwKh0cTJ5u246FeRUzok0b43QjttarTpA2NJkzbNWnPtV158l_HdRPNc5L0xJyDxUrPtunxZhyq7MKWIL3aDKvianesP3k4OViVAP9buEHARMDTtF8joAhNUzNuN5l4gdATGEbzkLsIvMxsdP1fXfNQ5_xx9fb5TeKMBgRbo7ofmdpBp1at33MeR48zrSe5NhalVm52j23GRcm5E0exMrkdKowBucUrG"
                    />
                  </div>
                  <div className="rounded-[24px] overflow-hidden aspect-square h-64 w-full bg-surface-container mt-8">
                    <img
                      className="w-full h-full object-cover"
                      data-alt="Close-up shot of a friendly therapist engaging with a toddler using colorful sensory blocks. The lighting is warm and golden, emphasizing a gentle, caring environment. The therapist wears a soft-colored professional uniform, and the child is laughing. The overall mood is joyful, professional, and reassuring for parents looking for developmental support."
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3r_86iB-z9C0DKqC0676p4hQXfqD1JEo5eGNxPWIjePYgRPI-FSVITDd5ISYuuuLVrUtDFtaYkK94iIDFc8NqWVKe6jO_3nMLY0FENYWJQtnUzksUcWMKpv3qAkTWwDn_eYTe6zyIs0MLqbINVrAwhHRoxDnCILDn483Tsb88G7EFiEcS_kEtTlGChRMtpAilOiwmGBzjC70Z2kPjQU9fjQ7NkscPosLVhdIloYPby9CaLSPamT6M2sGLzEWWihy6PzJ_6S9V7c_I"
                    />
                  </div>
                </div>
                <svg className="absolute -z-10 -bottom-8 -left-8 w-64 h-64 opacity-20" viewBox="0 0 200 200">
                  <path className="path-connector text-primary" d="M20,180 C50,150 150,150 180,20" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                <div className="bg-primary-container p-8 rounded-[24px] space-y-4">
                  <div className="flex items-center gap-2 text-on-primary-container">
                    <span className="material-symbols-outlined">location_on</span>
                    <span className="font-label-bold">Our Cove</span>
                  </div>
                  <p className="font-body-md text-on-primary-container">123 Wellness Way,<br />Suite 400<br />Austin, TX 78701</p>
                </div>
                <div className="bg-surface-container p-8 rounded-[24px] space-y-4">
                  <div className="flex items-center gap-2 text-on-surface">
                    <span className="material-symbols-outlined">schedule</span>
                    <span className="font-label-bold">Hours</span>
                  </div>
                  <ul className="font-body-md text-on-surface-variant space-y-1">
                    <li className="flex justify-between"><span>Mon—Fri</span> <span>8am—6pm</span></li>
                    <li className="flex justify-between"><span>Sat</span> <span>9am—1pm</span></li>
                    <li className="flex justify-between"><span>Sun</span> <span>Closed</span></li>
                  </ul>
                </div>
              </div>
              <div className="rounded-[24px] overflow-hidden h-64 w-full bg-surface-container-high relative group cursor-pointer">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  data-location="Austin, Texas"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDetSeSvAslmyWmXkzJdZRTAgiRvHUJLKqwYcsijW9a7ExVKHWLH1I53oz93_ub0xgbOFmPH0tj5ZV_W3R4YU_R1yVAqfSImmoaYXlxDwKvlH12ebzJJaZW04gvzcE9VMGwwziB-6G1_HSTxtU47b_OX50Td1gMLfS4-oGb5dFGJ2fXzo0PXpW4M1Rh65Y_kSfOTwUvB7e2jVhCyzv_Ngz_9naz8nYsask0Jq08LPrTaTaaMi1zarwMFujhqFPUZs43-SCadBwt9Ljs"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-on-surface/5 group-hover:bg-transparent transition-colors">
                  <div className="bg-surface p-4 rounded-full shadow-lg">
                    <span className="material-symbols-outlined text-secondary text-4xl">map</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-low py-section-gap">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="font-headline-lg text-headline-lg">Common Questions</h2>
                <p className="text-body-lg text-on-surface-variant">Everything you need to know about starting your journey with us.</p>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className={`faq-item group bg-surface border border-outline/10 rounded-[24px] overflow-hidden transition-all-300 ${faqStates[index] ? 'active' : ''}`}
                  >
                    <button onClick={() => toggleFaq(index)} className="w-full p-6 text-left flex justify-between items-center">
                      <span className="font-label-bold text-lg">{faq.question}</span>
                      <span className={`material-symbols-outlined transition-transform duration-300 ${faqStates[index] ? 'rotate-180' : ''}`}>expand_more</span>
                    </button>
                    {faqStates[index] && (
                      <div className="px-6 pb-6 text-on-surface-variant font-body-md">{faq.answer}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
