import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import '../styles/legal.css';

const LEGAL_UPDATED = '3 juillet 2026';

export default function LegalPage() {
  useEffect(() => {
    document.title =
      'CGU & Politique de Confidentialité — E-louma';
    return () => {
      document.title = 'E-louma — Seconde main, près de chez vous';
    };
  }, []);

  return (
    <>
      <header className="legal-header">
        <div className="container legal-header__inner">
          <Link to="/" className="logo">
            <span className="logo__mark">E</span>
            <span className="logo__text">louma</span>
          </Link>
          <Link to="/" className="legal-header__back">
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </header>

      <main className="legal-page">
        <div className="container legal-page__inner">
          {/* <p className="legal-page__updated">
            Dernière mise à jour : {LEGAL_UPDATED}
          </p> */}

          <h1 className="legal-page__title">
            CGU et Politique de Confidentialité
          </h1>
          <p className="legal-page__subtitle">
            Conditions Générales d&apos;Utilisation (CGU) et Politique de
            Confidentialité — Application mobile <strong>E-louma</strong>
          </p>

          <section className="legal-block">
            <h2>Préambule</h2>
            <p>
              Les présentes Conditions Générales d&apos;Utilisation (CGU) et la
              Politique de Confidentialité régissent l&apos;utilisation de
              l&apos;application mobile <strong>E-louma</strong> (ci-après
              «&nbsp;l&apos;Application&nbsp;»), éditée dans le cadre d&apos;une
              marketplace de seconde main mettant en relation vendeurs et
              acheteurs.
            </p>
            <p>
              En créant un compte ou en utilisant l&apos;Application,
              l&apos;utilisateur reconnaît avoir lu, compris et accepté les
              présentes conditions dans leur intégralité.
            </p>
          </section>

          <section className="legal-block">
            <h2 className="legal-block__main-title">
              Conditions Générales d&apos;Utilisation
            </h2>

            <article className="legal-article">
              <h3>1. Objet</h3>
              <p>
                L&apos;Application permet la mise en relation entre vendeurs et
                acheteurs pour la vente et l&apos;achat de biens d&apos;occasion
                ou de seconde main. E-louma agit en qualité
                d&apos;intermédiaire technique et n&apos;est pas partie aux
                transactions conclues entre utilisateurs.
              </p>
            </article>

            <article className="legal-article">
              <h3>2. Création d&apos;un compte</h3>
              <p>
                L&apos;utilisateur s&apos;engage à fournir des informations
                exactes, complètes et à jour lors de la création de son compte.
                Il est seul responsable de la confidentialité de ses identifiants
                et de toute activité réalisée depuis son compte.
              </p>
            </article>

            <article className="legal-article">
              <h3>3. Obligations des utilisateurs</h3>
              <ul>
                <li>Respecter les lois et réglementations en vigueur ;</li>
                <li>
                  Publier des informations exactes concernant les produits
                  proposés ;
                </li>
                <li>
                  Ne pas proposer de produits illicites, dangereux ou interdits
                  par la loi ;
                </li>
                <li>
                  Adopter un comportement respectueux envers les autres
                  utilisateurs.
                </li>
              </ul>
            </article>

            <article className="legal-article">
              <h3>4. Produits interdits</h3>
              <p>Sont notamment interdits sur l&apos;Application&nbsp;:</p>
              <ul>
                <li>Armes et munitions ;</li>
                <li>Drogues et substances illicites ;</li>
                <li>Contrefaçons et produits contrefaits ;</li>
                <li>Marchandises volées ;</li>
                <li>
                  Tout produit dont la vente est prohibée par la législation
                  applicable.
                </li>
              </ul>
            </article>

            <article className="legal-article">
              <h3>5. Prix et paiements</h3>
              <p>
                Les vendeurs sont seuls responsables des prix affichés pour leurs
                produits. Les paiements peuvent être opérés par des prestataires
                tiers ; E-louma n&apos;est pas responsable des dysfonctionnements
                imputables à ces prestataires.
              </p>
            </article>

            <article className="legal-article">
              <h3>6. Responsabilité</h3>
              <p>
                L&apos;éditeur de l&apos;Application n&apos;est pas responsable
                des litiges, dommages ou préjudices survenant entre utilisateurs
                dans le cadre d&apos;une transaction. Chaque utilisateur agit
                sous sa propre responsabilité.
              </p>
            </article>

            <article className="legal-article">
              <h3>7. Propriété intellectuelle</h3>
              <p>
                L&apos;ensemble des contenus de l&apos;Application (textes,
                graphismes, logos, marques, logiciels) est protégé par le droit
                de la propriété intellectuelle. Toute reproduction non autorisée
                est interdite.
              </p>
            </article>

            <article className="legal-article">
              <h3>8. Suspension du compte</h3>
              <p>
                E-louma se réserve le droit de suspendre ou supprimer un compte
                en cas de fraude, de violation des présentes CGU ou de
                comportement préjudiciable à la communauté ou à la plateforme.
              </p>
            </article>

            <article className="legal-article">
              <h3>9. Modification des CGU</h3>
              <p>
                Les présentes CGU peuvent être modifiées à tout moment. Les
                utilisateurs seront informés des changements substantiels ;
                la poursuite de l&apos;utilisation de l&apos;Application vaut
                acceptation des nouvelles conditions.
              </p>
            </article>
          </section>

          <section className="legal-block legal-block--privacy">
            <h2 className="legal-block__main-title">
              Politique de Confidentialité
            </h2>

            <article className="legal-article">
              <h3>1. Données collectées</h3>
              <p>
                Dans le cadre de l&apos;utilisation de l&apos;Application,
                nous pouvons collecter les données suivantes&nbsp;:
              </p>
              <ul>
                <li>Identité : nom, prénom ;</li>
                <li>Coordonnées : numéro de téléphone, adresse e-mail ;</li>
                <li>Photo de profil (le cas échéant) ;</li>
                <li>Adresse postale ou de livraison ;</li>
                <li>
                  Données relatives aux paiements et aux commandes / réservations ;
                </li>
                <li>
                  Données techniques : identifiant de l&apos;appareil, système
                  d&apos;exploitation, journaux d&apos;utilisation ;
                </li>
                <li>
                  Données de localisation (avec votre consentement, le cas
                  échéant).
                </li>
              </ul>
            </article>

            <article className="legal-article">
              <h3>2. Finalités du traitement</h3>
              <ul>
                <li>Création et gestion du compte utilisateur ;</li>
                <li>Traitement des commandes, réservations et échanges ;</li>
                <li>Sécurisation de la plateforme et prévention de la fraude ;</li>
                <li>Envoi de notifications liées au service ;</li>
                <li>Amélioration de l&apos;Application et de l&apos;expérience utilisateur.</li>
              </ul>
            </article>

            <article className="legal-article">
              <h3>3. Notifications push</h3>
              <p>
                L&apos;Application peut envoyer des notifications push
                concernant&nbsp;: le suivi des commandes, les livraisons ou
                retraits, les messages entre utilisateurs, ainsi que des
                informations ou promotions relatives au service. Vous pouvez
                désactiver ces notifications dans les réglages de votre
                appareil.
              </p>
            </article>

            <article className="legal-article">
              <h3>4. Partage des données</h3>
              <p>Vos données peuvent être partagées avec&nbsp;:</p>
              <ul>
                <li>
                  Prestataires techniques (hébergement, analytics, envoi de
                  notifications) ;
                </li>
                <li>Prestataires de paiement ;</li>
                <li>
                  Autorités compétentes, lorsque la loi l&apos;exige ou pour
                  protéger nos droits.
                </li>
              </ul>
              <p>
                Nous ne vendons pas vos données personnelles à des tiers à des
                fins commerciales.
              </p>
            </article>

            <article className="legal-article">
              <h3>5. Conservation des données</h3>
              <p>
                Les données sont conservées pendant la durée nécessaire à la
                fourniture du service et au respect de nos obligations légales,
                puis supprimées ou anonymisées conformément à la réglementation
                applicable.
              </p>
            </article>

            <article className="legal-article">
              <h3>6. Sécurité</h3>
              <p>
                Nous mettons en œuvre des mesures techniques et organisationnelles
                raisonnables pour protéger vos données contre l&apos;accès non
                autorisé, la perte ou la divulgation.
              </p>
            </article>

            <article className="legal-article">
              <h3>7. Vos droits</h3>
              <p>Conformément à la réglementation applicable, vous disposez des droits suivants&nbsp;:</p>
              <ul>
                <li>Droit d&apos;accès à vos données ;</li>
                <li>Droit de rectification ;</li>
                <li>Droit à l&apos;effacement («&nbsp;droit à l&apos;oubli&nbsp;») ;</li>
                <li>Droit d&apos;opposition au traitement ;</li>
                <li>Droit de retirer votre consentement à tout moment.</li>
              </ul>
              <p>
                Pour exercer ces droits, contactez-nous via les coordonnées
                indiquées dans l&apos;Application ou sur le site E-louma.
              </p>
            </article>

            <article className="legal-article">
              <h3>8. Cookies et traceurs</h3>
              <p>
                Le site web et les services associés peuvent utiliser des cookies
                ou technologies similaires pour assurer le fonctionnement du
                service et réaliser des mesures d&apos;audience statistiques.
              </p>
            </article>

            <article className="legal-article">
              <h3>9. Mineurs</h3>
              <p>
                L&apos;utilisation de l&apos;Application par des mineurs est
                soumise à la législation applicable du pays d&apos;exploitation.
                Un parent ou tuteur légal doit superviser l&apos;utilisation
                lorsque la loi l&apos;exige.
              </p>
            </article>

            <article className="legal-article">
              <h3>10. Droit applicable</h3>
              <p>
                Les présentes conditions sont régies par les lois du pays
                d&apos;exploitation de l&apos;Application. Tout litige relatif
                à leur interprétation ou exécution sera soumis aux tribunaux
                compétents de ce pays, sous réserve des dispositions impératives
                protectrices du consommateur.
              </p>
            </article>
          </section>

        

          <p className="legal-page__contact">
            Contact :{' '}
            <a href="mailto:contact@e-louma.com">contact@e-louma.com</a>
            {' '}
           
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
