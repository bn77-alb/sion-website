// Guide articles (Ratgeber) for employers. Texts in German and English.
// Legal facts: keep "updated" current and re-check the quota and regulations when they change.
import type { Lang, PageKey } from '../i18n';

export type GuideKey = 'rgAusland' | 'rgFuehrerschein' | 'rgVermittlung' | 'rgCheckliste' | 'rgWestbalkan2027' | 'rgBus' | 'rgReinigung' | 'rgBaumaschinen';
type Section = { h: string; p?: string[]; list?: string[]; checklist?: string[] };
type Content = {
  title: string; description: string; h1: string; lead: string; card: string;
  sections: Section[];
  faq: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
};
// lkwCta: show "CE-Fahrer anfragen" (employers) and "Als Fahrer bewerben" (drivers) in the article
export type Guide = { key: GuideKey; icon: string; updated: string; related: PageKey[]; lkwCta?: boolean; printable?: boolean; de: Content; en: Content };

export const guideKeys: GuideKey[] = ['rgWestbalkan2027', 'rgCheckliste', 'rgBus', 'rgReinigung', 'rgBaumaschinen', 'rgAusland', 'rgFuehrerschein', 'rgVermittlung'];

export const guideUi = {
  de: {
    eyebrow: 'Ratgeber für Arbeitgeber', updated: 'Stand', sourcesH2: 'Quellen', print: 'Checkliste drucken', ctaLkw: 'CE-Fahrer anfragen', ctaLkwText: 'Sie suchen CE-Fahrer? Wir stellen Ihnen geprüfte Kandidaten vor – mit vollständigen Unterlagen.', driverLink: 'Sie sind LKW-Fahrer? Als Fahrer bewerben', faqH2: 'Häufige Fragen', moreH2: 'Weitere Ratgeber', relatedH2: 'Passende Leistungen',
    note: 'Dieser Ratgeber gibt einen allgemeinen Überblick und ersetzt keine Rechtsberatung. Verbindlich entscheiden die zuständigen Behörden im Einzelfall.',
    indexTitle: 'Ratgeber: Personal aus dem Ausland einstellen | SION',
    indexDescription: 'Ratgeber für Arbeitgeber: LKW- und Busfahrer aus dem Ausland einstellen, Führerschein und Code 95, Personalvermittlung oder Zeitarbeit – verständlich erklärt.',
    indexH1: 'Ratgeber für Arbeitgeber',
    indexLead: 'Wie stellen Sie Fahrer und Mitarbeiter aus dem Ausland ein? Welche Wege gibt es, was ist mit Führerschein und Qualifikation, und worin unterscheiden sich Personalvermittlung und Zeitarbeit? Hier finden Sie die wichtigsten Antworten.',
    read: 'Ratgeber lesen',
    months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  },
  en: {
    eyebrow: 'Guides for employers', updated: 'Last updated', sourcesH2: 'Sources (in German)', print: 'Print checklist', ctaLkw: 'Request CE drivers', ctaLkwText: 'Looking for CE drivers? We introduce checked candidates – with complete documents.', driverLink: 'Are you a truck driver? Apply as a driver', faqH2: 'Frequently asked questions', moreH2: 'More guides', relatedH2: 'Related services',
    note: 'This guide gives a general overview and is not legal advice. The competent authorities make the binding decision in each individual case.',
    indexTitle: 'Guides: Hiring Staff from Abroad in Germany | SION',
    indexDescription: 'Guides for employers in Germany: hiring truck drivers from abroad, licence conversion and Code 95, recruitment versus temporary staffing – clearly explained.',
    indexH1: 'Guides for employers',
    indexLead: 'How do you hire drivers and staff from abroad? Which routes exist, what about the driving licence and qualification, and how does recruitment differ from temporary staffing? Here are the most important answers.',
    read: 'Read the guide',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  },
};

export const relatedLabels: Record<Lang, Partial<Record<PageKey, string>>> = {
  de: { reinigung: 'Personalvermittlung Reinigungskräfte', bau: 'Personalvermittlung Bau', bus: 'Personalvermittlung Busfahrer', lkw: 'Personalvermittlung LKW-Fahrer', westbalkan: 'LKW-Fahrer über die Westbalkanregelung', personalvermittlung: 'Personalvermittlung für Unternehmen', unternehmen: 'Zusammenarbeit und Konditionen', saison: 'Saisonarbeit' },
  en: { reinigung: 'Cleaning staff recruitment', bau: 'Construction recruitment', bus: 'Bus driver recruitment', lkw: 'Truck driver recruitment', westbalkan: 'Truck drivers under the Western Balkans regulation', personalvermittlung: 'Recruitment for companies', unternehmen: 'Working with us and terms', saison: 'Seasonal work' },
};

