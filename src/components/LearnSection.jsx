import React, { useState } from "react";
import { BookOpen, CheckCircle2, Clock, Sparkles, X } from "lucide-react";
import { STITCH_GLOSSARY, TUTORIALS } from "../data/mockData";

const LEVELS = ["All", "Beginner", "Intermediate", "Creator Guide"];

const LearnSection = () => {
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [activeTutorial, setActiveTutorial] = useState(null);
  const [completedSteps, setCompletedSteps] = useState({});

  const filteredTutorials = TUTORIALS.filter(
    (tut) => selectedLevel === "All" || tut.level === selectedLevel
  );

  const toggleStep = (tutId, stepIdx) => {
    const key = `${tutId}-${stepIdx}`;
    setCompletedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="learn"
      className="border-t border-[#eadfd5] bg-[#f4e5df]/45 py-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c47f87]">
              Crochet Academy
            </p>
            <h2 className="mt-1 text-3xl font-semibold text-[#5c4638] sm:text-4xl">
              Learn How to Crochet
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#806b5d] sm:text-base">
              New to yarn and hooks? Follow our step-by-step patterns and
              interactive stitch checklist at your own pace.
            </p>
          </div>

          {/* Level Filters */}
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  selectedLevel === level
                    ? "bg-[#5c4638] text-white"
                    : "border border-[#eadfd5] bg-white text-[#5c4638] hover:border-[#c47f87]"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Essential Stitches Strip */}
        <div className="mt-8 rounded-3xl border border-[#eadfd5] bg-[#fffaf5] p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#5c4638]">
            <Sparkles size={16} className="text-[#c47f87]" />
            Essential Stitch Glossary (Quick Reference)
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {STITCH_GLOSSARY.map((stitch) => (
              <div
                key={stitch.abbr}
                className="rounded-2xl border border-[#eadfd5] bg-white p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#f4e5df] px-2 py-0.5 text-xs font-bold uppercase text-[#c47f87]">
                    {stitch.abbr}
                  </span>
                  <span className="text-[11px] text-[#806b5d]">
                    {stitch.level}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#5c4638]">
                  {stitch.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#806b5d]">
                  {stitch.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tutorial Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredTutorials.map((tut) => {
            const doneCount = tut.steps.filter(
              (_, idx) => completedSteps[`${tut.id}-${idx}`]
            ).length;

            return (
              <div
                key={tut.id}
                className="flex flex-col justify-between rounded-3xl border border-[#eadfd5] bg-white p-6 transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f4e5df] text-3xl">
                        {tut.emoji}
                      </div>
                      <div>
                        <span className="rounded-full bg-[#fffaf5] px-2.5 py-0.5 text-xs font-semibold text-[#c47f87] ring-1 ring-[#eadfd5]">
                          {tut.level}
                        </span>
                        <h3 className="mt-1 text-xl font-semibold text-[#5c4638]">
                          {tut.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#806b5d]">
                    {tut.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#5c4638]">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#fffaf5] px-3 py-1 ring-1 ring-[#eadfd5]">
                      <Clock size={13} className="text-[#c47f87]" />
                      {tut.duration}
                    </span>
                    <span className="rounded-full bg-[#fffaf5] px-3 py-1 ring-1 ring-[#eadfd5]">
                      Hook: {tut.hookSize}
                    </span>
                    <span className="rounded-full bg-[#fffaf5] px-3 py-1 ring-1 ring-[#eadfd5]">
                      {tut.yarn}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#eadfd5] pt-4">
                  <span className="text-xs font-medium text-[#806b5d]">
                    {doneCount}/{tut.steps.length} steps completed
                  </span>
                  <button
                    onClick={() => setActiveTutorial(tut)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#c47f87] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#b56f77]"
                  >
                    <BookOpen size={15} />
                    {doneCount > 0 ? "Continue Lesson" : "Start Tutorial"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Step-by-Step Tutorial Modal */}
      {activeTutorial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          onClick={() => setActiveTutorial(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#eadfd5] bg-[#fffaf5] p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{activeTutorial.emoji}</span>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#c47f87]">
                    {activeTutorial.level} • {activeTutorial.duration}
                  </span>
                  <h3 className="text-2xl font-semibold text-[#5c4638]">
                    {activeTutorial.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActiveTutorial(null)}
                className="rounded-full p-2 text-[#5c4638] hover:bg-[#f4e5df]"
                aria-label="Close tutorial"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#5c4638]">
              <span className="rounded-full bg-[#f4e5df] px-3 py-1">
                Hook: {activeTutorial.hookSize}
              </span>
              <span className="rounded-full bg-[#f4e5df] px-3 py-1">
                Yarn: {activeTutorial.yarn}
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {activeTutorial.steps.map((step, idx) => {
                const isDone = !!completedSteps[`${activeTutorial.id}-${idx}`];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleStep(activeTutorial.id, idx)}
                    className={`cursor-pointer rounded-2xl border p-4 transition ${
                      isDone
                        ? "border-[#c47f87] bg-[#f4e5df]/50"
                        : "border-[#eadfd5] bg-white hover:border-[#c47f87]/60"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        className={`mt-0.5 shrink-0 ${
                          isDone ? "text-[#c47f87]" : "text-[#d4c5b9]"
                        }`}
                      />
                      <div>
                        <p
                          className={`text-sm font-semibold ${
                            isDone
                              ? "text-[#5c4638] line-through"
                              : "text-[#5c4638]"
                          }`}
                        >
                          Step {idx + 1}: {step.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#806b5d]">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveTutorial(null)}
                className="rounded-full bg-[#5c4638] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#4a372c]"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LearnSection;
