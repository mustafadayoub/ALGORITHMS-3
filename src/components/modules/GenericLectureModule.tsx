"use client";

import { ContentBlockRenderer } from "@/components/content/ContentBlockRenderer";
import { CuratedLectureSection } from "@/components/content/CuratedExerciseCard";
import { FullLectureArchive } from "@/components/content/LectureDocumentView";
import { CodeChallenge } from "@/components/challenge/CodeChallenge";
import { CppLectureChallenges } from "@/components/challenge/CppLectureChallenges";
import { LectureModuleShell } from "@/components/modules/LectureModuleShell";
import { BstTheoryContent } from "@/components/modules/BstTheoryContent";
import { ExamModuleContent } from "@/components/modules/ExamModuleContent";
import { TraversalsVisualizer } from "@/components/modules/TraversalsVisualizer";
import { BstVisualizer } from "@/components/visualizer/BstVisualizer";
import { AvlVisualizer } from "@/components/visualizer/AvlVisualizer";
import { BTreeModuleVisualizer } from "@/components/visualizer/BTreeModuleVisualizer";
import { SplayVisualizer } from "@/components/visualizer/SplayVisualizer";
import { RedBlackVisualizer } from "@/components/visualizer/RedBlackVisualizer";
import { getCppChallengesForSlug } from "@/data/cpp-challenges";
import { getCuratedBySlug, getCuratedExerciseCount } from "@/data/lectures/curated";
import { getLecturesBySlug } from "@/data/lectures/generated";
import { moduleIntroBlocks } from "@/data/lectures/intro-blocks";
import type { CourseModule } from "@/data/modules";

function ModuleVisualizer({ slug }: { slug: string }) {
  switch (slug) {
    case "bst":
      return <BstVisualizer />;
    case "traversals":
      return <TraversalsVisualizer />;
    case "avl":
      return <AvlVisualizer />;
    case "btree":
      return <BTreeModuleVisualizer />;
    case "splay":
      return <SplayVisualizer />;
    case "red-black":
      return <RedBlackVisualizer />;
    case "exam":
      return <ExamModuleContent />;
    default:
      return (
        <p className="text-sm text-slate-500">
          Visualizer غير متوفر لهذه الوحدة — راجع تمارين PDF أدناه
        </p>
      );
  }
}

function buildTabs(slug: string, examCount: number, hasIntro: boolean, hasCode: boolean) {
  const tabs = [];
  if (hasIntro || slug === "bst") tabs.push({ id: "theory", label: "القوانين والشرح" });
  if (examCount > 0) tabs.push({ id: "exam", label: `تمارين PDF (${examCount})` });
  if (slug === "exam") {
    tabs.push({ id: "viz", label: "محاكاة الامتحان" });
  } else {
    tabs.push({ id: "viz", label: "Visualizer" });
    if (hasCode || slug === "bst") tabs.push({ id: "code", label: "أكمل الكود C++" });
  }
  tabs.push({ id: "archive", label: "مرجع PDF خام" });
  return tabs;
}

export function TreeModulePage({ module }: { module: CourseModule }) {
  const slug = module.slug;
  const curated = getCuratedBySlug(slug);
  const lectures = getLecturesBySlug(slug);
  const examCount = getCuratedExerciseCount(slug);
  const intro = moduleIntroBlocks[slug] ?? [];
  const cppChallenges = getCppChallengesForSlug(slug);
  const tabs = buildTabs(slug, examCount, intro.length > 0, cppChallenges.length > 0);

  return (
    <LectureModuleShell module={module} tabs={tabs} examCount={examCount}>
      {(intro.length > 0 || slug === "bst") && (
        <section id="theory" className="mb-12 scroll-mt-28">
          <div className="glass-panel rounded-2xl p-6 md:p-8">
            {slug === "bst" ? (
              <BstTheoryContent />
            ) : (
              intro.map((block, i) => (
                <ContentBlockRenderer key={i} block={block} index={i} />
              ))
            )}
          </div>
        </section>
      )}

      {curated.length > 0 && (
        <section id="exam" className="mb-12 scroll-mt-28">
          <div className="glass-panel rounded-2xl p-6 md:p-8">
            <CuratedLectureSection lectures={curated} />
          </div>
        </section>
      )}

      <section id="viz" className="mb-12 scroll-mt-28">
        <h2 className="mb-4 text-xl font-bold text-white">
          {slug === "exam" ? "محاكاة الامتحان العملي" : "Visualizer تفاعلي"}
        </h2>
        <ModuleVisualizer slug={slug} />
      </section>

      {(slug === "bst" || cppChallenges.length > 0) && slug !== "exam" && (
        <section id="code" className="mb-12 scroll-mt-28">
          <h2 className="mb-4 text-xl font-bold text-white">أكمل الكود — C++</h2>
          <div className="glass-panel rounded-2xl p-6">
            {slug === "bst" ? (
              <CodeChallenge />
            ) : (
              <CppLectureChallenges challenges={cppChallenges} />
            )}
          </div>
        </section>
      )}

      <section id="archive" className="scroll-mt-28">
        <details className="glass-panel rounded-2xl p-2">
          <summary className="cursor-pointer rounded-xl px-4 py-3 text-lg font-bold text-slate-300 hover:bg-white/5">
            مرجع PDF خام (نسخة تلقائية — للتحقق)
          </summary>
          <div className="p-4 pt-2">
            <FullLectureArchive lectures={lectures} />
          </div>
        </details>
      </section>
    </LectureModuleShell>
  );
}

/** @deprecated use TreeModulePage */
export function GenericLectureModule({ module }: { module: CourseModule }) {
  return <TreeModulePage module={module} />;
}

/** @deprecated use TreeModulePage */
export function BstFullModule({ module }: { module: CourseModule }) {
  return <TreeModulePage module={module} />;
}
