// Quellenregister: alle verwendeten Normen, Gesetze und Regelwerke mit Ausgabestand.
// Grundlage für die monatliche Prüfung durch den Neuerungs-Agenten.
// geprueft: Datum und Fundstelle der letzten Prüfung des Ausgabestands (Websuche).
// stand "ungeprüft" heißt: Ausgabe konnte nicht belegt werden.

export const QUELLEN = [
  { id: 'din18340', titel: 'DIN 18340 – VOB/C ATV Trockenbauarbeiten', stand: '2023-09', stufe: 'norm', geprueft: '2026-11-17, dinmedia.de (ersetzt 2019-09)' },
  { id: 'din18299', titel: 'DIN 18299 – VOB/C ATV Allgemeine Regelungen für Bauarbeiten jeder Art', stand: '2023-09', stufe: 'norm', geprueft: '2026-11-17, VOB/C-Ergänzungsband 2023 (DIN Media, Forum Verlag)' },
  { id: 'din18181', titel: 'DIN 18181 – Gipsplatten im Hochbau – Verarbeitung', stand: '2019-04', stufe: 'norm', geprueft: '2026-12-01, trockenbau-ausbau.de (Meldung 12.08.2026)', hinweis: 'Norm-Entwurf DIN 18181:2026-09 veröffentlicht (Kommentierfrist bis 14.10.2026 abgelaufen). Bis zur neuen Ausgabe gilt 2019-04. Bei Erscheinen Lektion prüfen.' },
  { id: 'din18168', titel: 'DIN 18168-1 – Gipsplatten-Deckenbekleidungen und Unterdecken – Teil 1: Anforderungen an die Ausführung', stand: '2007 (Monat ungeprüft)', stufe: 'norm', geprueft: '2026-12-01, trockenbau-ausbau.de (Meldung 12.08.2026)', hinweis: 'Norm-Entwurf DIN 18168-1:2026-09 veröffentlicht, ersetzt nach Erscheinen die Fassung von 2007.' },
  { id: 'din18182', titel: 'DIN 18182-1 – Zubehör für die Verarbeitung von Gipsplatten – Teil 1: Profile aus Stahlblech', stand: '2015-11', stufe: 'norm', geprueft: '2026-12-01, dinmedia.de (ersetzt 2007-12)' },
  { id: 'din18183', titel: 'DIN 18183-1 – Trennwände und Vorsatzschalen aus Gipsplatten mit Metallunterkonstruktionen – Teil 1: Beplankung mit Gipsplatten', stand: '2018-05', stufe: 'norm', geprueft: '2026-11-17, dinmedia.de (ersetzt 2009-05)' },
  { id: 'dinen520', titel: 'DIN EN 520 – Gipsplatten – Begriffe, Anforderungen und Prüfverfahren', stand: 'ungeprüft', stufe: 'norm' },
  { id: 'dinen14195', titel: 'DIN EN 14195 – Metall-Unterkonstruktionsbauteile für Gipsplatten-Systeme', stand: 'ungeprüft', stufe: 'norm' },
  { id: 'din18202', titel: 'DIN 18202 – Toleranzen im Hochbau – Bauwerke', stand: '2019-07', stufe: 'norm', geprueft: '2026-11-17, forum-verlag.com (Artikel 02/2026)', hinweis: 'Neuer Norm-Entwurf DIN 18202:2026-08 (ersetzt Entwurf 2025-09, dinmedia.de, geprüft 2026-12-01). Bis zur neuen Ausgabe gilt 2019-07.' },
  { id: 'din18534', titel: 'DIN 18534-1 – Abdichtung von Innenräumen – Teil 1: Anforderungen, Planungs- und Ausführungsgrundsätze', stand: '2025-10', stufe: 'norm', geprueft: '2026-12-01, dinmedia.de (ersetzt 2017-07)', hinweis: 'Norm-Entwurf DIN 18534-1/A1:2026-09 (Änderung 1: Begriffe, 8.2.1, 8.8, Fugen 8.10, Instandhaltung) veröffentlicht.' },
  { id: 'din4103', titel: 'DIN 4103-1 – Nichttragende innere Trennwände – Anforderungen und Nachweise', stand: '2015-06', stufe: 'norm', geprueft: '2026-12-01, dinmedia.de (ersetzt 1984-07)' },
  { id: 'din4109', titel: 'DIN 4109-1 – Schallschutz im Hochbau – Mindestanforderungen', stand: '2018-01', stufe: 'norm', geprueft: '2026-12-01, dinmedia.de (Entwurf DIN 4109-1:2026-09 angezeigt)', hinweis: 'Norm-Entwurf DIN 4109-1:2026-09 mit angepassten und teils gestrichenen Anforderungswerten. Bis zur neuen Ausgabe gilt 2018-01. Neu erschienen: DIN 4109-35:2026-10 (Bauteilkatalog Elemente, Fenster, Türen).' },
  { id: 'din4102', titel: 'DIN 4102-4 / DIN EN 13501-2 – Feuerwiderstand von Bauteilen (Klassen EI30, EI60, EI90)', stand: 'ungeprüft', stufe: 'norm' },
  { id: 'din4108', titel: 'DIN 4108-7 – Luftdichtheit von Gebäuden', stand: 'ungeprüft', stufe: 'norm' },
  { id: 'geg', titel: 'GModG – Gebäudemodernisierungsgesetz (bis Juli 2026 Gebäudeenergiegesetz GEG)', stand: '2026-07', stufe: 'norm', geprueft: '2026-12-01, gmodg.bund.de (BBSR), haufe.de 30.07.2026: BGBl. 2026 I Nr. 226, erste Regelungen in Kraft seit 29.07.2026', hinweis: 'Weitere Stufen am 01.01.2027, 01.01.2028 und 01.01.2030. Dichtheit der Gebäudehülle § 13, Mindestwärmeschutz § 11 GModG.' },
  { id: 'bauobln', titel: 'BauO Bln – Bauordnung für Berlin', stand: '2026-07', stufe: 'norm', geprueft: '2026-12-01, ak-berlin.de, bbu.de: zuletzt geändert durch Gesetz für einfaches Bauen vom 09.07.2026 (GVBl. Nr. 25 vom 22.07.2026), in Kraft seit 23.07.2026', hinweis: 'Paragrafen nach Musterbauordnung zugeordnet, Wortlaut nicht geprüft (gesetze.berlin.de sperrt automatische Abrufe). Artikel 5 des Änderungsgesetzes tritt erst am 20.01.2027 in Kraft.' },
  { id: 'mbo', titel: 'MBO – Musterbauordnung', stand: '2024-09', stufe: 'norm', geprueft: '2026-12-01, dibt.de (Fassung 2002, zuletzt geändert 26./27.09.2024)', hinweis: 'Bauministerkonferenz hat am 20./21.11.2025 weitere Erleichterungen (Aufstockung, Dachgeschossausbau, Umbau im Bestand) beschlossen; neue Fassung nicht belegt.' },
  { id: 'igg2', titel: 'IGG Merkblatt Nr. 2 – Verspachtelung von Gipsplatten – Oberflächengüten (Industriegruppe Gipsplatten im Bundesverband der Gipsindustrie)', stand: '2017-11', stufe: 'regel', geprueft: '2026-11-17, Merkblatt-PDF (Fußzeile)' },
  { id: 'igg3', titel: 'IGG Merkblatt Nr. 3 – Fugen und Anschlüsse bei Gipsplatten- und Gipsfaserplattenkonstruktionen (Bundesverband der Gipsindustrie)', stand: '2026-02', stufe: 'regel', geprueft: '2026-12-01, farbe.de (Meldung 18.03.2026), gips.de' },
  { id: 'knaufw11', titel: 'Knauf W11 Metallständerwände – Systemdatenblatt (CH-Ausgabe)', stand: '2026-03', stufe: 'regel', geprueft: '2026-11-17, Datenblatt-PDF' },
  { id: 'danogips', titel: 'Danogips Technikblätter Vorsatzschale / Doppelständerwand', stand: 'ungeprüft', stufe: 'regel', geprueft: '2026-11-17, heinze.de (Ausgabedatum nicht ermittelt)' },
  { id: 'rigips18534', titel: 'Rigips – Wassereinwirkungsklassen nach DIN 18534-1 (Herstellerübersicht)', stand: 'ungeprüft', stufe: 'regel', geprueft: '2026-11-17, rigips.de' },
  { id: 'rigipsvr', titel: 'Rigips Verarbeitungsrichtlinien Trockenbau (Plattentypen, Baustellenbedingungen)', stand: '2026-01', stufe: 'regel', geprueft: '2026-11-17, rigips.de PDF' },
  { id: 'rigipsbb', titel: 'Rigips – Baustellenbedingungen (Webseite)', stand: 'ungeprüft', stufe: 'regel', geprueft: '2026-11-17, rigips.de' },
  { id: 'siniatprofil', titel: 'Siniat Produktdatenblätter CW- und UW-Profil (nach DIN EN 14195 / DIN 18182-1)', stand: '2016-01', stufe: 'regel', geprueft: '2026-11-17, siniat.de PDF' },
  { id: 'master', titel: 'Faustregel / Baustellenpraxis (nicht normativ belegt)', stand: '–', stufe: 'faust' },
];

export const quelle = id => QUELLEN.find(q => q.id === id);
