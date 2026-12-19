import React, { useMemo, useState } from "react";
import { BookOpen, Play } from "lucide-react";
import { useStore } from "../context/StoreContext";
import TutorialCard from "../components/TutorialCard";
import {
  VideoTutorialModal,
  WrittenTutorialModal,
} from "../components/TutorialModals";

const LEVEL_FILTERS = ["All", "Beginner", "Intermediate", "Advanced"];
const TOPIC_FILTERS = [
  "All",
  "Crochet Flowers",
  "Keychains",
  "Bags",
  "Toys",
  "Accessories",
];

const LearnPage = () => {
  const { tutorials } = useStore();
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [learningMode, setLearningMode] = useState("all"); // all | video | written
  const [videoTut, setVideoTut] = useState(null);
  const [writtenTut, setWrittenTut] = useState(null);

  const filteredTutorials = useMemo(() => {
    return tutorials.filter((tut) => {
      const matchLevel =
        selectedLevel === "All" || tut.level === selectedLevel;
      const matchTopic =
        selectedTopic === "All" || tut.category === selectedTopic;
      return matchLevel && matchTopic;
    });
  }, [tutorials, selectedLevel, selectedTopic]);

  return (
    <div className="min-h-screen bg-[#FDECE2] py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="border-b border-[#E8CFC0] pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6F4E37]">
            YarnBloom Academy
          </p>
          <h1 className="mt-1 font-serif text-4xl font-bold text-[#11231e] sm:text-5xl">
            Learn the Art of Crochet
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#5C6B66]">
            Choose how you learn best—watch step-by-step YouTube video lessons
            or follow our detailed illustrated written patterns without video.
          </p>

          {/* Learning Method Tabs */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              onClick={() => setLearningMode("all")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                learningMode === "all"
                  ? "bg-[#11231e] text-[#FDECE2]"
                  : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
              }`}
            >
              All Formats
            </button>
            <button
              onClick={() => setLearningMode("video")}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition ${
                learningMode === "video"
                  ? "bg-[#11231e] text-[#FDECE2]"
                  : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
              }`}
            >
              <Play size={13} /> Video Tutorials
            </button>
            <button
              onClick={() => setLearningMode("written")}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition ${
                learningMode === "written"
                  ? "bg-[#11231e] text-[#FDECE2]"
                  : "border border-[#E8CFC0] bg-[#FFF8F3] text-[#11231e]"
              }`}
            >
              <BookOpen size={13} /> Written Tutorials
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 space-y-3 rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              Skill Level:
            </span>
            {LEVEL_FILTERS.map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                  selectedLevel === lvl
                    ? "bg-[#11231e] text-[#FDECE2]"
                    : "border border-[#E8CFC0] bg-white text-[#11231e]"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              Category:
            </span>
            {TOPIC_FILTERS.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                  selectedTopic === topic
                    ? "bg-[#6F4E37] text-white"
                    : "border border-[#E8CFC0] bg-white text-[#11231e]"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Tutorials Grid */}
        {filteredTutorials.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#E8CFC0] bg-[#FFF8F3] p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-[#11231e]">
              No tutorials match these filters
            </p>
            <button
              onClick={() => {
                setSelectedLevel("All");
                setSelectedTopic("All");
              }}
              className="mt-4 rounded-full bg-[#11231e] px-5 py-2 text-xs font-medium text-[#FDECE2]"
            >
              Show All Tutorials
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTutorials.map((tut) => (
              <TutorialCard
                key={tut.id}
                tutorial={tut}
                onWatchVideo={(t) =>
                  learningMode === "written"
                    ? setWrittenTut(t)
                    : setVideoTut(t)
                }
                onReadSteps={(t) =>
                  learningMode === "video" ? setVideoTut(t) : setWrittenTut(t)
                }
              />
            ))}
          </div>
        )}
      </div>

      <VideoTutorialModal
        tutorial={videoTut}
        onClose={() => setVideoTut(null)}
      />
      <WrittenTutorialModal
        tutorial={writtenTut}
        onClose={() => setWrittenTut(null)}
      />
    </div>
  );
};

export default LearnPage;
