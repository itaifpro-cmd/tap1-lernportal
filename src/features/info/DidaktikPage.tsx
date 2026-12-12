import { useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BedDouble,
  Calculator,
  CalendarClock,
  CalendarRange,
  Check,
  Focus,
  Image as ImageIcon,
  Layers,
  NotebookPen,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { Card, PageHeader } from '@/components/ui';
import { useSettings } from '@/stores/settings';
import { BOX_LABEL, INTERVALS, MAX_BOX } from '@/lib/srs';
import { EXAM } from '@/config/exam';
import { cn } from '@/lib/cn';

/* ---------- Inhalte ---------- */

interface Principle {
  id: string;
  icon: LucideIcon;
  title: string;
  /** Kernaussage in einem Satz */
  claim: string;
  text: string;
  use: { text: string; to?: string; link?: string }[];
  source: string;
}

const PRINCIPLES: Principle[] = [
  {
    id: 'verteilt',
    icon: CalendarRange,
    title: 'Verteilt lernen',
    claim: 'Lieber sechsmal 20 Minuten als einmal zwei Stunden.',
    text: 'Zwischen zwei Lernterminen vergisst du ein bisschen. Genau das Wiedererinnern danach macht das Wissen fest. Wer alles am Stück paukt, fühlt sich sicher – und hat es eine Woche später größtenteils vergessen.',
    use: [
      { text: 'Der Lernplan verteilt den Stoff auf deine Woche – bis zur Prüfung.', to: '/plan', link: 'Zum Lernplan' },
      { text: 'Lernkarten kommen nach 1, 3, 7, 14 und 30 Tagen von selbst wieder.' },
    ],
    source: 'Cepeda et al. (2006)',
  },
  {
    id: 'abrufen',
    icon: Target,
    title: 'Abrufen statt nochmal lesen',
    claim: 'Sich selbst abfragen bringt mehr als Wiederlesen.',
    text: 'Wiederlesen fühlt sich leicht an, darum glaubt man, man könne es. Erst beim Abfragen merkst du, was wirklich sitzt – und jedes erfolgreiche Erinnern stärkt die Spur im Gedächtnis.',
    use: [
      { text: 'Jedes Unterthema endet mit Lernkarten und einem Quiz.' },
      { text: 'Bei Karten erst selbst antworten, dann umdrehen – nicht schummeln lohnt sich.' },
    ],
    source: 'Roediger & Karpicke (2006); Dunlosky et al. (2013)',
  },
  {
    id: 'mischen',
    icon: Shuffle,
    title: 'Mischen',
    claim: 'Gemischte Aufgaben trainieren das, was die Prüfung verlangt.',
    text: 'In der Prüfung steht nicht dabei, welches Thema gerade dran ist. Wer gemischt übt, lernt zu erkennen, welches Wissen oder welcher Rechenweg passt. Das fühlt sich zäher an, wirkt aber länger.',
    use: [
      { text: 'Das gemischte Quiz zieht Fragen aus allen Teilen.', to: '/ueben', link: 'Zum Üben' },
      { text: 'Probeklausuren mischen alle Themen – wie in der echten AP1.' },
    ],
    source: 'Rohrer & Taylor (2007)',
  },
  {
    id: 'beispiele',
    icon: Calculator,
    title: 'Erst Beispiel, dann selbst',
    claim: 'Neue Rechenwege lernt man am besten an einem vorgerechneten Beispiel.',
    text: 'Am Anfang kostet Herumprobieren viel Kraft, die dann zum Verstehen fehlt. Ein Schritt-für-Schritt-Beispiel zeigt den Weg – danach rechnest du ähnliche Aufgaben selbst.',
    use: [
      { text: 'Lektionen decken Rechenwege Schritt für Schritt auf.' },
      { text: 'Der Rechentrainer zeigt bei jeder Aufgabe den vollständigen Rechenweg.', to: '/ueben', link: 'Rechentrainer' },
    ],
    source: 'Sweller & Cooper (1985)',
  },
  {
    id: 'bild-wort',
    icon: ImageIcon,
    title: 'Bild und Wort zusammen',
    claim: 'Ein gutes Bild neben einer kurzen Erklärung wird besser verstanden.',
    text: 'Das Gehirn verarbeitet Bilder und Sprache auf zwei Wegen. Kommen beide zusammen, entsteht ein festeres Verständnis – vorausgesetzt, das Bild erklärt wirklich etwas und ist keine Deko.',
    use: [{ text: 'Interaktive Modelle: OSI-Schichten, Subnetze, Schutzziele, PDCA und mehr.', to: '/ueben#modelle', link: 'Modelle ansehen' }],
    source: 'Paivio (1986); Mayer (2009)',
  },
  {
    id: 'fehler',
    icon: NotebookPen,
    title: 'Aus Fehlern lernen',
    claim: 'Fehler zeigen, wo es sich lohnt.',
    text: 'Ein Fehler ist kein Versagen, sondern ein Hinweis. Wichtig ist, die richtige Antwort direkt danach zu sehen und die Aufgabe bald noch einmal richtig zu lösen.',
    use: [{ text: 'Das Fehlerheft sammelt falsche Antworten. Zweimal hintereinander richtig – dann sind sie raus.', to: '/ueben', link: 'Zum Fehlerheft' }],
    source: 'Metcalfe (2017)',
  },
  {
    id: 'wenn-dann',
    icon: CalendarClock,
    title: 'Wann und wo festlegen',
    claim: '„Wenn …, dann lerne ich …“ – feste Pläne schlagen gute Vorsätze.',
    text: '„Ich lerne diese Woche mehr“ klappt selten. „Wenn ich dienstags aus der Schule komme, lerne ich 30 Minuten am Schreibtisch“ klappt viel öfter. Ein konkreter Moment nimmt dir die tägliche Entscheidung ab.',
    use: [
      { text: 'Im Lernplan legst du fest, an welchen Tagen du lernst.', to: '/plan', link: 'Zum Lernplan' },
      { text: 'Exportiere den Plan in deinen Kalender – dann erinnert er dich.' },
    ],
    source: 'Gollwitzer (1999); Gollwitzer & Sheeran (2006)',
  },
  {
    id: 'schlaf',
    icon: BedDouble,
    title: 'Schlaf und Pausen',
    claim: 'Im Schlaf festigt das Gehirn, was du tagsüber gelernt hast.',
    text: 'Durchlernen bis spät in die Nacht schadet mehr, als es nützt. Kurze Pausen beim Lernen und genug Schlaf – besonders vor der Prüfung – gehören zum Lernen dazu.',
    use: [
      { text: 'Der Lernplan hat Puffertage und lernfreie Tage.' },
      { text: 'Am Tag vor der Prüfung steht nur lockeres Wiederholen im Plan.' },
    ],
    source: 'Diekelmann & Born (2010)',
  },
];

const OPERATORS: { op: string; meaning: string; tip: string }[] = [
  { op: 'Nennen', meaning: 'Aufzählen, ohne zu erklären', tip: 'Stichpunkte reichen. Genau so viele wie verlangt.' },
  { op: 'Beschreiben', meaning: 'Einen Sachverhalt in eigenen Worten wiedergeben', tip: 'Ganze Sätze, sachlich, ohne Bewertung.' },
  { op: 'Erklären / Erläutern', meaning: 'Beschreiben und begründen, warum etwas so ist', tip: 'Mit „weil …“ und einem Beispiel aus der Situation.' },
  { op: 'Begründen', meaning: 'Eine Aussage mit Argumenten stützen', tip: 'Jedes Argument auf die Ausgangssituation beziehen.' },
  { op: 'Berechnen', meaning: 'Ein Ergebnis rechnerisch ermitteln', tip: 'Rechenweg und Einheit hinschreiben – das gibt Teilpunkte.' },
  { op: 'Vergleichen', meaning: 'Gemeinsamkeiten und Unterschiede herausarbeiten', tip: 'Eine kleine Tabelle spart Zeit und wirkt klar.' },
  { op: 'Beurteilen / Bewerten', meaning: 'Zu einem begründeten Urteil kommen', tip: 'Erst Kriterien, dann Abwägung, dann ein klares Fazit.' },
];

const SOURCES = [
  'Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.',
  'Diekelmann, S. & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114–126.',
  'Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. & Willingham, D. T. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4–58.',
  'Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503.',
  'Gollwitzer, P. M. & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38, 69–119.',
  'Leitner, S. (1972). So lernt man lernen. Freiburg: Herder.',
  'Mayer, R. E. (2009). Multimedia Learning (2. Aufl.). Cambridge University Press.',
  'Metcalfe, J. (2017). Learning from errors. Annual Review of Psychology, 68, 465–489.',
  'Paivio, A. (1986). Mental Representations: A Dual Coding Approach. Oxford University Press.',
  'Pashler, H., McDaniel, M., Rohrer, D. & Bjork, R. (2008). Learning styles: Concepts and evidence. Psychological Science in the Public Interest, 9(3), 105–119.',
  'Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.',
  'Rohrer, D. & Taylor, K. (2007). The shuffling of mathematics problems improves learning. Instructional Science, 35(6), 481–498.',
  'Sweller, J. & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving in learning algebra. Cognition and Instruction, 2(1), 59–89.',
];

const TOC = [
  { id: 'prinzipien', label: 'Acht Prinzipien' },
  { id: 'lernkarten', label: 'Lernkarten-System' },
  { id: 'lernmodi', label: 'Interaktiv oder Fokus' },
  { id: 'pruefungstag', label: 'Am Prüfungstag' },
  { id: 'quellen', label: 'Quellen' },
];

/* ---------- Seite ---------- */

export function DidaktikPage() {
  return (
    <div>
      <PageHeader
        kicker="So lernst du hier"
        title="Lernen, das hängen bleibt"
        subtitle="Acht Erkenntnisse aus der Lern- und Motivationsforschung – kurz erklärt, und wo du sie im Portal wiederfindest."
      />

      <nav aria-label="Auf dieser Seite" className="-mt-2 mb-8 flex flex-wrap gap-2">
        {TOC.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className="rounded-full border border-border px-3 py-1.5 text-sm text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            {t.label}
          </a>
        ))}
      </nav>

      <Card className="mb-10 p-5 sm:p-6">
        <h2 className="font-semibold">Das Wichtigste in 30 Sekunden</h2>
        <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2.5 text-sm sm:grid-cols-2">
          {[
            'Kurz und oft lernen – nicht selten und lang.',
            'Dich selbst abfragen statt nochmal lesen.',
            'Themen mischen, sobald die Grundlagen sitzen.',
            'Fehler ernst nehmen und bald nochmal versuchen.',
          ].map((t) => (
            <li key={t} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-success-ink" strokeWidth={3} aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </Card>

      <Section id="prinzipien" title="Acht Prinzipien">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <PrincipleCard key={p.id} p={p} n={i + 1} />
          ))}
        </div>
      </Section>

      <Section
        id="lernkarten"
        title="So funktionieren die Lernkarten"
        intro="Das Prinzip stammt von Sebastian Leitner (1972): Jede Karte wandert durch Boxen. Je besser du sie kannst, desto seltener kommt sie dran – so landet deine Zeit bei den Karten, die sie brauchen."
      >
        <LeitnerDemo />
      </Section>

      <Section id="lernmodi" title="Interaktiv oder Fokus?">
        <Card className="p-5 sm:p-6">
          <p className="text-sm text-fg-muted">
            Vorweg, ganz ehrlich: „Lerntypen“ wie „visuell“ oder „auditiv“ sind ein Mythos. Es ist nicht belegt, dass man besser lernt,
            wenn der Stoff zum eigenen Typ passt (Pashler et al., 2008). Die zwei Modi sind deshalb kein Lerntyp-Test, sondern eine Frage
            der Ablenkung: Manche bleiben durch Ausprobieren dran, andere werden davon eher rausgerissen.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <ModeInfo
              icon={Sparkles}
              title="Interaktiv"
              points={['Rechenwege Schritt für Schritt aufdecken', 'Diagramme selbst erkunden', 'Sanfte Animationen und Konfetti']}
            />
            <ModeInfo
              icon={Focus}
              title="Fokus"
              points={['Alle Schritte sofort sichtbar', 'Diagramme in der Gesamtansicht', 'Ruhige Übergänge, kein Konfetti']}
            />
          </div>
          <p className="mt-5 text-sm text-fg-muted">
            Egal welcher Modus: Die acht Prinzipien oben gelten für alle. Probier beide aus und bleib bei dem, mit dem du dranbleibst.{' '}
            <Link to="/einstellungen" className="font-medium text-primary-ink hover:underline">
              Modus wechseln
            </Link>
          </p>
        </Card>
      </Section>

      <Section
        id="pruefungstag"
        title="Am Prüfungstag"
        intro={`${EXAM.durationMin} Minuten, offene Aufgaben zu einer Ausgangssituation. Wer die Zeit einteilt und genau liest, was verlangt ist, holt mehr Punkte – oft mehr als mit noch einem Thema mehr gelernt.`}
      >
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-5">
          <Card className="p-5 sm:p-6 lg:col-span-2">
            <h3 className="font-semibold">Zeit einteilen</h3>
            <TimePlan />
            <ul className="mt-5 space-y-2 text-sm text-fg-muted">
              <li>Erst alle Aufgaben überfliegen, dann mit der leichtesten anfangen.</li>
              <li>Hängst du fest: markieren, weiter, später zurückkommen.</li>
              <li>Zu jeder Aufgabe etwas hinschreiben – Teilpunkte zählen.</li>
            </ul>
            <h3 className="mt-6 font-semibold">Mitnehmen</h3>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {['Ausweis', 'Einladung', 'Taschenrechner*', 'Zwei Stifte', 'Armbanduhr', 'Wasser & Snack'].map(
                (t) => (
                  <li key={t} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-success-ink" strokeWidth={3} aria-hidden />
                    {t}
                  </li>
                ),
              )}
            </ul>
            <p className="mt-3 text-xs text-fg-subtle">
              * nicht programmierbar. Smartwatch und Handy bleiben draußen. Was genau erlaubt ist, steht in deiner Einladung der IHK.
            </p>
          </Card>
          <Card className="overflow-hidden lg:col-span-3">
            <div className="p-5 pb-3 sm:p-6 sm:pb-3">
              <h3 className="font-semibold">Was die Aufgabe von dir will</h3>
              <p className="mt-1 text-sm text-fg-muted">
                Das erste Verb (der „Operator“) sagt dir, wie ausführlich du antworten sollst.
              </p>
            </div>
            <dl className="divide-y divide-border border-t border-border text-sm sm:hidden">
              {OPERATORS.map((o) => (
                <div key={o.op} className="px-5 py-3">
                  <dt className="font-medium">{o.op}</dt>
                  <dd className="mt-0.5 text-fg-muted">{o.meaning}</dd>
                  <dd className="mt-1 text-fg-subtle">Tipp: {o.tip}</dd>
                </div>
              ))}
            </dl>
            <div className="overflow-x-auto max-sm:hidden">
              <table className="w-full text-left text-sm">
                <thead className="border-y border-border bg-surface-2 text-xs text-fg-subtle">
                  <tr>
                    <th scope="col" className="px-5 py-2 font-medium sm:px-6">
                      Operator
                    </th>
                    <th scope="col" className="px-3 py-2 font-medium">
                      Gefordert ist
                    </th>
                    <th scope="col" className="px-5 py-2 font-medium sm:px-6">
                      Tipp
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {OPERATORS.map((o) => (
                    <tr key={o.op} className="align-top">
                      <th scope="row" className="px-5 py-2.5 font-medium whitespace-nowrap sm:px-6">
                        {o.op}
                      </th>
                      <td className="px-3 py-2.5 text-fg-muted">{o.meaning}</td>
                      <td className="px-5 py-2.5 text-fg-muted sm:px-6">{o.tip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </Section>

      <Section id="quellen" title="Quellen">
        <ol className="max-w-3xl space-y-2 text-sm text-fg-muted">
          {SOURCES.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Section>
    </div>
  );
}

/* ---------- Bausteine ---------- */

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titel`} className="mb-12 scroll-mt-20">
      <h2 id={`${id}-titel`} className="text-xl font-semibold tracking-tight">
        {title}
      </h2>
      {intro && <p className="mt-2 max-w-3xl text-fg-muted">{intro}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function PrincipleCard({ p, n }: { p: Principle; n: number }) {
  return (
    <Card className="flex flex-col p-5 sm:p-6">
      <div className="flex items-start gap-3.5">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-ink">
          <p.icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <div className="text-xs font-medium text-fg-subtle">Prinzip {n}</div>
          <h3 className="font-semibold">{p.title}</h3>
        </div>
      </div>
      <p className="mt-3 font-medium">{p.claim}</p>
      <p className="mt-1.5 text-sm text-fg-muted">{p.text}</p>
      <div className="mt-4 flex-1 rounded-xl bg-surface-2 p-3.5 text-sm">
        <div className="mb-1.5 text-xs font-semibold tracking-wide text-fg-subtle uppercase">So nutzt du das hier</div>
        <ul className="space-y-1.5">
          {p.use.map((u) => (
            <li key={u.text}>
              {u.text}
              {u.to && (
                <>
                  {' '}
                  <Link to={u.to} className="inline-flex items-center gap-0.5 font-medium whitespace-nowrap text-primary-ink hover:underline">
                    {u.link}
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Link>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-xs text-fg-subtle">Quelle: {p.source}</p>
    </Card>
  );
}

function ModeInfo({ icon: Icon, title, points }: { icon: LucideIcon; title: string; points: string[] }) {
  return (
    <div className="rounded-xl border border-border p-4">
      <div className="flex items-center gap-2 font-semibold">
        <Icon className="size-4.5 text-primary-ink" aria-hidden />
        {title}
      </div>
      <ul className="mt-2 space-y-1 text-sm text-fg-muted">
        {points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Zeitplan (90 Minuten) ---------- */

function TimePlan() {
  const tasks = EXAM.mockTaskCount;
  const reading = 5;
  const check = 5;
  const perTask = Math.floor((EXAM.durationMin - reading - check) / tasks);
  const segs = [
    { label: '', min: reading, cls: 'bg-surface-3' },
    ...Array.from({ length: tasks }, (_, i) => ({ label: `A${i + 1}`, min: perTask, cls: 'bg-primary/15 text-primary-ink' })),
    { label: '', min: check, cls: 'bg-surface-3' },
  ];
  return (
    <div className="mt-4">
      <div
        className="flex h-10 gap-0.5 overflow-hidden rounded-xl"
        role="img"
        aria-label={`Zeitplan: ${reading} Minuten Überblick, ${tasks} Aufgaben à ${perTask} Minuten, ${check} Minuten Kontrolle`}
      >
        {segs.map((s, i) => (
          <div
            key={i}
            className={cn('flex min-w-0 items-center justify-center text-xs font-medium', s.cls)}
            style={{ flexGrow: s.min, flexBasis: 0 }}
          >
            {s.label}
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-fg-subtle tabular-nums">
        <span>0</span>
        <span>{EXAM.durationMin} Min.</span>
      </div>
      <ul className="mt-3 space-y-1 text-sm">
        <li className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-[3px] bg-surface-3 ring-1 ring-border-strong/50 ring-inset" aria-hidden />
          <span>
            <span className="font-medium">{reading} Min.</span> <span className="text-fg-muted">Überblick am Anfang</span>
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-[3px] bg-primary/25" aria-hidden />
          <span>
            <span className="font-medium">je {perTask} Min.</span>{' '}
            <span className="text-fg-muted">
              für {tasks} Aufgaben à {EXAM.mockTaskPoints} Punkte
            </span>
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-[3px] bg-surface-3 ring-1 ring-border-strong/50 ring-inset" aria-hidden />
          <span>
            <span className="font-medium">{check} Min.</span> <span className="text-fg-muted">Kontrolle am Ende</span>
          </span>
        </li>
      </ul>
    </div>
  );
}

/* ---------- Leitner-Demo ---------- */

/** Abstand je Box, passend zu INTERVALS in lib/srs.ts */
const INTERVAL_AFTER = ['', 'nach 1 Tag', 'nach 3 Tagen', 'nach 1 Woche', 'nach 2 Wochen', 'nach 1 Monat'];
const inDays = (n: number) => (n <= 0 ? 'heute' : n === 1 ? 'morgen' : n === 7 ? 'in einer Woche' : n === 30 ? 'in einem Monat' : `in ${n} Tagen`);

function LeitnerDemo() {
  const focus = useSettings((s) => s.learnMode) === 'fokus';
  const [box, setBox] = useState(0);
  const [last, setLast] = useState<string | null>(null);

  const rate = (r: 'gut' | 'schwer' | 'nochmal') => {
    if (r === 'gut') {
      const nb = Math.min(MAX_BOX, box + 1);
      setBox(nb);
      setLast(`Gewusst – ab in Box ${nb + 1}. Nächste Wiederholung: ${inDays(INTERVALS[nb])}.`);
    } else if (r === 'schwer') {
      const nb = Math.max(1, box);
      setBox(nb);
      const days = Math.max(1, Math.floor(INTERVALS[nb] / 2));
      setLast(`Schwer – bleibt in Box ${nb + 1}, kommt aber früher wieder: ${inDays(days)}.`);
    } else {
      setBox(box === 0 ? 0 : 1);
      setLast('Nochmal – zurück nach vorn. Die Karte kommt heute noch einmal dran.');
    }
  };

  return (
    <Card className="p-5 sm:p-6">
      <ol className="grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Die sechs Boxen">
        {BOX_LABEL.map((label, i) => (
          <li
            key={label}
            className={cn(
              'relative flex min-h-28 flex-col items-center justify-end rounded-xl border p-2 pt-12 text-center transition-colors',
              i === box ? 'border-primary bg-primary-soft/50' : 'border-border bg-surface-2/60',
            )}
            aria-current={i === box ? 'step' : undefined}
          >
            {i === box && (
              <motion.span
                layoutId={focus ? undefined : 'leitner-karte'}
                className="absolute top-2.5 flex h-7 w-10 items-center justify-center rounded-md border border-primary/40 bg-surface shadow-sm"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                aria-hidden
              >
                <Layers className="size-3.5 text-primary-ink" />
              </motion.span>
            )}
            <span className="text-xs text-fg-subtle">Box {i + 1}</span>
            <span className="text-sm font-semibold">{label}</span>
            <span className="text-xs text-fg-muted">{i === 0 ? 'noch nicht gelernt' : INTERVAL_AFTER[i]}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="grid grid-cols-3 gap-2 sm:flex">
          <DemoButton onClick={() => rate('nochmal')} tone="danger" icon={RotateCcw}>
            Nochmal
          </DemoButton>
          <DemoButton onClick={() => rate('schwer')} tone="warning">
            Schwer
          </DemoButton>
          <DemoButton onClick={() => rate('gut')} tone="success" icon={Check}>
            Gewusst
          </DemoButton>
        </div>
        <p className="min-h-10 text-sm text-fg-muted sm:flex-1" aria-live="polite">
          {last ?? 'Probier es aus: Bewerte die Beispielkarte und sieh zu, wohin sie wandert.'}
        </p>
      </div>
      <p className="mt-4 border-t border-border pt-4 text-sm text-fg-muted">
        Extra für die Prüfung: Jede Karte, die du schon gelernt hast, kommt spätestens am Tag vor der Prüfung noch einmal dran – auch
        wenn ihre Box eigentlich später dran wäre.
      </p>
    </Card>
  );
}

function DemoButton({
  onClick,
  tone,
  icon: Icon,
  children,
}: {
  onClick: () => void;
  tone: 'danger' | 'warning' | 'success';
  icon?: LucideIcon;
  children: ReactNode;
}) {
  const cls = {
    danger: 'border-danger/30 text-danger-ink hover:bg-danger-soft',
    warning: 'border-warning/40 text-warning-ink hover:bg-warning-soft',
    success: 'border-success/40 text-success-ink hover:bg-success-soft',
  }[tone];
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border px-3 text-sm font-medium transition-colors active:scale-[0.98] sm:px-4',
        cls,
      )}
    >
      {Icon && <Icon className="size-4" aria-hidden />}
      {children}
    </button>
  );
}
