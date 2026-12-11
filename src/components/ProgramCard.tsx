import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { ProgramItem } from '../data';

interface ProgramCardProps {
  key?: string;
  program: ProgramItem;
  index: number;
}

function renderHighlightedParagraph(text: string, boldPhrases?: string[]) {
  if (!boldPhrases || boldPhrases.length === 0) {
    return text;
  }

  let nodes: (string | React.ReactNode)[] = [text];

  boldPhrases.forEach((phrase, phraseIdx) => {
    const nextNodes: (string | React.ReactNode)[] = [];
    nodes.forEach((node, nodeIdx) => {
      if (typeof node !== 'string') {
        nextNodes.push(node);
        return;
      }
      const parts = node.split(phrase);
      parts.forEach((part, partIdx) => {
        if (part) nextNodes.push(part);
        if (partIdx < parts.length - 1) {
          nextNodes.push(
            <strong key={`b-${phraseIdx}-${nodeIdx}-${partIdx}`} className="font-bold text-[#2b2620]">
              {phrase}
            </strong>
          );
        }
      });
    });
    nodes = nextNodes;
  });

  return nodes;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[program.iconName] || Icons.Heart;
  const [activeTab, setActiveTab] = useState<'after' | 'before'>('after');
  const [currentSlide, setCurrentSlide] = useState(0);

  const hasLabeledSlides = Boolean(program.labeledSlides && program.labeledSlides.length > 0);
  const labeledSlideList = program.labeledSlides || [];

  const hasSlides = Boolean(program.slides && program.slides.length > 0);
  const slideList = program.slides || [];

  const totalSlides = hasLabeledSlides ? labeledSlideList.length : slideList.length;

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (totalSlides > 0) {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }
  };

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (totalSlides > 0) {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
  };

  return (
    <div
      id={`program-${program.numString}`}
      className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-neutral-200/70 overflow-hidden"
    >
      {/* Header Badge */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[32px] leading-none font-extrabold tracking-tight font-serif-emotional text-[#b85a0a]/85">
          {program.numString}
        </span>
        <div className="p-2.5 bg-amber-50 rounded-2xl text-[#b85a0a]">
          <IconComponent className="w-5 h-5 stroke-[2.2]" />
        </div>
      </div>

      {/* Card Title (19px) */}
      <h3 className="text-[19px] font-bold text-[#2b2620] mb-4 tracking-tight leading-snug text-left">
        {program.title}
      </h3>

      {/* Program Media Content */}
      <div className="mb-4">
        {program.numString === "01" ? (
          /* Program 01: Rehab Sling Before/After + History (all captions below photos) */
          <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-white">
            {/* Before & After Toggle Tabs */}
            <div className="flex bg-neutral-100 p-1.5 gap-1.5 border-b border-neutral-200">
              <button
                type="button"
                onClick={() => setActiveTab('before')}
                className={`flex-1 min-h-[44px] px-2 py-2 text-[14px] font-bold rounded-xl transition-colors cursor-pointer ${
                  activeTab === 'before'
                    ? 'bg-[#b85a0a] text-white shadow-xs'
                    : 'text-[#2b2620] bg-white/70 hover:bg-white'
                }`}
              >
                Before (치료 전 보행)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('after')}
                className={`flex-1 min-h-[44px] px-2 py-2 text-[14px] font-bold rounded-xl transition-colors cursor-pointer ${
                  activeTab === 'after'
                    ? 'bg-[#0f7a49] text-white shadow-xs'
                    : 'text-[#2b2620] bg-white/70 hover:bg-white'
                }`}
              >
                After (재활 3달 후) 🎉
              </button>
            </div>

            {/* Before & After Image Viewer */}
            <div className="aspect-[4/3] w-full bg-neutral-100 overflow-hidden">
              {activeTab === 'before' ? (
                <img
                  src={program.image}
                  alt="재활 치료 전 보행 상태"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <img
                  src={program.imageAfter}
                  alt="재활 치료 후 걸으시는 모습"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
            </div>

            {/* Caption moved BELOW the Before/After image */}
            <div
              className={`px-3 py-2.5 text-[14px] font-bold text-center border-b border-neutral-200 ${
                activeTab === 'before'
                  ? 'bg-amber-50 text-[#b85a0a]'
                  : 'bg-emerald-50 text-[#0f7a49]'
              }`}
            >
              {activeTab === 'before'
                ? '지팡이에 의존하여 보행하시던 무거운 발걸음'
                : '공단 수기 공모 최우수 보행 재활의 기적'}
            </div>

            {/* History Photos Grid (captions BELOW photos) */}
            <div className="p-3 bg-neutral-50 border-b border-neutral-200">
              <p className="text-[14px] font-bold text-[#2b2620] mb-2.5">
                히스토리 기록 사진
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
                    <img
                      src={program.therapistImage}
                      alt="8년 전 물리치료 시기"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-[14px] font-medium text-[#2b2620] text-center mt-1.5">
                    8년 전 물리치료사
                  </p>
                </div>
                <div>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
                    <img
                      src={program.slingImage}
                      alt="슬링 운동 재활"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-[14px] font-bold text-[#0f7a49] text-center mt-1.5">
                    현재 슬링 교실
                  </p>
                </div>
              </div>
            </div>

            {/* Achievement line */}
            <div className="px-3 py-2.5 bg-amber-50/70 text-[14px] font-bold text-[#b85a0a] text-center">
              국민건강보험공단 최우수 혁신 우수사례 표창단 선정
            </div>
          </div>
        ) : program.collageImages ? (
          /* Diagonal 2-Photo Collage (Programs 02 & 05) */
          <div>
            <div className="relative py-4 px-2 bg-[#F8F5EE] rounded-2xl border border-neutral-200/70">
              <div className="relative w-full pb-[82%]">
                {/* Top-Left Photo (-4deg) */}
                <div className="absolute top-0 left-1 w-[66%] aspect-[4/3] bg-white p-1.5 rounded-xl shadow-md border border-neutral-200/80 -rotate-4 z-10">
                  <div className="w-full h-full rounded-lg overflow-hidden bg-neutral-100">
                    <img
                      src={program.collageImages[0].image}
                      alt={program.collageImages[0].label}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Bottom-Right Photo (+3deg) */}
                <div className="absolute bottom-0 right-1 w-[66%] aspect-[4/3] bg-white p-1.5 rounded-xl shadow-md border border-neutral-200/80 rotate-3 z-20">
                  <div className="w-full h-full rounded-lg overflow-hidden bg-neutral-100">
                    <img
                      src={program.collageImages[1].image}
                      alt={program.collageImages[1].label}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </div>

            {program.collageCaption && (
              <p className="mt-3 text-[14px] font-bold text-[#b85a0a] text-center">
                {program.collageCaption}
              </p>
            )}
          </div>
        ) : hasLabeledSlides ? (
          /* Program 06: 5-Photo Slide inside Single 4:3 Frame with ‹ › arrows & below label + dots */
          <div>
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200">
              <img
                src={labeledSlideList[currentSlide].image}
                alt={labeledSlideList[currentSlide].label}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {/* Left / Right Arrows */}
              <div className="absolute inset-0 flex items-center justify-between px-2.5 pointer-events-none">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white text-[22px] leading-none flex items-center justify-center pointer-events-auto cursor-pointer transition-colors"
                  aria-label="이전 사진"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white text-[22px] leading-none flex items-center justify-center pointer-events-auto cursor-pointer transition-colors"
                  aria-label="다음 사진"
                >
                  ›
                </button>
              </div>
            </div>

            {/* Label & Dots BELOW photo */}
            <div className="mt-3 flex flex-col items-center gap-2">
              <p className="text-[14px] font-bold text-[#2b2620] text-center">
                {currentSlide + 1} / {labeledSlideList.length} {labeledSlideList[currentSlide].label}
              </p>
              <div className="flex items-center justify-center gap-2">
                {labeledSlideList.map((slideItem, dotIdx) => (
                  <button
                    key={slideItem.label}
                    type="button"
                    onClick={() => setCurrentSlide(dotIdx)}
                    aria-label={`${dotIdx + 1}번 사진 ${slideItem.label}`}
                    className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                      dotIdx === currentSlide
                        ? 'bg-[#0f7a49]'
                        : 'bg-neutral-300 hover:bg-neutral-400'
                    }`}
                  />
                ))}
              </div>
              {program.collageCaption && (
                <p className="mt-1 text-[14px] font-bold text-[#b85a0a] text-center">
                  {program.collageCaption}
                </p>
              )}
            </div>
          </div>
        ) : hasSlides ? (
          /* Program 03: Multi-image Slide (4:3 frame, captions/dots below) */
          <div>
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200">
              <img
                src={slideList[currentSlide]}
                alt={`${program.title} - 사진 ${currentSlide + 1}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              <div className="absolute inset-0 flex items-center justify-between px-2.5 pointer-events-none">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white text-[22px] leading-none flex items-center justify-center pointer-events-auto cursor-pointer transition-colors"
                  aria-label="이전 사진"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white text-[22px] leading-none flex items-center justify-center pointer-events-auto cursor-pointer transition-colors"
                  aria-label="다음 사진"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-col items-center gap-2">
              <p className="text-[14px] font-bold text-[#0f7a49] text-center">
                {currentSlide + 1} / {slideList.length} · 40평 자연테라스
              </p>
              <div className="flex items-center justify-center gap-2">
                {slideList.map((_, dotIdx) => (
                  <button
                    key={`slide-dot-${dotIdx}`}
                    type="button"
                    onClick={() => setCurrentSlide(dotIdx)}
                    aria-label={`${dotIdx + 1}번 사진`}
                    className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                      dotIdx === currentSlide
                        ? 'bg-[#0f7a49]'
                        : 'bg-neutral-300 hover:bg-neutral-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Single Photo (Program 04) */
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200">
            <img
              src={program.image}
              alt={program.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </div>

      {/* Story Description (16px+, line-height 1.7, #2b2620, left aligned) */}
      <div className="bg-[#FAF7F2] rounded-2xl p-4 border border-neutral-200/60 space-y-3 text-left">
        {program.paragraphs.map((para, pIdx) => (
          <p
            key={`${program.id}-p-${pIdx}`}
            className="text-[16px] leading-[1.7] text-[#2b2620] font-normal"
          >
            {renderHighlightedParagraph(para, program.boldPhrases)}
          </p>
        ))}
      </div>
    </div>
  );
}
