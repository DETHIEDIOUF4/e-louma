import { Link } from 'react-router-dom';
import { CONTACT_PHONES } from '../constants/contacts';
import { LEGAL_PATH } from '../constants/routes';

function Logo({ footer = false }) {
  return (
    <Link to="/" className={`logo${footer ? ' logo--footer' : ''}`}>
      <span className="logo__mark">E</span>
      <span className="logo__text">louma</span>
    </Link>
  );
}

const footerLinks = [
  {
    title: 'Plateforme',
    links: [
      { href: '/#decouvrir', label: 'Découvrir', router: false },
      { href: '/#vendeurs', label: 'Vendre', router: false },
      { href: '/#app', label: 'Application', router: false },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '/#app', label: "Centre d'aide", router: false },
      { href: '/#app', label: 'FAQ', router: false },
    ],
  },
  {
    title: 'Légal',
    links: [
      {
        href: LEGAL_PATH,
        label: 'CGU & Confidentialité',
        router: true,
      },
    ],
  },
];

function FooterLink({ link }) {
  if (link.router) {
    return <Link to={link.href}>{link.label}</Link>;
  }
  return <a href={link.href}>{link.label}</a>;
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo footer />
          <p>La marketplace seconde main au Sénégal.</p>
          <div className="footer__contacts">
            <h4>Contact</h4>
            {CONTACT_PHONES.map((phone) => (
              <a key={phone.tel} href={`tel:${phone.tel}`} className="footer__phone">
                {phone.display}
              </a>
            ))}
          </div>
        </div>
        {footerLinks.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            {col.links.map((link) => (
              <FooterLink key={link.label} link={link} />
            ))}
          </div>
        ))}
      </div>
      <div className="container footer__bottom">
        <p>&copy; {new Date().getFullYear()} E-louma. Tous droits réservés.</p>
        <Link to={LEGAL_PATH} className="footer__legal-link">
          CGU &amp; Politique de confidentialité
        </Link>
      </div>
    </footer>
  );
}
