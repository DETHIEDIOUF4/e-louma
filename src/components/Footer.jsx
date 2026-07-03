import { Link } from 'react-router-dom';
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
      { href: '/#decouvrir', label: 'Découvrir', external: false },
      { href: '/#vendeurs', label: 'Vendre', external: false },
      { href: '/#app', label: 'Application', external: false },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '#', label: "Centre d'aide", external: true },
      { href: '#', label: 'Contact', external: true },
      { href: '#', label: 'FAQ', external: true },
    ],
  },
  {
    title: 'Légal',
    links: [
      {
        href: LEGAL_PATH,
        label: 'CGU & Confidentialité',
        external: false,
        router: true,
      },
    ],
  },
];

function FooterLink({ link }) {
  if (link.router) {
    return (
      <Link to={link.href}>{link.label}</Link>
    );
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
