import type { Lang } from '../i18n/config';

/**
 * Privacy policy — website-only scope (decided 2026-08-18): what sl3d.net
 * itself processes. Claims below are verified against the codebase and the
 * Google Analytics property settings (25 Dec 2026): GA4 loads only after
 * consent (src/components/CookieConsent.astro), retention is 14 months,
 * Google signals and ads features are off. Keep this file honest: any change
 * there, or linking Google Ads, means updating section 4 first.
 *
 * `en` is the source of truth; `nl` must mirror its shape.
 */

export interface PrivacySection {
  heading: string;
  paras: string[];
}

export interface PrivacyContent {
  version: string;
  sections: PrivacySection[];
}

const en: PrivacyContent = {
  version: '25 December 2026',
  sections: [
    {
      heading: 'Who is responsible',
      paras: [
        'This website, <strong>sl3d.net</strong>, is operated by SL3D, the eenmanszaak of Sam Lepley (KVK 42131264), established in Delft, the Netherlands. For anything related to your personal data, contact <a href="mailto:sam@sl3d.net">sam@sl3d.net</a>.',
      ],
    },
    {
      heading: 'Contact form',
      paras: [
        'When you use the contact form, the name, email address and message you enter are delivered to SL3D by <strong>FormSubmit</strong> (formsubmit.co), a form-forwarding service that passes your message on to the SL3D mailbox. Your details are used only to respond to your enquiry and for any project that follows from it (legal basis: taking steps prior to entering into a contract, art. 6(1)(b) GDPR/AVG).',
        'Messages are kept as ordinary business correspondence for as long as relevant to the enquiry or project, and are not shared with anyone else or used for marketing.',
      ],
    },
    {
      heading: 'Hosting and technical data',
      paras: [
        'The site is hosted on <strong>GitHub Pages</strong> (GitHub, Inc., United States), which may log IP addresses of visitors for security and operational purposes. The site loads its fonts from <strong>Google Fonts</strong> (Google LLC, United States) and its animation library from the <strong>jsDelivr</strong> CDN; when your browser fetches those files, your IP address is sent to those services. SL3D itself receives no visitor data from any of these. The legal basis is SL3D’s legitimate interest in running a secure website that displays correctly (art. 6(1)(f) GDPR/AVG). GitHub, Inc. and Google LLC are certified under the EU-US Data Privacy Framework.',
      ],
    },
    {
      heading: 'Analytics and cookies',
      paras: [
        'With your permission, this site uses <strong>Google Analytics 4</strong>, a service of Google Ireland Limited, to count visits and to see which pages are read and how visitors arrive. Nothing is loaded from Google Analytics and no analytics cookies are set until you choose “Accept” in the cookie notice (legal basis: consent, art. 6(1)(a) GDPR/AVG). If you decline, the site works the same and nothing is measured.',
        'If you accept, Google Analytics sets the cookies <code>_ga</code> and <code>_ga_1FZ3Y061Z7</code>, which stay in your browser for up to two years, and receives the addresses and titles of the pages you view and simple actions on them (scrolling to the end of a page, downloads, clicks on outbound links), the site that referred you, your browser, operating system, screen size and language, an approximate location derived from your IP address, how long you stay, a random identifier that recognises you on return visits, and whether you used a contact link or sent the contact form. Google Analytics does not store your IP address, and what you write in the contact form is never sent to Google Analytics. Google processes this data on behalf of SL3D and may do so outside the European Economic Area, including in the United States under the EU-US Data Privacy Framework. Data tied to a single visitor is deleted from Google Analytics no later than 14 months after your last visit. Summary reports that hold only totals can be kept longer. Google signals and advertising features are switched off. How Google uses data from sites that use its services is explained at <a href="https://policies.google.com/technologies/partner-sites">policies.google.com/technologies/partner-sites</a>.',
        'You can change your choice at any time with <strong>Cookie settings</strong> at the foot of every page. The site stores two entries in your browser’s local storage: <code>sl3d:consent</code>, which remembers that choice for 12 months, and <code>sl3d:lang-hint</code>, which remembers that you dismissed the language suggestion. Neither value leaves your browser.',
      ],
    },
    {
      heading: 'Your rights',
      paras: [
        'Under the GDPR (AVG) you may request access to, correction or deletion of your personal data, restrict or object to its processing, and request a copy in portable form. Where processing is based on your consent, you may withdraw that consent at any time with <strong>Cookie settings</strong> at the foot of every page; withdrawing does not affect the lawfulness of processing before the withdrawal. Email <a href="mailto:sam@sl3d.net">sam@sl3d.net</a> and you will get a response within one month. SL3D makes no decisions about you based solely on automated processing (art. 22 GDPR/AVG). You also have the right to lodge a complaint with the Dutch supervisory authority, the <strong>Autoriteit Persoonsgegevens</strong>.',
      ],
    },
    {
      heading: 'Changes',
      paras: [
        'If the way this website handles data changes, this policy will be updated first, with a new version date shown above.',
      ],
    },
  ],
};

