import type { CuratedLecture } from "./types";
import { lecture01 } from "./lecture-01";
import { lecture02 } from "./lecture-02";
import { lecture03 } from "./lecture-03";
import { lecture06 } from "./lecture-06";
import { lecture08 } from "./lecture-08";
import { lecture09 } from "./lecture-09";
import { lecture10 } from "./lecture-10";
import { lecture11 } from "./lecture-11";

// Auto-generated from PDF (lectures 4,5,7)
import { lecture04 } from "./generated/lecture-04";
import { lecture05 } from "./generated/lecture-05";
import { lecture07 } from "./generated/lecture-07";

export const allCuratedLectures: CuratedLecture[] = [
  lecture01,
  lecture02,
  lecture03,
  lecture04,
  lecture05,
  lecture06,
  lecture07,
  lecture08,
  lecture09,
  lecture10,
  lecture11,
];

export function getCuratedBySlug(slug: string): CuratedLecture[] {
  return allCuratedLectures.filter((l) => l.slug === slug);
}

export function getCuratedExerciseCount(slug: string): number {
  return getCuratedBySlug(slug).reduce((n, l) => n + l.exercises.length, 0);
}
