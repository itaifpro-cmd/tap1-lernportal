// ENTWURF – aus Unterrichtsunterlagen (Teams, Stand 2026-12-12) in eigenen Worten erstellt, fachlich noch ungeprüft.
import type { Subtopic } from '../types';
import { buchLink } from '../buch';

export const virtualisierungCloud: Subtopic = {
  id: 'virtualisierung-cloud',
  title: 'Virtualisierung, Container & Cloud',
  summary: 'Hypervisor Typ 1 und 2, Docker-Container im Vergleich zur VM und die Cloud-Modelle IaaS, PaaS und SaaS.',
  status: 'entwurf',
  relevance: 'hoch',
  goals: [
    'Du kannst erklären, was Virtualisierung ist, und die Begriffe Host, Gast und Hypervisor unterscheiden.',
    'Du kannst Hypervisor Typ 1 (Bare Metal) und Typ 2 (Hosted) mit je zwei Beispielen beschreiben.',
    'Du kannst erklären, warum Container keine eigenen virtuellen Rechner sind, sondern isolierte Prozesse auf einem gemeinsamen Kernel.',
    'Du kannst die Docker-Begriffe Dockerfile, Image, Container und Registry zuordnen und ein einfaches Dockerfile lesen.',
    'Du kannst VM und Container vergleichen und begründen, wann du was einsetzt.',
    'Du kannst die Cloud-Servicemodelle IaaS, PaaS und SaaS sowie Public, Private und Hybrid Cloud unterscheiden.',
  ],
  media: [buchLink(458, 'Buch: Virtualisierung (ab S. 458)'), buchLink(464, 'Buch: Container (ab S. 464)')],
  sources: [
    'Unterricht LF4, Unterlage Virtualisierung & Containerisierung (VM vs. Container)',
    'Unterricht LF4, Unterlage Docker',
    'Unterricht LF2, Lernzettel (Abschnitt Cloud Computing)',
    'Unterricht LF4, Lernzettel (Cloud vs. On-Premises)',
    'Unterricht LF2 und LF4, Kann-Listen',
    'Allgemeines Fachwissen',
  ],
  lesson: {
    slides: [
      {
        kicker: 'Einstieg',
        title: 'Ein Server, viele Rechner',
        blocks: [
          {
            type: 'text',
            text: '**Virtualisierung** legt eine Software-Schicht über die echte Hardware. So teilst du die Leistung **eines** physischen Rechners auf **mehrere virtuelle Rechner** auf. Jeder davon verhält sich wie ein eigener PC mit eigenem Betriebssystem.',
          },
          {
            type: 'beispiel',
            title: 'Aus der Praxis',
            text: 'Ein kleiner IT-Dienstleister hat einen kräftigen Server. Statt drei Geräte zu kaufen, laufen darauf drei virtuelle Maschinen: Dateiserver, Ticketsystem und ein Testsystem für neue Updates.',
          },
          {
            type: 'liste',
            style: 'haken',
            items: [
              'Hardware wird **besser ausgelastet**.',
              'Anwendungen sind voneinander **isoliert**.',
              'Neue Systeme sind in Minuten **angelegt, kopiert oder gesichert**.',
            ],
          },
        ],
      },
      {
        kicker: 'Grundbegriffe',
        title: 'Host, Gast und Hypervisor',
        blocks: [
          {
            type: 'definition',
            term: 'Host (Wirt)',
            text: 'Der **physische** Rechner, auf dem die Virtualisierung läuft.',
          },
          {
            type: 'definition',
            term: 'Gast (Guest)',
            text: 'Die **virtuelle Maschine (VM)**, die auf dem Host läuft – mit eigenem Gast-Betriebssystem.',
          },
          {
            type: 'definition',
            term: 'Hypervisor (VMM)',
            text: 'Software, die VMs **erstellt, startet und verwaltet** und ihnen CPU, RAM und Speicher zuteilt. Anderer Name: Virtual Machine Monitor.',
          },
        ],
      },
      {
        kicker: 'Hypervisor',
        title: 'Typ 1 und Typ 2',
        blocks: [
          {
            type: 'vergleich',
            left: {
              title: 'Typ 1 – Bare Metal',
              subtitle: 'läuft direkt auf der Hardware',
              points: [
                'Kein Betriebssystem als Unterbau nötig',
                'Wenig Overhead, hohe Leistung',
                'Einsatz: Server und Rechenzentren',
                'Beispiele: VMware ESXi, Microsoft Hyper-V (Server), Xen, KVM',
              ],
            },
            right: {
              title: 'Typ 2 – Hosted',
              subtitle: 'läuft als Programm auf einem Betriebssystem',
              points: [
                'Braucht ein Host-Betriebssystem (Windows, macOS, Linux)',
                'Mehr Overhead, weil alles durch das Host-OS läuft',
                'Einsatz: Testen, Entwickeln, Desktop',
                'Beispiele: Oracle VirtualBox, VMware Workstation, Parallels Desktop',
              ],
            },
          },
          {
            type: 'merke',
            text: '**Typ 1** = „nackte“ Hardware (bare metal) → Server. **Typ 2** = Programm auf deinem Betriebssystem → Arbeitsplatz und Testumgebung.',
          },
          {
            type: 'hinweis',
            tone: 'info',
            text: 'KVM gilt als Sonderfall: Es ist in den Linux-Kernel eingebaut. Linux wird damit selbst zum Hypervisor. Meist zählt man KVM zu Typ 1.',
          },
        ],
      },
      {
        kicker: 'Kurz gecheckt',
        title: 'Welcher Typ passt?',
        blocks: [
          {
            type: 'check',
            question: {
              id: 'c1',
              type: 'single',
              prompt:
                'Eine Azubine möchte auf ihrem Windows-Notebook ein Linux ausprobieren, ohne Windows zu verändern. Welche Lösung passt am besten?',
              options: [
                'Ein Typ-1-Hypervisor wie VMware ESXi direkt auf dem Notebook',
                'Ein Typ-2-Hypervisor wie VirtualBox als Programm unter Windows',
                'Ein Docker-Container mit Windows-Kernel',
                'Ein SaaS-Abo bei einem Cloud-Anbieter',
              ],
              answer: 1,
              explanation:
                'Ein Typ-2-Hypervisor läuft als normales Programm unter Windows. Ein Typ-1-Hypervisor würde Windows als Unterbau ersetzen – das passt für Server, nicht für den Test am Arbeitsplatz.',
            },
          },
        ],
      },
      {
        kicker: 'Container',
        title: 'Virtualisierung auf Betriebssystem-Ebene',
        blocks: [
          {
            type: 'text',
            text: 'Container virtualisieren **nicht die Hardware**, sondern das **Betriebssystem**. Alle Container auf einem Host teilen sich **einen Kernel** – den des Host-Systems. Trotzdem sind sie voneinander abgeschottet.',
          },
          {
            type: 'tabelle',
            head: ['Linux-Funktion', 'Was sie für den Container tut'],
            rows: [
              ['Namespaces', 'Begrenzen, was ein Container **sieht**: z. B. nur eigene Prozesse, eigener Netzwerk-Stack.'],
              ['Cgroups (Control Groups)', 'Begrenzen, was ein Container **verbraucht**: z. B. höchstens 512 MB RAM und eine CPU.'],
            ],
          },
          {
            type: 'merke',
            text: 'Ein Container ist **keine** kleine VM, sondern ein **isolierter Prozess**. Darum startet er in Millisekunden und ist nur Megabytes groß.',
          },
        ],
      },
      {
        kicker: 'Docker',
        title: 'Warum Container? „Bei mir läuft’s doch!“',
        blocks: [
          {
            type: 'text',
            text: 'Ohne Container läuft eine App oft auf dem Entwickler-PC, aber nicht auf dem Server. Der Grund sind **versteckte Unterschiede**: andere Versionen von Laufzeit und Bibliotheken, andere Pfade, andere Einstellungen.',
          },
          {
            type: 'beispiel',
            title: 'Die Lösung',
            text: 'Docker packt die App **mit allem, was sie braucht** (Code, Laufzeit, Bibliotheken) in ein Paket. Auf dem Server braucht es dann nur noch Docker selbst, um den Container zu starten. Was im Paket steckt, spielt für ihn keine Rolle.',
          },
          {
            type: 'liste',
            items: [
              'Gleiches Verhalten auf Entwickler-PC, Testserver und in der Cloud',
              'Kein Versionschaos: Projekt A nutzt Datenbank 12, Projekt B Version 16 – beide laufen nebeneinander',
              'Neue Teammitglieder starten das Projekt mit einem Befehl',
            ],
          },
        ],
      },
      {
        kicker: 'Docker-Begriffe',
        title: 'Vom Bauplan zum laufenden Container',
        blocks: [
          {
            type: 'tabelle',
            head: ['Begriff', 'Bedeutung', 'Vergleich'],
            rows: [
              ['Dockerfile', 'Textdatei mit allen Schritten, um ein Image zu bauen', 'Rezept'],
              ['Image', 'Fertiges, schreibgeschütztes Paket aus Code, Laufzeit und Bibliotheken', 'Klasse in der OOP'],
              ['Container', 'Laufende Instanz eines Images – beliebig viele aus einem Image möglich', 'Objekt (Instanz der Klasse)'],
              ['Registry', 'Speicher für Images, öffentlich (Docker Hub) oder firmenintern', 'Bibliothek bzw. App-Store'],
            ],
          },
          {
            type: 'schritte',
            title: 'Der typische Ablauf',
            steps: [
              { title: 'Schreiben', text: 'Du beschreibst im **Dockerfile**, wie das Image entsteht.' },
              { title: 'Bauen', text: '`docker build -t meine-app:1.0 .` erzeugt daraus ein **Image**.' },
              { title: 'Verteilen', text: '`docker push` lädt das Image in eine **Registry**.' },
              { title: 'Starten', text: '`docker run` macht aus dem Image einen laufenden **Container**.', result: 'Dockerfile → Image → (Registry) → Container' },
            ],
          },
        ],
      },
      {
        kicker: 'Beispiel',
        title: 'Ein kleines Dockerfile lesen',
        blocks: [
          {
            type: 'text',
            text: 'Ein Dockerfile für ein kleines Python-Programm, das eine Statusseite anzeigt:',
          },
          {
            type: 'tabelle',
            head: ['Zeile', 'Was passiert'],
            rows: [
              ['`FROM python:3.12-slim`', 'Basis-Image festlegen – damit beginnt jedes Dockerfile'],
              ['`WORKDIR /app`', 'Arbeitsordner im Container festlegen'],
              ['`COPY requirements.txt .`', 'Zuerst nur die Liste der Abhängigkeiten kopieren'],
              ['`RUN pip install -r requirements.txt`', 'Abhängigkeiten beim **Bauen** installieren'],
              ['`COPY . .`', 'Den restlichen Quellcode kopieren'],
              ['`EXPOSE 5000`', 'Dokumentieren, auf welchem Port die App lauscht'],
              ['`CMD ["python", "status.py"]`', 'Startbefehl – läuft erst, wenn der **Container startet**'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'tipp',
            text: 'Docker baut Images in **Schichten** (Layers) und merkt sich unveränderte Schritte. Ändert sich nur der Code, muss das langsame Installieren nicht neu laufen – darum wird `requirements.txt` zuerst kopiert.',
          },
        ],
      },
      {
        kicker: 'Docker im Alltag',
        title: 'Ports und Daten',
        blocks: [
          {
            type: 'definition',
            term: 'Port-Mapping',
            text: '`docker run -p 8080:5000 meine-app` leitet Port **8080 des Hosts** auf Port **5000 im Container** weiter. Merke: `-p Host:Container`.',
          },
          {
            type: 'definition',
            term: 'Volume',
            text: 'Container sind **flüchtig**: Wird ein Container gelöscht, sind die darin geänderten Dateien weg. Ein **Volume** speichert Daten außerhalb des Containers auf dem Host. So überlebt z. B. eine Datenbank ein Update.',
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Datenbank-Ports gibst du am besten **nicht** nach außen frei. Die App erreicht die Datenbank über ein internes Docker-Netzwerk.',
          },
        ],
      },
      {
        kicker: 'Vergleich',
        title: 'VM oder Container?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Merkmal', 'Virtuelle Maschine', 'Container'],
            rows: [
              ['Was wird virtualisiert?', 'Hardware', 'Betriebssystem'],
              ['Betriebssystem', 'Eigenes Gast-OS mit eigenem Kernel', 'Teilt den Kernel des Hosts'],
              ['Isolation', 'Stark (komplette OS-Trennung)', 'Schwächer (Prozessebene)'],
              ['Startzeit', 'Minuten (bootet)', 'Millisekunden bis Sekunden'],
              ['Größe', 'Gigabytes', 'Megabytes'],
              ['Overhead', 'Hoch', 'Gering'],
            ],
          },
          {
            type: 'vergleich',
            left: {
              title: 'VM nehmen, wenn …',
              points: [
                'starke Isolation nötig ist',
                'ein anderes Betriebssystem bzw. ein anderer Kernel gebraucht wird (z. B. Windows auf Linux-Host)',
                'alte Anwendungen (Legacy) weiterlaufen müssen',
              ],
            },
            right: {
              title: 'Container nehmen, wenn …',
              points: [
                'Web-Apps oder Microservices betrieben werden',
                'Software automatisch getestet und ausgeliefert wird (CI/CD)',
                'viele gleiche Instanzen schnell starten und skalieren sollen',
              ],
            },
          },
          {
            type: 'merke',
            text: 'Beides schließt sich nicht aus: Oft laufen Container **in** einer VM.',
          },
        ],
      },
      {
        kicker: 'Cloud Computing',
        title: 'IaaS, PaaS und SaaS',
        blocks: [
          {
            type: 'text',
            text: 'Beim **Cloud Computing** mietest du IT-Leistung über das Internet. Die Servicemodelle unterscheiden sich darin, **wie viel der Anbieter übernimmt** und wie viel du selbst verwaltest.',
          },
          {
            type: 'tabelle',
            head: ['Modell', 'Du bekommst', 'Du verwaltest selbst', 'Beispiel'],
            rows: [
              ['IaaS – Infrastructure as a Service', 'Virtuelle Hardware: VMs, Speicher, Netz', 'Betriebssystem, Updates, Anwendungen', 'Gemietete VM, z. B. AWS EC2'],
              ['PaaS – Platform as a Service', 'Fertige Laufzeitumgebung', 'Nur deinen Code und deine Daten', 'App-Plattform, z. B. Google App Engine'],
              ['SaaS – Software as a Service', 'Fertige Anwendung im Browser', 'Nur die Nutzung und Benutzer', 'Online-Office, Webmail'],
            ],
          },
          {
            type: 'merke',
            text: 'Von **IaaS** über **PaaS** zu **SaaS** übernimmt der Anbieter immer mehr – und du hast immer weniger Einfluss.',
          },
        ],
      },
      {
        kicker: 'Cloud Computing',
        title: 'Public, Private oder Hybrid?',
        blocks: [
          {
            type: 'tabelle',
            head: ['Bereitstellung', 'Bedeutung', 'Stärke'],
            rows: [
              ['Public Cloud', 'Anbieter stellt die Infrastruktur vielen Kunden gemeinsam bereit', 'Günstig, schnell skalierbar'],
              ['Private Cloud', 'Infrastruktur nur für ein Unternehmen, im eigenen Haus oder beim Dienstleister', 'Volle Kontrolle, hohe Sicherheit'],
              ['Hybrid Cloud', 'Kombination: Sensible Daten bleiben privat, Lastspitzen gehen in die Public Cloud', 'Flexibel'],
            ],
          },
          {
            type: 'hinweis',
            tone: 'achtung',
            text: 'Liegen personenbezogene Daten beim Cloud-Anbieter, brauchst du einen **Vertrag zur Auftragsverarbeitung** (DSGVO). Achte auch auf den Serverstandort und darauf, dass ohne Internet nichts geht.',
          },
        ],
      },
      {
        kicker: 'Selbst denken',
        title: 'Welches Modell passt?',
        blocks: [
          {
            type: 'aufdecken',
            prompt:
              'Ein kleiner IT-Dienstleister will (1) für alle Mitarbeitenden ein Mail- und Office-Paket, ohne selbst Server zu betreuen, und (2) einen Testserver, auf dem die Admins ein eigenes Linux mit eigener Software installieren. Welche Servicemodelle passen?',
            answer:
              '**(1) SaaS:** Das Office-Paket ist fertig und läuft im Browser. Es muss nur genutzt und verwaltet werden.\n**(2) IaaS:** Die Admins mieten eine virtuelle Maschine und kümmern sich selbst um Betriebssystem und Software.',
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
              'Virtualisierung teilt einen physischen **Host** in mehrere **Gäste** (VMs). Der **Hypervisor** verwaltet sie.',
              '**Typ 1** läuft direkt auf der Hardware (Server), **Typ 2** als Programm auf einem Betriebssystem (Desktop, Test).',
              '**Container** teilen sich den Kernel des Hosts: klein, schnell, aber schwächer isoliert als VMs.',
              'Docker: **Dockerfile** → **Image** → **Container**. Images liegen in einer **Registry**.',
              'Cloud: **IaaS** (Hardware), **PaaS** (Plattform), **SaaS** (fertige Software). Bereitstellung: **Public**, **Private**, **Hybrid**.',
            ],
          },
          {
            type: 'hinweis',
            tone: 'pruefung',
            text: 'Typische Aufgaben: Hypervisor-Typen unterscheiden, VM und Container vergleichen und für ein Szenario das passende Cloud-Modell **begründet** auswählen.',
          },
        ],
      },
    ],
  },
  cards: [
    {
      id: 'k1',
      front: 'Was ist **Virtualisierung**?',
      back: 'Eine Software-Schicht über der Hardware, mit der die Ressourcen eines physischen Rechners auf mehrere virtuelle Rechner aufgeteilt werden.',
    },
    {
      id: 'k2',
      front: 'Was ist ein **Hypervisor**?',
      back: 'Software (Virtual Machine Monitor), die virtuelle Maschinen erstellt, startet und verwaltet und ihnen Hardware-Ressourcen zuteilt.',
    },
    {
      id: 'k3',
      front: 'Was kennzeichnet einen **Typ-1-Hypervisor**? Nenne zwei Beispiele.',
      back: 'Läuft direkt auf der Hardware (Bare Metal), ohne Betriebssystem darunter. Wenig Overhead, für Server. Beispiele: VMware ESXi, Microsoft Hyper-V, Xen, KVM.',
    },
    {
      id: 'k4',
      front: 'Was kennzeichnet einen **Typ-2-Hypervisor**? Nenne zwei Beispiele.',
      back: 'Läuft als Programm auf einem Host-Betriebssystem (Hosted). Mehr Overhead, für Test und Desktop. Beispiele: VirtualBox, VMware Workstation, Parallels Desktop.',
    },
    {
      id: 'k5',
      front: 'Warum ist ein **Container** keine echte VM?',
      back: 'Er virtualisiert das Betriebssystem, nicht die Hardware. Alle Container teilen sich den Kernel des Hosts – ein Container ist ein isolierter Prozess.',
      hint: 'Denk an den Kernel.',
    },
    {
      id: 'k6',
      front: 'Wozu dienen **Namespaces** und **Cgroups**?',
      back: 'Namespaces begrenzen, was ein Container sieht (Prozesse, Netzwerk). Cgroups begrenzen, wie viel er verbraucht (CPU, RAM).',
    },
    {
      id: 'k7',
      front: 'Unterscheide **Dockerfile**, **Image** und **Container**.',
      back: 'Dockerfile = Bauanleitung (Textdatei). Image = fertiges, schreibgeschütztes Paket. Container = laufende Instanz eines Images.',
      hint: 'Denk an Rezept und Kuchen – oder an Klasse und Objekt.',
    },
    {
      id: 'k8',
      front: 'Was ist eine **Registry**?',
      back: 'Ein Speicher für Docker-Images, öffentlich (z. B. Docker Hub) oder privat im Unternehmen. Von dort werden Images geladen und dorthin hochgeladen.',
    },
    {
      id: 'k9',
      front: 'Wozu braucht ein Container ein **Volume**?',
      back: 'Container sind flüchtig. Ein Volume speichert Daten außerhalb des Containers auf dem Host, damit sie Löschen und Updates überstehen – z. B. bei einer Datenbank.',
    },
    {
      id: 'k10',
      front: 'Wann nimmst du eher eine **VM**, wann einen **Container**?',
      back: 'VM: starke Isolation, anderes Betriebssystem, alte Anwendungen. Container: Web-Apps, Microservices, CI/CD, schnelles Skalieren.',
    },
    {
      id: 'k11',
      front: 'Unterscheide **IaaS**, **PaaS** und **SaaS**.',
      back: 'IaaS: virtuelle Hardware, du verwaltest OS und Apps. PaaS: Laufzeitumgebung, du bringst nur Code. SaaS: fertige Anwendung, du nutzt sie nur.',
    },
    {
      id: 'k12',
      front: 'Was ist eine **Hybrid Cloud**?',
      back: 'Eine Kombination aus Private und Public Cloud: Sensible Daten bleiben privat, Lastspitzen oder weniger kritische Dienste laufen in der Public Cloud.',
    },
  ],
  quiz: {
    questions: [
      {
        id: 'q1',
        type: 'zuordnung',
        prompt: 'Ordne jedes Produkt dem passenden Hypervisor-Typ bzw. der Technik zu.',
        pairs: [
          { left: 'VMware ESXi', right: 'Typ 1 (Bare Metal)' },
          { left: 'Oracle VirtualBox', right: 'Typ 2 (Hosted)' },
          { left: 'Docker', right: 'Container (OS-Ebene)' },
        ],
        explanation:
          'ESXi läuft direkt auf der Hardware, VirtualBox als Programm auf einem Betriebssystem. Docker virtualisiert keine Hardware, sondern isoliert Prozesse auf dem Host-Kernel.',
      },
      {
        id: 'q2',
        type: 'single',
        prompt: 'Warum hat ein Typ-2-Hypervisor mehr Overhead als ein Typ-1-Hypervisor?',
        options: [
          'Weil er nur auf Servern läuft',
          'Weil alle Zugriffe zusätzlich durch das Host-Betriebssystem laufen',
          'Weil er keine Gast-Betriebssysteme unterstützt',
          'Weil er für jede VM eine eigene Festplatte braucht',
        ],
        answer: 1,
        explanation:
          'Beim Typ 2 liegt das Host-Betriebssystem zwischen Hypervisor und Hardware. Jede Anfrage geht diesen Umweg – das kostet Leistung.',
      },
      {
        id: 'q3',
        type: 'wahr-falsch',
        prompt: 'Jeder Docker-Container bringt einen eigenen Betriebssystem-Kernel mit.',
        answer: false,
        explanation:
          'Container teilen sich den Kernel des Hosts. Genau deshalb sind sie klein und starten schnell. Einen eigenen Kernel hat nur eine VM.',
      },
      {
        id: 'q4',
        type: 'reihenfolge',
        prompt:
          'Du entwickelst eine App auf deinem PC. Sie soll als Container auf einem **anderen Server** laufen, der sich das Image aus der Firmen-Registry holt. Bringe die Schritte in die richtige Reihenfolge.',
        items: [
          'Dockerfile schreiben',
          'Image mit docker build bauen',
          'Image in die Registry hochladen',
          'Container mit docker run starten',
        ],
        explanation:
          'Aus der Bauanleitung (Dockerfile) entsteht das Image. Über die Registry wird es verteilt. Erst beim Starten entsteht daraus ein laufender Container.',
      },
      {
        id: 'q5',
        type: 'multi',
        prompt: 'Welche Aussagen zum Vergleich VM und Container stimmen? Wähle alle passenden aus.',
        options: [
          'Container starten meist deutlich schneller als VMs.',
          'VMs sind stärker voneinander isoliert als Container.',
          'Auf einem Linux-Host kann ein Container ohne Weiteres ein Windows-Programm mit Windows-Kernel ausführen.',
          'Container-Images sind meist kleiner als VM-Abbilder.',
        ],
        answer: [0, 1, 3],
        explanation:
          'Container sind schnell und klein, aber schwächer isoliert. Weil sie den Kernel des Hosts nutzen, brauchst du für einen anderen Kernel (z. B. Windows auf Linux) eine VM.',
      },
      {
        id: 'q6',
        type: 'single',
        prompt:
          'Im Dockerfile steht `RUN apt-get install -y curl` und `CMD ["./start.sh"]`. Wann werden die beiden Befehle ausgeführt?',
        options: [
          'Beide beim Bauen des Images',
          'Beide beim Starten des Containers',
          'RUN beim Bauen des Images, CMD beim Starten des Containers',
          'RUN beim Starten des Containers, CMD beim Bauen des Images',
        ],
        answer: 2,
        explanation:
          'RUN-Befehle laufen während `docker build` und landen im Image. CMD legt nur fest, was beim Start eines Containers ausgeführt wird.',
      },
      {
        id: 'q7',
        type: 'zuordnung',
        prompt: 'Ordne jedem Angebot das passende Cloud-Servicemodell zu.',
        pairs: [
          { left: 'Gemietete virtuelle Maschine, auf der du selbst Linux installierst', right: 'IaaS' },
          { left: 'Plattform, auf die du nur deinen Programmcode hochlädst', right: 'PaaS' },
          { left: 'Online-Office im Browser mit fertigen Benutzerkonten', right: 'SaaS' },
        ],
        explanation:
          'IaaS liefert nur Infrastruktur, PaaS zusätzlich die Laufzeitumgebung, SaaS die komplette Anwendung.',
      },
      {
        id: 'q8',
        type: 'single',
        prompt:
          'Eine Arztpraxis-Software soll Patientendaten im eigenen Rechenzentrum halten, aber für die Online-Terminbuchung bei hohem Andrang Rechenleistung beim Anbieter zuschalten. Welches Bereitstellungsmodell passt?',
        options: ['Public Cloud', 'Private Cloud', 'Hybrid Cloud', 'On-Premises ohne Cloud'],
        answer: 2,
        explanation:
          'Sensible Daten bleiben privat, Lastspitzen gehen in die Public Cloud – genau das ist die Hybrid Cloud.',
      },
      {
        id: 'q9',
        type: 'freitext',
        prompt:
          'Ein Webshop soll aus mehreren kleinen Diensten bestehen, die bei vielen Bestellungen schnell vervielfacht werden. Daneben muss eine alte Warenwirtschaft weiterlaufen, die nur unter einem älteren Windows Server funktioniert. Empfiehl jeweils VM oder Container und begründe.',
        modelAnswer:
          '**Webshop-Dienste: Container.** Sie sind klein, starten in Sekunden und lassen sich bei Lastspitzen leicht vervielfachen.\n**Alte Warenwirtschaft: VM.** Sie braucht ein eigenes, älteres Betriebssystem mit eigenem Kernel. Eine VM isoliert sie außerdem stark vom Rest.',
        keywords: ['Container', 'VM', 'Kernel', 'skal'],
        explanation:
          'Container passen zu vielen gleichen, schnell skalierenden Diensten. Für ein anderes Betriebssystem oder Legacy-Software ist die VM die richtige Wahl.',
      },
    ],
  },
};
