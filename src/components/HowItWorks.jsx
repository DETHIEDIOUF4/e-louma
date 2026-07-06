import { howSteps } from '../data/content';
import FaIcon from './FaIcon';

export default function HowItWorks() {
  return (
    <section className="how" id="comment">
      <div className="container">
        <div className="section-head section-head--center">
          <h2>Comment ça marche ?</h2>
          <p>Simple comme Vinted : trois étapes pour acheter ou vendre.</p>
        </div>
        <div className="how__grid">
          {howSteps.map((step) => (
            <div key={step.num} className="how-card">
              <div className="how-card__num">{step.num}</div>
              <div className="how-card__icon">
                <FaIcon name={step.icon} />
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
