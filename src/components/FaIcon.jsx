import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faClipboardList,
  faHandshake,
  faLock,
  faMagnifyingGlass,
  faMobileScreen,
  faRecycle,
} from '@fortawesome/free-solid-svg-icons';

const ICONS = {
  search: faMagnifyingGlass,
  clipboard: faClipboardList,
  handshake: faHandshake,
  recycle: faRecycle,
  mobile: faMobileScreen,
  lock: faLock,
};

export default function FaIcon({ name, className = '' }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return <FontAwesomeIcon icon={icon} className={className} aria-hidden="true" />;
}
