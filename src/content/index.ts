import type { Flashcard, Part, Question, Subtopic, Topic, UnitKind } from './types';
import { teil1 } from './teil-1';
import { teil2 } from './teil-2';
import { teil3 } from './teil-3';
import { MOCK_EXAMS } from './exams';

export { MOCK_EXAMS };

/** Die drei Lernbereiche – Reihenfolge = Anzeige-Reihenfolge */
export const PARTS: Part[] = [teil1, teil2, teil3];

export interface TopicEntry {
  part: Part;
  topic: Topic;
}

export interface SubtopicEntry extends TopicEntry {
  subtopic: Subtopic;
  /** Position innerhalb des Themas (0-basiert) */
  indexInTopic: number;
  /** Globale Reihenfolge über alle Teile */
  order: number;
}

export interface CardEntry {
  key: string;
  subtopicId: string;
  card: Flashcard;
}

export interface QuestionEntry {
  key: string;
  subtopicId: string;
  question: Question;
}

const partMap = new Map<string, Part>();
const topicMap = new Map<string, TopicEntry>();
const subtopicMap = new Map<string, SubtopicEntry>();
const cardMap = new Map<string, CardEntry>();
const questionMap = new Map<string, QuestionEntry>();

export const ALL_TOPICS: TopicEntry[] = [];
export const ALL_SUBTOPICS: SubtopicEntry[] = [];
export const ALL_CARDS: CardEntry[] = [];
export const ALL_QUESTIONS: QuestionEntry[] = [];

export const cardKey = (subtopicId: string, cardId: string) => `${subtopicId}/${cardId}`;
export const questionKey = (subtopicId: string, questionId: string) => `${subtopicId}/${questionId}`;

let order = 0;
for (const part of PARTS) {
  partMap.set(part.id, part);
  for (const topic of part.topics) {
    const tEntry = { part, topic };
    topicMap.set(topic.id, tEntry);
    ALL_TOPICS.push(tEntry);
    topic.subtopics.forEach((subtopic, indexInTopic) => {
      const entry: SubtopicEntry = { part, topic, subtopic, indexInTopic, order: order++ };
      subtopicMap.set(subtopic.id, entry);
      ALL_SUBTOPICS.push(entry);
      for (const card of subtopic.cards ?? []) {
        const c = { key: cardKey(subtopic.id, card.id), subtopicId: subtopic.id, card };
        cardMap.set(c.key, c);
        ALL_CARDS.push(c);
      }
      for (const question of subtopic.quiz?.questions ?? []) {
        const q = { key: questionKey(subtopic.id, question.id), subtopicId: subtopic.id, question };
        questionMap.set(q.key, q);
        ALL_QUESTIONS.push(q);
      }
    });
  }
}

export const getPart = (id: string | undefined) => (id ? partMap.get(id) : undefined);
export const getTopic = (id: string | undefined) => (id ? topicMap.get(id) : undefined);
export const getSubtopic = (id: string | undefined) => (id ? subtopicMap.get(id) : undefined);
export const getCard = (key: string) => cardMap.get(key);
export const getQuestion = (key: string) => questionMap.get(key);

export function partHref(part: Part) {
  return `/lernen/${part.id}`;
}
export function topicHref(entry: TopicEntry) {
  return `/lernen/${entry.part.id}/${entry.topic.id}`;
}
export function unitHref(entry: SubtopicEntry, kind: UnitKind) {
  return `/lernen/${entry.part.id}/${entry.topic.id}/${entry.subtopic.id}/${kind}`;
}

/** Kurzer Fingerabdruck der Inhaltsstruktur – ändert sich, wenn Inhalte dazukommen (Lernplan-Hinweis). */
export const CONTENT_SIGNATURE = (() => {
  const raw = ALL_SUBTOPICS.map(
    (e) =>
      `${e.subtopic.id}:${e.subtopic.lesson?.slides.length ?? 0}:${e.subtopic.cards?.length ?? 0}:${
        e.subtopic.quiz?.questions.length ?? 0
      }`,
  ).join('|');
  let h = 5381;
  for (let i = 0; i < raw.length; i++) h = ((h << 5) + h + raw.charCodeAt(i)) >>> 0;
  return h.toString(36);
})();