const nl: PrivacyContent = {
  version: '25 december 2026',
  sections: [
    {
      heading: 'Wie is verantwoordelijk',
      paras: [
        'Deze website, <strong>sl3d.net</strong>, wordt beheerd door SL3D, de eenmanszaak van Sam Lepley (KVK 42131264), gevestigd in Delft. Voor alles rond uw persoonsgegevens kunt u terecht bij <a href="mailto:sam@sl3d.net">sam@sl3d.net</a>.',
      ],
    },
    {
      heading: 'Contactformulier',
      paras: [
        'Gebruikt u het contactformulier, dan worden de naam, het e-mailadres en het bericht dat u invult aan SL3D bezorgd via <strong>FormSubmit</strong> (formsubmit.co), een dienst die formulierberichten doorstuurt naar de mailbox van SL3D. Uw gegevens worden uitsluitend gebruikt om uw vraag te beantwoorden en voor een eventueel daaruit volgend project (grondslag: precontractuele maatregelen, art. 6 lid 1 sub b AVG).',
        'Berichten worden bewaard als gewone zakelijke correspondentie zolang dat voor de vraag of het project relevant is, en worden niet met anderen gedeeld of voor marketing gebruikt.',
      ],
    },
    {
      heading: 'Hosting en technische gegevens',
      paras: [
        'De site wordt gehost op <strong>GitHub Pages</strong> (GitHub, Inc., Verenigde Staten), dat IP-adressen van bezoekers kan loggen voor beveiligings- en beheerdoeleinden. De site laadt zijn lettertypen van <strong>Google Fonts</strong> (Google LLC, Verenigde Staten) en zijn animatiebibliotheek via de CDN van <strong>jsDelivr</strong>; wanneer uw browser die bestanden ophaalt, wordt uw IP-adres aan die diensten doorgegeven. SL3D ontvangt zelf van geen van deze partijen bezoekersgegevens. De grondslag is het gerechtvaardigd belang van SL3D bij een veilige website die goed wordt weergegeven (art. 6 lid 1 sub f AVG). GitHub, Inc. en Google LLC zijn gecertificeerd onder het EU-VS Data Privacy Framework.',
      ],
    },
    {
      heading: 'Analytics en cookies',
      paras: [
        'Met uw toestemming gebruikt deze site <strong>Google Analytics 4</strong>, een dienst van Google Ireland Limited, om bezoeken te tellen en te zien welke pagina’s worden gelezen en hoe bezoekers op de site komen. Er wordt niets van Google Analytics geladen en er worden geen analytische cookies geplaatst totdat u in de cookiemelding voor “Akkoord” kiest (grondslag: toestemming, art. 6 lid 1 sub a AVG). Weigert u, dan werkt de site hetzelfde en wordt er niets gemeten.',
        'Gaat u akkoord, dan plaatst Google Analytics de cookies <code>_ga</code> en <code>_ga_1FZ3Y061Z7</code>, die maximaal twee jaar in uw browser blijven staan, en ontvangt het de adressen en titels van de pagina’s die u bekijkt en eenvoudige handelingen daarop (scrollen tot het einde van een pagina, downloads, klikken op externe links), de site waar u vandaan kwam, uw browser, besturingssysteem, schermgrootte en taal, een globale locatie die uit uw IP-adres wordt afgeleid, hoe lang u blijft, een willekeurige code waarmee u bij een volgend bezoek wordt herkend, en of u een contactlink heeft gebruikt of het contactformulier heeft verzonden. Google Analytics slaat uw IP-adres niet op, en wat u in het contactformulier schrijft, wordt nooit naar Google Analytics gestuurd. Google verwerkt deze gegevens in opdracht van SL3D en kan dat buiten de Europese Economische Ruimte doen, ook in de Verenigde Staten onder het EU-VS Data Privacy Framework. Gegevens die aan één bezoeker gekoppeld zijn, worden uiterlijk 14 maanden na uw laatste bezoek uit Google Analytics verwijderd. Overzichten met alleen totalen kunnen langer bewaard blijven. Google-signalen en advertentiefuncties staan uit. Hoe Google gegevens gebruikt van sites die zijn diensten gebruiken, leest u op <a href="https://policies.google.com/technologies/partner-sites?hl=nl">policies.google.com/technologies/partner-sites</a>.',
        'U kunt uw keuze op elk moment wijzigen via <strong>Cookie-instellingen</strong> onderaan elke pagina. De site bewaart twee waarden in de lokale opslag van uw browser: <code>sl3d:consent</code>, die uw keuze 12 maanden onthoudt, en <code>sl3d:lang-hint</code>, die onthoudt dat u de taalsuggestie heeft gesloten. Geen van beide waarden verlaat uw browser.',
      ],
    },
    {
      heading: 'Uw rechten',
      paras: [
        'Op grond van de AVG kunt u inzage, correctie of verwijdering van uw persoonsgegevens vragen, de verwerking laten beperken of er bezwaar tegen maken, en een kopie in overdraagbare vorm opvragen. Verwerkt SL3D gegevens met uw toestemming, dan kunt u die toestemming op elk moment intrekken via <strong>Cookie-instellingen</strong> onderaan elke pagina. De intrekking laat de rechtmatigheid van de verwerking vóór die intrekking onverlet. Mail <a href="mailto:sam@sl3d.net">sam@sl3d.net</a>; u krijgt binnen een maand antwoord. SL3D neemt geen besluiten over u die uitsluitend op geautomatiseerde verwerking berusten (art. 22 AVG). U heeft ook het recht een klacht in te dienen bij de <strong>Autoriteit Persoonsgegevens</strong>.',
      ],
    },
    {
      heading: 'Wijzigingen',
      paras: [
        'Verandert de manier waarop deze website met gegevens omgaat, dan wordt eerst dit beleid bijgewerkt, met een nieuwe versiedatum hierboven.',
      ],
    },
  ],
};

export const privacy: Record<Lang, PrivacyContent> = { en, nl };