export const guides: Record<GuideKey, Guide> = {
  rgWestbalkan2027: {
    key: 'rgWestbalkan2027', icon: 'globe', updated: '2026-12-19', related: ['westbalkan', 'lkw', 'personalvermittlung', 'saison'],
    de: {
      title: 'Westbalkanregelung 2027: Kürzung vorerst gestoppt | SION',
      description: 'Der Bundesrat hat die Halbierung der Westbalkanregelung am 18.12.2026 vorerst gestoppt. Was das für Arbeitgeber 2027 heißt und wie Sie jetzt planen.',
      h1: 'Westbalkanregelung 2027: Halbierung vorerst gestoppt – was Arbeitgeber jetzt tun sollten',
      lead: 'Die Bundesregierung wollte das Kontingent der Westbalkanregelung ab dem 1. Januar 2027 von 50.000 auf 25.000 halbieren. Der Bundesrat hat die Verordnung am 18. Dezember 2026 von seiner Tagesordnung genommen – das bisherige Kontingent gilt vorerst weiter, endgültig entschieden ist aber nichts. Wer 2027 Mitarbeiter aus Albanien, Kosovo, Serbien, Nordmazedonien, Montenegro oder Bosnien und Herzegowina einstellen will, sollte trotzdem früh planen und weitere Wege kennen.',
      card: 'Halbierung auf 25.000 vorerst gestoppt: was das für 2027 bedeutet, was gleich bleibt und fünf Schritte für Ihre Personalplanung.',
      sections: [
        { h: 'Was der Bundesrat entschieden hat', p: [
          'Die Bundesregierung hat am 4. November 2026 beschlossen, das jährliche Kontingent zum 1. Januar 2027 von 50.000 auf 25.000 erstmalige Zustimmungen der Bundesagentur für Arbeit zu senken (Bundesrats-Drucksache 636/26). Die Verordnung braucht die Zustimmung des Bundesrats.',
          'Stand 19. Dezember 2026: Der Bundesrat hat die Verordnung von der Tagesordnung seiner Sitzung am 18. Dezember 2026 genommen. Damit tritt die Kürzung nicht wie geplant zum 1. Januar 2027 in Kraft; das bisherige Kontingent von 50.000 gilt zunächst weiter. Ob und wann die Verordnung erneut beraten wird, ist offen – wir aktualisieren diese Seite, sobald es Neuigkeiten gibt.',
          'Entspannt ist die Lage damit nicht: Nach Angaben der Bundesagentur für Arbeit reichte schon das Kontingent von 50.000 im Jahr 2025 nicht für alle Anträge. Frühe Anträge bleiben deshalb wichtig.',
        ] },
        { h: 'Was gleich bleibt', list: [
          'Die Westbalkanregelung gilt für Staatsangehörige aus Albanien, Bosnien und Herzegowina, Kosovo, Montenegro, Nordmazedonien und Serbien.',
          'Eine anerkannte Berufsausbildung ist nicht nötig – die Regelung gilt für LKW-Fahrer ebenso wie für Bau, Reinigung, Küche, Lager oder Produktion.',
          'Nötig sind ein konkretes Arbeitsplatzangebot und die Zustimmung der Bundesagentur für Arbeit.',
          'Zeitarbeit ist ausgeschlossen: Die Beschäftigung erfolgt direkt bei Ihrem Unternehmen.',
        ] },
        { h: 'Fünf Schritte für Ihre Personalplanung 2027', list: [
          'Bedarf früh festlegen: Wie viele Mitarbeiter brauchen Sie 2027, in welchen Tätigkeiten und ab wann? Je früher das Verfahren startet, desto besser.',
          'Arbeitsplatzangebot vollständig vorbereiten: Tätigkeit, Einsatzort, Arbeitszeit und Lohn, wie sie in Deutschland für vergleichbare Beschäftigte üblich sind. Unvollständige Unterlagen kosten Zeit.',
          'Realistisch planen: Zwischen Arbeitsplatzangebot und Arbeitsbeginn liegen wegen Zustimmung und Visumtermin oft mehrere Monate.',
          'Weitere Wege prüfen: Bewerber aus der EU brauchen keine Zustimmung. Für LKW-Fahrer aus Drittstaaten mit EU-Führerschein und Code 95 kommt § 24a Beschäftigungsverordnung in Betracht. Für Saisonspitzen gibt es die kontingentierte kurzzeitige Beschäftigung bis zu 8 Monaten.',
          'Mitarbeiter halten: Wer bereits über die Westbalkanregelung bei Ihnen arbeitet, ist doppelt wertvoll. Achten Sie auf rechtzeitige Verlängerung des Aufenthaltstitels.',
        ] },
        { h: 'Wie SION Consulting hilft', p: [
          'Wir suchen Bewerber aus dem Westbalkan, der EU und Drittstaaten, prüfen Erfahrung und Unterlagen und stellen Ihnen passende Kandidaten vor. Für das Verfahren bei der Bundesagentur für Arbeit und der Auslandsvertretung bereiten wir die Unterlagen mit Ihnen vor. Die Mitarbeiter werden direkt bei Ihnen angestellt; die Rechnung kommt erst nach 30 Arbeitstagen.',
        ] },
      ],
      faq: [
        { q: 'Gilt ab 2027 das Kontingent von 25.000?', a: 'Nach dem Stand vom 19. Dezember 2026 nicht. Der Bundesrat hat die Verordnung am 18. Dezember 2026 von der Tagesordnung genommen; damit gilt zunächst weiter das Kontingent von 50.000 Zustimmungen pro Jahr. Die Bundesregierung kann die Verordnung erneut vorlegen – eine endgültige Entscheidung steht aus.' },
        { q: 'Für welche Berufe gilt die Westbalkanregelung?', a: 'Für Beschäftigungen aller Art, ohne dass eine anerkannte Berufsausbildung nötig ist – zum Beispiel LKW-Fahrer, Bauhelfer, Reinigungskräfte, Küchenhelfer oder Lagermitarbeiter. Zeitarbeit ist ausgeschlossen.' },
        { q: 'Welche Alternativen gibt es, wenn das Kontingent knapp wird?', a: 'Bewerber mit EU-Staatsangehörigkeit, Fachkräfte mit anerkanntem Abschluss, für LKW-Fahrer § 24a Beschäftigungsverordnung und für Saisonspitzen die kontingentierte kurzzeitige Beschäftigung. Welcher Weg passt, hängt von Tätigkeit und Bewerber ab – das klären wir vorab mit Ihnen.' },
        { q: 'Was kostet die Vermittlung?', a: 'Sie zahlen eine einmalige Vermittlungsprämie je Mitarbeiter, ohne Anzahlung. Die Rechnung kommt erst nach 30 Arbeitstagen; scheidet der Mitarbeiter vorher aus, zahlen Sie nichts.' },
      ],
      sources: [
        { label: 'Bundesrat, Drucksache 636/26: Neunte Verordnung zur Änderung der Beschäftigungsverordnung', url: 'https://dserver.bundestag.de/brd/2026/0636-26.pdf' },
        { label: 'Zentralverband Deutsches Baugewerbe: Halbierung der Westbalkanregelung gestoppt (18.12.2026)', url: 'https://www.presseportal.de/pm/24058/6413343' },
        { label: 'Handelsblatt: Bundesrat nimmt Verordnung von der Tagesordnung (17.12.2026)', url: 'https://www.handelsblatt.com/politik/deutschland/migration-union-will-weniger-westbalkan-arbeiter-und-scheitert-vorerst/100278515.html' },
        { label: 'Bundesagentur für Arbeit: BA plädiert für unverändertes Kontingent', url: 'https://www.arbeitsagentur.de/presse/2026-40-hohe-arbeitsmarktintegration-bei-westbalkan-regelung-ba-plaediert-fuer-unveraendertes-kontingent' },
        { label: '§ 26 BeschV – Beschäftigung bestimmter Staatsangehöriger', url: 'https://www.gesetze-im-internet.de/beschv_2013/__26.html' },
      ],
    },
    en: {
      title: 'Western Balkans Regulation 2027: Quota Cut on Hold | SION',
      description: 'The Bundesrat put the planned halving of the Western Balkans quota on hold on 18 Dec 2026. What this means for employers in 2027 and how to plan now.',
      h1: 'Western Balkans regulation 2027: quota cut on hold – what employers should do now',
      lead: 'The German government wanted to halve the Western Balkans regulation quota from 50,000 to 25,000 from 1 January 2027. On 18 December 2026 the Bundesrat removed the ordinance from its agenda – the current quota continues for now, but nothing is final. If you want to hire staff from Albania, Kosovo, Serbia, North Macedonia, Montenegro or Bosnia and Herzegovina in 2027, still plan early and know the other routes.',
      card: 'Cut to 25,000 on hold: what this means for 2027, what stays the same and five steps for your staff planning.',
      sections: [
        { h: 'What the Bundesrat decided', p: [
          'On 4 November 2026 the German government decided to cut the annual quota from 50,000 to 25,000 first-time approvals by the Federal Employment Agency from 1 January 2027 (Bundesrat document 636/26). The ordinance needs the approval of the Bundesrat.',
          'As of 19 December 2026: the Bundesrat removed the ordinance from the agenda of its session on 18 December 2026. The cut therefore does not take effect on 1 January 2027 as planned; the current quota of 50,000 continues for now. Whether and when the ordinance will be discussed again is open – we will update this page as soon as there is news.',
          'This does not make things easy: according to the Federal Employment Agency, even the quota of 50,000 was not enough for all applications in 2025. Applying early remains important.',
        ] },
        { h: 'What stays the same', list: [
          'The regulation applies to citizens of Albania, Bosnia and Herzegovina, Kosovo, Montenegro, North Macedonia and Serbia.',
          'No recognised vocational qualification is needed – it applies to truck drivers as well as construction, cleaning, kitchens, warehouses or production.',
          'A concrete job offer and the approval of the Federal Employment Agency are required.',
          'Temporary agency work is excluded: the employee is employed directly by your company.',
        ] },
        { h: 'Five steps for your 2027 staff planning', list: [
          'Define your needs early: how many employees do you need in 2027, for which jobs and from when? The earlier the procedure starts, the better.',
          'Prepare a complete job offer: tasks, location, working hours and pay customary in Germany for comparable employees. Incomplete documents cost time.',
          'Plan realistically: approval and the visa appointment often mean several months between job offer and first working day.',
          'Check other routes: EU applicants need no approval. For non-EU truck drivers with an EU licence and Code 95, Section 24a of the Employment Ordinance can apply. For seasonal peaks there is quota-based short-term employment of up to 8 months.',
          'Keep your staff: employees already working for you under the regulation are doubly valuable. Make sure residence permits are extended in time.',
        ] },
        { h: 'How SION Consulting helps', p: [
          'We find applicants from the Western Balkans, the EU and non-EU countries, check experience and documents and introduce suitable candidates. We prepare the documents for the Federal Employment Agency and the German mission abroad with you. Employees are hired directly by you; the invoice only comes after 30 working days.',
        ] },
      ],
      faq: [
        { q: 'Will the 25,000 quota apply from 2027?', a: 'Not as of 19 December 2026. The Bundesrat removed the ordinance from its agenda on 18 December 2026, so the quota of 50,000 approvals per year continues for now. The government can submit the ordinance again – a final decision is still pending.' },
        { q: 'Which jobs does the Western Balkans regulation cover?', a: 'Employment of any kind, without a recognised vocational qualification – for example truck drivers, construction helpers, cleaners, kitchen helpers or warehouse staff. Temporary agency work is excluded.' },
        { q: 'What alternatives exist if the quota gets tight?', a: 'Applicants with EU citizenship, skilled workers with a recognised qualification, Section 24a of the Employment Ordinance for truck drivers and quota-based short-term employment for seasonal peaks. Which route fits depends on the job and the applicant – we clarify it with you in advance.' },
        { q: 'What does recruitment cost?', a: 'You pay a one-off placement fee per employee, with no deposit. The invoice only comes after 30 working days; if the employee leaves before then, you pay nothing.' },
      ],
      sources: [
        { label: 'Bundesrat document 636/26: Ninth ordinance amending the Employment Ordinance (German)', url: 'https://dserver.bundestag.de/brd/2026/0636-26.pdf' },
        { label: 'German Construction Federation (ZDB): halving of the Western Balkans regulation stopped, 18 Dec 2026 (German)', url: 'https://www.presseportal.de/pm/24058/6413343' },
        { label: 'Handelsblatt: Bundesrat removes ordinance from its agenda, 17 Dec 2026 (German)', url: 'https://www.handelsblatt.com/politik/deutschland/migration-union-will-weniger-westbalkan-arbeiter-und-scheitert-vorerst/100278515.html' },
        { label: 'Federal Employment Agency: BA argues for unchanged quota (German)', url: 'https://www.arbeitsagentur.de/presse/2026-40-hohe-arbeitsmarktintegration-bei-westbalkan-regelung-ba-plaediert-fuer-unveraendertes-kontingent' },
        { label: 'Section 26 BeschV – employment of certain nationals (German)', url: 'https://www.gesetze-im-internet.de/beschv_2013/__26.html' },
      ],
    },
  },
  rgBus: {
    key: 'rgBus', icon: 'bus', updated: '2026-12-11', related: ['bus', 'lkw', 'personalvermittlung'],
    de: {
      title: 'Busfahrer aus dem Ausland einstellen: D-Schein & Code 95',
      description: 'Busfahrer aus dem Ausland einstellen: Führerschein D/DE, Code 95, § 24a BeschV und Umschreibung nach Anlage 11 FeV – verständlich erklärt für Busunternehmen.',
      h1: 'Busfahrer aus dem Ausland einstellen: Führerschein, Code 95 und Zustimmung',
      lead: 'Busunternehmen und Verkehrsbetriebe suchen zunehmend im Ausland nach Fahrern. Ob ein Busfahrer sofort starten kann oder erst qualifiziert werden muss, hängt von drei Dingen ab: Fahrerlaubnis, Berufskraftfahrerqualifikation und Aufenthaltsrecht. Dieser Ratgeber erklärt die Wege für Arbeitgeber.',
      card: 'Führerschein D/DE, Code 95, § 24a BeschV und Anlage 11 FeV – welche Fahrer sofort starten können und welche erst qualifiziert werden.',
      sections: [
        { h: 'Was ein Busfahrer in Deutschland braucht', list: [
          'Eine in Deutschland gültige Fahrerlaubnis der Klasse D oder DE (für Kleinbusse mit bis zu 16 Fahrgastplätzen D1).',
          'Die Berufskraftfahrerqualifikation: Grundqualifikation oder beschleunigte Grundqualifikation, nachgewiesen mit Schlüsselzahl 95 oder Fahrerqualifizierungsnachweis. Sie ist zusätzlich zum Führerschein nötig.',
          'Weiterbildung: 35 Stunden alle fünf Jahre, damit die Qualifikation gültig bleibt.',
          'Eine Fahrerkarte für Fahrzeuge mit digitalem Fahrtenschreiber.',
          'Für Staatsangehörige außerhalb von EU und EWR: einen deutschen Aufenthaltstitel zur Beschäftigung (§ 19c Abs. 1 AufenthG) mit Zustimmung der Bundesagentur für Arbeit nach § 24a BeschV.',
        ] },
        { h: 'Fahrer aus der EU oder mit EU-Führerschein und Code 95', p: [
          'EU- und EWR-Bürger brauchen keine Arbeitserlaubnis. Ihr Führerschein gilt in Deutschland, ebenso die in der EU erworbene Berufskraftfahrerqualifikation.',
          'Viele Busfahrer aus Drittstaaten leben und arbeiten bereits in einem anderen EU-Land und haben dort einen EU-Führerschein und Code 95 erworben. Ein Aufenthaltstitel aus Polen, Litauen oder einem anderen EU-Land erlaubt aber keine feste Anstellung in Deutschland. Sie brauchen einen deutschen Aufenthaltstitel; die Bundesagentur für Arbeit kann nach § 24a Abs. 1 BeschV zustimmen, weil Fahrerlaubnis und Qualifikation schon vorhanden sind. Das beschleunigte Fachkräfteverfahren kann die Visumserteilung verkürzen.',
        ] },
        { h: 'Fahrer mit Führerschein aus einem Drittstaat', p: [
          'Mit einem Führerschein aus einem Staat außerhalb von EU und EWR darf in Deutschland nur befristet gefahren werden; für den gewerblichen Busverkehr fehlt in der Regel die Berufskraftfahrerqualifikation. Der Führerschein muss umgeschrieben werden.',
          'Ob die Klasse D ohne Prüfung umgeschrieben werden kann, regelt Anlage 11 der Fahrerlaubnis-Verordnung für jedes Land und jede Klasse einzeln. Steht ein Land nicht in Anlage 11, muss der Fahrer die theoretische und die praktische Prüfung in Deutschland ablegen. Die Liste wird geändert – laut IHK wurden zuletzt zum Beispiel Montenegro und die Ukraine aufgenommen. Prüfen Sie deshalb immer die aktuelle Fassung.',
          'Eine Berufskraftfahrerqualifikation aus einem Drittstaat wird in der Regel nicht anerkannt. Dann ist die (beschleunigte) Grundqualifikation mit Prüfung bei der IHK nötig. Ausnahme Besitzstand: Wer die Fahrerlaubnis der D-Klassen schon vor dem 10. September 2008 hatte, gilt als grundqualifiziert und braucht nur die Weiterbildung.',
        ] },
        { h: 'Qualifizierung in Deutschland nach § 24a Abs. 2 BeschV', p: [
          'Fehlen die EU-Fahrerlaubnis, die Grundqualifikation oder beides, kann die Bundesagentur für Arbeit der Einreise für die Qualifizierung zustimmen. Voraussetzung ist unter anderem ein konkretes Arbeitsplatzangebot als Busfahrer für die Zeit danach. Während der Qualifizierung darf die Person noch nicht als Busfahrer arbeiten.',
          'Planen Sie für diesen Weg Fahrschule, Prüfungen, Grundqualifikation und Deutschkenntnisse ein. Er dauert deutlich länger als die Einstellung eines Fahrers, der Führerschein und Code 95 schon mitbringt.',
        ] },
        { h: 'So läuft die Einstellung ab', list: [
          'Bedarf festlegen: Linienverkehr, Reiseverkehr oder Schülerverkehr, Anzahl, Einsatzort, Start, nötige Deutschkenntnisse.',
          'Unterlagen prüfen: Führerschein mit Ausstellungsland und Klassen, Code 95 oder Fahrerqualifizierungsnachweis, Fahrerkarte, Berufserfahrung.',
          'Weg klären: sofortige Beschäftigung (§ 24a Abs. 1 BeschV) oder Qualifizierung in Deutschland (§ 24a Abs. 2 BeschV).',
          'Arbeitsvertrag und Zustimmung der Bundesagentur für Arbeit, danach Visum bei der deutschen Auslandsvertretung.',
          'Nach der Einreise: Anmeldung, gegebenenfalls Umschreibung des Führerscheins, Einarbeitung auf Linien und Fahrzeugen.',
        ] },
        { h: 'Wie SION Consulting hilft', p: [
          'Wir suchen Busfahrer in Deutschland, in der EU und – wo rechtlich möglich – in Drittstaaten, prüfen Führerschein und Qualifikation vor der Vorstellung und unterstützen bei Unterlagen und Terminen. Die Fahrer werden direkt bei Ihnen angestellt; verbindlich entscheiden die zuständigen Behörden.',
        ] },
      ],
      faq: [
        { q: 'Darf ein Busfahrer mit Code 95 aus Polen in Deutschland fahren?', a: 'Ja, Führerschein und Berufskraftfahrerqualifikation aus einem EU-Land gelten in Deutschland. Ist der Fahrer kein EU-Bürger, braucht er für eine feste Stelle in Deutschland zusätzlich einen deutschen Aufenthaltstitel mit Zustimmung der Bundesagentur für Arbeit.' },
        { q: 'Gilt § 24a BeschV auch für Busfahrer?', a: 'Ja. Die Vorschrift gilt für Berufskraftfahrer im Güterkraftverkehr und im Personenverkehr mit Kraftomnibussen.' },
        { q: 'Wie lange darf ein Busfahrer mit einem Führerschein aus einem Drittstaat fahren?', a: 'Privat darf er nach der Wohnsitznahme in Deutschland noch bis zu sechs Monate fahren. Für den gewerblichen Busverkehr braucht er in der Regel vorher die Umschreibung und die Berufskraftfahrerqualifikation.' },
        { q: 'Kann ich Busfahrer über Zeitarbeit aus dem Ausland holen?', a: 'Für Drittstaatsangehörige, deren Beschäftigung eine Zustimmung der Bundesagentur für Arbeit braucht, ist Leiharbeit in der Regel ausgeschlossen. Der Fahrer wird direkt bei Ihnen angestellt.' },
      ],
      sources: [
        { label: '§ 24a Beschäftigungsverordnung (BeschV)', url: 'https://www.gesetze-im-internet.de/beschv_2013/__24a.html' },
        { label: 'Anlage 11 Fahrerlaubnis-Verordnung (FeV)', url: 'https://www.gesetze-im-internet.de/fev_2010/anlage_11.html' },
        { label: 'Make it in Germany: Berufskraftfahrer aus Drittstaaten', url: 'https://www.make-it-in-germany.com/de/unternehmen/einreise/arbeitsmarktzulassung/berufskraftfahrer' },
        { label: 'IHK Heilbronn-Franken: Grundqualifikation von Busfahrern', url: 'https://www.ihk.de/heilbronn-franken/produktmarken/branchen/verkehr/berufskraftfahrerqualifikation/grundqualifikation-und-beschleunigte-grundqualifikation-von-busfahrern-4892842' },
      ],
    },
    en: {
      title: 'Hiring Bus Drivers from Abroad: Licence D & Code 95',
      description: 'Hiring bus drivers from abroad in Germany: licence D/DE, Code 95, section 24a BeschV and licence conversion under Annex 11 FeV – explained for bus companies.',
      h1: 'Hiring bus drivers from abroad: licence, Code 95 and approval',
      lead: 'Bus companies and transport operators in Germany increasingly look abroad for drivers. Whether a bus driver can start right away or first needs qualification depends on three things: driving licence, professional driver qualification and right of residence. This guide explains the routes for employers.',
      card: 'Licence D/DE, Code 95, section 24a BeschV and Annex 11 FeV – which drivers can start right away and which need qualification first.',
      sections: [
        { h: 'What a bus driver needs in Germany', list: [
          'A driving licence of class D or DE valid in Germany (D1 for minibuses with up to 16 passenger seats).',
          'The professional driver qualification: initial or accelerated initial qualification, shown by Code 95 or a driver qualification card. It is required in addition to the licence.',
          'Periodic training: 35 hours every five years to keep the qualification valid.',
          'A tachograph card for vehicles with a digital tachograph.',
          'For nationals from outside the EU and EEA: a German residence permit for employment (section 19c(1) Residence Act) with approval of the Federal Employment Agency under section 24a BeschV.',
        ] },
        { h: 'Drivers from the EU or with an EU licence and Code 95', p: [
          'EU and EEA citizens do not need a work permit. Their licence is valid in Germany, as is a professional driver qualification obtained in the EU.',
          'Many bus drivers from non-EU countries already live and work in another EU country and obtained an EU licence and Code 95 there. A residence permit from Poland, Lithuania or another EU country does not allow permanent employment in Germany, though. They need a German residence permit; the Federal Employment Agency can approve it under section 24a(1) BeschV because licence and qualification already exist. The fast-track procedure for skilled workers can shorten the visa process.',
        ] },
        { h: 'Drivers with a licence from a non-EU country', p: [
          'A licence from outside the EU and EEA may only be used in Germany for a limited time; for commercial bus transport the professional driver qualification is usually missing. The licence has to be converted.',
          'Whether class D can be converted without a test is set out in Annex 11 of the Driving Licence Ordinance for each country and class. If a country is not listed in Annex 11, the driver has to pass the theory and practical test in Germany. The list changes – according to the IHK, Montenegro and Ukraine were recently added, for example. Always check the current version.',
          'A professional driver qualification from a non-EU country is usually not recognised. The (accelerated) initial qualification with an IHK exam is then required. Exception for existing rights: anyone who held a D-class licence before 10 September 2008 counts as initially qualified and only needs periodic training.',
        ] },
        { h: 'Qualification in Germany under section 24a(2) BeschV', p: [
          'If the EU licence, the initial qualification or both are missing, the Federal Employment Agency can approve entry for qualification. One requirement is a concrete job offer as a bus driver for the time afterwards. During the qualification phase the person may not yet work as a bus driver.',
          'For this route, plan for driving school, exams, initial qualification and German language skills. It takes considerably longer than hiring a driver who already has the licence and Code 95.',
        ] },
        { h: 'How hiring works', list: [
          'Define the need: scheduled services, coach or school transport, number, location, start, required German level.',
          'Check documents: licence with issuing country and classes, Code 95 or driver qualification card, tachograph card, work experience.',
          'Clarify the route: immediate employment (section 24a(1) BeschV) or qualification in Germany (section 24a(2) BeschV).',
          'Employment contract and approval of the Federal Employment Agency, then the visa at the German mission abroad.',
          'After arrival: registration, licence conversion if needed, induction on routes and vehicles.',
        ] },
        { h: 'How SION Consulting helps', p: [
          'We look for bus drivers in Germany, in the EU and – where legally possible – in non-EU countries, check licence and qualification before introducing them and help with documents and appointments. The drivers are employed directly by you; the competent authorities make the binding decision.',
        ] },
      ],
      faq: [
        { q: 'Can a bus driver with Code 95 from Poland drive in Germany?', a: 'Yes, a licence and professional driver qualification from an EU country are valid in Germany. If the driver is not an EU citizen, a permanent job in Germany also requires a German residence permit with approval of the Federal Employment Agency.' },
        { q: 'Does section 24a BeschV also apply to bus drivers?', a: 'Yes. It covers professional drivers in goods transport and in passenger transport by bus.' },
        { q: 'How long may a bus driver with a non-EU licence drive?', a: 'Privately for up to six months after taking up residence in Germany. For commercial bus transport the conversion and the professional driver qualification are usually needed first.' },
        { q: 'Can I bring bus drivers from abroad through temporary staffing?', a: 'For non-EU nationals whose employment needs approval from the Federal Employment Agency, temporary agency work is generally excluded. The driver is employed directly by you.' },
      ],
      sources: [
        { label: 'Section 24a Employment Ordinance (BeschV)', url: 'https://www.gesetze-im-internet.de/beschv_2013/__24a.html' },
        { label: 'Annex 11 Driving Licence Ordinance (FeV)', url: 'https://www.gesetze-im-internet.de/fev_2010/anlage_11.html' },
        { label: 'Make it in Germany: professional drivers from non-EU countries', url: 'https://www.make-it-in-germany.com/de/unternehmen/einreise/arbeitsmarktzulassung/berufskraftfahrer' },
        { label: 'IHK Heilbronn-Franken: initial qualification of bus drivers', url: 'https://www.ihk.de/heilbronn-franken/produktmarken/branchen/verkehr/berufskraftfahrerqualifikation/grundqualifikation-und-beschleunigte-grundqualifikation-von-busfahrern-4892842' },
      ],
    },
  },

  rgReinigung: {
    key: 'rgReinigung', icon: 'sparkle', updated: '2026-12-19', related: ['reinigung', 'saison', 'personalvermittlung'],
    de: {
      title: 'Reinigungskräfte finden: Personal für Gebäudereinigung',
      description: 'Reinigungskräfte für Gebäudereinigung und Facility Management finden: wo Personal herkommt, was im Angebot stehen sollte, Tarif und wie die Vermittlung abläuft.',
      h1: 'Reinigungskräfte finden: so gewinnen Gebäudereinigungen und Facility-Dienstleister Personal',
      lead: 'Die Gebäudereinigung ist das beschäftigungsstärkste Handwerk in Deutschland – und viele Betriebe suchen ständig Personal für Unterhalts-, Büro- und Objektreinigung. Dieser Ratgeber zeigt, wo Sie Reinigungskräfte finden, was ein gutes Stellenangebot enthält und welche Regeln Sie beachten sollten.',
      card: 'Wo Reinigungspersonal herkommt, was ins Angebot gehört, Tarif und Einarbeitung – für Gebäudereinigungen und Facility Management.',
      sections: [
        { h: 'Warum Reinigungspersonal so schwer zu finden ist', p: [
          'Reinigungsarbeit findet oft früh morgens, abends oder am Wochenende statt, häufig in Teilzeit und an wechselnden Objekten. Viele Bewerber suchen dagegen feste Zeiten und einen festen Einsatzort. Dazu kommt eine hohe Fluktuation: Wer neu eingestellt wird, muss oft schnell ersetzt werden.',
          'Gute Chancen haben Betriebe, die klare Einsatzzeiten, einen planbaren Einsatzort und – wo möglich – Vollzeit oder feste Teams anbieten. Für Bewerber aus dem Ausland zählen außerdem Hilfe bei der Wohnungssuche und ein fester Ansprechpartner in den ersten Wochen.',
        ] },
        { h: 'Woher Sie Reinigungskräfte bekommen', list: [
          'Bewerber, die bereits in Deutschland leben und arbeiten dürfen – auch Arbeitgeberwechsler.',
          'Bürger aus EU- und EWR-Staaten: Sie brauchen keine Arbeitserlaubnis und können sofort starten.',
          'Staatsangehörige aus Albanien, Bosnien und Herzegowina, Kosovo, Montenegro, Nordmazedonien und Serbien über die Westbalkanregelung – mit Kontingent und meist mehreren Monaten Vorlauf.',
          'Saisonkräfte für Spitzen (z. B. Hotels) über die kontingentierte kurzzeitige Beschäftigung bis zu 8 Monaten, wenn Ihr Betrieb tarifgebunden ist.',
          'Zeitarbeit ist für Drittstaatsangehörige, deren Beschäftigung eine Zustimmung der Bundesagentur für Arbeit braucht, in der Regel ausgeschlossen – die Anstellung erfolgt direkt bei Ihnen.',
        ] },
        { h: 'Was in ein gutes Stellenangebot gehört', list: [
          'Objektart und Tätigkeiten: Unterhaltsreinigung, Büro, Praxis, Industrie, Glas oder Sonderreinigung.',
          'Einsatzzeiten und Wochenstunden – ehrlich, auch wenn es früh oder spät ist.',
          'Einsatzort oder Einsatzgebiet und ob ein Führerschein oder Fahrzeug nötig ist.',
          'Lohngruppe nach Tarif und Zuschläge.',
          'Einarbeitung, Arbeitskleidung und wer der Ansprechpartner vor Ort ist.',
        ] },
        { h: 'Tarif und Branchenmindestlohn', p: [
          'Im Gebäudereiniger-Handwerk gelten allgemeinverbindliche Tarifverträge. Der Branchenmindestlohn liegt über dem gesetzlichen Mindestlohn und gilt für alle gewerblich Beschäftigten in der Gebäudereinigung, unabhängig von der Tarifbindung des Betriebs.',
          'Der Mindestlohn-Tarifvertrag läuft Ende 2026 aus; die Tarifparteien verhandeln über die Löhne ab 2027. Prüfen Sie deshalb vor jedem Angebot die aktuelle Lohngruppe. Bei Einstellungen aus dem Ausland prüft die Bundesagentur für Arbeit außerdem, ob die Bedingungen mit vergleichbaren inländischen Beschäftigten übereinstimmen.',
        ] },
        { h: 'Einarbeitung und Bindung', list: [
          'Unterweisung zu Reinigungsmitteln, Gefahrstoffen und Arbeitsschutz vor dem ersten Einsatz.',
          'Ein fester Ansprechpartner in den ersten Wochen – besonders für Kräfte, die neu in Deutschland sind.',
          'Einfache, schriftliche Objektpläne; bei Bedarf in einfachem Deutsch oder Englisch.',
          'Möglichst feste Teams und Objekte: Das senkt die Fluktuation spürbar.',
        ] },
        { h: 'Wie SION Consulting hilft', p: [
          'Wir suchen Reinigungskräfte in Deutschland, der EU und – wo rechtlich möglich – im Westbalkan, prüfen Erfahrung und Unterlagen und stellen Ihnen passende Kandidaten vor. Bei Einstellungen aus dem Ausland bereiten wir die Unterlagen für die Bundesagentur für Arbeit und die Auslandsvertretung mit Ihnen vor. Die Mitarbeiter werden direkt bei Ihnen angestellt; die Rechnung kommt erst nach 30 Arbeitstagen.',
        ] },
      ],
      faq: [
        { q: 'Wie schnell bekomme ich Reinigungskräfte?', a: 'Kandidaten, die bereits in Deutschland oder der EU leben, können oft innerhalb weniger Wochen starten. Über die Westbalkanregelung dauert es wegen Zustimmung und Visumtermin meist mehrere Monate.' },
        { q: 'Gilt der Branchenmindestlohn auch für Reinigungskräfte aus dem Ausland?', a: 'Ja. Der allgemeinverbindliche Branchenmindestlohn gilt für alle gewerblich Beschäftigten in der Gebäudereinigung in Deutschland, unabhängig von ihrer Herkunft.' },
        { q: 'Vermitteln Sie auch für mehrere Objekte oder Standorte?', a: 'Ja. Nennen Sie uns Objekte, Einsatzzeiten und Anzahl pro Standort – wir sagen Ihnen vorab, wie viele Kandidaten realistisch sind und ab wann.' },
        { q: 'Ist das Zeitarbeit?', a: 'Nein. Die Reinigungskräfte werden direkt bei Ihnen angestellt. Sie zahlen eine einmalige Vermittlungsprämie, ohne Anzahlung; die Rechnung kommt erst nach 30 Arbeitstagen.' },
      ],
      sources: [
        { label: 'Bundesinnungsverband des Gebäudereiniger-Handwerks: Tarifpolitik', url: 'https://www.die-gebaeudedienstleister.de/die-branche/tarifpolitik/' },
        { label: 'Deutsche Handwerks Zeitung: Tariflohn in der Gebäudereinigung', url: 'https://www.deutsche-handwerks-zeitung.de/tariflohn-gebaeudereinigung-2025-2026-337962/' },
        { label: '§ 26 BeschV – Westbalkanregelung', url: 'https://www.gesetze-im-internet.de/beschv_2013/__26.html' },
        { label: '§ 15d BeschV – kontingentierte kurzzeitige Beschäftigung', url: 'https://www.gesetze-im-internet.de/beschv_2013/__15d.html' },
      ],
    },
    en: {
      title: 'Finding Cleaning Staff for Building Cleaning in Germany',
      description: 'Finding cleaning staff for building cleaning and facility management in Germany: where staff come from, what a job offer needs, collective pay and onboarding.',
      h1: 'Finding cleaning staff: how building cleaning and facility companies win staff',
      lead: 'Building cleaning is the largest trade in Germany by number of employees – and many companies are constantly looking for staff for maintenance, office and commercial cleaning. This guide shows where to find cleaning staff, what a good job offer contains and which rules apply.',
      card: 'Where cleaning staff come from, what belongs in the offer, collective pay and onboarding – for building cleaning and facility management.',
      sections: [
        { h: 'Why cleaning staff are hard to find', p: [
          'Cleaning work often takes place early in the morning, in the evening or at weekends, frequently part-time and at changing sites. Many applicants, on the other hand, look for fixed hours and a fixed place of work. On top of that, turnover is high: new hires often have to be replaced quickly.',
          'Companies that offer clear working hours, a predictable site and – where possible – full-time work or fixed teams have good chances. For applicants from abroad, help with finding accommodation and a fixed contact person in the first weeks also count.',
        ] },
        { h: 'Where to get cleaning staff', list: [
          'Applicants who already live in Germany and are allowed to work – including people changing employer.',
          'Citizens of EU and EEA countries: they need no work permit and can start right away.',
          'Nationals of Albania, Bosnia and Herzegovina, Kosovo, Montenegro, North Macedonia and Serbia under the Western Balkans regulation – with a quota and usually several months of lead time.',
          'Seasonal workers for peaks (e.g. hotels) through quota-based short-term employment of up to 8 months, if your company is bound by a collective agreement.',
          'For non-EU nationals whose employment needs approval from the Federal Employment Agency, temporary agency work is generally excluded – they are employed directly by you.',
        ] },
        { h: 'What belongs in a good job offer', list: [
          'Type of site and tasks: maintenance, office, medical practice, industrial, glass or special cleaning.',
          'Working hours and weekly hours – honestly, even if they are early or late.',
          'Place or area of work and whether a driving licence or vehicle is needed.',
          'Pay group under the collective agreement and supplements.',
          'Induction, work clothing and who the contact person on site is.',
        ] },
        { h: 'Collective pay and sector minimum wage', p: [
          'In the German building cleaning trade, generally binding collective agreements apply. The sector minimum wage is above the statutory minimum wage and applies to all commercial employees in building cleaning, regardless of whether the company is bound by a collective agreement.',
          'The minimum wage agreement expires at the end of 2026; the parties are negotiating pay from 2027. Check the current pay group before every offer. When hiring from abroad, the Federal Employment Agency also checks that conditions match those of comparable domestic employees.',
        ] },
        { h: 'Onboarding and retention', list: [
          'Instruction on cleaning agents, hazardous substances and occupational safety before the first assignment.',
          'A fixed contact person in the first weeks – especially for staff who are new to Germany.',
          'Simple written site plans; in plain German or English if needed.',
          'Fixed teams and sites where possible: this noticeably reduces turnover.',
        ] },
        { h: 'How SION Consulting helps', p: [
          'We look for cleaning staff in Germany, the EU and – where legally possible – the Western Balkans, check experience and documents and introduce suitable candidates. For hires from abroad we prepare the documents for the Federal Employment Agency and the German mission with you. Employees are hired directly by you; the invoice only comes after 30 working days.',
        ] },
      ],
      faq: [
        { q: 'How quickly can I get cleaning staff?', a: 'Candidates who already live in Germany or the EU can often start within a few weeks. Under the Western Balkans regulation it usually takes several months because of the approval and the visa appointment.' },
        { q: 'Does the sector minimum wage also apply to cleaning staff from abroad?', a: 'Yes. The generally binding sector minimum wage applies to all commercial employees in building cleaning in Germany, regardless of their origin.' },
        { q: 'Do you recruit for several sites or locations?', a: 'Yes. Tell us the sites, working hours and number per location – we tell you in advance how many candidates are realistic and from when.' },
        { q: 'Is this temporary staffing?', a: 'No. The cleaning staff are employed directly by you. You pay a one-off placement fee with no deposit; the invoice only comes after 30 working days.' },
      ],
      sources: [
        { label: 'Federal guild of the building cleaning trade: collective bargaining (German)', url: 'https://www.die-gebaeudedienstleister.de/die-branche/tarifpolitik/' },
        { label: 'Deutsche Handwerks Zeitung: pay in building cleaning (German)', url: 'https://www.deutsche-handwerks-zeitung.de/tariflohn-gebaeudereinigung-2025-2026-337962/' },
        { label: 'Section 26 BeschV – Western Balkans regulation (German)', url: 'https://www.gesetze-im-internet.de/beschv_2013/__26.html' },
        { label: 'Section 15d BeschV – quota-based short-term employment (German)', url: 'https://www.gesetze-im-internet.de/beschv_2013/__15d.html' },
      ],
    },
  },
  rgBaumaschinen: {
    key: 'rgBaumaschinen', icon: 'helmet', updated: '2026-12-19', related: ['bau', 'saison', 'personalvermittlung'],
    de: {
      title: 'Baggerfahrer & Baumaschinenführer finden: Ratgeber',
      description: 'Baggerfahrer und Baumaschinenführer finden: welche Nachweise nötig sind (DGUV Regel 100-500), was Sie prüfen sollten und wie Sie Fahrer aus dem Ausland einstellen.',
      h1: 'Baggerfahrer und Baumaschinenführer finden: Nachweise, Beauftragung und Wege',
      lead: 'Bagger- und Radladerfahrer gehören zu den gefragtesten Kräften im Tief-, Straßen- und Erdbau. Wer neue Maschinenführer einstellt, muss nicht nur Erfahrung prüfen, sondern auch die Regeln der Berufsgenossenschaft einhalten. Dieser Ratgeber zeigt, worauf es ankommt.',
      card: 'Welche Nachweise Baggerfahrer brauchen, wie Sie sie beauftragen und wie Sie Maschinenführer aus dem Ausland einstellen.',
      sections: [
        { h: 'Wer Erdbaumaschinen führen darf', p: [
          'Nach der DGUV Regel 100-500, Kapitel 2.12 (Betreiben von Erdbaumaschinen) dürfen mit dem selbstständigen Führen oder Warten von Erdbaumaschinen nur Personen beschäftigt werden, die mindestens 18 Jahre alt sind, körperlich und geistig geeignet sind, im Führen oder Warten der Maschine unterwiesen sind und ihre Befähigung dem Unternehmer nachgewiesen haben – und von denen zu erwarten ist, dass sie ihre Aufgaben zuverlässig erfüllen.',
          'Außerdem muss der Unternehmer sie zum Führen der Maschine bestimmen. Die BG BAU empfiehlt, diese Beauftragung schriftlich festzuhalten und die Unterweisung regelmäßig zu wiederholen.',
        ] },
        { h: 'Welche Nachweise es gibt', list: [
          'IHK-Prüfung bzw. Berufsausbildung als Baugeräteführer/Baugeräteführerin.',
          'Lehrgang "Geprüfter Baumaschinenführer/Geprüfte Baumaschinenführerin in der Bauwirtschaft" nach ZUMBau, z. B. Maschinenkategorie Bagger/Lader.',
          'Seminare und Befähigungsnachweise von Bildungsträgern (z. B. TÜV) nach DGUV Regel 100-500.',
          'Langjährige, zeitnah ausgeübte Tätigkeit auf der Maschine – der Unternehmer muss die Befähigung dann selbst prüfen und dokumentieren.',
          'Für Fahrten auf öffentlichen Straßen zusätzlich die passende Fahrerlaubnis für das Fahrzeug.',
        ] },
        { h: 'Was Sie bei Bewerbern prüfen sollten', list: [
          'Maschinentypen und Gewichtsklassen (Mobil- oder Kettenbagger, Radlader, Walze, Grader) und Jahre auf der jeweiligen Maschine.',
          'Einsatzbereiche: Kanalbau, Straßenbau, Leitungsbau, Abbruch, GaLaBau.',
          'Vorhandene Nachweise und Fahrerlaubnisse – im Original oder als Kopie.',
          'Arbeit mit Laser, Maschinensteuerung oder GPS, falls Sie damit arbeiten.',
          'Eine kurze praktische Probe auf Ihrer Baustelle, bevor Sie die schriftliche Beauftragung ausstellen.',
        ] },
        { h: 'Maschinenführer aus dem Ausland einstellen', p: [
          'EU- und EWR-Bürger können ohne Arbeitserlaubnis starten. Staatsangehörige aus Albanien, Bosnien und Herzegowina, Kosovo, Montenegro, Nordmazedonien und Serbien können über die Westbalkanregelung eingestellt werden – auch ohne anerkannte Berufsausbildung, aber mit Kontingent und meist mehreren Monaten Vorlauf. Die vom Bund geplante Halbierung des Kontingents ab 2027 hat der Bundesrat am 18. Dezember 2026 vorerst von der Tagesordnung genommen.',
          'Ausländische Zertifikate werden von der Berufsgenossenschaft nicht automatisch als Befähigungsnachweis anerkannt. Planen Sie deshalb Unterweisung, Probe und gegebenenfalls einen Lehrgang in Deutschland ein, bevor der Fahrer selbstständig auf der Maschine arbeitet.',
        ] },
        { h: 'Wie SION Consulting hilft', p: [
          'Wir suchen Baggerfahrer und Baumaschinenführer in Deutschland, der EU und – wo rechtlich möglich – im Westbalkan, fragen Maschinentypen, Erfahrung und Nachweise vorab ab und stellen Ihnen passende Kandidaten vor. Die Beauftragung und Unterweisung bleibt Ihre Aufgabe als Unternehmer; wir helfen bei Unterlagen und Terminen. Die Mitarbeiter werden direkt bei Ihnen angestellt.',
        ] },
      ],
      faq: [
        { q: 'Braucht ein Baggerfahrer einen "Baggerführerschein"?', a: 'Einen staatlichen Baggerführerschein gibt es nicht. Nötig sind Eignung, Unterweisung und ein Befähigungsnachweis gegenüber dem Unternehmer sowie dessen Beauftragung. Als Nachweis dienen z. B. die Ausbildung zum Baugeräteführer oder ein Lehrgang nach ZUMBau.' },
        { q: 'Muss die Beauftragung schriftlich sein?', a: 'Die BG BAU empfiehlt die schriftliche Beauftragung. So können Sie im Zweifel nachweisen, dass Sie den Fahrer bestimmt und unterwiesen haben.' },
        { q: 'Darf ein Baggerfahrer mit der Maschine auf die Straße?', a: 'Dafür braucht er zusätzlich die passende Fahrerlaubnis für das jeweilige Fahrzeug. Welche Klasse nötig ist, hängt von Maschine und Gewicht ab.' },
        { q: 'Was kostet die Vermittlung?', a: 'Sie zahlen eine einmalige Vermittlungsprämie je Mitarbeiter, ohne Anzahlung. Die Rechnung kommt erst nach 30 Arbeitstagen; scheidet der Mitarbeiter vorher aus, zahlen Sie nichts.' },
      ],
      sources: [
        { label: 'DGUV Regel 100-500, Kapitel 2.12: Betreiben von Erdbaumaschinen', url: 'https://publikationen.dguv.de/media/pdf/f7/bb/ef/R500_212.pdf' },
        { label: 'DGUV Fachbereich Bauwesen: FAQ Erd- und Straßenbau', url: 'https://dguv.de/fb-bauwesen/sachgebiete/tiefbau/erd-und-strassenbau/faq/index.jsp' },
        { label: 'BG BAU: Baustein B 182 – Lader, Muldenfahrzeuge, Planiergeräte', url: 'https://www.bgbau.de/fileadmin/Medien-Objekte/Medien/Bausteine/b_182/b_182.pdf' },
        { label: '§ 26 BeschV – Westbalkanregelung', url: 'https://www.gesetze-im-internet.de/beschv_2013/__26.html' },
      ],
    },
    en: {
      title: 'Finding Excavator & Construction Machine Operators in Germany',
      description: 'Finding excavator and construction machine operators in Germany: required proof (DGUV rule 100-500), what to check and how to hire operators from abroad.',
      h1: 'Finding excavator and construction machine operators: proof, authorisation and routes',
      lead: 'Excavator and wheel loader operators are among the most sought-after workers in civil engineering, road building and earthworks. When hiring new operators, you have to check not only their experience but also follow the rules of the German accident insurance institution. This guide shows what matters.',
      card: 'Which proof operators need, how to authorise them and how to hire machine operators from abroad.',
      sections: [
        { h: 'Who may operate earthmoving machines', p: [
          'Under DGUV rule 100-500, chapter 2.12 (operating earthmoving machines), only persons may independently operate or maintain earthmoving machines who are at least 18, physically and mentally suitable, instructed in operating or maintaining the machine and have proven their competence to the employer – and who can be expected to carry out their tasks reliably.',
          'The employer must also designate them to operate the machine. The construction trade accident insurance (BG BAU) recommends recording this authorisation in writing and repeating the instruction regularly.',
        ] },
        { h: 'What proof exists', list: [
          'IHK exam or vocational training as a construction equipment operator (Baugeräteführer).',
          'Course "Certified construction machine operator in the construction industry" under ZUMBau, e.g. machine category excavator/loader.',
          'Seminars and proof of competence from training providers (e.g. TÜV) under DGUV rule 100-500.',
          'Many years of recent work on the machine – the employer then has to check and document competence himself.',
          'For driving on public roads, a suitable driving licence for the vehicle as well.',
        ] },
        { h: 'What to check with applicants', list: [
          'Machine types and weight classes (wheeled or crawler excavator, wheel loader, roller, grader) and years on each machine.',
          'Fields of work: sewer construction, road building, pipeline construction, demolition, landscaping.',
          'Existing certificates and driving licences – originals or copies.',
          'Work with laser, machine control or GPS, if you use them.',
          'A short practical test on your site before you issue the written authorisation.',
        ] },
        { h: 'Hiring operators from abroad', p: [
          'EU and EEA citizens can start without a work permit. Nationals of Albania, Bosnia and Herzegovina, Kosovo, Montenegro, North Macedonia and Serbia can be hired under the Western Balkans regulation – even without a recognised qualification, but with a quota and usually several months of lead time. On 18 December 2026 the Bundesrat removed the government\'s planned halving of the quota from 2027 from its agenda for now.',
          'Foreign certificates are not automatically accepted by the accident insurance institution as proof of competence. Plan for instruction, a practical test and possibly a course in Germany before the operator works independently on the machine.',
        ] },
        { h: 'How SION Consulting helps', p: [
          'We look for excavator and construction machine operators in Germany, the EU and – where legally possible – the Western Balkans, ask about machine types, experience and certificates in advance and introduce suitable candidates. Authorisation and instruction remain your task as the employer; we help with documents and appointments. Employees are hired directly by you.',
        ] },
      ],
      faq: [
        { q: 'Does an excavator operator need an "excavator licence"?', a: 'There is no state excavator licence in Germany. What is needed is suitability, instruction, proof of competence to the employer and the employer\'s authorisation. Proof can be, for example, training as a construction equipment operator or a ZUMBau course.' },
        { q: 'Does the authorisation have to be in writing?', a: 'BG BAU recommends written authorisation. That way you can prove, if needed, that you designated and instructed the operator.' },
        { q: 'May an excavator operator drive the machine on public roads?', a: 'That requires a suitable driving licence for the vehicle as well. Which class depends on the machine and its weight.' },
        { q: 'What does recruitment cost?', a: 'You pay a one-off placement fee per employee, with no deposit. The invoice only comes after 30 working days; if the employee leaves before then, you pay nothing.' },
      ],
      sources: [
        { label: 'DGUV rule 100-500, chapter 2.12: operating earthmoving machines (German)', url: 'https://publikationen.dguv.de/media/pdf/f7/bb/ef/R500_212.pdf' },
        { label: 'DGUV construction department: FAQ earthworks and road building (German)', url: 'https://dguv.de/fb-bauwesen/sachgebiete/tiefbau/erd-und-strassenbau/faq/index.jsp' },
        { label: 'BG BAU: module B 182 – loaders, dumpers, graders (German)', url: 'https://www.bgbau.de/fileadmin/Medien-Objekte/Medien/Bausteine/b_182/b_182.pdf' },
        { label: 'Section 26 BeschV – Western Balkans regulation (German)', url: 'https://www.gesetze-im-internet.de/beschv_2013/__26.html' },
      ],
    },
  },
  rgCheckliste: {
    key: 'rgCheckliste', icon: 'doc', updated: '2026-12-07', related: ['lkw', 'westbalkan', 'unternehmen'], lkwCta: true, printable: true,
    de: {
      title: 'CE-Fahrer einstellen: Unterlagen-Checkliste | SION',
      description: 'Checkliste für Speditionen: Welche Unterlagen Sie bei neuen CE-Fahrern prüfen sollten – Führerschein, Code 95, Fahrerkarte, Aufenthaltstitel. Mit Quellen.',
      h1: 'CE-Fahrer einstellen: Welche Unterlagen sollte eine Spedition prüfen?',
      lead: 'Bevor ein neuer CE-Fahrer das erste Mal losfährt, sollten fünf Dinge geprüft und dokumentiert sein. Diese Checkliste zeigt, was Sie sehen sollten, worauf Sie bei Ablaufdaten achten und wo es im Gesetz steht – zum Ausdrucken für Ihre Personalakte.',
      card: 'Führerschein, Code 95, Fahrerkarte, Aufenthaltstitel: was Sie vor dem ersten Einsatz prüfen sollten – mit Quellen und Druckversion.',
      sections: [
        { h: '1. Führerschein Klasse C/CE', p: [
          'Lassen Sie sich den Original-Führerschein zeigen und prüfen Sie, ob die Klasse CE (für Sattel- und Hängerzüge) eingetragen ist. Die Fahrerlaubnis der Klassen C und CE wird längstens für fünf Jahre erteilt (§ 23 FeV) – das Ablaufdatum steht auf der Rückseite in Spalte 11. Notieren Sie es.',
          'Als Halter machen Sie sich nach § 21 StVG strafbar, wenn Sie anordnen oder zulassen, dass jemand Ihr Fahrzeug ohne die erforderliche Fahrerlaubnis führt. Prüfen Sie den Führerschein deshalb vor dem ersten Einsatz und danach regelmäßig, und dokumentieren Sie jede Kontrolle.',
          'Führerscheine aus Drittstaaten müssen in der Regel umgeschrieben werden. Welche Regeln gelten, erklärt unser Ratgeber „Führerschein umschreiben und Code 95“.',
        ] },
        { h: '2. Berufskraftfahrer-Qualifikation (Code 95 / Fahrerqualifizierungsnachweis)', p: [
          'Für den gewerblichen Güterkraftverkehr braucht der Fahrer die Berufskraftfahrer-Qualifikation. Nachgewiesen wird sie durch die Schlüsselzahl 95 im Führerschein oder – seit Mai 2021 in Deutschland – durch den Fahrerqualifizierungsnachweis (FQN), eine eigene Karte.',
          'Die Weiterbildung ist alle fünf Jahre zu wiederholen (§ 5 BKrFQG). Prüfen Sie deshalb das Datum, bis zu dem die Schlüsselzahl 95 bzw. der Nachweis gilt, und planen Sie die nächste Weiterbildung rechtzeitig ein.',
        ] },
        { h: '3. Fahrerkarte für den digitalen Fahrtenschreiber', p: [
          'Für Fahrzeuge mit digitalem oder intelligentem Fahrtenschreiber braucht der Fahrer eine eigene, gültige Fahrerkarte. Sie gilt fünf Jahre ab Personalisierung (§ 5 FPersV). Prüfen Sie Name, Ausstellungsstaat und Ablaufdatum.',
        ] },
        { h: '4. Aufenthaltstitel und Arbeitserlaubnis (Fahrer ohne EU-Staatsangehörigkeit)', p: [
          'Wer in Deutschland einen Ausländer beschäftigt, muss nach § 4a Abs. 5 AufenthG prüfen, ob dessen Aufenthaltstitel die Beschäftigung erlaubt, für die Dauer der Beschäftigung eine Kopie aufbewahren (elektronisch oder auf Papier) und – bei bestimmten Aufenthaltstiteln – der Ausländerbehörde innerhalb von vier Wochen mitteilen, wenn die Beschäftigung vorzeitig endet.',
          'Achtung: Ein Aufenthaltstitel aus einem anderen EU-Staat (z. B. Polen oder Litauen) erlaubt keine Beschäftigung in Deutschland. Der Fahrer braucht dann einen deutschen Aufenthaltstitel mit Zustimmung der Bundesagentur für Arbeit. Mehr dazu im Ratgeber „LKW-Fahrer aus dem Ausland einstellen“.',
        ] },
        { h: '5. Übliche Einstellungsunterlagen', list: [
          'Personalausweis oder Reisepass',
          'Steuer-Identifikationsnummer und Sozialversicherungsnummer',
          'Angabe der Krankenkasse und Bankverbindung',
          'Lebenslauf mit bisherigen Arbeitgebern, Fahrzeugtypen und Einsatzarten',
        ] },
        { h: 'Praxis-Check: Passt der Fahrer zu Ihren Touren?', p: [
          'Unterlagen zeigen, ob ein Fahrer fahren darf – nicht, ob er zu Ihnen passt. Klären Sie im Gespräch und bei einer Probefahrt: Fahrzeugtypen (Sattelzug, Hängerzug, Kühlauflieger, Wechselbrücke), Einsatzarten (Fern-, Nah-, Verteilerverkehr), Erfahrung mit Fahrtenschreiber sowie Lenk- und Ruhezeiten und Sprachkenntnisse für Disposition und Kunden.',
        ] },
        { h: 'Checkliste zum Ausdrucken', checklist: [
          'Führerschein im Original gesehen – Klasse CE eingetragen – gültig bis: ____________',
          'Führerscheinkontrolle dokumentiert – nächste Kontrolle am: ____________',
          'Schlüsselzahl 95 oder Fahrerqualifizierungsnachweis – gültig bis: ____________',
          'Fahrerkarte – Ausstellungsstaat: ________ – gültig bis: ____________',
          'Nur Nicht-EU-Staatsangehörige: deutscher Aufenthaltstitel erlaubt die Beschäftigung – gültig bis: ____________ – Kopie abgelegt',
          'Führerschein aus einem Drittstaat: Umschreibung geklärt – Frist bis: ____________',
          'Ausweis, Steuer-ID, Sozialversicherungsnummer, Krankenkasse, Bankverbindung',
          'Probefahrt bzw. Einweisung auf Fahrzeug und Fahrtenschreiber am: ____________',
        ] },
      ],
      faq: [
        { q: 'Wie oft muss ich den Führerschein meiner Fahrer kontrollieren?', a: 'Das Gesetz nennt keinen festen Rhythmus. Als Halter müssen Sie sich aber davon überzeugen, dass Ihre Fahrer die erforderliche Fahrerlaubnis haben. Üblich sind Kontrollen vor dem ersten Einsatz und danach in regelmäßigen Abständen, zum Beispiel halbjährlich, sowie bei konkretem Anlass. Dokumentieren Sie jede Kontrolle.' },
        { q: 'Gilt ein Code 95 aus einem anderen EU-Land in Deutschland?', a: 'Ja. Die in einem EU-Staat erworbene Berufskraftfahrer-Qualifikation gilt auch in Deutschland. Prüfen Sie wie bei einem deutschen Nachweis das Ablaufdatum.' },
        { q: 'Reicht ein Aufenthaltstitel aus Polen oder Litauen?', a: 'Nein. Der Aufenthaltstitel eines anderen EU-Staates erlaubt keine Beschäftigung in Deutschland. Der Fahrer braucht einen deutschen Aufenthaltstitel, dem die Bundesagentur für Arbeit zustimmen muss.' },
        { q: 'Prüft SION Consulting die Unterlagen?', a: 'Ja. Bevor wir Ihnen einen Fahrer vorstellen, sehen wir uns Führerschein, Code 95 bzw. Fahrerqualifizierungsnachweis, Fahrerkarte, Reisepass und – bei Nicht-EU-Staatsangehörigen – den Aufenthaltsstatus an. Die Pflichten als Arbeitgeber und Halter bleiben bei Ihnen; diese Checkliste hilft bei der eigenen Prüfung.' },
      ],
      sources: [
        { label: '§ 21 StVG – Fahren ohne Fahrerlaubnis (Halterpflicht)', url: 'https://www.gesetze-im-internet.de/stvg/__21.html' },
        { label: '§ 23 FeV – Geltungsdauer der Fahrerlaubnis', url: 'https://www.gesetze-im-internet.de/fev_2010/__23.html' },
        { label: '§ 5 BKrFQG – Weiterbildung der Berufskraftfahrer', url: 'https://www.gesetze-im-internet.de/bkrfqg_2020/__5.html' },
        { label: '§ 5 FPersV – Fahrerkarte', url: 'https://www.gesetze-im-internet.de/fpersv/__5.html' },
        { label: '§ 4a AufenthG – Zugang zur Erwerbstätigkeit (Pflichten des Arbeitgebers)', url: 'https://www.gesetze-im-internet.de/aufenthg_2004/__4a.html' },
      ],
    },
    en: {
      title: 'Hiring CE Drivers: Document Checklist | SION',
      description: 'Checklist for hauliers in Germany: which documents to check for new CE drivers – licence, Code 95, driver card, residence permit. With official sources.',
      h1: 'Hiring CE drivers: which documents should a haulier check?',
      lead: 'Before a new CE driver sets off for the first time, five things should be checked and documented. This checklist shows what to look at, which expiry dates matter and where it is in the law – printable for your personnel file.',
      card: 'Licence, Code 95, driver card, residence permit: what to check before the first trip – with sources and a print version.',
      sections: [
        { h: '1. Class C/CE driving licence', p: [
          'Ask to see the original licence and check that class CE (for articulated and drawbar combinations) is entered. Class C and CE licences are issued for a maximum of five years (Section 23 FeV) – the expiry date is in column 11 on the back. Write it down.',
          'Under Section 21 StVG, a vehicle keeper commits an offence if they order or allow someone to drive their vehicle without the required licence. Check the licence before the first trip and regularly after that, and document every check.',
          'Licences from non-EU countries usually have to be converted. The rules are explained in our guide “Licence conversion and Code 95”.',
        ] },
        { h: '2. Professional driver qualification (Code 95 / driver qualification card)', p: [
          'Commercial road haulage requires the professional driver qualification. It is shown by code 95 on the licence or – in Germany since May 2021 – by the driver qualification card (Fahrerqualifizierungsnachweis, FQN), a separate card.',
          'The periodic training must be repeated every five years (Section 5 BKrFQG). Check the date until which code 95 or the card is valid and plan the next training in good time.',
        ] },
        { h: '3. Driver card for the digital tachograph', p: [
          'For vehicles with a digital or smart tachograph the driver needs their own valid driver card. It is valid for five years from personalisation (Section 5 FPersV). Check the name, issuing country and expiry date.',
        ] },
        { h: '4. Residence permit and work authorisation (drivers without EU citizenship)', p: [
          'Anyone employing a foreign national in Germany must, under Section 4a(5) AufenthG, check whether their residence permit allows the employment, keep a copy for the duration of the employment (electronically or on paper) and – for certain permits – inform the immigration office within four weeks if the employment ends early.',
          'Note: a residence permit from another EU country (e.g. Poland or Lithuania) does not allow employment in Germany. The driver then needs a German residence permit approved by the Federal Employment Agency. More in our guide “Hiring truck drivers from abroad”.',
        ] },
        { h: '5. Standard hiring documents', list: [
          'ID card or passport',
          'Tax identification number and social security number',
          'Health insurance details and bank account',
          'CV with previous employers, vehicle types and kinds of transport',
        ] },
        { h: 'Practical check: does the driver fit your routes?', p: [
          'Documents show whether a driver may drive – not whether he fits your company. Clarify in the interview and on a test drive: vehicle types (articulated, drawbar, reefer, swap body), kinds of transport (long-haul, regional, distribution), experience with the tachograph and driving and rest times, and language skills for dispatch and customers.',
        ] },
        { h: 'Printable checklist', checklist: [
          'Original licence seen – class CE entered – valid until: ____________',
          'Licence check documented – next check on: ____________',
          'Code 95 or driver qualification card – valid until: ____________',
          'Driver card – issuing country: ________ – valid until: ____________',
          'Non-EU citizens only: German residence permit allows the employment – valid until: ____________ – copy filed',
          'Licence from a non-EU country: conversion clarified – deadline: ____________',
          'ID, tax ID, social security number, health insurance, bank account',
          'Test drive or briefing on vehicle and tachograph on: ____________',
        ] },
      ],
      faq: [
        { q: 'How often do I have to check my drivers’ licences?', a: 'The law sets no fixed interval. As the vehicle keeper, however, you must satisfy yourself that your drivers hold the required licence. Common practice is a check before the first trip and then at regular intervals, for example every six months, and whenever there is a specific reason. Document every check.' },
        { q: 'Is a Code 95 from another EU country valid in Germany?', a: 'Yes. A professional driver qualification obtained in an EU country is also valid in Germany. Check the expiry date just as you would for a German one.' },
        { q: 'Is a residence permit from Poland or Lithuania enough?', a: 'No. A residence permit from another EU country does not allow employment in Germany. The driver needs a German residence permit approved by the Federal Employment Agency.' },
        { q: 'Does SION Consulting check the documents?', a: 'Yes. Before we introduce a driver, we look at the licence, Code 95 or driver qualification card, driver card, passport and – for non-EU citizens – the residence status. Your duties as employer and vehicle keeper remain with you; this checklist helps with your own check.' },
      ],
      sources: [
        { label: 'Section 21 StVG – driving without a licence (vehicle keeper duty)', url: 'https://www.gesetze-im-internet.de/stvg/__21.html' },
        { label: 'Section 23 FeV – validity of driving licences', url: 'https://www.gesetze-im-internet.de/fev_2010/__23.html' },
        { label: 'Section 5 BKrFQG – periodic training of professional drivers', url: 'https://www.gesetze-im-internet.de/bkrfqg_2020/__5.html' },
        { label: 'Section 5 FPersV – driver card', url: 'https://www.gesetze-im-internet.de/fpersv/__5.html' },
        { label: 'Section 4a AufenthG – access to employment (employer duties)', url: 'https://www.gesetze-im-internet.de/aufenthg_2004/__4a.html' },
      ],
    },
  },

  rgAusland: {
    key: 'rgAusland', icon: 'globe', updated: '2026-12-19', related: ['lkw', 'westbalkan', 'unternehmen'], lkwCta: true,
    de: {
      title: 'LKW-Fahrer aus dem Ausland einstellen – so geht es 2027',
      description: 'So stellen Sie 2027 LKW-Fahrer aus dem Ausland ein: EU-Bürger, Fahrer mit EU-Führerschein und Code 95, Westbalkanregelung oder § 24a BeschV – mit Ablauf.',
      h1: 'LKW-Fahrer aus dem Ausland einstellen: vier Wege im Überblick',
      lead: 'Welcher Weg für Ihr Unternehmen passt, hängt vor allem von zwei Fragen ab: Welche Staatsangehörigkeit hat der Fahrer – und hat er bereits einen EU-Führerschein mit Berufskraftfahrer-Qualifikation?',
      card: 'Vier Wege im Vergleich: EU-Bürger, Fahrer mit Aufenthalt in der EU, Westbalkanregelung und § 24a BeschV.',
      sections: [
        { h: '1. Fahrer mit EU-Staatsangehörigkeit', p: [
          'Bürgerinnen und Bürger der EU genießen Arbeitnehmerfreizügigkeit. Sie brauchen weder ein Visum noch eine Zustimmung der Bundesagentur für Arbeit und können sofort eingestellt werden.',
          'Ein Führerschein aus einem EU- oder EWR-Staat wird in Deutschland anerkannt. Für die Klassen C und CE gilt eine Besonderheit: Nach dem Umzug nach Deutschland gilt die Fahrerlaubnis höchstens bis fünf Jahre nach ihrer Erteilung. Die in einem EU-Staat erworbene Berufskraftfahrer-Qualifikation (Code 95) gilt auch hier.',
        ] },
        { h: '2. Fahrer aus Drittstaaten, die bereits in der EU fahren', p: [
          'Viele Fahrer aus Drittstaaten arbeiten bereits für Speditionen in anderen EU-Ländern. Sie bringen in der Regel einen EU-Führerschein, Code 95 und Erfahrung im europäischen Fernverkehr mit.',
          'Wichtig: Der Aufenthaltstitel eines anderen EU-Staates erlaubt keine Beschäftigung in Deutschland. Der Fahrer braucht einen deutschen Aufenthaltstitel, dem die Bundesagentur für Arbeit zustimmen muss. Weil Fahrerlaubnis und Qualifikation schon vorhanden sind, kommt dafür § 24a Abs. 1 Beschäftigungsverordnung in Betracht.',
          'Ob Fahrerlaubnis und Qualifikation tatsächlich vorliegen, prüfen die Behörden grundsätzlich nicht mehr selbst – das ist Aufgabe des Arbeitgebers. Wir prüfen die Unterlagen deshalb vor der Vorstellung.',
        ] },
        { h: '3. Fahrer aus dem Westbalkan (Westbalkanregelung)', p: [
          'Staatsangehörige aus Albanien, Bosnien und Herzegowina, Kosovo, Montenegro, Nordmazedonien und Serbien können über die Westbalkanregelung (§ 26 Abs. 2 Beschäftigungsverordnung) in Deutschland arbeiten – auch ohne anerkannte Berufsausbildung. Voraussetzung sind ein konkretes Arbeitsplatzangebot und die Zustimmung der Bundesagentur für Arbeit. Zeitarbeit ist ausgeschlossen.',
          'Die Zahl der Zustimmungen ist begrenzt: derzeit bis zu 50.000 pro Jahr. Die geplante Halbierung auf 25.000 ab 2027 hat der Bundesrat am 18. Dezember 2026 vorerst von der Tagesordnung genommen; das bisherige Kontingent gilt zunächst weiter. Wer über diesen Weg einstellen will, sollte trotzdem früh planen.',
        ] },
        { h: '4. Fahrer aus Drittstaaten ohne EU-Führerschein oder Grundqualifikation', p: [
          'Fehlen EU-Fahrerlaubnis, Grundqualifikation oder beides, kann die Bundesagentur für Arbeit nach § 24a Abs. 2 Beschäftigungsverordnung trotzdem zustimmen. Der Arbeitsvertrag muss den Fahrer dann verpflichten, an den Maßnahmen teilzunehmen, mit denen er die fehlenden Voraussetzungen in Deutschland erwirbt.',
          'Dieser Weg dauert am längsten und verlangt vom Arbeitgeber die meiste Organisation, weil der Fahrer zunächst nicht als Berufskraftfahrer eingesetzt werden kann.',
        ] },
        { h: 'Was Sie als Arbeitgeber in jedem Fall brauchen', list: [
          'Ein konkretes Arbeitsplatzangebot mit Touren, Fahrzeug, Einsatzort und Starttermin',
          'Arbeitsbedingungen und Lohn, wie sie in Deutschland für vergleichbare Fahrer üblich sind',
          'Einen Arbeitsvertrag direkt mit Ihrem Unternehmen',
          'Vollständige Unterlagen für die Bundesagentur für Arbeit und die Auslandsvertretung',
          'Zeit: bei Fahrern aus Drittstaaten oft mehrere Wochen bis Monate, je nach Behörde und Einzelfall',
        ] },
        { h: 'Welcher Weg ist der schnellste?', p: [
          'Am schnellsten sind Fahrer verfügbar, die bereits in Deutschland leben, sowie EU-Bürger. Danach folgen Fahrer aus Drittstaaten, die schon mit EU-Führerschein und Code 95 in der EU fahren. Die Westbalkanregelung dauert wegen Kontingent und Visumterminen oft mehrere Monate.',
          'SION Consulting sucht passende CE-Fahrer, prüft Unterlagen vorab und begleitet die administrativen Schritte bis zum ersten Arbeitstag.',
        ] },
      ],
      faq: [
        { q: 'Darf ein Fahrer mit polnischem oder litauischem Aufenthaltstitel in Deutschland arbeiten?', a: 'Nicht ohne Weiteres. Der Aufenthaltstitel eines anderen EU-Staates erlaubt keine Beschäftigung in Deutschland. Der Fahrer braucht einen deutschen Aufenthaltstitel, dem die Bundesagentur für Arbeit zustimmt.' },
        { q: 'Können ausländische Fahrer über Zeitarbeit beschäftigt werden?', a: 'Bei der Westbalkanregelung ist Zeitarbeit ausgeschlossen. Auch sonst wird die Zustimmung der Bundesagentur für Arbeit bei Leiharbeit in der Regel versagt. Wir vermitteln ausschließlich in direkte Anstellung.' },
        { q: 'Muss der Fahrer Deutsch sprechen?', a: 'Das hängt vom gewählten Weg und von Ihren Anforderungen ab. Die Prüfung zur Grundqualifikation bei der IHK wird auf Deutsch abgelegt. Wir sagen Ihnen vorab ehrlich, welche Sprachkenntnisse ein Kandidat mitbringt.' },
        { q: 'Was kostet die Vermittlung?', a: 'Sie zahlen eine einmalige Vermittlungsprämie je Fahrer, ohne Anzahlung. Die Rechnung kommt erst nach 30 Arbeitstagen; scheidet der Fahrer vorher aus, zahlen Sie nichts.' },
      ],
    },
    en: {
      title: 'Hiring Truck Drivers from Abroad: 4 Routes | SION',
      description: 'Hiring truck drivers from abroad for Germany: four routes compared – EU citizens, drivers living in the EU, the Western Balkans regulation and Section 24a.',
      h1: 'Hiring truck drivers from abroad: four routes at a glance',
      lead: 'Which route suits your company depends mainly on two questions: what is the driver\'s nationality – and does he already hold an EU licence with the professional driver qualification?',
      card: 'Four routes compared: EU citizens, drivers living in the EU, the Western Balkans regulation and Section 24a.',
      sections: [
        { h: '1. Drivers with EU citizenship', p: [
          'EU citizens enjoy freedom of movement for workers. They need neither a visa nor approval from the Federal Employment Agency and can be hired straight away.',
          'A licence from an EU or EEA country is recognised in Germany. Classes C and CE have a special rule: after the move to Germany the licence is valid for at most five years from the date of issue. The professional driver qualification (Code 95) obtained in an EU country is valid here as well.',
        ] },
        { h: '2. Non-EU drivers who already drive in the EU', p: [
          'Many drivers from non-EU countries already work for hauliers in other EU countries. They usually bring an EU licence, Code 95 and experience in European long-haul transport.',
          'Important: a residence permit from another EU country does not allow employment in Germany. The driver needs a German residence permit, which the Federal Employment Agency must approve. Because the licence and qualification already exist, Section 24a(1) of the German Employment Ordinance can apply.',
          'The authorities generally no longer check themselves whether the licence and qualification are in place – that is the employer\'s responsibility. We therefore check the documents before we introduce a driver.',
        ] },
        { h: '3. Drivers from the Western Balkans', p: [
          'Citizens of Albania, Bosnia and Herzegovina, Kosovo, Montenegro, North Macedonia and Serbia can work in Germany under the Western Balkans regulation (Section 26(2) of the Employment Ordinance) – even without a recognised vocational qualification. A concrete job offer and the approval of the Federal Employment Agency are required. Temporary agency work is excluded.',
          'The number of approvals is capped: currently up to 50,000 per year. On 18 December 2026 the Bundesrat put the planned cut to 25,000 from 2027 on hold by removing it from its agenda; the current quota continues for now. Employers who want to use this route should still plan early.',
        ] },
        { h: '4. Non-EU drivers without an EU licence or initial qualification', p: [
          'If the EU licence, the initial qualification or both are missing, the Federal Employment Agency can still approve under Section 24a(2) of the Employment Ordinance. The employment contract must then oblige the driver to take part in the measures through which he obtains the missing requirements in Germany.',
          'This route takes the longest and demands the most organisation from the employer, because the driver cannot work as a professional driver at first.',
        ] },
        { h: 'What you need as an employer in every case', list: [
          'A concrete job offer with routes, vehicle, location and start date',
          'Working conditions and pay that are customary in Germany for comparable drivers',
          'An employment contract directly with your company',
          'Complete documents for the Federal Employment Agency and the German mission abroad',
          'Time: for non-EU drivers often several weeks to months, depending on the authority and the individual case',
        ] },
        { h: 'Which route is the fastest?', p: [
          'Drivers who already live in Germany and EU citizens are available fastest. Next come non-EU drivers who already drive in the EU with an EU licence and Code 95. The Western Balkans regulation often takes several months because of the quota and visa appointments.',
          'SION Consulting finds suitable CE drivers, checks documents in advance and supports the administrative steps up to the first working day.',
        ] },
      ],
      faq: [
        { q: 'May a driver with a Polish or Lithuanian residence permit work in Germany?', a: 'Not automatically. A residence permit from another EU country does not allow employment in Germany. The driver needs a German residence permit approved by the Federal Employment Agency.' },
        { q: 'Can foreign drivers be employed through a temporary agency?', a: 'Under the Western Balkans regulation, temporary agency work is excluded. In other cases too, the Federal Employment Agency generally refuses approval for agency work. We place into direct employment only.' },
        { q: 'Does the driver have to speak German?', a: 'That depends on the route and on your requirements. The initial qualification exam at the Chamber of Industry and Commerce (IHK) is taken in German. We tell you honestly in advance which language skills a candidate has.' },
        { q: 'What does recruitment cost?', a: 'You pay a one-off placement fee per driver, with no deposit. The invoice only comes after 30 working days; if the driver leaves before then, you pay nothing.' },
      ],
    },
  },

  rgFuehrerschein: {
    key: 'rgFuehrerschein', icon: 'idcard', updated: '2026-12-26', related: ['lkw', 'westbalkan'], lkwCta: true,
    de: {
      title: 'Code 95 & LKW-Führerschein umschreiben: Fristen, Unterlagen',
      description: 'Code 95 (Schlüsselzahl 95) und Fahrerqualifizierungsnachweis in Deutschland, ausländischen C/CE-Führerschein umschreiben: Sechs-Monats-Frist, Länder ohne Prüfung, Unterlagen.',
      h1: 'Führerschein umschreiben und Code 95: Was für ausländische LKW-Fahrer gilt',
      lead: 'Ein Fahrer aus dem Ausland braucht in Deutschland zwei Dinge: eine hier gültige Fahrerlaubnis der Klasse C oder CE und die Berufskraftfahrer-Qualifikation. Dieser Ratgeber erklärt beide Themen – für Arbeitgeber und für Fahrer.',
      card: 'Sechs-Monats-Frist, prüfungsfreie Umschreibung, Code 95 und Fahrerqualifizierungsnachweis.',
      sections: [
        { h: 'Das Wichtigste in Kürze', list: [
          'EU-Führerschein: muss nicht umgeschrieben werden – C/CE gilt nach dem Umzug aber höchstens bis fünf Jahre nach Erteilung.',
          'Führerschein aus einem Drittstaat: sechs Monate ab Wohnsitz in Deutschland gültig, danach ist ein deutscher Führerschein nötig.',
          'Albanien, Kosovo, Nordmazedonien, Serbien, Montenegro: C/CE ohne Prüfung umschreibbar (nicht Bosnien und Herzegowina).',
          'Code 95 aus einem EU-Land wird anerkannt. Sonst: beschleunigte Grundqualifikation (140 Stunden) und IHK-Prüfung auf Deutsch.',
          'Seit Mai 2021 gibt es in Deutschland statt des Eintrags im Führerschein den Fahrerqualifizierungsnachweis (Karte).',
        ] },
        { h: 'Führerschein aus einem EU- oder EWR-Staat', p: [
          'Ein gültiger Führerschein aus einem EU- oder EWR-Staat muss grundsätzlich nicht umgeschrieben werden. Für die LKW-Klassen C und CE gilt eine Einschränkung: Nach der Wohnsitznahme in Deutschland gilt die Fahrerlaubnis nur bis fünf Jahre nach ihrer Erteilung, auch wenn der Ausstellungsstaat eine längere Gültigkeit eingetragen hat.',
          'Prüfen Sie deshalb bei der Einstellung das Erteilungsdatum der Klassen C und CE und planen Sie die Verlängerung rechtzeitig.',
        ] },
        { h: 'Führerschein aus einem Drittstaat: sechs Monate Frist', p: [
          'Mit einem Führerschein aus einem Staat außerhalb von EU und EWR darf der Fahrer nach Anmeldung seines Wohnsitzes in Deutschland noch sechs Monate fahren. Danach wird die Fahrerlaubnis nicht mehr anerkannt; er braucht einen deutschen Führerschein.',
          'Der Antrag auf Umschreibung sollte deshalb direkt nach der Einreise gestellt werden. Die Bearbeitung bei der Fahrerlaubnisbehörde kann je nach Stadt mehrere Wochen dauern.',
        ] },
        { h: 'Umschreibung ohne Prüfung: Anlage 11 FeV', p: [
          'Für Staaten, die in Anlage 11 der Fahrerlaubnis-Verordnung aufgeführt sind, entfällt die theoretische und praktische Prüfung ganz oder teilweise – allerdings nur für die dort genannten Klassen.',
          'Für den Westbalkan gilt: Führerscheine aus Albanien, Kosovo, Nordmazedonien, Serbien und Montenegro können auch in den Klassen C und CE ohne Prüfung umgeschrieben werden. Für Führerscheine aus Bosnien und Herzegowina gilt das bei den Klassen C und CE nicht.',
          'Stammt der Führerschein aus einem Staat, der nicht in Anlage 11 steht, muss der Fahrer die theoretische und die praktische Prüfung in Deutschland ablegen.',
        ] },
        { h: 'Unterlagen für die Klassen C und CE', list: [
          'Ausländischer Führerschein im Original, meist mit Übersetzung',
          'Bescheinigung über die augenärztliche Untersuchung',
          'Bescheinigung über die ärztliche Untersuchung zur gesundheitlichen Eignung',
          'Biometrisches Passfoto, Ausweisdokument und Meldebestätigung',
          'Je nach Behörde und Herkunftsstaat weitere Nachweise, zum Beispiel ein Erste-Hilfe-Kurs',
        ] },
        { h: 'Code 95: die Berufskraftfahrer-Qualifikation', p: [
          'Wer gewerblich LKW fährt, braucht neben dem Führerschein die Grundqualifikation. Der übliche Weg für erfahrene Fahrer ist die beschleunigte Grundqualifikation: eine Schulung von 140 Stunden bei einer anerkannten Ausbildungsstätte und eine 90-minütige theoretische Prüfung bei der IHK. Die Prüfung wird auf Deutsch abgelegt.',
          'Danach folgt alle fünf Jahre eine Weiterbildung von 35 Stunden. Eine in einem anderen EU-Staat erworbene Qualifikation mit Code 95 wird in Deutschland anerkannt.',
        ] },
        { h: 'Fahrerqualifizierungsnachweis statt Eintrag im Führerschein', p: [
          'Seit Mai 2021 wird die Schlüsselzahl 95 in Deutschland nicht mehr in den Führerschein eingetragen. Stattdessen stellt die Fahrerlaubnisbehörde den Fahrerqualifizierungsnachweis (FQN) aus – eine Karte im Format des Führerscheins, die der Fahrer mitführen muss.',
        ] },
        { h: 'So unterstützen wir', p: [
          'Wir klären vor der Einstellung, welche Schritte im Einzelfall nötig sind, bereiten mit dem Fahrer die Unterlagen vor und begleiten Termine organisatorisch. Die Entscheidung trifft die zuständige Fahrerlaubnisbehörde.',
        ] },
      ],
      faq: [
        { q: 'Wie lange darf ein Fahrer mit ausländischem Führerschein in Deutschland fahren?', a: 'Mit einem Führerschein aus einem Drittstaat sechs Monate ab Wohnsitznahme in Deutschland. Ein EU-Führerschein bleibt gültig; die Klassen C und CE gelten nach dem Umzug jedoch höchstens bis fünf Jahre nach ihrer Erteilung.' },
        { q: 'Kann ein LKW-Führerschein aus Albanien oder dem Kosovo ohne Prüfung umgeschrieben werden?', a: 'Ja. Führerscheine aus Albanien, Kosovo, Nordmazedonien, Serbien und Montenegro können auch in den Klassen C und CE ohne theoretische und praktische Prüfung umgeschrieben werden. Für Bosnien und Herzegowina gilt das bei C und CE nicht.' },
        { q: 'Was ist der Unterschied zwischen Code 95 und dem Fahrerqualifizierungsnachweis?', a: 'Beides weist die Berufskraftfahrer-Qualifikation nach. In Deutschland wird seit Mai 2021 statt des Eintrags der Schlüsselzahl 95 im Führerschein der Fahrerqualifizierungsnachweis als eigene Karte ausgestellt.' },
        { q: 'Wie lange dauert die beschleunigte Grundqualifikation?', a: 'Die Schulung umfasst im Regelfall 140 Stunden, dazu kommt die 90-minütige Prüfung bei der IHK. Mit Vorbereitung und Prüfungstermin sollten Sie mehrere Wochen einplanen.' },
      ],
    },
    en: {
      title: 'Code 95 & Truck Licence Conversion in Germany: Rules, Documents',
      description: 'Code 95 and the driver qualification card in Germany, plus converting a foreign C/CE licence: six-month rule, countries without a test, documents. For drivers and employers.',
      h1: 'Licence conversion and Code 95: what applies to foreign truck drivers',
      lead: 'A driver from abroad needs two things in Germany: a class C or CE licence that is valid here, and the professional driver qualification. This guide explains both topics – for employers and for drivers.',
      card: 'The six-month rule, conversion without a test, Code 95 and the driver qualification card.',
      sections: [
        { h: 'Key points', list: [
          'EU licence: no conversion needed – but once the driver lives in Germany, C/CE is valid for at most five years from the date of issue.',
          'Licence from a non-EU country: valid for six months after taking up residence in Germany, then a German licence is needed.',
          'Albania, Kosovo, North Macedonia, Serbia, Montenegro: C/CE can be converted without a test (not Bosnia and Herzegovina).',
          'Code 95 from an EU country is recognised. Otherwise: accelerated initial qualification (140 hours) and an IHK exam in German.',
          'Since May 2021, Germany issues a driver qualification card instead of entering code 95 on the licence.',
        ] },
        { h: 'Licence from an EU or EEA country', p: [
          'A valid licence from an EU or EEA country generally does not have to be converted. There is one restriction for truck classes C and CE: once the driver lives in Germany, the licence is only valid until five years after it was issued, even if the issuing country entered a longer validity.',
          'So check the date of issue for classes C and CE when hiring, and plan the renewal in good time.',
        ] },
        { h: 'Licence from a non-EU country: six months', p: [
          'With a licence from a country outside the EU and EEA, the driver may drive for six more months after registering his residence in Germany. After that the licence is no longer recognised and he needs a German licence.',
          'The application for conversion should therefore be made right after arrival. Processing at the licensing authority can take several weeks, depending on the city.',
        ] },
        { h: 'Conversion without a test: Annex 11', p: [
          'For countries listed in Annex 11 of the German Driving Licence Regulation, the theory and practical tests are waived in full or in part – but only for the classes named there.',
          'For the Western Balkans: licences from Albania, Kosovo, North Macedonia, Serbia and Montenegro can be converted without a test, including classes C and CE. For licences from Bosnia and Herzegovina this does not apply to classes C and CE.',
          'If the licence comes from a country that is not listed in Annex 11, the driver has to pass the theory and practical tests in Germany.',
        ] },
        { h: 'Documents for classes C and CE', list: [
          'Original foreign licence, usually with a translation',
          'Certificate of the eye examination by an ophthalmologist',
          'Certificate of the medical examination of fitness to drive',
          'Biometric passport photo, identity document and proof of registered address',
          'Depending on the authority and country of origin, further proof such as a first-aid course',
        ] },
        { h: 'Code 95: the professional driver qualification', p: [
          'Anyone driving a truck commercially needs the initial qualification in addition to the licence. The usual route for experienced drivers is the accelerated initial qualification: 140 hours of training at a recognised training centre and a 90-minute theory exam at the Chamber of Industry and Commerce (IHK). The exam is taken in German.',
          'After that, 35 hours of periodic training are due every five years. A qualification with Code 95 obtained in another EU country is recognised in Germany.',
        ] },
        { h: 'Driver qualification card instead of an entry on the licence', p: [
          'Since May 2021, Germany no longer enters code 95 on the driving licence. Instead, the licensing authority issues the driver qualification card (Fahrerqualifizierungsnachweis) – a card in the format of the licence that the driver must carry.',
        ] },
        { h: 'How we help', p: [
          'Before hiring, we clarify which steps are needed in the individual case, prepare the documents with the driver and help organise appointments. The decision is made by the competent licensing authority.',
        ] },
      ],
      faq: [
        { q: 'How long may a driver with a foreign licence drive in Germany?', a: 'With a licence from a non-EU country, six months from taking up residence in Germany. An EU licence stays valid; however, classes C and CE are valid for at most five years from the date of issue once the driver has moved.' },
        { q: 'Can a truck licence from Albania or Kosovo be converted without a test?', a: 'Yes. Licences from Albania, Kosovo, North Macedonia, Serbia and Montenegro can be converted without a theory or practical test, including classes C and CE. For Bosnia and Herzegovina this does not apply to C and CE.' },
        { q: 'What is the difference between Code 95 and the driver qualification card?', a: 'Both prove the professional driver qualification. Since May 2021, Germany issues the driver qualification card as a separate card instead of entering code 95 on the licence.' },
        { q: 'How long does the accelerated initial qualification take?', a: 'The training normally comprises 140 hours, plus the 90-minute exam at the IHK. Including preparation and the exam date you should allow several weeks.' },
      ],
    },
  },

  rgVermittlung: {
    key: 'rgVermittlung', icon: 'handshake', updated: '2026-11-24', related: ['personalvermittlung', 'unternehmen', 'lkw'],
    de: {
      title: 'Personalvermittlung oder Zeitarbeit? Unterschiede | SION',
      description: 'Personalvermittlung oder Zeitarbeit: Unterschiede bei Arbeitsvertrag, Kosten und Bindung – und was für Arbeitskräfte aus dem Ausland gilt.',
      h1: 'Personalvermittlung oder Zeitarbeit: die Unterschiede für Arbeitgeber',
      lead: 'Beide Modelle bringen Personal ins Unternehmen – aber auf sehr unterschiedliche Weise. Entscheidend ist, wer der Arbeitgeber ist, wie abgerechnet wird und wie lange der Mitarbeiter bleiben soll.',
      card: 'Arbeitsvertrag, Kosten und Bindung im Vergleich – und was für Arbeitskräfte aus dem Ausland gilt.',
      sections: [
        { h: 'Personalvermittlung: Der Mitarbeiter wird bei Ihnen angestellt', p: [
          'Bei der Personalvermittlung sucht und prüft der Vermittler passende Kandidaten. Den Arbeitsvertrag schließt der Mitarbeiter direkt mit Ihrem Unternehmen. Sie zahlen ein einmaliges Vermittlungshonorar; danach fallen nur noch Lohn und Lohnnebenkosten an.',
          'Der Mitarbeiter gehört von Anfang an zu Ihrer Belegschaft. Das Modell passt, wenn Sie Stellen dauerhaft besetzen wollen.',
        ] },
        { h: 'Zeitarbeit: Der Mitarbeiter bleibt beim Verleiher angestellt', p: [
          'Bei der Zeitarbeit (Arbeitnehmerüberlassung) bleibt der Mitarbeiter beim Personaldienstleister angestellt und wird Ihrem Betrieb überlassen. Sie zahlen einen Stundenverrechnungssatz, der Lohn, Nebenkosten und die Marge des Verleihers enthält.',
          'Der Verleiher braucht eine Erlaubnis nach dem Arbeitnehmerüberlassungsgesetz. Derselbe Mitarbeiter darf grundsätzlich höchstens 18 Monate an denselben Betrieb überlassen werden, und nach neun Monaten hat er in der Regel Anspruch auf das gleiche Arbeitsentgelt wie vergleichbare Stammbeschäftigte.',
        ] },
        { h: 'Die Unterschiede auf einen Blick', list: [
          'Arbeitgeber: bei Personalvermittlung Ihr Unternehmen, bei Zeitarbeit der Personaldienstleister',
          'Kosten: einmaliges Honorar gegenüber laufendem Stundensatz',
          'Dauer: unbefristet planbar gegenüber zeitlich begrenzter Überlassung',
          'Flexibilität: Zeitarbeit lässt sich kurzfristig beenden, Personalvermittlung ist auf Dauer angelegt',
          'Bindung: Direkt angestellte Mitarbeiter identifizieren sich meist stärker mit dem Betrieb',
        ] },
        { h: 'Wann passt welches Modell?', p: [
          'Zeitarbeit eignet sich für Auftragsspitzen, Vertretungen und Einsätze, deren Ende absehbar ist. Über viele Monate ist sie wegen des laufenden Stundensatzes meist die teurere Lösung.',
          'Personalvermittlung eignet sich, wenn Sie eine Stelle dauerhaft besetzen und den Mitarbeiter im Unternehmen aufbauen wollen – zum Beispiel feste Fahrer für Ihre Touren.',
        ] },
        { h: 'Besonderheit bei Arbeitskräften aus dem Ausland', p: [
          'Für Arbeitskräfte aus Drittstaaten, deren Beschäftigung die Zustimmung der Bundesagentur für Arbeit braucht, ist Zeitarbeit in der Regel ausgeschlossen: Die Zustimmung wird versagt, wenn die Person als Leiharbeitnehmer tätig werden soll. Das gilt auch für die Westbalkanregelung.',
          'Wer Fahrer, Lager- oder Reinigungskräfte aus dem Westbalkan oder anderen Drittstaaten einstellen will, braucht deshalb die direkte Anstellung – also Personalvermittlung.',
        ] },
        { h: 'So rechnet SION Consulting ab', list: [
          'Einmalige Vermittlungsprämie je Mitarbeiter',
          'Keine Anzahlung',
          'Rechnung erst nach 30 Arbeitstagen',
          'Scheidet der Mitarbeiter vorher aus, zahlen Sie nichts',
        ] },
      ],
      faq: [
        { q: 'Was ist günstiger: Personalvermittlung oder Zeitarbeit?', a: 'Für kurze Einsätze oft die Zeitarbeit, für dauerhafte Stellen in der Regel die Personalvermittlung, weil nach dem einmaligen Honorar nur noch der normale Lohn anfällt.' },
        { q: 'Wer ist bei der Personalvermittlung der Arbeitgeber?', a: 'Ihr Unternehmen. Der Mitarbeiter schließt den Arbeitsvertrag direkt mit Ihnen; der Vermittler ist nicht Vertragspartei.' },
        { q: 'Können Arbeitskräfte aus dem Westbalkan über Zeitarbeit kommen?', a: 'Nein. Bei der Westbalkanregelung ist Zeitarbeit ausgeschlossen. Der Mitarbeiter wird direkt beim Arbeitgeber angestellt.' },
        { q: 'Was passiert, wenn der vermittelte Mitarbeiter schnell wieder geht?', a: 'Bei SION Consulting kommt die Rechnung erst nach 30 Arbeitstagen. Scheidet der Mitarbeiter vorher aus, zahlen Sie nichts.' },
      ],
    },
    en: {
      title: 'Recruitment vs Temporary Staffing in Germany | SION',
      description: 'Recruitment or temporary staffing in Germany: the differences in contract, cost and retention – and what applies to workers from abroad.',
      h1: 'Recruitment or temporary staffing: the differences for employers',
      lead: 'Both models bring staff into your company – but in very different ways. What matters is who the employer is, how you are billed and how long the employee is meant to stay.',
      card: 'Contract, cost and retention compared – and what applies to workers from abroad.',
      sections: [
        { h: 'Recruitment: the employee is employed by you', p: [
          'In recruitment, the agency finds and screens suitable candidates. The employee signs the employment contract directly with your company. You pay a one-off placement fee; after that only wages and non-wage labour costs arise.',
          'The employee belongs to your workforce from day one. The model fits when you want to fill positions permanently.',
        ] },
        { h: 'Temporary staffing: the employee stays with the agency', p: [
          'In temporary staffing (Arbeitnehmerüberlassung), the employee remains employed by the staffing agency and is assigned to your business. You pay an hourly rate that includes the wage, on-costs and the agency\'s margin.',
          'The agency needs a licence under the German Temporary Employment Act. The same employee may generally be assigned to the same business for a maximum of 18 months, and after nine months he is usually entitled to the same pay as comparable permanent staff.',
        ] },
        { h: 'The differences at a glance', list: [
          'Employer: your company in recruitment, the staffing agency in temporary staffing',
          'Cost: a one-off fee versus an ongoing hourly rate',
          'Duration: open-ended versus a time-limited assignment',
          'Flexibility: temporary staffing can be ended at short notice, recruitment is designed for the long term',
          'Retention: directly employed staff usually identify more strongly with the business',
        ] },
        { h: 'Which model fits when?', p: [
          'Temporary staffing suits peaks in orders, cover for absences and assignments with a foreseeable end. Over many months it is usually the more expensive solution because of the ongoing hourly rate.',
          'Recruitment suits you when you want to fill a position permanently and develop the employee within the company – for example permanent drivers for your routes.',
        ] },
        { h: 'A special point for workers from abroad', p: [
          'For workers from non-EU countries whose employment needs the approval of the Federal Employment Agency, temporary staffing is generally excluded: approval is refused if the person is to work as an agency worker. This also applies to the Western Balkans regulation.',
          'Anyone who wants to hire drivers, warehouse or cleaning staff from the Western Balkans or other non-EU countries therefore needs direct employment – that is, recruitment.',
        ] },
        { h: 'How SION Consulting bills', list: [
          'One-off placement fee per employee',
          'No deposit',
          'Invoice only after 30 working days',
          'If the employee leaves before then, you pay nothing',
        ] },
      ],
      faq: [
        { q: 'Which is cheaper: recruitment or temporary staffing?', a: 'For short assignments often temporary staffing; for permanent positions usually recruitment, because after the one-off fee only the normal wage arises.' },
        { q: 'Who is the employer in recruitment?', a: 'Your company. The employee signs the employment contract directly with you; the agency is not a party to the contract.' },
        { q: 'Can workers from the Western Balkans come through temporary staffing?', a: 'No. Under the Western Balkans regulation, temporary agency work is excluded. The employee is employed directly by the employer.' },
        { q: 'What happens if the placed employee leaves quickly?', a: 'With SION Consulting the invoice only comes after 30 working days. If the employee leaves before then, you pay nothing.' },
      ],
    },
  },
};
