import { lazy } from 'react';
import { createBrowserRouter, createMemoryRouter, RouterProvider, type RouteObject } from 'react-router';
import { MotionConfig } from 'motion/react';
import { AppShell, FocusShell } from '@/layout/AppShell';
import { useApplyTheme } from '@/layout/theme';
import { useSettings } from '@/stores/settings';
import { Toaster } from '@/components/Toaster';
import { ConfettiLayer } from '@/components/Confetti';
import { RouteError } from '@/features/info/RouteError';
import { IS_ARTIFACT } from '@/lib/env';

const page = <T extends Record<string, React.ComponentType>>(loader: () => Promise<T>, name: keyof T) =>
  lazy(() => loader().then((m) => ({ default: m[name] as React.ComponentType })));

const DashboardPage = page(() => import('@/features/dashboard/DashboardPage'), 'DashboardPage');
const LearnPage = page(() => import('@/features/learn/LearnPage'), 'LearnPage');
const PartPage = page(() => import('@/features/learn/PartPage'), 'PartPage');
const TopicPage = page(() => import('@/features/learn/TopicPage'), 'TopicPage');
const LernfeldPage = page(() => import('@/features/learn/LernfeldPage'), 'LernfeldPage');
const KannListePage = page(() => import('@/features/learn/KannListePage'), 'KannListePage');
const LessonPlayer = page(() => import('@/features/lesson/LessonPlayer'), 'LessonPlayer');
const DeckPlayer = page(() => import('@/features/flashcards/DeckPlayer'), 'DeckPlayer');
const ReviewPage = page(() => import('@/features/flashcards/ReviewPage'), 'ReviewPage');
const QuizPlayer = page(() => import('@/features/quiz/QuizPlayer'), 'QuizPlayer');
const PracticePage = page(() => import('@/features/practice/PracticePage'), 'PracticePage');
const PracticeQuizPage = page(() => import('@/features/practice/PracticeQuizPage'), 'PracticeQuizPage');
const TrainerPage = page(() => import('@/features/practice/TrainerPage'), 'TrainerPage');
const ModelPage = page(() => import('@/features/practice/ModelPage'), 'ModelPage');
const ExamHubPage = page(() => import('@/features/exam/ExamHubPage'), 'ExamHubPage');
const MockExamPlayer = page(() => import('@/features/exam/MockExamPlayer'), 'MockExamPlayer');
const ArchivePage = page(() => import('@/features/exam/ArchivePage'), 'ArchivePage');
const ArchiveViewer = page(() => import('@/features/exam/ArchiveViewer'), 'ArchiveViewer');
const ArchiveWorkPage = page(() => import('@/features/exam/ArchiveWorkPage'), 'ArchiveWorkPage');
const PlanPage = page(() => import('@/features/plan/PlanPage'), 'PlanPage');
const PlanWizard = page(() => import('@/features/plan/PlanWizard'), 'PlanWizard');
const SettingsPage = page(() => import('@/features/settings/SettingsPage'), 'SettingsPage');
const DidaktikPage = page(() => import('@/features/info/DidaktikPage'), 'DidaktikPage');
const DiagramGalleryPage = page(() => import('@/features/info/DiagramGalleryPage'), 'DiagramGalleryPage');
const IllustrationGalleryPage = page(() => import('@/features/info/IllustrationGalleryPage'), 'IllustrationGalleryPage');
const NotFound = page(() => import('@/features/info/NotFound'), 'NotFound');

const routes: RouteObject[] = [
  {
    element: <AppShell />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'lernen', element: <LearnPage /> },
      { path: 'lernen/lernfeld/:lfId', element: <LernfeldPage /> },
      { path: 'lernen/lernfeld/:lfId/kann-liste', element: <KannListePage /> },
      { path: 'lernen/:partId', element: <PartPage /> },
      { path: 'lernen/:partId/:topicId', element: <TopicPage /> },
      { path: 'ueben', element: <PracticePage /> },
      { path: 'ueben/modell/:diagramId', element: <ModelPage /> },
      { path: 'pruefung', element: <ExamHubPage /> },
      { path: 'pruefung/archiv', element: <ArchivePage /> },
      { path: 'plan', element: <PlanPage /> },
      { path: 'einstellungen', element: <SettingsPage /> },
      { path: 'so-lernst-du', element: <DidaktikPage /> },
      { path: 'diagramme', element: <DiagramGalleryPage /> },
      { path: 'illustrationen', element: <IllustrationGalleryPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    element: <FocusShell />,
    errorElement: <RouteError />,
    children: [
      { path: 'lernen/:partId/:topicId/:subtopicId/lektion', element: <LessonPlayer /> },
      { path: 'lernen/:partId/:topicId/:subtopicId/karten', element: <DeckPlayer /> },
      { path: 'lernen/:partId/:topicId/:subtopicId/quiz', element: <QuizPlayer /> },
      { path: 'ueben/wiederholen', element: <ReviewPage /> },
      { path: 'ueben/quiz/:mode', element: <PracticeQuizPage /> },
      { path: 'ueben/rechnen/:trainerId', element: <TrainerPage /> },
      { path: 'pruefung/probeklausur/:examId', element: <MockExamPlayer /> },
      { path: 'pruefung/archiv/ansehen', element: <ArchiveViewer /> },
      { path: 'pruefung/archiv/bearbeiten', element: <ArchiveWorkPage /> },
      { path: 'plan/einrichten', element: <PlanWizard /> },
    ],
  },
];

// Im Artefakt gibt es keine eigene Adresszeile: Navigation bleibt im Speicher.
const router = IS_ARTIFACT ? createMemoryRouter(routes) : createBrowserRouter(routes);

export function App() {
  useApplyTheme();
  const motionPref = useSettings((s) => s.motion);
  return (
    <MotionConfig reducedMotion={motionPref === 'reduziert' ? 'always' : 'user'}>
      <RouterProvider router={router} />
      <Toaster />
      <ConfettiLayer />
    </MotionConfig>
  );
}
