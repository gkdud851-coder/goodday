import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  Phone,
  MapPin,
  BookOpen,
  Heart,
  ExternalLink
} from 'lucide-react';

import {
  BRAND_STORY,
  CENTER_SELECTION_PHOTOS,
  DAILY_SCHEDULE,
  PROGRAMS,
  FAQ_ITEMS,
  CONTACT_INFO,
  YOUTUBE_VIDEOS
} from './data';
import ProgramCard from './components/ProgramCard';

export default function App() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // Progress Bar configuration
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleToggleFaqItem = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    // Outer ambient wrapper for desktop experience with responsive center column
    <div className="min-h-screen bg-[#F4F1EA] text-neutral-800 antialiased flex justify-center selection:bg-amber-100 selection:text-amber-900">

      {/* Desktop Left Decorator Column (Hidden on Mobile) — UNCHANGED */}
      <div className="hidden lg:flex flex-col justify-between max-w-sm p-8 sticky top-0 h-screen select-none">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md bg-white flex items-center justify-center p-1 border border-neutral-200/20 shrink-0">
              <img
                src={CONTACT_INFO.logoPhoto}
                alt="굿데이케어센터 프리미엄 로고"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">Premium Daycare</p>
              <h1 className="text-xl font-extrabold text-neutral-900 leading-none">굿데이케어센터</h1>
            </div>
          </div>
          <div className="space-y-3 pt-4">
            <p className="text-sm text-neutral-600 leading-relaxed font-serif-emotional">
              “정성스런 아들의 마음으로 부모님을 또 하나의 가족이 되어 모시겠습니다.”
            </p>
          </div>
        </div>

        {/* Brand stats decoration */}
        <div className="space-y-3 border-t border-neutral-200 pt-6">
          <div className="flex justify-between text-xs font-medium text-neutral-500">
            <span>설립 연도</span>
            <span className="font-bold text-neutral-800">2017.07.04 (9주년 돌봄)</span>
          </div>
          <div className="flex justify-between text-xs font-medium text-neutral-500">
            <span>요양평가 최고 등급</span>
            <span className="font-bold text-emerald-600">A등급 최우수</span>
          </div>
          <p className="text-[10px] text-neutral-400">© GOOD DAY CARE CENTER. All rights reserved.</p>
        </div>
      </div>

      {/* Main Responsive Mobile Screen Mockup Container */}
      <div
        id="mobile-viewport"
        className="w-full max-w-md bg-[#FDFBF7] shadow-[0_25px_60px_rgba(45,35,20,0.06)] min-h-screen relative flex flex-col border-x border-neutral-200/40"
      >
        {/* 1. 상단 (그대로 유지) */}
        <header className="sticky top-0 bg-[#FDFBF7]/90 backdrop-blur-md z-40 px-5 py-3.5 border-b border-amber-900/5 flex items-center justify-between">
          <motion.div
            className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500 origin-left"
            style={{ scaleX }}
          />
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg overflow-hidden bg-white shadow-xs border border-amber-950/5 flex items-center justify-center p-0.5 shrink-0">
              <img
                src={CONTACT_INFO.logoPhoto}
                alt="굿데이케어센터 로고"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-sm font-black tracking-tight text-neutral-900 font-serif-emotional font-semibold">
              굿데이케어센터
            </span>
          </div>

          <button
            type="button"
            id="header-cta-btn"
            onClick={() => {
              const target = document.getElementById('cta-contact-section');
              if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 font-bold text-xs text-white rounded-full shadow-xs active:scale-95 transition-all cursor-pointer"
          >
            상담/체험문의
          </button>
        </header>

        {/* 2. 대표 이야기 */}
        <section id="hero-section" className="relative pb-14 bg-gradient-to-b from-amber-500/5 via-[#FDFBF7] to-[#FDFBF7]">
          {/* Main Full-Width Representative Photo — UNCHANGED per Override 1 */}
          <div className="relative w-full h-[320px] overflow-hidden shadow-xs">
            <img
              src={BRAND_STORY.ceoPhoto}
              alt="인자하게 웃고 있는 굿데이케어센터 대표원장님 프로필"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            {/* Soft Overlay Shadow */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Visual Header Text Inside Photo Frame */}
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-[11px] font-black uppercase tracking-widest text-amber-400 mb-1">GOOD DAY CARE STORY</p>
              <h2 className="text-xl font-extrabold tracking-tight leading-snug drop-shadow-sm font-serif-emotional">
                {BRAND_STORY.heroHeader}
              </h2>
            </div>
          </div>

          {/* Emotional Brand Essay Text — original sentences grouped into short paragraphs */}
          <div className="px-6 pt-10 space-y-6">
            <div className="space-y-5 text-[#2b2620] text-[16px] leading-[1.7] font-normal text-left">
              <p>
                군대 전역 후 영어 한마디 못한 채 처음 비행기를 타고 떠난 캐나다. 그곳에서 열정으로 12년을 달리며 직장 생활과 사업을 일구었고, 그곳은 제 삶의 터전이 되었습니다.
              </p>

              <p>
                1년에 한 번 한국에 들어올 때마다, 다시 떠날 때면 어머니는 늘 눈물을 보이셨습니다. 어머니가 우시는 게 너무 싫었던 저는 <strong className="font-bold text-[#2b2620]">"한 번만 더 우시면 한국에 안 올 거예요"</strong>라는 철없는 막내의 말을 전했습니다.
              </p>

              <p>
                다시 캐나다로 돌아가는 날, 공항 리무진버스 앞에서 마지막 인사를 하려는데 어머니가 갑자기 화장실을 다녀오겠다며 급히 자리를 뜨셨습니다. 잠시 후, 환하게 미소 지으며 "잘 가라, 밥 잘 챙겨 먹고 아프지 마라" 외치며 서둘러 뛰어오시던 어머니. 그리고 가까이 다가오신 어머니의 눈 밑에 붙어 있던...
              </p>

              {/* Highlighted single line centered & large */}
              <p className="py-5 px-4 bg-amber-50/80 border-y border-amber-900/15 text-center text-[20px] leading-[1.5] font-bold text-[#2b2620] font-serif-emotional">
                '작은 두루마리 휴지 한 조각'.
              </p>

              <p>
                몇 년이 지난 지금도 그 마음을 글로 다 표현하기는 힘듭니다. 하지만 확실한 건, 당신의 볼에 붙어 있던 젖은 휴지 한 조각이 <strong className="font-bold text-[#2b2620]">지금 굿데이케어센터의 시작이자 이유</strong>라는 점입니다. <strong className="font-bold text-[#2b2620]">부모님을 멀리서 바라보며 애틋해 하던 아들의 마음으로</strong>, 이제 저희가 어르신들을 정성껏 모시겠습니다.
              </p>
            </div>

            {/* Signature Area — single line + preserved heart decoration */}
            <div className="pt-6 border-t border-dashed border-amber-900/15 flex items-center justify-between">
              <p className="text-[16px] font-extrabold text-[#2b2620] font-serif-emotional">
                {BRAND_STORY.signature}
              </p>
              <div className="h-10 w-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <Heart className="w-5 h-5 fill-emerald-100" />
              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-4 bg-[#F3EFE6]" />

        {/* 3. 어떤 센터를 골라야 할까요? */}
        <section id="choose-center-section" className="py-14 bg-[#FDFBF7] px-6">
          <div className="mb-8 space-y-4">
            <h2 className="text-[23px] font-extrabold text-[#2b2620] tracking-tight leading-snug font-serif-emotional text-center">
              어떤 센터를 골라야 할까요?
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#2b2620] text-left">
              주간보호는 어느 센터를 가도 비용이 같습니다. 같은 비용이라면 더 좋은 곳으로 모셔야겠지요. 이 세 가지만 보세요.
            </p>
          </div>

          <div className="space-y-6">
            {/* ① 나라에서 받은 평가 */}
            <div className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-neutral-200/70 space-y-4 text-left">
              <h3 className="text-[19px] font-bold text-[#2b2620] leading-snug">
                ① 나라에서 받은 평가
              </h3>
              <div className="space-y-2 text-[16px] leading-[1.7] text-[#2b2620]">
                <p>건강보험공단이 3년마다 센터를 평가해 등급을 매깁니다.</p>
                <p className="font-bold text-[#0f7a49]">
                  → 굿데이는 최고 등급인 A등급을 받았습니다.
                </p>
              </div>

              {/* 빈 사진 자리: 공단 평가 결과 이미지 (4:3, 카드 너비 꽉 차게, 넣은 이미지는 object-contain으로 전체 보이기) */}
              <div>
                <div
                  data-photo-placeholder="공단 평가 결과 이미지"
                  className="aspect-[4/3] w-full rounded-2xl bg-neutral-100 border-2 border-dashed border-neutral-300 flex items-center justify-center p-4 overflow-hidden"
                >
                  {/* 실제 이미지 삽입 시 className="w-full h-full object-contain" 적용 */}
                  <span className="text-[14px] font-medium text-neutral-500 text-center">
                    공단 평가 결과 이미지
                  </span>
                </div>
                <p className="text-[14px] text-[#2b2620] font-medium text-center mt-2.5">
                  장기요양기관 평가 A등급 (최우수)
                </p>
              </div>
            </div>

            {/* ② 얼마나 오래 운영했는지 */}
            <div className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-neutral-200/70 space-y-4 text-left">
              <h3 className="text-[19px] font-bold text-[#2b2620] leading-snug">
                ② 얼마나 오래 운영했는지
              </h3>
              <div className="space-y-2 text-[16px] leading-[1.7] text-[#2b2620]">
                <p>
                  오래 운영했다는 건 그만큼 믿고 맡겨 주셨다는 뜻입니다. 사람이 자주 바뀌지 않아야 어르신도 낯설어하지 않으십니다.
                </p>
                <p className="font-bold text-[#0f7a49]">
                  → 굿데이는 2017년 문을 연 뒤, 같은 대표가 직접 운영합니다.
                </p>
              </div>

              {/* 기존 선생님 단체사진 (4:3, 카드 너비 꽉 차게) */}
              <div>
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
                  <img
                    src={CENTER_SELECTION_PHOTOS.teachersPhoto}
                    alt="굿데이케어센터 선생님 단체사진"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[15px] leading-[1.6] font-bold text-[#0f7a49] text-left mt-3">
                  처음 문을 열 때 함께한 선생님들이 지금은 원장과 팀장이 되어 센터를 이끌고 있습니다.
                </p>
              </div>
            </div>

            {/* ③ 공간이 넉넉한지 */}
            <div className="bg-white rounded-3xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)] border border-neutral-200/70 space-y-3 text-left">
              <h3 className="text-[19px] font-bold text-[#2b2620] leading-snug">
                ③ 공간이 넉넉한지
              </h3>
              <div className="space-y-2 text-[16px] leading-[1.7] text-[#2b2620]">
                <p>어르신이 너무 많으면 쉬고 움직일 자리가 좁아집니다.</p>
                <p className="font-bold text-[#0f7a49]">
                  → 굿데이는 한 층 200평에 어르신 수를 넉넉하게 유지하고, 40평 텃밭도 있습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-4 bg-[#F3EFE6]" />

        {/* 4. 그 공간에서, 부모님의 하루 */}
        <section id="daily-schedule-section" className="py-14 bg-[#FDFBF7] px-6">
          <div className="mb-7 space-y-3 text-center">
            <h2 className="text-[23px] font-extrabold text-[#2b2620] tracking-tight leading-snug font-serif-emotional">
              그 공간에서, 부모님의 하루
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#2b2620]">
              굿데이는 어르신들을 청춘팀과 힘찬팀 두 팀으로 나눠 하루를 보냅니다.
            </p>
            <div className="pt-1">
              <span className="inline-block px-4 py-1.5 rounded-full bg-amber-50 border border-amber-900/15 text-[14px] font-bold text-[#2b2620]">
                운영 시간 오전 8시 ~ 오후 7시
              </span>
            </div>
          </div>

          {/* Timetable */}
          <div className="rounded-2xl overflow-hidden border border-neutral-200 bg-white shadow-xs">
            <table className="w-full border-collapse table-fixed">
              <thead>
                <tr>
                  <th
                    scope="col"
                    aria-label="시간대"
                    className="w-[96px] bg-[#F5F1E8] py-3 px-2 border-b border-r border-neutral-200"
                  />
                  <th
                    scope="col"
                    className="bg-[#0f7a49] text-white text-[16px] font-bold py-3 px-2 text-center border-b border-r border-white/20"
                  >
                    청춘팀
                  </th>
                  <th
                    scope="col"
                    className="bg-[#b85a0a] text-white text-[16px] font-bold py-3 px-2 text-center border-b border-neutral-200"
                  >
                    힘찬팀
                  </th>
                </tr>
              </thead>
              <tbody>
                {DAILY_SCHEDULE.map((row) => (
                  <tr key={row.id} className="border-b last:border-b-0 border-neutral-200">
                    <th
                      scope="row"
                      className="bg-[#F5F1E8] text-[#2b2620] text-[14px] leading-[1.4] font-bold py-3.5 px-2 text-center whitespace-pre-line border-r border-neutral-200 align-middle"
                    >
                      {row.time}
                    </th>
                    {row.type === 'shared' ? (
                      <td
                        colSpan={2}
                        className="bg-white text-[#2b2620] text-[15px] leading-[1.5] font-medium py-3.5 px-3 text-center align-middle"
                      >
                        {row.sharedText}
                      </td>
                    ) : (
                      <>
                        <td className="bg-[#EBF6F0] text-[#0f7a49] text-[15px] leading-[1.5] font-bold py-3.5 px-2 text-center border-r border-neutral-200 align-middle">
                          {row.cheongchunText}
                        </td>
                        <td className="bg-[#FDF2E9] text-[#b85a0a] text-[15px] leading-[1.5] font-bold py-3.5 px-2 text-center align-middle">
                          {row.himchanText}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-[16px] leading-[1.7] font-bold text-[#0f7a49] text-center">
            오전과 오후에 교실을 바꿔서, 두 팀 모두 운동과 머리 쓰는 활동을 다 하십니다.
          </p>
        </section>

        {/* Section Divider */}
        <div className="h-4 bg-[#F3EFE6]" />

        {/* 5. 어르신 중심의 6가지 특별 프로그램 */}
        <section id="programs-section" className="py-14 bg-[#FDFBF7] px-6">
          <div className="mb-8 text-center space-y-2.5">
            <h2 className="text-[23px] font-extrabold text-[#2b2620] tracking-tight leading-snug font-serif-emotional">
              어르신 중심의 6가지 특별 프로그램
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#2b2620]">
              어르신들이 매일 아침 오고 싶어 하는 즐거운 놀이터이자 쉼터
            </p>
          </div>

          <div className="space-y-6">
            {PROGRAMS.map((program, index) => (
              <ProgramCard
                key={program.id}
                program={program}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-4 bg-[#F3EFE6]" />

        {/* 6. 영상으로 먼저 만나 보세요 + 7. 자주 묻는 질문 (여백 없이 바로 붙임) */}
        <section id="video-and-faq-section" className="py-12 bg-[#FDFBF7] px-6">
          <div className="rounded-2xl border border-neutral-200 bg-white overflow-hidden shadow-xs">
            {/* 6. 영상으로 먼저 만나 보세요 (초기 접힘) */}
            <div id="video-accordion">
              <button
                type="button"
                onClick={() => setIsVideoOpen((prev) => !prev)}
                aria-expanded={isVideoOpen}
                className="w-full min-h-[60px] px-5 py-4 flex items-center justify-between text-left bg-white hover:bg-[#FAF7F2] transition-colors cursor-pointer"
              >
                <span className="text-[19px] font-bold text-[#2b2620] leading-snug">
                  영상으로 먼저 만나 보세요
                </span>
                <span className="text-[15px] font-bold text-[#0f7a49] shrink-0 ml-3">
                  {isVideoOpen ? '접기 −' : '펼치기 +'}
                </span>
              </button>

              {isVideoOpen && (
                <div className="px-5 pb-6 pt-2 border-t border-neutral-100 bg-[#FAF7F2]/60 space-y-4">
                  <p className="text-[16px] leading-[1.7] text-[#2b2620] text-left">
                    처음 보내시기 전에는 누구나 걱정되십니다. 어르신들이 실제로 보내시는 하루를 영상으로 먼저 보세요.
                  </p>

                  <div className="space-y-2.5">
                    {YOUTUBE_VIDEOS.map((video) => (
                      <a
                        key={video.id}
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between min-h-[54px] px-4 py-3 bg-white hover:bg-amber-50/50 rounded-xl border border-neutral-200/80 transition-colors gap-3"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="inline-block text-[14px] font-bold px-2 py-0.5 rounded bg-neutral-100 text-[#2b2620] shrink-0">
                            {video.tag}
                          </span>
                          <span className="text-[16px] font-bold text-[#2b2620] leading-snug text-left">
                            {video.title}
                          </span>
                        </div>
                        <span className="text-[14px] font-bold text-[#b85a0a] flex items-center gap-1 shrink-0">
                          보기 <ExternalLink className="w-4 h-4" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 7. 자주 묻는 질문 (6번 바로 아래 여백 없이 붙임, 초기 접힘) */}
            <div id="faq-accordion" className="border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setIsFaqOpen((prev) => !prev)}
                aria-expanded={isFaqOpen}
                className="w-full min-h-[60px] px-5 py-4 flex items-center justify-between text-left bg-white hover:bg-[#FAF7F2] transition-colors cursor-pointer"
              >
                <span className="text-[19px] font-bold text-[#2b2620] leading-snug">
                  자주 묻는 질문
                </span>
                <span className="text-[15px] font-bold text-[#0f7a49] shrink-0 ml-3">
                  {isFaqOpen ? '접기 −' : '펼치기 +'}
                </span>
              </button>

              {isFaqOpen && (
                <div className="px-5 pb-6 pt-3 border-t border-neutral-100 bg-[#FAF7F2]/60 space-y-2.5">
                  {FAQ_ITEMS.map((faq) => {
                    const isItemOpen = openFaqId === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="rounded-xl border border-neutral-200/80 bg-white overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleFaqItem(faq.id)}
                          aria-expanded={isItemOpen}
                          className="w-full min-h-[54px] px-4 py-3.5 flex items-center justify-between text-left gap-3 hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                        >
                          <span className="text-[16px] font-bold text-[#2b2620] leading-[1.5]">
                            {faq.question}
                          </span>
                          <span className="text-[16px] font-bold text-[#0f7a49] shrink-0">
                            {isItemOpen ? '−' : '+'}
                          </span>
                        </button>
                        {isItemOpen && (
                          <div className="px-4 pb-4 pt-2 border-t border-neutral-100 text-[16px] leading-[1.7] text-[#2b2620] text-left bg-[#FDFBF7]">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  <p className="text-[14px] text-neutral-600 text-center pt-2">
                    질문을 누르면 답이 펼쳐집니다
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="h-4 bg-[#F3EFE6]" />

        {/* 8. 상담 + 오시는 길 (기존 Fast Response 수정) */}
        <section id="cta-contact-section" className="py-14 bg-[#FDFBF7] px-6 border-b border-dashed border-amber-900/15">
          <div className="text-center mb-8 space-y-3">
            <h2 className="text-[22px] font-extrabold text-[#2b2620] tracking-tight leading-snug font-serif-emotional">
              부모님의 평온한 매일, 지금 시작해보세요
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#2b2620]">
              간단한 방문 상담과 반나절 견학은 언제나 열려있습니다.
            </p>
          </div>

          {/* Action Buttons (17px, min-h 54px) */}
          <div className="space-y-3.5">
            {/* Phone Button */}
            <a
              id="phone-cta-link"
              href={`tel:${CONTACT_INFO.phone}`}
              className="w-full min-h-[56px] flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0f7a49] hover:bg-[#0c643b] text-white font-bold text-[17px] rounded-2xl shadow-md transition-colors text-center"
            >
              <Phone className="w-5 h-5 shrink-0" />
              <span>친절 상담 즉시 전화걸기 · {CONTACT_INFO.phone}</span>
            </a>

            {/* Naver Map Button */}
            <a
              id="map-cta-link"
              href={CONTACT_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="w-full min-h-[56px] flex items-center justify-between px-5 py-3.5 bg-[#03C75A] hover:bg-[#02b150] text-white font-bold text-[17px] rounded-2xl shadow-md transition-colors"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-5 h-5 shrink-0" />
                <span>오시는 길 (네이버 지도)</span>
              </span>
              <ExternalLink className="w-5 h-5 opacity-90 shrink-0" />
            </a>

            {/* Blog Button */}
            <a
              id="blog-cta-link"
              href={CONTACT_INFO.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="w-full min-h-[56px] flex items-center justify-between px-5 py-3.5 bg-[#b85a0a] hover:bg-[#9c4c08] text-white font-bold text-[17px] rounded-2xl shadow-md transition-colors gap-2"
            >
              <span className="flex items-center gap-2 text-left leading-snug">
                <BookOpen className="w-5 h-5 shrink-0" />
                <span>{CONTACT_INFO.blogLabel}</span>
              </span>
              <ExternalLink className="w-5 h-5 opacity-90 shrink-0" />
            </a>
          </div>

          {/* Address Card */}
          <div className="mt-7 bg-white rounded-2xl p-5 border border-neutral-200/80 shadow-xs text-left space-y-2 text-[16px] leading-[1.7] text-[#2b2620]">
            <h3 className="text-[19px] font-bold text-[#2b2620] mb-1">
              오시는 길
            </h3>
            <p className="font-bold">
              대전 중구 계백로 1625 벽산빌딩 9층 (유천동)
            </p>
            <p>[가까운 표지] 옆 건물입니다.</p>
            <p>주차: [가능 여부]</p>
            <p>견학 예약: 월~토 오전 10:30~11:30 · 오후 2:00~4:00</p>
          </div>
        </section>

        {/* 9. 푸터 */}
        <footer className="bg-neutral-100 py-10 px-6 text-center text-[14px] text-[#2b2620] border-t border-neutral-200/70 space-y-4">
          <div className="space-y-1.5">
            <p className="text-[16px] font-extrabold text-[#2b2620] font-serif-emotional">
              굿데이케어센터 주간보호전문기관
            </p>
            <p className="text-[14px] leading-[1.6]">
              대표번호: {CONTACT_INFO.phone} • A등급 최우수 돌봄 인증
            </p>
            <p className="text-[14px] leading-[1.6]">
              대전 중구 계백로 1625 벽산빌딩 9층
            </p>
            <p className="text-[14px] leading-[1.6]">
              부모님들의 안락한 쉼터, 또 하나의 동행이 되겠습니다.
            </p>
          </div>

          <div className="w-10 h-[1.5px] bg-neutral-300 mx-auto" />

          <p className="text-[14px] text-neutral-600">
            © GOOD DAY CARE CENTER. All rights reserved.
          </p>
        </footer>

        {/* 화면 맨 아래 고정 전화 버튼 — PC/모바일 모두 오른쪽 칸(#mobile-viewport) 너비 안에서만 하단 고정 */}
        <div className="sticky bottom-0 z-40 w-full bg-[#FDFBF7]/95 backdrop-blur-sm border-t border-neutral-200/80 p-2.5">
          <a
            id="sticky-phone-cta-bar"
            href={`tel:${CONTACT_INFO.phone}`}
            className="w-full min-h-[56px] bg-[#0f7a49] hover:bg-[#0c643b] text-white text-[17px] font-bold rounded-xl shadow-md flex items-center justify-center transition-colors"
          >
            ☎ 전화 상담 · 1588-4647
          </a>
        </div>
      </div>
    </div>
  );
}
