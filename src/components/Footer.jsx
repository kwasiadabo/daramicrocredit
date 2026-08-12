import { Link } from "react-router-dom";
import { MapPin, Mail, Phone } from "lucide-react";
import { FacebookIcon, WhatsAppIcon } from "./icons.jsx";

const footerLinkClass = "text-[0.92rem] text-on-dark-soft transition-colors duration-200 ease-premium hover:text-bronze";

export default function Footer() {
  return (
    <footer className="bg-grain relative bg-navy-deep pt-sp-9 pb-sp-6 text-on-dark-soft">
      <div className="container relative">
        <div className="grid grid-cols-1 gap-sp-8 border-b border-on-dark-line pb-sp-8 md:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] md:gap-sp-7">
          <div>
            <div className="mb-sp-5 flex items-center gap-3">
              <img src="/images/logo-icon.png" alt="" width="34" height="34" />
              <span>
                <span className="block font-body text-[1.1rem] font-bold text-on-dark">Dara Micro Credit</span>
                <span className="mt-1.5 block text-[0.64rem] font-semibold tracking-[0.14em] text-bronze uppercase">
                  Your Wealth, Our Wealth
                </span>
              </span>
            </div>
            <p className="max-w-[34ch] text-[0.95rem] text-on-dark-soft">
              Fast, transparent micro-lending for Accra&rsquo;s entrepreneurs, traders and salaried workers.
            </p>
            <div className="mt-sp-6 flex gap-4">
              <a
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-on-dark-line text-on-dark transition-colors duration-200 ease-premium hover:border-bronze hover:text-bronze"
                href="https://www.facebook.com/profile.php?id=61593399651210"
                aria-label="Dara Micro Credit on Facebook"
                target="_blank"
                rel="noopener"
              >
                <FacebookIcon width={16} height={16} />
              </a>
              <a
                className="flex h-[38px] w-[38px] items-center justify-center rounded-full border border-on-dark-line text-on-dark transition-colors duration-200 ease-premium hover:border-bronze hover:text-bronze"
                href="https://wa.me/233558542830"
                aria-label="Chat with Dara Micro Credit on WhatsApp"
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon width={16} height={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-sp-5 font-body text-[0.82rem] font-semibold tracking-[0.1em] text-on-dark uppercase">
              Company
            </h4>
            <ul className="grid gap-sp-3">
              <li><Link className={footerLinkClass} to="/about">About Us</Link></li>
              <li><Link className={footerLinkClass} to="/services">Loan Products</Link></li>
              <li><Link className={footerLinkClass} to="/gallery">Gallery</Link></li>
              <li><Link className={footerLinkClass} to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-sp-5 font-body text-[0.82rem] font-semibold tracking-[0.1em] text-on-dark uppercase">
              Loan Products
            </h4>
            <ul className="grid gap-sp-3">
              <li><Link className={footerLinkClass} to="/services#business-loan">Business Loans</Link></li>
              <li><Link className={footerLinkClass} to="/services#working-capital">Working Capital</Link></li>
              <li><Link className={footerLinkClass} to="/services#personal-loan">Salary &amp; Personal</Link></li>
              <li><Link className={footerLinkClass} to="/services#group-loan">Group Loans</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-sp-5 font-body text-[0.82rem] font-semibold tracking-[0.1em] text-on-dark uppercase">
              Get In Touch
            </h4>
            <ul className="grid gap-sp-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-bronze" />
                <span className="text-[0.92rem]">Achimota, Accra &ndash; Ghana</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-bronze" />
                <a className={footerLinkClass} href="mailto:daramicrocredit@gmail.com">daramicrocredit@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-bronze" />
                <a className={footerLinkClass} href="tel:+233302446357">0302 446 357 / 0558 542 830</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-sp-6 text-[0.8rem] text-on-dark-soft">
          <span>&copy; {new Date().getFullYear()} Dara Micro Credit. All rights reserved.</span>
          <span>Site content in draft &mdash; pending final review by Dara Micro Credit.</span>
        </div>
      </div>
    </footer>
  );
}
