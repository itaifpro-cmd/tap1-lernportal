// ENTWURF – aus Unterrichtsunterlagen (Teams, Stand 2026-12-12) in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const firewall: Subtopic = {
  id: 'firewall',
  title: 'Firewall, DMZ & IDS/IPS',
  summary: 'Firewall-Arten mit OSI-Bezug, die DMZ, IDS und IPS sowie Firewall-Regelwerke lesen und erstellen.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst die Aufgaben einer Firewall erklären und ihre Filterkriterien nennen.',
    'Du kannst Paketfilter, Stateful Inspection, Application-Level-Gateway (Proxy) und Next-Generation Firewall unterscheiden und den OSI-Schichten zuordnen.',
    'Du kannst Personal Firewall und Netzwerk-Firewall voneinander abgrenzen.',
    'Du kannst Zweck und Aufbau einer einstufigen und einer mehrstufigen DMZ beschreiben.',
    'Du kannst IDS und IPS unterscheiden.',
    'Du kannst ein Firewall-Regelwerk lesen, prüfen und nach den Prinzipien „erste passende Regel gewinnt“ und Default Deny selbst erstellen.',
  ],
  media: [buchLink(398, 'Buch: IT-Sicherheit (ab S. 398)')],
  sources: [
    'Unterricht LF4, Unterlage Firewall',
    'Unterricht LF4, Kann-Liste',
    'Allgemeines Fachwissen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Der Türsteher im Netzwerk',
        blocks: [
          {
            type: 'definition',
            term: 'Firewall',
            text: 'Ein Sicherheitssystem, das den **Datenverkehr zwischen Netzen überwacht und nach Regeln erlaubt oder sperrt**. Sie trennt ein vertrauenswürdiges Netz (z. B. das Firmennetz) von einem nicht vertrauenswürdigen (z. B. dem Internet).',
          },
          {
            type: 'liste',
            items: [
              'Datenpakete **filtern**',
              'Zugriffe **kontrollieren**',
              'Verbindungen **protokollieren**',
              'Netze in **Zonen** aufteilen (Segmentierung)',
            ],
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein kleiner IT-Dienstleister betreibt eine eigene Website. Kunden sollen sie aus dem Internet aufrufen können. An den Dateiserver mit Kundenverträgen darf aus dem Internet aber niemand heran. Genau das regelt die Firewall.',
          },
        ],
      },
      {
        kicker: 'Grundlagen',
        title: 'Wonach entscheidet eine Firewall?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Filterkriterium', 'Beispiel'],
            rows: [
              ['Quell-IP-Adresse', '192.168.10.23 (ein PC im Firmennetz)'],
              ['Ziel-IP-Adresse', '172.16.0.10 (der Webserver)'],
              ['Protokoll', 'TCP, UDP oder ICMP'],
              ['Quell- und Zielport', 'Zielport 443 für HTTPS'],
              ['Verbindungsstatus', 'Gehört das Paket zu einer bereits erlaubten Verbindung?'],
            ],
          },
          {
            type: 'merke',
            title: 'Zwei Grundprinzipien',
            text: '**Default Deny:** Alles ist verboten, was nicht ausdrücklich erlaubt ist.\n**Least Privilege:** Nur so viel freigeben, wie wirklich nötig ist.',
          },
        ],
      },
      {
        kicker: 'Firewall-Arten',
        title: 'Paketfilter und Stateful Inspection',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Paketfilter (stateless)',
              subtitle: 'OSI-Schicht 3 und 4',
              points: [
                'Prüft **jedes Paket einzeln** nach IP-Adressen, Protokoll und Ports',
                'Sehr schnell und günstig',
                'Kennt keine Zusammenhänge: Ob ein Paket eine Antwort auf eine echte Anfrage ist, weiß er nicht',
                'Schaut nicht in den Inhalt',
              ],
            },
            right: {
              title: 'Stateful Packet Inspection (SPI)',
              subtitle: 'OSI-Schicht 3 und 4',
              points: [
                'Merkt sich Verbindungen in einer **Zustandstabelle**',
                'Lässt Antworten nur zu, wenn sie zu einer erlaubten Verbindung gehören',
                'Prüft z. B. den TCP-Verbindungsaufbau (Handshake)',
                'Sicherer als ein einfacher Paketfilter',
              ],
            },
          },
          {
            type: 'beispiel',
            text: 'Ein PC ruft eine Website auf. Die SPI-Firewall notiert die Verbindung. Kommt die Antwort des Webservers, lässt sie diese durch. Ein Paket von außen, auf das niemand gewartet hat, wird verworfen.',
          },
        ],
      },
      {
        kicker: 'Firewall-Arten',
        title: 'Proxy und Next-Generation Firewall',
        blocks: [
          {
            type: 'definition',
            term: 'Application-Level-Gateway (Proxy)',
            text: 'Arbeitet auf **OSI-Schicht 7**. Der Proxy nimmt die Verbindung des Clients an und baut **selbst** eine neue zum Ziel auf. Dazwischen versteht er das Protokoll (z. B. HTTP oder SMTP) und kann **Inhalte prüfen**, etwa Schadsoftware im Download oder gesperrte Webseiten.',
          },
          {
            type: 'definition',
            term: 'Next-Generation Firewall (NGFW)',
            text: 'Arbeitet auf den **Schichten 3 bis 7** und vereint mehrere Techniken: Stateful Inspection, **Deep Packet Inspection** (Inhaltsprüfung), eingebautes **IDS/IPS**, Erkennung einzelner Anwendungen und Benutzer, Prüfung verschlüsselter Verbindungen. Heute der Standard in Unternehmen.',
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'Je tiefer eine Firewall in die Pakete schaut, desto **sicherer**, aber auch **langsamer und teurer** ist sie.',
          },
        ],
      },
      {
        kicker: 'OSI-Bezug',
        title: 'Welche Firewall sieht was?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Firewall-Art', 'OSI-Schicht', 'Was sie prüfen kann', 'Inhaltsprüfung'],
            rows: [
              ['Paketfilter', '3 und 4', 'IP-Adressen, Protokoll, Ports', 'nein'],
              ['Stateful Inspection', '3 und 4', 'wie Paketfilter plus Verbindungszustand', 'nein'],
              ['Application-Level-Gateway (Proxy)', '7', 'Anwendungsprotokoll und Inhalte, z. B. URLs', 'ja'],
              ['Next-Generation Firewall', '3 bis 7', 'alles davon plus Anwendungen, Benutzer, Angriffsmuster', 'ja'],
            ],
          },
          {
            type: 'merke',
            text: 'IP-Adressen gehören zur **Schicht 3** (Vermittlung), Ports zur **Schicht 4** (Transport). Wer Inhalte wie eine URL prüfen will, braucht **Schicht 7** (Anwendung).',
          },
        ],
      },
      {
        kicker: 'Wo sitzt sie?',
        title: 'Personal Firewall und Netzwerk-Firewall',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Personal Firewall',
              subtitle: 'Software auf dem Endgerät',
              points: [
                'Schützt **ein einzelnes Gerät**, z. B. ein Notebook',
                'Kann Regeln für einzelne Programme setzen',
                'Beispiel: die eingebaute Firewall von Windows',
                'Wichtig unterwegs, z. B. im Hotel-WLAN',
              ],
            },
            right: {
              title: 'Netzwerk-Firewall',
              subtitle: 'eigenes Gerät am Netzübergang',
              points: [
                'Schützt **ein ganzes Netz** an der Grenze zum Internet oder zwischen Zonen',
                'Zentral verwaltet',
                'Beispiel: Firewall-Appliance oder Router mit Firewall',
                'Trennt Zonen wie internes Netz und DMZ',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Beide ergänzen sich: **Defense in Depth** heißt, mehrere Schutzschichten hintereinander zu legen.',
          },
        ],
      },
      {
        kicker: 'DMZ',
        title: 'Eine eigene Zone für öffentliche Server',
        blocks: [
          {
            type: 'definition',
            term: 'DMZ (Demilitarisierte Zone)',
            text: 'Ein **eigenes Netzsegment** für Server, die aus dem Internet erreichbar sein müssen. Es ist vom internen Netz getrennt. Firewalls regeln, wer zwischen Internet, DMZ und internem Netz was darf.',
          },
          {
            type: 'liste',
            items: [
              'Typische DMZ-Server: **Webserver**, **Mailserver**, öffentlicher **DNS-Server**, VPN-Gateway',
              'Gehört **nicht** in die DMZ: Datenbank mit Kundendaten, Dateiserver, Domain-Controller',
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Wird ein Webserver in der DMZ gehackt, steht der Angreifer **nicht** gleich im internen Netz. Verbindungen von der DMZ ins interne Netz sind gesperrt – nur gezielte Ausnahmen sind erlaubt.',
          },
        ],
      },
      {
        kicker: 'DMZ',
        title: 'Einstufig oder mehrstufig?',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Einstufige DMZ',
              subtitle: 'eine Firewall, drei Anschlüsse',
              points: [
                'Internet, DMZ und internes Netz hängen an **getrennten Schnittstellen derselben Firewall**',
                'Günstig und einfach',
                'Nachteil: Fällt diese eine Firewall oder ist sie falsch eingestellt, sind alle Zonen betroffen',
              ],
            },
            right: {
              title: 'Mehrstufige DMZ',
              subtitle: 'z. B. zwei Firewalls',
              points: [
                '**Äußere Firewall** zwischen Internet und DMZ, **innere Firewall** zwischen DMZ und internem Netz',
                'Ein Angreifer muss zwei Hürden überwinden',
                'Noch sicherer mit Firewalls verschiedener Hersteller',
                'Nachteil: teurer und aufwendiger zu verwalten',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Die DMZ ist **kein Durchgang**: Surft ein Mitarbeiter im Internet, läuft sein Verkehr nicht über die DMZ-Server.',
          },
        ],
      },
      {
        kicker: 'Angriffe erkennen',
        title: 'IDS und IPS',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'IDS – Intrusion Detection System',
              subtitle: 'erkennen und melden',
              points: [
                'Beobachtet eine **Kopie** des Verkehrs (passiv, neben der Leitung)',
                'Erkennt Angriffsmuster und Auffälligkeiten',
                'Schlägt **Alarm**, greift aber nicht ein',
                'Fehlalarme stören kaum den Betrieb',
              ],
            },
            right: {
              title: 'IPS – Intrusion Prevention System',
              subtitle: 'erkennen und verhindern',
              points: [
                'Sitzt **direkt im Datenweg** (inline)',
                'Erkennt Angriffe in Echtzeit',
                '**Blockiert** Pakete oder beendet Verbindungen',
                'Fehlalarme sind kritisch: Dann wird erlaubter Verkehr gesperrt',
              ],
            },
          },
          {
            type: 'eselsbruecke',
            phrase: 'Intrusion Detection meldet, Intrusion Prevention handelt.',
            parts: [
              { key: 'D', word: 'Detection', meaning: 'Erkennung – das IDS warnt nur' },
              { key: 'P', word: 'Prevention', meaning: 'Verhinderung – das IPS greift ein' },
            ],
          },
        ],
      },
      {
        kicker: 'Regelwerk',
        title: 'Wie eine Firewall-Regel aufgebaut ist',
        blocks: [
          {
            type: 'text',
            text: 'Jede Regel beschreibt: **Nr.** (Reihenfolge), **Quelle**, **Ziel**, **Protokoll**, **Port** und **Aktion** (erlauben oder verwerfen). Ein Kommentar erklärt den Zweck.',
          },
          {
            type: 'schritte',
            title: 'So arbeitet die Firewall ein Paket ab',
            steps: [
              { title: 'Von oben anfangen', text: 'Das Paket wird mit Regel 1 verglichen, dann mit Regel 2 und so weiter.' },
              { title: 'Erste passende Regel', text: 'Passen **alle** Angaben einer Regel, wird ihre Aktion ausgeführt.' },
              { title: 'Schluss', text: 'Alle weiteren Regeln werden **nicht mehr** geprüft.', result: 'Erste passende Regel gewinnt.' },
            ],
          },
          {
            type: 'liste',
            style: 'haken',
            items: [
              '**Spezielle** Regeln vor **allgemeinen** Regeln',
              'Ganz unten: **Default Deny** – alles andere verwerfen',
              'Jede Regel kommentieren und regelmäßig prüfen, alte Regeln löschen',
            ],
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'Ein Regelwerk lesen',
        blocks: [
          {
            type: 'text',
            text: 'Internes Netz: `192.168.10.0/24`. DMZ: `172.16.0.0/24` mit Webserver `172.16.0.10` und DNS-Server `172.16.0.53`. Admin-PC: `192.168.10.5`.',
          },
          {
            type: 'tabelle',
            head: ['Nr.', 'Quelle', 'Ziel', 'Protokoll', 'Zielport', 'Aktion', 'Zweck'],
            rows: [
              ['1', '192.168.10.5', '172.16.0.0/24', 'TCP', '22', 'erlauben', 'Admin wartet DMZ-Server per SSH'],
              ['2', 'Any', '172.16.0.10', 'TCP', '443', 'erlauben', 'Website per HTTPS erreichbar'],
              ['3', '192.168.10.0/24', 'Any', 'TCP', '80, 443', 'erlauben', 'Mitarbeitende surfen im Web'],
              ['4', '192.168.10.0/24', '172.16.0.53', 'UDP', '53', 'erlauben', 'Namensauflösung (DNS)'],
              ['5', '172.16.0.0/24', '192.168.10.0/24', 'Any', 'Any', 'verwerfen', 'DMZ darf nicht ins interne Netz'],
              ['6', 'Any', 'Any', 'Any', 'Any', 'verwerfen', 'Default Deny'],
            ],
            caption: 'Die Firewall arbeitet zustandsbehaftet: Antworten auf erlaubte Verbindungen kommen automatisch zurück.',
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            title: 'Häufiger Fehler',
            text: 'Stünde Regel 6 ganz oben, würde **jedes** Paket verworfen. Die Regeln darunter kämen nie zum Zug.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Welche Regel greift?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Der PC `192.168.10.23` ruft per HTTPS (TCP 443) den eigenen Webserver `172.16.0.10` auf. Welche Regel aus dem Beispiel greift?',
              options: ['Regel 1', 'Regel 2', 'Regel 3', 'Regel 6'],
              answer: 1,
              explanation:
                'Regel 1 passt nicht (falsche Quelle, Port 22). Regel 2 passt: Quelle Any, Ziel 172.16.0.10, TCP 443. Regel 3 würde auch passen – aber die erste passende Regel gewinnt.',
            },
          },
          {
            type: 'aufdecken',
            prompt:
              'Die Chefin möchte, dass der Admin-PC per Remotedesktop (TCP 3389) auf den Webserver `172.16.0.10` zugreifen kann. Wie lautet die neue Regel, und wohin gehört sie?',
            answer:
              '**Regel:** Quelle `192.168.10.5`, Ziel `172.16.0.10`, TCP, Zielport 3389, erlauben, Zweck „Admin-Fernwartung Webserver“.\n**Position:** irgendwo **vor** Regel 6 (Default Deny), sinnvoll direkt nach Regel 1 bei den anderen Admin-Regeln. Ganz unten würde sie nie erreicht.',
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
              'Eine Firewall filtert Verkehr nach **Quelle, Ziel, Protokoll, Port** und **Verbindungsstatus**.',
              '**Paketfilter** und **Stateful Inspection**: Schicht 3–4. **Proxy**: Schicht 7. **NGFW**: Schicht 3–7.',
              '**Personal Firewall** schützt ein Gerät, **Netzwerk-Firewall** ein ganzes Netz.',
              'Die **DMZ** trennt öffentliche Server vom internen Netz – einstufig mit einer, mehrstufig mit mehreren Firewalls.',
              '**IDS** erkennt und meldet, **IPS** erkennt und blockiert.',
              'Regelwerk: von oben nach unten, **erste passende Regel gewinnt**, speziell vor allgemein, am Ende **Default Deny**.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typische Aufgaben: ein Regelwerk auf Fehler prüfen, eine fehlende Regel ergänzen, die richtige Firewall-Art für eine Anforderung wählen oder den Unterschied zwischen IDS und IPS erklären.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was ist eine **Firewall**?',
      back: 'Ein Sicherheitssystem, das den Datenverkehr zwischen Netzen überwacht und nach Regeln erlaubt oder sperrt – z. B. zwischen Firmennetz und Internet.',
    },
    {
      id: 'k2',
      front: 'Nach welchen Kriterien filtert eine Firewall?',
      back: 'Quell- und Ziel-IP-Adresse, Protokoll (TCP, UDP, ICMP), Quell- und Zielport, bei Stateful Inspection zusätzlich der Verbindungsstatus.',
    },
    {
      id: 'k3',
      front: 'Unterschied **Paketfilter** und **Stateful Packet Inspection**?',
      back: 'Der Paketfilter prüft jedes Paket einzeln. SPI merkt sich Verbindungen in einer Zustandstabelle und lässt nur Pakete durch, die zu einer erlaubten Verbindung gehören.',
    },
    {
      id: 'k4',
      front: 'Auf welcher OSI-Schicht arbeitet ein **Application-Level-Gateway (Proxy)**, und was kann er?',
      back: 'Schicht 7. Er versteht das Anwendungsprotokoll (z. B. HTTP) und kann Inhalte prüfen, etwa URLs sperren oder Schadsoftware erkennen.',
    },
    {
      id: 'k5',
      front: 'Was zeichnet eine **Next-Generation Firewall** aus?',
      back: 'Arbeitet auf Schicht 3–7 und kombiniert Stateful Inspection, Deep Packet Inspection, IDS/IPS sowie die Erkennung von Anwendungen und Benutzern.',
    },
    {
      id: 'k6',
      front: 'Unterschied **Personal Firewall** und **Netzwerk-Firewall**?',
      back: 'Die Personal Firewall läuft als Software auf einem Endgerät und schützt nur dieses. Die Netzwerk-Firewall sitzt am Netzübergang und schützt ein ganzes Netz.',
    },
    {
      id: 'k7',
      front: 'Was ist eine **DMZ**, und welche Server gehören hinein?',
      back: 'Ein vom internen Netz getrenntes Netzsegment für öffentlich erreichbare Server, z. B. Web-, Mail- und DNS-Server.',
    },
    {
      id: 'k8',
      front: 'Vorteil einer **mehrstufigen** DMZ gegenüber einer einstufigen?',
      back: 'Zwei getrennte Firewalls (außen und innen): Ein Angreifer muss zwei Hürden überwinden. Ein Fehler in einer Firewall öffnet nicht gleich das interne Netz.',
    },
    {
      id: 'k9',
      front: 'Unterschied **IDS** und **IPS**?',
      back: 'IDS (Detection) erkennt Angriffe und meldet sie, greift aber nicht ein. IPS (Prevention) sitzt im Datenweg und blockiert Angriffe aktiv.',
      hint: 'IDS meldet, IPS handelt.',
    },
    {
      id: 'k10',
      front: 'Wie arbeitet eine Firewall ihr **Regelwerk** ab?',
      back: 'Von oben nach unten. Die erste Regel, die passt, wird ausgeführt – danach wird nicht weiter geprüft. Darum: speziell vor allgemein.',
    },
    {
      id: 'k11',
      front: 'Was bedeutet **Default Deny**?',
      back: 'Alles ist verboten, was nicht ausdrücklich erlaubt ist. Im Regelwerk steht dafür ganz unten eine Regel „Any – Any – Any – verwerfen“.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne jeder Firewall-Art die OSI-Schichten zu, auf denen sie arbeitet.',
        pairs: [
          { left: 'Paketfilter', right: 'Schicht 3 und 4, ohne Zustand' },
          { left: 'Stateful Packet Inspection', right: 'Schicht 3 und 4, mit Zustandstabelle' },
          { left: 'Application-Level-Gateway (Proxy)', right: 'Schicht 7' },
          { left: 'Next-Generation Firewall', right: 'Schicht 3 bis 7' },
        ],
        explanation:
          'Paketfilter und SPI sehen IP-Adressen und Ports (Schicht 3–4). Der Proxy versteht das Anwendungsprotokoll (Schicht 7). Die NGFW vereint alles.',
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Die Geschäftsleitung möchte bestimmte Webseiten anhand ihrer Adresse (URL) sperren. Welche Firewall-Art reicht dafür mindestens?',
        options: ['Paketfilter', 'Stateful Packet Inspection', 'Application-Level-Gateway (Proxy)', 'Personal Firewall ohne Zusatzfunktionen'],
        answer: 2,
        explanation:
          'Die URL steckt im Anwendungsprotokoll HTTP, also auf Schicht 7. Paketfilter und SPI sehen nur IP-Adressen und Ports.',
      },
      {
        id: 'q3',
        type: 'multi',
        prompt:
          'Ein kleiner IT-Dienstleister plant seine Netzzonen. Welche seiner Systeme stellt er sinnvollerweise in die DMZ? Wähle alle passenden aus.',
        options: [
          'Das Kundenportal, über das Kunden Tickets per HTTPS anlegen',
          'Die Lohnbuchhaltung mit Gehaltsdaten',
          'Das VPN-Gateway für Mitarbeitende im Homeoffice',
          'Den Backup-Server mit allen Sicherungen',
          'Den Mailserver, der E-Mails aus dem Internet annimmt',
        ],
        answer: [0, 2, 4],
        explanation:
          'In die DMZ gehören Systeme, die aus dem Internet erreichbar sein müssen: Kundenportal, VPN-Gateway und Mailserver. Lohnbuchhaltung und Backup-Server braucht von außen niemand – sie bleiben gut geschützt im internen Netz.',
      },
      {
        id: 'q4',
        type: 'wahr-falsch',
        prompt: 'Ein IDS blockiert erkannte Angriffe automatisch.',
        answer: false,
        explanation:
          'Ein IDS erkennt und meldet nur. Blockieren kann ein IPS, weil es direkt im Datenweg sitzt.',
      },
      {
        id: 'q5',
        type: 'wahr-falsch',
        prompt: 'Bei einer einstufigen DMZ sind Internet, DMZ und internes Netz an getrennten Schnittstellen derselben Firewall angeschlossen.',
        answer: true,
        explanation:
          'Genau das ist die einstufige DMZ. Bei der mehrstufigen DMZ gibt es eine äußere und eine innere Firewall.',
      },
      {
        id: 'q6',
        type: 'zahl',
        prompt:
          'Nimm das Regelwerk aus der Lektion (Regel 1: Admin-PC → DMZ TCP 22 erlauben, Regel 2: Any → 172.16.0.10 TCP 443 erlauben, Regel 3: internes Netz → Any TCP 80/443 erlauben, Regel 4: internes Netz → 172.16.0.53 UDP 53 erlauben, Regel 5: DMZ → internes Netz verwerfen, Regel 6: Default Deny). Ein Rechner aus dem Internet versucht, per SSH (TCP 22) auf `172.16.0.10` zuzugreifen. Welche Regel greift? Gib die Nummer an.',
        answer: 6,
        explanation:
          'Regel 1 erlaubt SSH nur vom Admin-PC. Regel 2 erlaubt nur Port 443. Regeln 3 bis 5 passen wegen Quelle oder Ziel nicht. Also greift Regel 6: Das Paket wird verworfen.',
      },
      {
        id: 'q7',
        type: 'reihenfolge',
        prompt:
          'Der Admin-PC soll per SSH auf Server zugreifen dürfen, alle anderen PCs im internen Netz nicht. Bringe die Regeln in die richtige Reihenfolge (oben = zuerst geprüft).',
        items: [
          'Admin-PC 192.168.10.5 → Any, TCP 22: erlauben',
          'Internes Netz 192.168.10.0/24 → Any, TCP 22: verwerfen',
          'Internes Netz 192.168.10.0/24 → Any, Any: erlauben',
          'Any → Any, Any: verwerfen (Default Deny)',
        ],
        explanation:
          'Speziell vor allgemein: Die Ausnahme für den Admin-PC steht vor der SSH-Sperre, sonst wäre auch er gesperrt. Die SSH-Sperre steht vor der allgemeinen Freigabe fürs interne Netz, sonst käme SSH über diese Freigabe durch. Default Deny kommt immer ganz nach unten.',
      },
      {
        id: 'q8',
        type: 'single',
        prompt: 'Warum ist ein IPS empfindlicher gegenüber Fehlalarmen (False Positives) als ein IDS?',
        options: [
          'Weil ein IPS keine Protokolle schreibt',
          'Weil ein IPS bei einem Fehlalarm erlaubten Verkehr blockiert',
          'Weil ein IPS nur auf Schicht 2 arbeitet',
          'Weil ein IDS grundsätzlich keine Fehlalarme kennt',
        ],
        answer: 1,
        explanation:
          'Das IPS greift aktiv ein. Hält es harmlosen Verkehr für einen Angriff, sperrt es ihn – Nutzer können dann z. B. nicht mehr arbeiten. Beim IDS gibt es nur einen überflüssigen Alarm.',
      },
      {
        id: 'q9',
        type: 'freitext',
        prompt:
          'Ein kleiner IT-Dienstleister will seinen Webshop selbst betreiben. Der Webshop-Server soll aus dem Internet erreichbar sein, das Firmennetz mit Dateiserver aber geschützt bleiben. Beschreibe eine passende Lösung mit DMZ und nenne zwei Firewall-Regeln.',
        modelAnswer:
          'Der Webshop-Server kommt in eine **DMZ**, ein eigenes Netzsegment, getrennt vom internen Netz – z. B. mehrstufig mit äußerer und innerer Firewall.\n**Regel 1:** Any → Webshop-Server, TCP 443, erlauben.\n**Regel 2:** DMZ → internes Netz, Any, verwerfen.\nAm Ende steht **Default Deny**: alles andere verwerfen.',
        keywords: ['DMZ', '443', 'intern', 'Deny'],
        explanation:
          'Entscheidend sind: Webshop in die DMZ, nur HTTPS von außen erlauben, keine Verbindungen von der DMZ ins interne Netz und ein Default Deny am Ende.',
      },
    ],
  },
};
