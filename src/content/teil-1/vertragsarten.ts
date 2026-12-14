// PLATZHALTER – Lernziele aus Unterrichtsunterlagen (Teams, Stand 2026-12-12), Stoff überwiegend aus
// Allgemeinwissen in eigenen Worten erstellt, fachlich noch ungeprüft. Keine Rechtsberatung.
import type { Subtopic } from '../types';

export const vertragsarten: Subtopic = {
  id: 'vertragsarten',
  title: 'Kaufvertrag & Kaufvertragsstörungen',
  summary: 'Wie Verträge zustande kommen, was Kauf-, Werk- und Dienstvertrag trennt und was bei Störungen gilt.',
  status: 'platzhalter',
  relevance: 'mittel',
  goals: [
    'Du kannst Rechts- und Geschäftsfähigkeit erklären und die Stufen der Geschäftsfähigkeit nennen.',
    'Du kannst das Zustandekommen eines Kaufvertrags durch zwei übereinstimmende Willenserklärungen erläutern.',
    'Du kannst die rechtliche Bedeutung eines Angebots erklären.',
    'Du kannst die Inhalte eines Kaufvertrags benennen und Verpflichtungs- und Erfüllungsgeschäft unterscheiden.',
    'Du kannst Kauf-, Werk- und Dienstvertrag anhand von Beispielen unterscheiden.',
    'Du kannst Kaufvertragsstörungen erkennen und die Rechte bei mangelhafter Lieferung, Lieferungs- und Zahlungsverzug nennen.',
    'Du kannst die Regeln zum Fernabsatz und zum Widerrufsrecht erläutern.',
  ],
  sources: [
    'Unterricht SOWI, Kann-Liste Grundlagen des Vertragsrechts (Stand 2025-08-21)',
    'Unterricht SOWI, Kann-Liste Fernabsatz und Kaufvertragsstörungen (Stand 2025-09-25)',
    'Unterricht SOWI, Kann-Liste Zahlungsverzug (Stand 2026-01-16)',
    'Unterricht LF2, Kann-Liste Handelskalkulation und Kaufvertrag (Stand 2025-10-30)',
    'Unterricht LF2, Kann-Liste Lernfeld 2 (Stand 2025-11-04)',
    'Unterricht LF2, Lernzettel Prüfungsvorbereitung, Abschnitte Kaufvertrag & Recht sowie Dienst- und Werkvertrag (Stand 2026-03-02)',
    'Allgemeines Fachwissen (BGB-Grundlagen)',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Wer darf überhaupt Verträge schließen?',
        blocks: [
          {
            type: 'text',
            text: 'Dein Betrieb bestellt Notebooks, richtet Netzwerke ein und bietet Support an. Hinter allem stehen **Verträge**. Dafür braucht es Vertragspartner, die rechtlich handeln können.',
          },
          {
            type: 'definition',
            term: 'Rechtsfähigkeit',
            text: 'Fähigkeit, Träger von Rechten und Pflichten zu sein. **Natürliche Personen** (Menschen) ab der Geburt, **juristische Personen** (z. B. GmbH, AG, eingetragener Verein) ab ihrer Gründung bzw. Eintragung.',
          },
          {
            type: 'definition',
            term: 'Geschäftsfähigkeit',
            text: 'Fähigkeit, durch eigene Willenserklärungen **wirksam** Rechtsgeschäfte abzuschließen, z. B. einen Kaufvertrag. Sie hängt beim Menschen vom Alter ab.',
          },
          {
            type: 'tabelle',
            head: ['Alter', 'Geschäftsfähigkeit', 'Folge'],
            rows: [
              ['unter 7 Jahre', 'geschäftsunfähig', 'Eigene Willenserklärungen sind nichtig.'],
              [
                '7 bis 17 Jahre',
                'beschränkt geschäftsfähig',
                'Verträge brauchen die Zustimmung der Eltern. Ausnahmen: Taschengeld, rein rechtlicher Vorteil.',
              ],
              ['ab 18 Jahre', 'voll geschäftsfähig', 'Verträge sind sofort wirksam.'],
            ],
          },
        ],
      },
      {
        kicker: 'Zustandekommen',
        title: 'Zwei Willenserklärungen, die zusammenpassen',
        blocks: [
          {
            type: 'text',
            text: 'Ein Kaufvertrag entsteht durch **zwei übereinstimmende Willenserklärungen**: einen **Antrag** (Angebot) und die **Annahme**. Wer den ersten Schritt macht, ist egal.',
          },
          {
            type: 'liste',
            style: 'punkte',
            items: [
              'Händler schickt ein Angebot → Betrieb bestellt passend dazu → Vertrag ist geschlossen.',
              'Betrieb bestellt ohne Angebot → Händler bestätigt den Auftrag oder liefert → Vertrag ist geschlossen.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            title: 'Kein Angebot',
            text: 'Werbung, Kataloge, Schaufenster und Produktseiten im Onlineshop richten sich an alle. Sie sind nur eine **Aufforderung, ein Angebot abzugeben**. Erst deine Bestellung ist der Antrag.',
          },
        ],
      },
      {
        kicker: 'Angebot',
        title: 'Wie lange bin ich an mein Angebot gebunden?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Situation', 'Bindung'],
            rows: [
              ['Im Gespräch oder am Telefon', 'Nur während des Gesprächs – die Annahme muss sofort kommen.'],
              ['Per Brief oder E-Mail', 'So lange, wie unter normalen Umständen eine Antwort zu erwarten ist.'],
              ['Mit Frist („gültig bis 30.11.“)', 'Bis zum Ende der Frist.'],
              ['Mit Freizeichnung („freibleibend“, „unverbindlich“)', 'Keine oder nur eingeschränkte Bindung.'],
            ],
          },
          {
            type: 'merke',
            text: 'Kommt die Annahme **zu spät** oder **mit Änderungen** (z. B. anderer Preis), ist das kein Vertrag. Sie gilt als **neues Angebot**.',
          },
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Ein Händler bietet per E-Mail 20 Monitore zu 189 € an. Dein Betrieb bestellt am nächsten Tag **20 Monitore zu 175 €**. Was gilt?',
              options: [
                'Der Kaufvertrag ist zu 175 € zustande gekommen.',
                'Der Kaufvertrag ist zu 189 € zustande gekommen.',
                'Es gibt noch keinen Vertrag. Die Bestellung ist ein neues Angebot.',
                'Der Händler muss liefern, weil sein Angebot bindend war.',
              ],
              answer: 2,
              explanation:
                'Die Bestellung weicht beim Preis vom Angebot ab. Damit gilt sie als neues Angebot, das der Händler annehmen oder ablehnen kann.',
            },
          },
        ],
      },
      {
        kicker: 'Inhalt und Erfüllung',
        title: 'Was im Vertrag steht – und was danach passiert',
        blocks: [
          {
            type: 'text',
            text: 'Typische **Inhalte eines Kaufvertrags**: Art und Güte der Ware, Menge, Preis, Lieferzeit und Lieferbedingungen (z. B. wer den Versand zahlt), Zahlungsbedingungen (Zahlungsziel, Skonto), Erfüllungsort und ggf. Eigentumsvorbehalt.',
          },
          {
            type: 'vergleich',
            left: {
              title: 'Verpflichtungsgeschäft',
              subtitle: 'Der Vertragsschluss',
              points: [
                'Antrag + Annahme',
                'Verkäufer verpflichtet sich: Ware mangelfrei übergeben und Eigentum verschaffen',
                'Käufer verpflichtet sich: Ware annehmen und bezahlen',
              ],
            },
            right: {
              title: 'Erfüllungsgeschäft',
              subtitle: 'Die Pflichten werden erledigt',
              points: [
                'Verkäufer übergibt die Ware und überträgt das Eigentum',
                'Käufer nimmt die Ware an und zahlt',
                'Erst jetzt wechselt das Eigentum',
              ],
            },
          },
          {
            type: 'merke',
            text: '**Eigentum** = rechtliche Herrschaft (wem gehört es?). **Besitz** = tatsächliche Herrschaft (wer hat es gerade?). Ein Mieter besitzt das Gerät, Eigentümer bleibt der Vermieter.',
          },
        ],
      },
      {
        kicker: 'Vertragsarten',
        title: 'Kauf, Werk oder Dienst?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Vertrag', 'Geschuldet wird …', 'IT-Beispiel'],
            rows: [
              ['Kaufvertrag', 'Übergabe einer Sache und Verschaffen des Eigentums', 'Kauf von zehn Notebooks'],
              ['Werkvertrag', 'ein **Erfolg** (das fertige Werk); Abnahme durch den Besteller', 'Programmierung einer individuellen Software'],
              ['Dienstvertrag', 'eine **Tätigkeit** (Arbeitszeit, Bemühen), kein Erfolg', 'Hotline-Support pro Stunde, Schulung'],
              ['Mietvertrag', 'Überlassen einer Sache zum Gebrauch gegen Miete', 'Drucker für ein Jahr mieten'],
            ],
          },
          {
            type: 'check',
            question: {
              id: 'c2',
              type: 'single',
              prompt:
                'Ein Systemhaus verpflichtet sich, das Firmennetz eines Kunden **funktionsfähig** einzurichten, inklusive Abnahme. Welcher Vertrag liegt vor?',
              options: ['Kaufvertrag', 'Werkvertrag', 'Dienstvertrag', 'Mietvertrag'],
              answer: 1,
              explanation:
                'Geschuldet ist ein Erfolg – ein funktionierendes Netz – und es gibt eine Abnahme. Das ist typisch für den Werkvertrag.',
            },
          },
        ],
      },
      {
        kicker: 'Störung 1',
        title: 'Mangelhafte Lieferung: Welche Mängel gibt es?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Mangelart', 'Beispiel'],
            rows: [
              ['Mangel in der Beschaffenheit', 'Notebook-Display hat Pixelfehler, Akku lädt nicht.'],
              ['Falschlieferung (Art)', 'Bestellt: Tastaturen, geliefert: Mäuse.'],
              ['Zuweniglieferung (Menge)', 'Bestellt: 20 Mäuse, geliefert: 15.'],
              ['Montagemangel', 'Fehlerhafte Montage oder unbrauchbare Montageanleitung.'],
              ['Abweichung von Werbeaussagen', 'Laut Werbung 12 Stunden Akkulaufzeit, tatsächlich 4 Stunden.'],
              ['Rechtsmangel', 'Ein Dritter hat Rechte an der Ware, z. B. das verkaufte Notebook gehört noch einer Leasingfirma.'],
            ],
          },
          {
            type: 'text',
            text: 'Nach Erkennbarkeit unterscheidest du **offene** Mängel (sofort sichtbar), **versteckte** Mängel (zeigen sich später) und **arglistig verschwiegene** Mängel (der Verkäufer wusste davon).',
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Kaufen zwei Unternehmen voneinander, muss der Käufer die Ware **unverzüglich prüfen** und Mängel **unverzüglich rügen**. Sonst verliert er seine Rechte.',
          },
        ],
      },
      {
        kicker: 'Störung 1',
        title: 'Rechte des Käufers bei Mängeln',
        blocks: [
          {
            type: 'schritte',
            title: 'Erst nacherfüllen lassen, dann weitere Rechte',
            steps: [
              {
                title: 'Vorrangig: Nacherfüllung',
                text: 'Der Käufer wählt **Nachbesserung** (Reparatur) oder **Ersatzlieferung**. Die Kosten trägt der Verkäufer.',
              },
              {
                title: 'Wenn die Nacherfüllung scheitert',
                text: 'Z. B. nach zwei erfolglosen Reparaturversuchen, bei Verweigerung oder nach Ablauf einer angemessenen Frist.',
              },
              {
                title: 'Nachrangige Rechte',
                text: '**Rücktritt** (nicht bei unerheblichen Mängeln) oder **Minderung** des Kaufpreises. Zusätzlich **Schadensersatz**, wenn der Verkäufer den Mangel zu vertreten hat.',
              },
            ],
          },
          {
            type: 'vergleich',
            left: {
              title: 'Gewährleistung',
              subtitle: 'gesetzlich',
              points: [
                'Gilt immer, steht im BGB',
                'Ware muss bei Übergabe mangelfrei sein',
                'Verjährung: 2 Jahre ab Lieferung',
                'Privatkunde: In den ersten 12 Monaten wird vermutet, dass der Mangel schon bei Übergabe da war',
              ],
            },
            right: {
              title: 'Garantie',
              subtitle: 'freiwillig',
              points: [
                'Zusage von Hersteller oder Händler',
                'Dauer und Umfang frei festgelegt, z. B. 3 Jahre Vor-Ort-Service',
                'Gilt zusätzlich zur Gewährleistung',
              ],
            },
          },
        ],
      },
      {
        kicker: 'Störung 2',
        title: 'Lieferungsverzug',
        blocks: [
          {
            type: 'liste',
            style: 'haken',
            items: [
              '**Fälligkeit:** Der Liefertermin ist erreicht.',
              '**Mahnung:** Der Käufer fordert die Lieferung an. Sie entfällt, wenn der Termin kalendermäßig feststeht („Lieferung am 15.03.“).',
              '**Verschulden:** Der Verkäufer hat die Verspätung zu vertreten (nicht z. B. bei höherer Gewalt).',
            ],
          },
          {
            type: 'tabelle',
            head: ['Rechte des Käufers', 'Voraussetzung'],
            rows: [
              ['Auf Lieferung bestehen und Ersatz des Verzögerungsschadens', 'Verzug, keine Nachfrist nötig'],
              ['Rücktritt vom Vertrag', 'Angemessene Nachfrist ist erfolglos abgelaufen'],
              ['Schadensersatz statt der Leistung', 'Nachfrist abgelaufen und Verschulden; auch neben dem Rücktritt möglich'],
            ],
          },
          {
            type: 'aufdecken',
            prompt:
              'Dein Betrieb hat bei einem Händler 30 Notebooks bestellt, vereinbart ist als Liefertermin der 1. März. Am 2. März ist noch nichts da. Ist eine Mahnung nötig, und was kann dein Betrieb verlangen?',
            answer:
              'Eine **Mahnung ist nicht nötig**, weil der Termin kalendermäßig bestimmt ist. Dein Betrieb kann weiter auf Lieferung bestehen und Ersatz des Verzögerungsschadens verlangen. Nach einer erfolglosen Nachfrist kann er **zurücktreten** und, wenn der Händler den Verzug zu vertreten hat, **Schadensersatz statt der Leistung** verlangen – etwa Mehrkosten für einen Deckungskauf bei einem anderen Händler.',
          },
        ],
      },
      {
        kicker: 'Störung 3',
        title: 'Zahlungsverzug und Mahnverfahren',
        blocks: [
          {
            type: 'text',
            text: 'Der Käufer zahlt nicht. **Verzug** tritt ein mit Mahnung nach Fälligkeit, ohne Mahnung bei kalendermäßig bestimmtem Zahlungstermin – spätestens **30 Tage** nach Fälligkeit und Zugang der Rechnung (Privatkunden nur, wenn die Rechnung darauf hinweist). Der Verkäufer kann Zahlung, **Verzugszinsen** und Schadensersatz verlangen.',
          },
          {
            type: 'schritte',
            title: 'Vom Mahnen bis zur Vollstreckung',
            steps: [
              { title: 'Außergerichtliches Mahnverfahren', text: 'Zahlungserinnerung, dann eine oder mehrere Mahnungen mit Frist.' },
              {
                title: 'Gerichtliches Mahnverfahren',
                text: 'Antrag auf **Mahnbescheid** beim Mahngericht. Der Schuldner kann innerhalb von zwei Wochen widersprechen.',
              },
              {
                title: 'Vollstreckungsbescheid',
                text: 'Ohne Widerspruch beantragt der Gläubiger den Vollstreckungsbescheid. Dagegen ist noch ein Einspruch möglich.',
              },
              {
                title: 'Zwangsvollstreckung oder Klage',
                text: 'Bleibt der Schuldner untätig, folgt die Zwangsvollstreckung. Bei Widerspruch oder Einspruch entscheidet ein **Gerichtsverfahren**.',
              },
            ],
          },
        ],
      },
      {
        kicker: 'Fernabsatz',
        title: 'Online bestellt – 14 Tage Widerrufsrecht',
        blocks: [
          {
            type: 'definition',
            term: 'Fernabsatzvertrag',
            text: 'Vertrag zwischen Unternehmen und **Verbraucher**, der nur über Fernkommunikation geschlossen wird: Onlineshop, Telefon, E-Mail, Katalog.',
          },
          {
            type: 'liste',
            style: 'punkte',
            items: [
              'Der Verbraucher kann **14 Tage** ohne Begründung widerrufen. Bei Waren beginnt die Frist mit dem Erhalt.',
              'Der Widerruf muss **erklärt** werden (z. B. per E-Mail). Nur zurückschicken reicht nicht.',
              'Fehlt die Widerrufsbelehrung, verlängert sich die Frist auf bis zu 12 Monate und 14 Tage.',
              'Ausnahmen, z. B. nach Kundenwunsch zusammengestellte Geräte oder entsiegelte Software.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Das Widerrufsrecht gilt nur für **Verbraucher**. Kauft dein Betrieb online für die Firma ein, gibt es dieses gesetzliche Recht nicht.',
          },
        ],
      },
      {
        kicker: 'Zusammenfassung',
        title: 'Das nimmst du mit',
        blocks: [
          {
            type: 'liste',
            style: 'haken',
            items: [
              'Kaufvertrag = zwei übereinstimmende Willenserklärungen (Antrag + Annahme). Werbung ist kein Angebot.',
              'Verpflichtungsgeschäft = Vertrag schließen, Erfüllungsgeschäft = Pflichten erfüllen.',
              'Kaufvertrag: Sache und Eigentum. Werkvertrag: Erfolg und Abnahme. Dienstvertrag: Tätigkeit.',
              'Mängel: erst Nacherfüllung, dann Rücktritt, Minderung oder Schadensersatz. Gewährleistung 2 Jahre.',
              'Verzug braucht Fälligkeit, meist eine Mahnung und Verschulden. Rücktritt erst nach Nachfrist.',
              'Fernabsatz: Verbraucher dürfen 14 Tage widerrufen.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typische Aufgabe: Eine Störung erkennen, ihre **Voraussetzungen** prüfen und die **Rechte** in der richtigen Reihenfolge nennen. Prüf immer zuerst, ob eine Frist oder Mahnung nötig ist.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was ist der Unterschied zwischen **Rechtsfähigkeit** und **Geschäftsfähigkeit**?',
      back: 'Rechtsfähigkeit: Träger von Rechten und Pflichten sein (ab Geburt). Geschäftsfähigkeit: selbst wirksam Rechtsgeschäfte abschließen (voll ab 18 Jahren).',
    },
    {
      id: 'k2',
      front: 'Wie kommt ein **Kaufvertrag** zustande?',
      back: 'Durch zwei übereinstimmende Willenserklärungen: Antrag (Angebot) und Annahme.',
    },
    {
      id: 'k3',
      front: 'Ist eine Produktseite im Onlineshop ein **Angebot** im rechtlichen Sinn?',
      back: 'Nein. Sie ist eine Aufforderung, ein Angebot abzugeben. Den Antrag macht erst der Kunde mit seiner Bestellung.',
    },
    {
      id: 'k4',
      front: 'Was bewirkt eine **Freizeichnungsklausel** wie „freibleibend“?',
      back: 'Der Anbieter ist an sein Angebot nicht oder nur eingeschränkt gebunden.',
    },
    {
      id: 'k5',
      front: 'Was unterscheidet **Verpflichtungs-** und **Erfüllungsgeschäft**?',
      back: 'Verpflichtungsgeschäft: Der Vertrag begründet die Pflichten. Erfüllungsgeschäft: Ware wird übergeben, Eigentum übertragen und der Preis gezahlt.',
    },
    {
      id: 'k6',
      front: 'Werkvertrag oder Dienstvertrag – was ist jeweils **geschuldet**?',
      back: 'Werkvertrag: ein Erfolg (fertiges Werk) mit Abnahme. Dienstvertrag: nur die Tätigkeit, kein Erfolg.',
    },
    {
      id: 'k7',
      front: 'Welches Recht hat der Käufer bei einem Mangel **zuerst**?',
      back: 'Nacherfüllung: Er wählt Nachbesserung (Reparatur) oder Ersatzlieferung. Erst wenn das scheitert: Rücktritt, Minderung, Schadensersatz.',
    },
    {
      id: 'k8',
      front: 'Worin unterscheiden sich **Gewährleistung** und **Garantie**?',
      back: 'Gewährleistung ist gesetzlich (2 Jahre, Mangel bei Übergabe). Garantie ist freiwillig, Dauer und Umfang legt der Garantiegeber fest.',
    },
    {
      id: 'k9',
      front: 'Nenne die Voraussetzungen des **Lieferungsverzugs**.',
      back: 'Fälligkeit, Mahnung (entfällt bei kalendermäßig bestimmtem Termin) und Verschulden des Verkäufers.',
    },
    {
      id: 'k10',
      front: 'Wie läuft das **gerichtliche Mahnverfahren** ab?',
      back: 'Mahnbescheid → ohne Widerspruch Vollstreckungsbescheid → ohne Einspruch Zwangsvollstreckung. Bei Widerspruch oder Einspruch: Gerichtsverfahren.',
    },
    {
      id: 'k11',
      front: 'Wie lange dauert das **Widerrufsrecht** im Fernabsatz?',
      back: '14 Tage ab Erhalt der Ware, ohne Begründung – nur für Verbraucher. Ohne Belehrung bis zu 12 Monate und 14 Tage.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne jedem Auftrag die passende Vertragsart zu.',
        pairs: [
          { left: 'Ein Betrieb kauft 15 Monitore bei einem Großhändler.', right: 'Kaufvertrag' },
          { left: 'Eine Agentur erstellt einen Onlineshop und übergibt ihn nach Abnahme.', right: 'Werkvertrag' },
          { left: 'Ein IT-Trainer schult die Belegschaft zwei Tage lang in Tabellenkalkulation.', right: 'Dienstvertrag' },
        ],
        explanation:
          'Kauf: Übergabe und Eigentum. Werk: Erfolg mit Abnahme. Dienst: Tätigkeit ohne geschuldeten Erfolg – ob alle danach fit sind, ist nicht garantiert.',
      },
      {
        id: 'q2',
        type: 'wahr-falsch',
        prompt: 'Ein Onlineshop zeigt ein Notebook für 899 €. Damit hat der Shop ein verbindliches Angebot abgegeben.',
        answer: false,
        explanation:
          'Die Produktseite ist nur eine Aufforderung, ein Angebot abzugeben. Der Kunde macht mit der Bestellung den Antrag, der Shop nimmt ihn an, z. B. mit einer Auftragsbestätigung.',
      },
      {
        id: 'q3',
        type: 'reihenfolge',
        prompt: 'Bringe die Rechte des Käufers bei einem **Sachmangel** in die richtige Reihenfolge.',
        items: [
          'Mangel rügen',
          'Nacherfüllung verlangen (Reparatur oder Ersatzlieferung)',
          'Nacherfüllung scheitert oder Frist läuft ab',
          'Rücktritt oder Minderung, ggf. Schadensersatz',
        ],
        explanation:
          'Die Nacherfüllung hat Vorrang. Erst wenn sie scheitert, kann der Käufer zurücktreten oder den Preis mindern.',
      },
      {
        id: 'q4',
        type: 'zuordnung',
        prompt: 'Ordne jedem Fall die Mangelart zu.',
        pairs: [
          { left: 'Statt 50 Netzwerkkabeln kommen nur 40.', right: 'Zuweniglieferung' },
          { left: 'Bestellt waren Switches, geliefert werden Router.', right: 'Falschlieferung' },
          { left: 'Der neue Drucker zieht kein Papier ein.', right: 'Mangel in der Beschaffenheit' },
          { left: 'Der gebraucht gekaufte Server gehört noch einer Leasingfirma.', right: 'Rechtsmangel' },
        ],
        explanation:
          'Zu wenig = Menge, anderes Produkt = Art, defekt = Beschaffenheit, Rechte eines Dritten an der Ware = Rechtsmangel.',
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Voraussetzungen gehören zum **Lieferungsverzug**? Wähle alle passenden aus.',
        options: [
          'Die Lieferung ist fällig.',
          'Mahnung, sofern der Termin nicht kalendermäßig feststeht',
          'Der Käufer hat schon bezahlt.',
          'Der Verkäufer hat die Verspätung zu vertreten.',
          'Der Vertrag wurde schriftlich geschlossen.',
        ],
        answer: [0, 1, 3],
        explanation:
          'Fälligkeit, Mahnung (falls nötig) und Verschulden. Vorauszahlung und Schriftform sind keine Voraussetzungen – Kaufverträge sind meist formfrei.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt:
          'Ein Händler liefert 40 bestellte Headsets nicht zum vereinbarten Termin. Was kann der Käufer **ohne Nachfrist** verlangen?',
        options: [
          'Sofort vom Vertrag zurücktreten',
          'Lieferung und Ersatz des Verzögerungsschadens',
          'Schadensersatz statt der Leistung',
          'Eine Minderung des Kaufpreises',
        ],
        answer: 1,
        explanation:
          'Ohne Nachfrist bleibt der Vertrag bestehen: Lieferung plus Verzögerungsschaden. Rücktritt und Schadensersatz statt der Leistung setzen eine erfolglose Nachfrist voraus. Minderung gehört zur mangelhaften Lieferung.',
      },
      {
        id: 'q7',
        type: 'reihenfolge',
        prompt: 'Bringe die Schritte des Mahnverfahrens in die richtige Reihenfolge, wenn der Schuldner nie reagiert.',
        items: ['Zahlungserinnerung', 'Mahnung', 'Mahnbescheid', 'Vollstreckungsbescheid', 'Zwangsvollstreckung'],
        explanation:
          'Erst außergerichtlich erinnern und mahnen, dann gerichtlich: Mahnbescheid, Vollstreckungsbescheid und zuletzt die Zwangsvollstreckung.',
      },
      {
        id: 'q8',
        type: 'wahr-falsch',
        prompt:
          'Ein IT-Betrieb bestellt für die Firma Toner in einem Onlineshop. Er kann den Kauf innerhalb von 14 Tagen ohne Grund widerrufen.',
        answer: false,
        explanation:
          'Das gesetzliche Widerrufsrecht im Fernabsatz schützt nur Verbraucher. Zwischen Unternehmen gilt es nicht – außer der Shop gewährt es freiwillig.',
      },
      {
        id: 'q9',
        type: 'freitext',
        prompt: 'Erkläre den Unterschied zwischen **Gewährleistung** und **Garantie**.',
        modelAnswer:
          'Die Gewährleistung ist gesetzlich vorgeschrieben: Der Verkäufer haftet dafür, dass die Ware bei Übergabe mangelfrei ist, Verjährung nach 2 Jahren. Die Garantie ist eine freiwillige Zusage von Hersteller oder Händler. Dauer und Umfang legt der Garantiegeber fest, sie gilt zusätzlich zur Gewährleistung.',
        keywords: ['gesetzlich', 'freiwillig', 'Übergabe', '2 Jahre'],
        explanation:
          'Merke: Gewährleistung = Gesetz, Garantie = Versprechen. Die Garantie ersetzt die Gewährleistung nicht.',
      },
    ],
  },
};
