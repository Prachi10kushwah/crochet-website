import React from "react";
import { CheckCircle2, Clock, Sparkles, X } from "lucide-react";
import ImageWithFallback from "./ImageWithFallback";

export const VideoTutorialModal = ({ tutorial, onClose }) => {
  if (!tutorial) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E8CFC0] px-6 py-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              {tutorial.level} • {tutorial.duration}
            </span>
            <h3 className="font-serif text-2xl font-semibold text-[#11231e]">
              {tutorial.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#11231e] hover:bg-[#F5DFD2]"
            aria-label="Close video"
          >
            <X size={20} />
          </button>
        </div>

        <div className="aspect-video w-full bg-[#11231e]">
          <iframe
            src={tutorial.youtubeEmbedUrl}
            title={tutorial.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="p-6">
          <p className="text-sm text-[#5C6B66]">{tutorial.description}</p>
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#11231e]">
              Required Materials
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {tutorial.materials.map((mat) => (
                <span
                  key={mat}
                  className="rounded-full border border-[#E8CFC0] bg-[#FDECE2]/70 px-3 py-1 text-xs text-[#11231e]"
                >
                  {mat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const WrittenTutorialModal = ({ tutorial, onClose }) => {
  if (!tutorial) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8CFC0] bg-[#FFF8F3]/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6F4E37]">
              <Clock size={13} />
              {tutorial.level} • {tutorial.duration}
            </span>
            <h3 className="font-serif text-2xl font-semibold text-[#11231e]">
              {tutorial.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#11231e] hover:bg-[#F5DFD2]"
            aria-label="Close written tutorial"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="overflow-hidden rounded-2xl border border-[#E8CFC0]">
            <ImageWithFallback
              src={tutorial.thumbnail}
              alt={tutorial.title}
              className="h-60 w-full object-cover"
            />
          </div>

          <div>
            <h4 className="font-serif text-xl font-semibold text-[#11231e]">
              Introduction
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5C6B66]">
              {tutorial.introduction}
            </p>
          </div>

          <div className="grid gap-4 rounded-2xl border border-[#E8CFC0] bg-[#FDECE2]/50 p-5 sm:grid-cols-2">
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                Required Materials
              </h5>
              <ul className="mt-2 space-y-1.5 text-sm text-[#5C6B66]">
                {tutorial.materials.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-[#6F4E37]"
                    />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                Yarn & Hook Details
              </h5>
              <p className="mt-2 text-sm leading-relaxed text-[#5C6B66]">
                {tutorial.yarnAndHook}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-2xl font-semibold text-[#11231e]">
              Step-by-Step Instructions
            </h4>
            <div className="mt-4 space-y-4">
              {tutorial.steps.map((step, index) => (
                <div
                  key={index}
                  className="grid gap-4 rounded-2xl border border-[#E8CFC0] bg-white p-4 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4">
                    <ImageWithFallback
                      src={step.image}
                      alt={step.title}
                      className="h-32 w-full rounded-xl object-cover"
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <span className="inline-block rounded-full bg-[#FDECE2] px-2.5 py-0.5 text-xs font-semibold text-[#11231e]">
                      Step {index + 1}
                    </span>
                    <h5 className="mt-1.5 font-serif text-xl font-semibold text-[#11231e]">
                      {step.title}
                    </h5>
                    <p className="mt-1 text-sm leading-relaxed text-[#5C6B66]">
                      {step.instruction}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {tutorial.tips?.length > 0 && (
            <div className="rounded-2xl border border-[#E8CFC0] bg-[#11231e] p-5 text-[#FDECE2]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#D99B82]">
                <Sparkles size={16} />
                Important Maker Tips
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#FDECE2]/90">
                {tutorial.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-serif text-xl font-semibold text-[#11231e]">
              Final Result
            </h4>
            <div className="mt-2 overflow-hidden rounded-2xl border border-[#E8CFC0]">
              <ImageWithFallback
                src={tutorial.finalResultImage}
                alt={`${tutorial.title} final result`}
                className="h-56 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
