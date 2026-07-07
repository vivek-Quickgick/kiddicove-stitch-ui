import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-surface-container dark:bg-surface-container-highest border-t border-outline/5 mt-auto">
      <div className="w-full py-section-gap px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter max-w-container-max mx-auto">
        <div className="lg:col-span-4 space-y-6">
          <Link to="/" className="font-headline-lg text-headline-lg font-bold text-gradient block mb-4">
            Kiddicove
          </Link>
          <p className="font-body-md text-body-md text-on-surface/70 max-w-sm mb-8">
            Empowering children to reach their milestones through personalized, evidence-based therapy in a warm, Montessori-inspired environment.
          </p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-on-surface/5 flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors" href="#">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-on-surface/5 flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors" href="#">
              <span className="material-symbols-outlined">thumb_up</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-on-surface/5 flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors" href="mailto:hello@kiddicove.com">
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
        <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h4 className="font-label-bold text-label-bold text-primary font-bold">Services</h4>
            <ul className="space-y-3 font-body-md text-body-md text-on-tertiary-fixed-variant">
              <li><Link to="/services" className="hover:text-primary transition-colors block">Speech Therapy</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors block">Occupational Therapy</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors block">ABA Therapy</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors block">Early Intervention</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-label-bold text-label-bold text-primary font-bold">Explore</h4>
            <ul className="space-y-3 font-body-md text-body-md text-on-tertiary-fixed-variant">
              <li><Link to="/" className="hover:text-primary transition-colors block">Home</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors block">About Us</Link></li>
              <li><Link to="/conditions" className="hover:text-primary transition-colors block">Conditions</Link></li>
              <li><Link to="/resources" className="hover:text-primary transition-colors block">Resources</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors block">Contact Us</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-label-bold text-label-bold text-primary font-bold">Support</h4>
            <ul className="space-y-3 font-body-md text-body-md text-on-tertiary-fixed-variant">
              <li><a className="hover:text-primary transition-colors block" href="#">Newsletter</a></li>
              <li><a className="hover:text-primary transition-colors block" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-primary transition-colors block" href="#">Terms of Service</a></li>
              <li><a className="hover:text-primary transition-colors block" href="#">FAQ</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-on-surface/5 py-8 px-margin-desktop text-center max-w-container-max mx-auto">
        <p className="font-body-md text-body-md text-on-surface opacity-50">&copy; 2024 Kiddicove. Growing brighter together.</p>
      </div>
    </footer>
  );
}
