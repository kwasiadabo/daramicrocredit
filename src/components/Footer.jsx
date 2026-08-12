import { Link } from "react-router-dom";
import { FacebookIcon, WhatsAppIcon, MapPinIcon, MailIcon, PhoneIcon } from "./icons.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="footer-brand">
              <img src="/images/logo-icon.png" alt="" width="34" height="34" />
              <span>
                <span className="name">Dara Micro Credit</span>
                <span className="tag">Your Wealth, Our Wealth</span>
              </span>
            </div>
            <p className="footer-lede">
              Fast, transparent micro-lending for Accra&rsquo;s entrepreneurs, traders and salaried workers.
            </p>
            <div className="footer-social">
              <a
                href="https://www.facebook.com/profile.php?id=61593399651210"
                aria-label="Dara Micro Credit on Facebook"
                target="_blank"
                rel="noopener"
              >
                <FacebookIcon width={16} height={16} />
              </a>
              <a
                href="https://wa.me/233558542830"
                aria-label="Chat with Dara Micro Credit on WhatsApp"
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon width={16} height={16} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Loan Products</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Loan Products</h4>
            <ul>
              <li><Link to="/services#business-loan">Business Loans</Link></li>
              <li><Link to="/services#working-capital">Working Capital</Link></li>
              <li><Link to="/services#personal-loan">Salary &amp; Personal</Link></li>
              <li><Link to="/services#group-loan">Group Loans</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get In Touch</h4>
            <ul>
              <li className="contact-line">
                <MapPinIcon width={16} height={16} />
                <span>Achimota, Accra &ndash; Ghana</span>
              </li>
              <li className="contact-line">
                <MailIcon width={16} height={16} />
                <a href="mailto:daramicrocredit@gmail.com">daramicrocredit@gmail.com</a>
              </li>
              <li className="contact-line">
                <PhoneIcon width={16} height={16} />
                <a href="tel:+233302446357">0302 446 357 / 0558 542 830</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Dara Micro Credit. All rights reserved.</span>
          <span>Site content in draft &mdash; pending final review by Dara Micro Credit.</span>
        </div>
      </div>
    </footer>
  );
}
