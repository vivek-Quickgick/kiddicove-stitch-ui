import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/conditions", label: "Conditions" },
  { to: "/resources", label: "Resources" },
  { to: "/contact", label: "Contact" },
];

export default function NavBar() {
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-surface dark:bg-surface">
      <div className="flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max mx-auto">
        <Link to="/" className="font-headline-md text-headline-md font-black text-on-surface dark:text-inverse-on-surface">
          Kiddicove
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive =
              link.to === "/"
                ? pathname === "/"
                : pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`font-label-bold text-label-bold hover:scale-105 transition-transform duration-200 ${isActive
                    ? "text-primary font-bold border-b-2 border-primary pb-1"
                    : "text-on-surface-variant dark:text-on-surface-variant"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <button className="bg-secondary text-on-secondary px-6 py-2.5 rounded-full font-label-bold text-label-bold hover:scale-105 transition-transform duration-200 active:scale-95">
          Book Assessment
        </button>
      </div>
    </nav>
  );
}
