import React from "react";
import { Play, BookOpen, Clock, Bookmark } from "lucide-react";
import { useStore } from "../context/StoreContext";
import ImageWithFallback from "./ImageWithFallback";

const TutorialCard = ({ tutorial, onWatchVideo, onReadSteps }) => {
  const { savedTutorials, toggleSaveTutorial } = useStore();
  const isSaved = savedTutorials.some((t) => t.id === tutorial.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8CFC0] bg-[#FFF8F3] transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5DFD2]">
        <ImageWithFallback
          src={tutorial.thumbnail}
          alt={tutorial.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-full bg-[#11231e]/90 px-3 py-1 text-[11px] font-medium text-[#FDECE2]">
          {tutorial.level}
        </span>

        <button
          onClick={() => toggleSaveTutorial(tutorial)}
          aria-label="Save tutorial"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF8F3]/95 text-[#11231e] shadow-sm transition hover:scale-105"
        >
          <Bookmark
            size={16}
            className={isSaved ? "fill-[#6F4E37] text-[#6F4E37]" : ""}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs text-[#5C6B66]">
          <span>{tutorial.category}</span>
          <span className="inline-flex items-center gap-1 font-medium text-[#11231e]">
            <Clock size={13} className="text-[#6F4E37]" />
            {tutorial.duration}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#11231e]">
          {tutorial.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5C6B66] sm:text-sm">
          {tutorial.description}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <button
            onClick={() => onWatchVideo(tutorial)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#11231e] px-3 py-2.5 text-xs font-medium text-[#FDECE2] transition hover:bg-[#2A3F38]"
          >
            <Play size={13} />
            Watch Tutorial
          </button>
          <button
            onClick={() => onReadSteps(tutorial)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#11231e] bg-transparent px-3 py-2.5 text-xs font-medium text-[#11231e] transition hover:bg-[#11231e] hover:text-[#FDECE2]"
          >
            <BookOpen size={13} />
            Read Steps
          </button>
        </div>
      </div>
    </div>
  );
};

export default TutorialCard;
