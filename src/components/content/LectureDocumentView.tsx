"use client";

import type { LectureDocument } from "@/data/lectures/types";
import { ContentBlockRenderer } from "@/components/content/ContentBlockRenderer";

export function LectureDocumentView({ lecture }: { lecture: LectureDocument }) {
  return (
    <section className="mb-10">
      <div className="mb-4 flex items-center gap-3">
        <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-medium text-cyan-400">
          محاضرة {lecture.num}
        </span>
        <h2 className="text-xl font-bold text-white">{lecture.title}</h2>
      </div>
      <div className="glass-panel rounded-2xl p-5 md:p-7">
        {lecture.blocks.map((block, i) => (
          <ContentBlockRenderer key={`${lecture.id}-${i}`} block={block} index={i} />
        ))}
      </div>
    </section>
  );
}

export function FullLectureArchive({ lectures }: { lectures: LectureDocument[] }) {
  if (lectures.length === 0) return null;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">📚 المحاضرة كاملة — كل التمارين والحلول</h2>
        <p className="mt-2 text-sm text-slate-400">
          محتوى مستخرج من ملفات PDF الرسمية للمحاضرة — يشمل كل تمرين وحلّه
        </p>
      </div>
      {lectures.map((lec) => (
        <LectureDocumentView key={lec.id} lecture={lec} />
      ))}
    </div>
  );
}
