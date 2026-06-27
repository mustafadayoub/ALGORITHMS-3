import type { LectureDocument } from "../types";

import lec01 from "./lecture-01.json";
import lec02 from "./lecture-02.json";
import lec03 from "./lecture-03.json";
import lec04 from "./lecture-04.json";
import lec05 from "./lecture-05.json";
import lec06 from "./lecture-06.json";
import lec07 from "./lecture-07.json";
import lec08 from "./lecture-08.json";
import lec09 from "./lecture-09.json";
import lec10 from "./lecture-10.json";
import lec11 from "./lecture-11.json";

export const allLectures: LectureDocument[] = [
  lec01 as unknown as LectureDocument,
  lec02 as unknown as LectureDocument,
  lec03 as unknown as LectureDocument,
  lec04 as unknown as LectureDocument,
  lec05 as unknown as LectureDocument,
  lec06 as unknown as LectureDocument,
  lec07 as unknown as LectureDocument,
  lec08 as unknown as LectureDocument,
  lec09 as unknown as LectureDocument,
  lec10 as unknown as LectureDocument,
  lec11 as unknown as LectureDocument,
];

export function getLecturesBySlug(slug: string): LectureDocument[] {
  return allLectures.filter((l) => l.slug === slug);
}

export function getAllLectureBlocks(slug: string) {
  return getLecturesBySlug(slug).flatMap((l) => l.blocks);
}