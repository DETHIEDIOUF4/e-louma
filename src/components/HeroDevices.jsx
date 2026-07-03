import DeviceMockup from './DeviceMockup';

const devices = [
  {
    src: '/screenshots/app-welcome.png',
    alt: 'Écran d’accueil E-louma — Commencer',
    label: 'Accueil',
    tilt: 'device--left',
  },
  {
    src: '/screenshots/app-discover.png',
    alt: 'Catalogue E-louma — Parcourir les articles',
    label: 'Catalogue',
    tilt: 'device--right',
  },
];

export default function HeroDevices() {
  return (
    <div className="hero-devices">
      {devices.map((d) => (
        <DeviceMockup key={d.src} {...d} />
      ))}
    </div>
  );
}
