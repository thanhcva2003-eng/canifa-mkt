"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  TUNNEL_LOOKS,
  MATERIAL_CHAPTERS,
  QUIZ_QUESTIONS,
  QUIZ_RESULTS,
  CHALLENGE_STEPS,
  CHALLENGE_PRIZES,
} from "@/data/campaign";

interface LookbookSectionsProps {
  externalLookId?: string | null;
  onOpenInTunnel: (lookId: string) => void;
}

const FOUR_STYLES = TUNNEL_LOOKS.slice(0, 4);

const MARQUEE_ITEMS = [
  "ẤM TRỌN MÙA ĐÔNG",
  "ĐẸP TRỌN CHẤT RIÊNG",
  "CANIFA · PATTERNS OF LIFE",
  "WOOLMARK",
  "WARM PLUS",
  "LÔNG VŨ 100%",
  "ĐỒ NỈ GIA ĐÌNH",
];

/**
 * Interactive 3D Perspective Tilt Card wrapper
 */
function TiltFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * 5.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-500 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export default function LookbookSections({
  externalLookId,
  onOpenInTunnel,
}: LookbookSectionsProps) {
  const [activeStyleIdx, setActiveStyleIdx] = useState(0);
  const [styleSlatKey, setStyleSlatKey] = useState(0);
  const [copiedHashtags, setCopiedHashtags] = useState(false);

  // Interactive 5-question Style Quiz state
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<
    Record<number, "A" | "B" | "C" | "D">
  >({});
  const [showQuizResult, setShowQuizResult] = useState(false);

  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!externalLookId) return;
    const found = FOUR_STYLES.findIndex((s) => s.id === externalLookId);
    if (found >= 0) {
      setActiveStyleIdx(found);
      setStyleSlatKey((k) => k + 1);
    }
  }, [externalLookId]);

  // Cinematic Scroll Reveal IntersectionObserver
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal-item"));
    if (!("IntersectionObserver" in window)) return;

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight + 60) {
        el.classList.add("reveal-pending");
      } else {
        el.classList.add("is-visible");
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -10px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Scroll-Linked Parallax + Auto-Zoom Material Photos + Reading Progress Engine (60fps rAF)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const updateScrollEffects = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const docProgress = Math.max(0, Math.min(1, scrollY / maxScroll));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${docProgress})`;
      }

      if (prefersReducedMotion) return;

      const vh = window.innerHeight;
      const parallaxNodes =
        document.querySelectorAll<HTMLElement>("[data-parallax]");

      parallaxNodes.forEach((node) => {
        const speed = parseFloat(node.dataset.parallax || "0");
        const rect = node.getBoundingClientRect();
        const centerOffset =
          (vh / 2 - (rect.top + rect.height / 2)) / (vh * 0.85);
        const clamped = Math.max(-1.2, Math.min(1.2, centerOffset));

        if (node.dataset.parallaxAxis === "x") {
          const tx = clamped * speed * 42;
          node.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
        } else {
          const ty = clamped * speed * 36;
          node.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        }
      });

      // Auto-zoom material showcase images smoothly as user scrolls down
      const scrollZoomNodes =
        document.querySelectorAll<HTMLElement>("[data-scroll-zoom]");

      scrollZoomNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        const rawProgress = (vh - rect.top) / (vh + rect.height * 0.75);
        const progress = Math.max(0, Math.min(1, rawProgress));
        const scale = 1 + progress * 0.14;
        node.style.transform = `scale(${scale.toFixed(4)})`;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollEffects);
      }
    };

    updateScrollEffects();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const currentStyle = FOUR_STYLES[activeStyleIdx] ?? FOUR_STYLES[0];
  const currentQuizQuestion = QUIZ_QUESTIONS[quizStep] ?? QUIZ_QUESTIONS[0];
  const answeredCount = Object.keys(quizAnswers).length;

  const computeQuizResultKey = (): "A" | "B" | "C" | "D" => {
    const counts: Record<"A" | "B" | "C" | "D", number> = {
      A: 0,
      B: 0,
      C: 0,
      D: 0,
    };
    Object.values(quizAnswers).forEach((ans) => {
      counts[ans] += 1;
    });
    const order: Array<"A" | "B" | "C" | "D"> = ["A", "B", "C", "D"];
    let best: "A" | "B" | "C" | "D" = "A";
    for (const key of order) {
      if (counts[key] > counts[best]) {
        best = key;
      }
    }
    return best;
  };

  const quizResult = QUIZ_RESULTS[computeQuizResultKey()];

  const handleSelectQuizOption = (
    questionId: number,
    optionKey: "A" | "B" | "C" | "D"
  ) => {
    const updated = { ...quizAnswers, [questionId]: optionKey };
    setQuizAnswers(updated);
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => {
        setQuizStep((prev) => Math.min(QUIZ_QUESTIONS.length - 1, prev + 1));
      }, 240);
    } else if (Object.keys(updated).length === QUIZ_QUESTIONS.length) {
      setTimeout(() => {
        setShowQuizResult(true);
      }, 260);
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizStep(0);
    setShowQuizResult(false);
  };

  const handleCopyHashtags = async () => {
    const text = "#AmTronMuaDong #DepTronChatRieng #CANIFAWinterStyle";
    try {
      await navigator.clipboard.writeText(text);
      setCopiedHashtags(true);
      setTimeout(() => setCopiedHashtags(false), 2600);
    } catch {
      setCopiedHashtags(true);
    }
  };

  return (
    <div id="top" className="relative">
      {/* Top CANIFA Red Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-[#e6d8ca]/40"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#da291c] via-[#f0473a] to-[#da291c] transition-transform duration-75"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* ================================================================
          KINETIC CANIFA RED MARQUEE RIBBON
      ================================================================= */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#b82015] bg-[#da291c] py-3.5 text-[#ffffff]"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center gap-10 pr-10">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="flex items-center gap-10 text-xs font-bold tracking-[0.22em] uppercase md:text-sm"
                >
                  <span>{item}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#fce6e4]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ================================================================
          DẪN NHẬP: THỜI TRANG THU ĐÔNG, KHÔNG CHỈ LÀ MẶC ẤM
      ================================================================= */}
      <section
        id="mo-dau"
        className="relative overflow-hidden bg-[#ffffff] py-20 text-[#3b2322] md:py-32"
      >
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#fdf2f0] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-reverse pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#faf6f0] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-14 md:px-10">
          <div className="reveal-item reveal-left md:col-span-6 md:flex md:flex-col md:justify-between">
            <div>
              <span className="inline-block border-l-2 border-[#da291c] pl-3 text-xs font-bold tracking-[0.18em] text-[#da291c] uppercase">
                Đơn vị phát triển: CANIFA - PATTERNS OF LIFE
              </span>
              <h2 className="mt-4 font-display text-[32px] leading-[1.08] tracking-[-0.025em] text-[#3b2322] md:text-[48px]">
                Thời trang thu đông,{" "}
                <span className="text-[#da291c]">không chỉ là mặc ấm</span>
              </h2>
              <p className="mt-7 text-base font-semibold leading-relaxed text-[#3b2322]">
                Có bao giờ bạn cảm thấy, mùa đông chỉ cần mặc sao cho đủ ấm là
                được?
              </p>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#6e5350]">
                <p>
                  Mỗi khi những cơn gió lạnh ùa về, chúng ta lại vội vàng khoác
                  lên mình những chiếc áo dày cộp, những bộ trang phục quen
                  thuộc đã mặc từ mùa đông năm trước. Ngày qua ngày, vẫn là
                  chiếc áo ấy, cách phối đồ ấy, những gam màu an toàn và những
                  lựa chọn chẳng mấy khi thay đổi. Dường như cái lạnh đã trở
                  thành lý do để chúng ta đơn giản hóa mọi thứ: mặc gì cũng
                  được, miễn là đủ ấm!
                </p>
                <p>
                  Nhưng rồi, giữa những lớp áo dày và những cách phối đồ lặp đi
                  lặp lại, liệu bạn có nhận ra mình đang dần bỏ lỡ cơ hội làm
                  mới diện mạo, thử nghiệm những phong cách khác biệt và thể
                  hiện cá tính riêng? Mùa đông vốn không phải là mùa của những
                  lựa chọn nhàm chán. Và giữ ấm chưa bao giờ đồng nghĩa với việc
                  phải từ bỏ phong cách!
                </p>
                <p>
                  Đã đến lúc nhìn mùa đông theo một cách khác. Thay vì chỉ nghĩ
                  đến việc mặc đủ ấm, hãy biến những lớp trang phục thành cơ hội
                  để sáng tạo, kết hợp và thể hiện chất riêng. Cùng CANIFA khám
                  phá những lựa chọn thời trang mùa đông vừa ấm áp, thoải mái,
                  vừa giúp bạn tự tin làm mới phong cách mỗi ngày.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#chat-lieu"
                className="sheen-card bg-[#da291c] px-6 py-3 text-sm font-medium text-[#ffffff] shadow-[0_8px_20px_rgba(218,41,28,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b82015]"
              >
                Chạm vào chất liệu ↓
              </a>
              <a
                href="#quiz"
                className="text-sm font-semibold text-[#3b2322] underline decoration-[#da291c] underline-offset-8 transition-colors hover:text-[#da291c]"
              >
                Làm Quiz tìm gu mùa đông →
              </a>
            </div>
          </div>

          <div className="reveal-item reveal-right md:col-span-6">
            <div className="grid grid-cols-12 items-start gap-4 md:gap-5">
              {/* Full uncropped portrait 1 with upward parallax */}
              <div data-parallax="0.65" className="col-span-7">
                <TiltFrame className="curtain-frame border border-[#e6d8ca]/80 bg-[#faf6f0] p-2 shadow-[0_16px_40px_rgba(158,27,20,0.08)]">
                  <img
                    src="/images/minimal-camel-couple.jpg"
                    alt="Trang phục mùa đông tông be ấm CANIFA"
                    className="block h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
                  />
                </TiltFrame>
              </div>

              {/* Full uncropped portrait 2 with opposite downward parallax */}
              <div
                data-parallax="-0.6"
                className="col-span-5 flex flex-col justify-between gap-4 pt-6 md:pt-10"
              >
                <TiltFrame className="curtain-frame border border-[#e6d8ca]/80 bg-[#faf6f0] p-2 shadow-[0_16px_40px_rgba(158,27,20,0.08)]">
                  <img
                    src="/images/office-chic-cafe.jpg"
                    alt="Phối áo khoác sáng màu CANIFA dạo phố mùa đông"
                    className="block h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
                  />
                </TiltFrame>
                <p className="border-l-2 border-[#da291c]/60 pl-3 text-sm leading-relaxed text-[#6e5350]">
                  Ấm trọn mùa đông – Đẹp trọn chất riêng cùng CANIFA Patterns of
                  Life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          01. ẤM ÁP CHẲNG CẦN ĐÁNH ĐỔI PHONG CÁCH · CHẠM VÀO CHẤT LIỆU
      ================================================================= */}
      <section
        id="chat-lieu"
        className="bg-[#faf6f0] pt-20 text-[#3b2322] md:pt-28"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="reveal-item grid grid-cols-1 items-end gap-8 pb-14 md:grid-cols-12">
            <div className="md:col-span-6">
              <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#da291c] uppercase">
                01 · Chạm vào chất liệu – Khám phá sự khác biệt
              </span>
              <h2 className="mt-3 font-display text-[32px] leading-[1.06] tracking-[-0.025em] md:text-[50px]">
                Ấm áp chẳng cần đánh đổi phong cách
              </h2>
              <p className="mt-4 text-base font-semibold text-[#da291c]">
                Giữ ấm là nhu cầu, mặc đẹp là lựa chọn bạn không cần phải từ bỏ!
              </p>
            </div>
            <div className="space-y-3 text-base leading-relaxed text-[#6e5350] md:col-span-6">
              <p>
                Nếu trước đây, bạn thường nghĩ rằng muốn chống chọi với cái lạnh
                thì phải mặc thật nhiều lớp, thật dày và thật kín, đã đến lúc
                thay đổi suy nghĩ ấy.
              </p>
              <p>
                Một bộ trang phục mùa đông phù hợp không chỉ nằm ở độ dày của
                chiếc áo, mà còn ở chất liệu, thiết kế và khả năng kết hợp linh
                hoạt. Đó cũng là điều CANIFA hướng đến trong những thiết kế dành
                cho mùa lạnh: đáp ứng nhu cầu giữ ấm, đồng thời mở ra nhiều cách
                phối đồ cho cuộc sống hằng ngày.
              </p>
            </div>
          </div>
        </div>

        <div>
          {MATERIAL_CHAPTERS.map((mat, index) => {
            const isWarmIvory = index % 2 === 0;
            const reverse = index % 2 === 1;
            return (
              <article
                key={mat.id}
                className={`relative overflow-hidden py-16 md:py-24 ${
                  isWarmIvory
                    ? "bg-[#faf6f0] text-[#3b2322]"
                    : "bg-[#ffffff] text-[#3b2322]"
                }`}
              >
                <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-6 md:grid-cols-12 md:gap-14 md:px-10">
                  <div
                    className={`reveal-item ${
                      reverse
                        ? "reveal-right md:order-2"
                        : "reveal-left md:order-1"
                    } md:col-span-5`}
                  >
                    <span className="inline-block bg-[#fdf2f0] px-3 py-1 text-xs font-bold tracking-[0.14em] text-[#da291c] uppercase">
                      0{index + 1} · {mat.name}
                    </span>
                    <h3 className="mt-4 font-display text-[24px] leading-[1.15] tracking-[-0.02em] text-[#3b2322] md:text-[32px]">
                      {mat.headline}
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-[#3b2322]">
                      {mat.lead}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-[#6e5350]">
                      {mat.detail}
                    </p>

                    {mat.proofImage && (
                      <div className="mt-7 flex items-center gap-4 border border-[#e6d8ca] bg-[#ffffff] p-3 shadow-sm">
                        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden bg-[#faf6f0] p-1">
                          <img
                            src={mat.proofImage}
                            alt={mat.proofCaption ?? mat.name}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <p className="text-sm leading-snug text-[#6e5350]">
                          {mat.proofCaption}
                        </p>
                      </div>
                    )}
                  </div>

                  <div
                    className={`reveal-item reveal-scale ${
                      reverse ? "md:order-1" : "md:order-2"
                    } md:col-span-7`}
                  >
                    <div data-parallax={reverse ? "-0.35" : "0.35"}>
                      <TiltFrame className="mx-auto max-w-[600px]">
                        <div className="curtain-frame relative block w-full border border-[#e6d8ca] bg-[#f3ece3] p-3 shadow-[0_20px_50px_rgba(158,27,20,0.09)]">
                          <div className="overflow-hidden bg-[#faf6f0]">
                            <img
                              data-scroll-zoom="true"
                              src={mat.image}
                              alt={mat.headline}
                              className="mx-auto block max-h-[680px] w-full object-contain transition-transform duration-300 ease-out will-change-transform"
                            />
                          </div>
                        </div>
                      </TiltFrame>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full-width Signature CANIFA Red Statement Band */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#b82015] via-[#da291c] to-[#b82015] py-20 text-center md:py-28">
          <div
            aria-hidden="true"
            className="animate-float-slow pointer-events-none absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-[#ffffff]/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-float-reverse pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#fce6e4]/12 blur-3xl"
          />
          <div
            data-parallax="0.55"
            data-parallax-axis="x"
            className="relative mx-auto max-w-[900px] px-6"
          >
            <blockquote className="reveal-item text-[22px] font-semibold leading-[1.42] text-[#ffffff] md:text-[32px]">
              “Ấm áp bắt đầu từ những lựa chọn phù hợp. Phong cách bắt đầu từ
              cách bạn kết hợp chúng.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* ================================================================
          02. ĐỔI CÁCH PHỐI – BẬT CHẤT RIÊNG (Interactive 4-Look Studio)
      ================================================================= */}
      <section
        id="phoi-do"
        className="bg-[#ffffff] py-20 text-[#3b2322] md:py-32"
      >
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="reveal-item grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#da291c] uppercase">
                02 · Một món đồ – Nhiều cách phối · Một mùa đông – Vô vàn phong
                cách
              </span>
              <h2 className="mt-3 font-display text-[32px] leading-[1.06] tracking-[-0.025em] md:text-[50px]">
                Đổi cách phối – Bật chất riêng
              </h2>
            </div>
            <div className="space-y-3 text-base leading-relaxed text-[#6e5350] md:col-span-6">
              <p>
                Đừng để tủ đồ mùa đông chỉ xoay quanh những chiếc áo quen thuộc
                hay những cách phối an toàn. Bạn không cần mua sắm quá nhiều để
                làm mới diện mạo — chỉ cần thay đổi cách kết hợp, thử một gam
                màu mới hay thêm một món phụ kiện phù hợp.
              </p>
              <p>
                Với những item mùa đông từ CANIFA như áo len, áo giữ nhiệt, áo
                khoác hay đồ nỉ, hãy cùng khám phá bốn gợi ý phối đồ phù hợp với
                từng cá tính và hoàn cảnh khác nhau!
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="reveal-item reveal-left flex flex-col justify-between lg:col-span-4">
              <div
                role="tablist"
                aria-label="Bốn phong cách mùa đông CANIFA"
                className="space-y-2.5"
              >
                {FOUR_STYLES.map((style, idx) => {
                  const active = idx === activeStyleIdx;
                  return (
                    <button
                      key={style.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => {
                        setActiveStyleIdx(idx);
                        setStyleSlatKey((k) => k + 1);
                      }}
                      className={`sheen-card w-full cursor-pointer border px-6 py-5 text-left transition-all duration-300 ${
                        active
                          ? "translate-x-1 border-[#da291c] bg-[#da291c] text-[#ffffff] shadow-[0_12px_28px_rgba(218,41,28,0.22)]"
                          : "border-[#e6d8ca] bg-[#faf6f0] text-[#3b2322] hover:border-[#da291c]/50 hover:bg-[#fdf2f0]"
                      }`}
                    >
                      <p
                        className={`text-[11px] font-bold tracking-[0.16em] uppercase ${
                          active ? "text-[#fce6e4]" : "text-[#da291c]"
                        }`}
                      >
                        {style.lookNumber ?? `LOOK 0${idx + 1}`}
                      </p>
                      <div className="mt-1 flex items-baseline justify-between gap-3">
                        <span className="font-display whitespace-nowrap text-[18px] leading-none sm:text-[20px]">
                          {style.title}
                        </span>
                        <span
                          className={`text-right text-xs sm:text-sm ${
                            active ? "text-[#fce6e4]" : "text-[#6e5350]"
                          }`}
                        >
                          {style.subtitle ?? style.category}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Editorial prompt: Bạn thuộc phong cách nào? + Khám phá item CANIFA */}
              <div className="mt-8 border border-[#e6d8ca] bg-[#fdf2f0] p-6">
                <p className="text-xs font-bold tracking-[0.16em] text-[#da291c] uppercase">
                  Bạn thuộc phong cách nào?
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6e5350]">
                  Một chiếc áo có thể kết hợp theo nhiều cách, một món đồ quen
                  thuộc cũng có thể mở ra những diện mạo mới. Hãy lựa chọn item
                  phù hợp với nhu cầu, sở thích và phong cách sống của bạn để
                  tìm thấy phiên bản mùa đông mang đậm dấu ấn cá nhân.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenInTunnel(currentStyle.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#3b2322] underline decoration-[#da291c] underline-offset-8 transition-colors hover:text-[#da291c]"
                  >
                    Mở {currentStyle.title} trong 3D ↑
                  </button>
                  <a
                    href="https://canifa.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#da291c] transition-colors hover:text-[#9e1b14]"
                  >
                    Khám phá item CANIFA ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="reveal-item reveal-right lg:col-span-8">
              <div className="relative overflow-hidden border border-[#e6d8ca] bg-[#faf6f0] text-[#3b2322] shadow-[0_20px_50px_rgba(158,27,20,0.08)]">
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Primary Look Image — FULL UNCROPPED */}
                  <div className="relative flex items-center justify-center overflow-hidden bg-[#f3ece3] p-4 md:col-span-7 md:min-h-[560px]">
                    <img
                      key={`style-img-${styleSlatKey}`}
                      src={currentStyle.image}
                      alt={`${currentStyle.title}, ${currentStyle.category}`}
                      className="panel-rise-in max-h-[640px] w-full object-contain"
                    />
                  </div>

                  <div className="flex flex-col justify-between bg-[#ffffff] p-7 md:col-span-5 md:p-9">
                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-[#da291c] uppercase">
                        {currentStyle.lookTag}
                      </p>
                      <div className="mt-2 overflow-hidden">
                        <h3
                          key={`style-title-${styleSlatKey}`}
                          className="title-clip-enter font-display text-[24px] leading-[1.1] tracking-[-0.02em] text-[#3b2322] md:text-[32px]"
                        >
                          {currentStyle.title}
                        </h3>
                      </div>
                      <p className="mt-4 text-base leading-relaxed text-[#3b2322]">
                        {currentStyle.description}
                      </p>

                      <div className="mt-6">
                        <p className="text-sm font-bold text-[#3b2322]">
                          Gợi ý item CANIFA
                        </p>
                        <ul className="mt-3 space-y-2 text-sm text-[#6e5350]">
                          {currentStyle.pieces.map((piece) => (
                            <li key={piece} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#da291c]" />
                              <span>{piece}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Secondary Look Image — FULL UNCROPPED */}
                    <div className="mt-7">
                      <div className="border border-[#e6d8ca]/80 bg-[#faf6f0] p-2">
                        <img
                          src={currentStyle.secondaryImage}
                          alt={`Chi tiết phối đồ ${currentStyle.title}`}
                          className="mx-auto block max-h-[340px] w-full object-contain"
                        />
                      </div>
                      <p className="mt-3 text-sm text-[#6e5350]">
                        Bảng màu: {currentStyle.paletteNote}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  key={`style-slats-${styleSlatKey}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid grid-cols-7"
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                    <div
                      key={idx}
                      className="slat-bar h-full w-full bg-[#fdf2f0]"
                      style={{ animationDelay: `${idx * 38}ms` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Brand Proof Strip */}
          <div className="reveal-item mt-16 grid grid-cols-1 gap-6 border border-[#e6d8ca] bg-[#faf6f0] p-7 shadow-sm md:grid-cols-3 md:p-9">
            {[
              {
                img: "/images/cert-woolmark.jpg",
                alt: "Chứng chỉ Woolmark CANIFA",
                title: "Woolmark",
                desc: "Thương hiệu Việt Nam đầu tiên đạt chứng chỉ len quốc tế.",
              },
              {
                img: "/images/cert-cotton-usa.jpg",
                alt: "Chứng nhận Cotton USA CANIFA",
                title: "Cotton USA",
                desc: "Cùng mặc xanh, sống lành với sợi bông thân thiện môi trường.",
              },
              {
                img: "/images/cert-vietnam-value.jpg",
                alt: "Thương hiệu Quốc gia Việt Nam CANIFA",
                title: "Thương hiệu Quốc gia",
                desc: "Đồng hành cùng tủ đồ mùa đông của hàng triệu gia đình Việt.",
              },
            ].map((cert, i) => (
              <div
                key={cert.title}
                style={
                  { "--reveal-delay": `${i * 110}ms` } as React.CSSProperties
                }
                className="reveal-item flex items-center gap-4 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#e6d8ca] bg-[#ffffff] p-1">
                  <img
                    src={cert.img}
                    alt={cert.alt}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-[20px] leading-tight text-[#3b2322]">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-sm text-[#6e5350]">{cert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          03. QUIZ TƯƠNG TÁC: ĐÔNG NÀY, BẠN THUỘC GU THỜI TRANG NÀO?
      ================================================================= */}
      <section
        id="quiz"
        className="relative overflow-hidden bg-[#faf6f0] py-20 text-[#3b2322] md:py-32"
      >
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-[#fdf2f0] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-reverse pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#f3ece3] blur-3xl"
        />

        <div className="relative mx-auto max-w-[1160px] px-6 md:px-10">
          <div className="reveal-item text-center">
            <span className="inline-block bg-[#fdf2f0] px-3.5 py-1 text-xs font-bold tracking-[0.18em] text-[#da291c] uppercase">
              03 · Quiz tương tác CANIFA
            </span>
            <h2 className="mt-4 font-display text-[30px] leading-[1.1] tracking-[-0.025em] text-[#3b2322] md:text-[48px]">
              Đông này, bạn thuộc{" "}
              <span className="text-[#da291c]">gu thời trang nào?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[680px] text-base leading-relaxed text-[#6e5350]">
              Bạn đã sẵn sàng trải nghiệm một phong cách mới cho mùa đông này?
              Trả lời nhanh 5 câu hỏi dưới đây để tìm ra phong cách mùa đông
              chuẩn gu của riêng bạn!
            </p>
          </div>

          <div className="reveal-item reveal-scale mt-12 border border-[#e6d8ca] bg-[#ffffff] p-6 shadow-[0_24px_60px_rgba(158,27,20,0.08)] md:p-10">
            {!showQuizResult ? (
              <div>
                {/* Quiz progress bar & step tabs */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e6d8ca] pb-5">
                  <div className="flex items-center gap-2">
                    {QUIZ_QUESTIONS.map((q, idx) => {
                      const isCurrent = idx === quizStep;
                      const isDone = Boolean(quizAnswers[q.id]);
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => setQuizStep(idx)}
                          className={`flex h-9 w-9 cursor-pointer items-center justify-center text-xs font-bold transition-all duration-300 ${
                            isCurrent
                              ? "bg-[#da291c] text-[#ffffff] shadow-sm"
                              : isDone
                                ? "bg-[#fdf2f0] text-[#da291c] border border-[#da291c]/40"
                                : "bg-[#faf6f0] text-[#6e5350] border border-[#e6d8ca] hover:border-[#da291c]/40"
                          }`}
                          aria-label={`Chuyển đến câu ${q.id}`}
                        >
                          0{q.id}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-sm font-semibold text-[#6e5350]">
                    Câu{" "}
                    <span className="text-[#da291c]">{quizStep + 1}</span> /{" "}
                    {QUIZ_QUESTIONS.length}
                  </p>
                </div>

                {/* Progress bar track */}
                <div className="mt-4 h-1.5 w-full overflow-hidden bg-[#f3ece3]">
                  <div
                    className="h-full bg-[#da291c] transition-all duration-500 ease-out"
                    style={{
                      width: `${((quizStep + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                    }}
                  />
                </div>

                {/* Active Question */}
                <div
                  key={`quiz-q-${currentQuizQuestion.id}`}
                  className="panel-rise-in mt-8"
                >
                  <h3 className="font-display text-[22px] leading-[1.25] text-[#3b2322] md:text-[28px]">
                    Câu {currentQuizQuestion.id}. {currentQuizQuestion.question}
                  </h3>

                  <div className="mt-7 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                    {currentQuizQuestion.options.map((opt) => {
                      const isSelected =
                        quizAnswers[currentQuizQuestion.id] === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() =>
                            handleSelectQuizOption(
                              currentQuizQuestion.id,
                              opt.key
                            )
                          }
                          className={`sheen-card group flex cursor-pointer items-start gap-4 border p-5 text-left transition-all duration-300 ${
                            isSelected
                              ? "border-[#da291c] bg-[#da291c] text-[#ffffff] shadow-[0_10px_24px_rgba(218,41,28,0.22)]"
                              : "border-[#e6d8ca] bg-[#faf6f0] text-[#3b2322] hover:-translate-y-0.5 hover:border-[#da291c]/60 hover:bg-[#fdf2f0]"
                          }`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center text-sm font-bold transition-colors ${
                              isSelected
                                ? "bg-[#ffffff] text-[#da291c]"
                                : "bg-[#ffffff] text-[#da291c] border border-[#e6d8ca] group-hover:bg-[#da291c] group-hover:text-[#ffffff]"
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="pt-0.5 text-sm leading-relaxed font-medium md:text-base">
                            {opt.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quiz navigation footer */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6d8ca] pt-6">
                  <button
                    type="button"
                    disabled={quizStep === 0}
                    onClick={() => setQuizStep((s) => Math.max(0, s - 1))}
                    className="cursor-pointer border border-[#e6d8ca] bg-[#faf6f0] px-5 py-2.5 text-sm font-medium text-[#3b2322] transition-colors hover:border-[#da291c] hover:text-[#da291c] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    ← Câu trước
                  </button>

                  {answeredCount === QUIZ_QUESTIONS.length ? (
                    <button
                      type="button"
                      onClick={() => setShowQuizResult(true)}
                      className="sheen-card cursor-pointer bg-[#da291c] px-6 py-2.5 text-sm font-semibold text-[#ffffff] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#b82015]"
                    >
                      Xem kết quả phong cách của bạn →
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={quizStep === QUIZ_QUESTIONS.length - 1}
                      onClick={() =>
                        setQuizStep((s) =>
                          Math.min(QUIZ_QUESTIONS.length - 1, s + 1)
                        )
                      }
                      className="cursor-pointer border border-[#e6d8ca] bg-[#faf6f0] px-5 py-2.5 text-sm font-medium text-[#3b2322] transition-colors hover:border-[#da291c] hover:text-[#da291c] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Câu tiếp theo →
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Quiz Result Showcase */
              <div className="panel-rise-in grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-5">
                  <div className="border border-[#e6d8ca] bg-[#faf6f0] p-3">
                    <img
                      src={quizResult.image}
                      alt={quizResult.styleName}
                      className="mx-auto block max-h-[480px] w-full object-contain"
                    />
                  </div>
                </div>

                <div className="md:col-span-7">
                  <span className="inline-block bg-[#da291c] px-3 py-1 text-xs font-bold tracking-[0.16em] text-[#ffffff] uppercase">
                    Kết quả · Đáp án nổi bật: {quizResult.key}
                  </span>
                  <h3 className="mt-4 font-display text-[26px] leading-[1.12] text-[#3b2322] md:text-[36px]">
                    {quizResult.styleName}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-[#da291c]">
                    {quizResult.tagline}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#6e5350]">
                    {quizResult.description}
                  </p>

                  <div className="mt-6 border-l-4 border-[#da291c] bg-[#faf6f0] p-5">
                    <p className="text-xs font-bold tracking-[0.14em] text-[#da291c] uppercase">
                      Gợi ý item mùa đông CANIFA dành cho bạn
                    </p>
                    <ul className="mt-3 space-y-2 text-sm font-medium text-[#3b2322]">
                      {quizResult.suggestedItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#da291c]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenInTunnel(quizResult.recommendedLookId)
                      }
                      className="sheen-card cursor-pointer bg-[#da291c] px-6 py-3 text-sm font-semibold text-[#ffffff] shadow-[0_10px_24px_rgba(218,41,28,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#b82015]"
                    >
                      Mở phong cách này trong 3D ↑
                    </button>
                    <a
                      href="#thu-thach"
                      className="border border-[#da291c] px-5 py-3 text-sm font-semibold text-[#da291c] transition-colors hover:bg-[#fdf2f0]"
                    >
                      Tham gia thử thách ngay ↓
                    </a>
                    <button
                      type="button"
                      onClick={handleResetQuiz}
                      className="cursor-pointer px-3 py-2 text-sm font-medium text-[#6e5350] underline underline-offset-4 hover:text-[#da291c]"
                    >
                      Làm lại quiz
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================
          04. MÙA ĐÔNG LÊN GU – CHẤT RIÊNG LÊN TIẾNG! (Rich CANIFA Crimson)
      ================================================================= */}
      <section
        id="thu-thach"
        className="relative overflow-hidden bg-gradient-to-b from-[#a61b13] via-[#9e1b14] to-[#8c1610] py-20 text-[#ffffff] md:py-32"
      >
        <div
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute top-12 right-12 h-80 w-80 rounded-full bg-[#da291c]/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-reverse pointer-events-none absolute bottom-12 left-10 h-72 w-72 rounded-full bg-[#fce6e4]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="reveal-item grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="inline-block border-l-2 border-[#fce6e4] pl-3 text-xs font-bold tracking-[0.18em] text-[#fce6e4] uppercase">
                04 · Thử thách Đông Chất Riêng – Phối Đồ Cực Đỉnh
              </span>
              <h2 className="mt-3 font-display text-[32px] leading-[1.06] tracking-[-0.025em] md:text-[50px]">
                Mùa đông lên gu – Chất riêng lên tiếng!
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-base leading-relaxed text-[#fce6e4]">
                Mùa đông này, bạn chọn phong cách nào? Cùng CANIFA tham gia thử
                thách “CANIFA phối chất – Mùa đông nổi bật”, thỏa sức sáng tạo
                outfit và lan tỏa gu thời trang của chính mình!
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
            <div className="md:col-span-6">
              <p className="mb-6 text-xs font-bold tracking-[0.18em] text-[#ffd5d0] uppercase">
                4 bước tham gia – Rinh quà cực đã!
              </p>
              <ol className="space-y-7">
                {CHALLENGE_STEPS.map((step, idx) => (
                  <li
                    key={step.title}
                    style={
                      {
                        "--reveal-delay": `${idx * 100}ms`,
                      } as React.CSSProperties
                    }
                    className="reveal-item reveal-left grid grid-cols-12 gap-4 border-b border-[#ffffff]/15 pb-6 last:border-b-0"
                  >
                    <span className="col-span-3 font-display text-[20px] leading-tight text-[#ffd5d0]">
                      Bước {idx + 1}
                    </span>
                    <div className="col-span-9">
                      <h3 className="font-display text-[20px] leading-tight text-[#ffffff]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-[#fce6e4]">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Full uncropped Challenge Photos with counter-parallax */}
            <div className="reveal-item reveal-right grid grid-cols-2 items-start gap-4 md:col-span-6">
              <div data-parallax="0.55">
                <TiltFrame className="curtain-frame bg-[#faf6f0] p-2 shadow-[0_20px_45px_rgba(90,12,8,0.35)]">
                  <img
                    src="/images/street-hoodie-couple.jpg"
                    alt="Outfit mùa đông trẻ trung tham gia thử thách CANIFA"
                    className="block h-auto w-full"
                  />
                </TiltFrame>
              </div>
              <div data-parallax="-0.5" className="pt-6 md:pt-10">
                <TiltFrame className="curtain-frame bg-[#faf6f0] p-2 shadow-[0_20px_45px_rgba(90,12,8,0.35)]">
                  <img
                    src="/images/family-holiday-colors.jpg"
                    alt="Outfit mùa đông gia đình CANIFA"
                    className="block h-auto w-full"
                  />
                </TiltFrame>
              </div>
            </div>
          </div>

          {/* Prizes & Ready CTA (Warm Ivory Card on Crimson) */}
          <div className="reveal-item reveal-scale mt-16 grid grid-cols-1 gap-10 border border-[#e6d8ca] bg-[#faf6f0] p-8 text-[#3b2322] shadow-[0_24px_60px_rgba(90,12,8,0.28)] md:grid-cols-12 md:items-center md:p-12">
            <div className="md:col-span-5">
              <span className="inline-block bg-[#fdf2f0] px-3 py-1 text-xs font-bold tracking-[0.14em] text-[#da291c] uppercase">
                Phối cực chất – Nhận quà cực đỉnh!
              </span>
              <h3 className="mt-3 font-display text-[24px] leading-[1.15] text-[#3b2322] md:text-[32px]">
                Sẵn sàng khoe chất riêng của bạn?
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#6e5350]">
                Đừng để những ngày lạnh khiến phong cách của bạn trở nên đơn
                điệu. Hãy thử một cách phối mới, chọn một gam màu khác biệt và
                tự tin xuất hiện với diện mạo mà bạn yêu thích.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleCopyHashtags}
                  className="sheen-card cursor-pointer whitespace-nowrap bg-[#da291c] px-6 py-3 text-sm font-semibold text-[#ffffff] shadow-[0_10px_24px_rgba(218,41,28,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b82015]"
                >
                  {copiedHashtags
                    ? "Đã sao chép hashtag dự thi ✓"
                    : "Sao chép hashtag tham gia"}
                </button>
              </div>
              <p className="mt-3 text-sm font-medium text-[#da291c]">
                #AmTronMuaDong #DepTronChatRieng #CANIFAWinterStyle
              </p>
            </div>

            <div className="space-y-6 md:col-span-7">
              <p className="text-sm font-medium text-[#6e5350]">
                Thỏa sức sáng tạo, tự tin khoe gu và rinh ngay những phần quà
                hấp dẫn:
              </p>
              {CHALLENGE_PRIZES.map((prize, idx) => (
                <div
                  key={prize.name}
                  style={
                    { "--reveal-delay": `${idx * 100}ms` } as React.CSSProperties
                  }
                  className="reveal-item grid grid-cols-12 gap-4 border-b border-[#e6d8ca] pb-5 last:border-b-0 last:pb-0"
                >
                  <span className="col-span-3 text-sm font-bold text-[#da291c]">
                    {prize.count}
                  </span>
                  <div className="col-span-9">
                    <p className="font-display text-[20px] leading-tight text-[#3b2322]">
                      {prize.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6e5350]">
                      {prize.criteria}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          DESIGNED CANIFA FOOTER CLOSE
      ================================================================= */}
      <footer className="border-t border-[#ffffff]/15 bg-[#82140e] py-16 text-[#ffffff] md:py-24">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <span className="inline-block bg-[#da291c] px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#ffffff] uppercase">
                CANIFA · PATTERNS OF LIFE
              </span>
              <p className="mt-4 font-display text-[20px] leading-[1.28] text-[#ffffff] md:text-[28px]">
                CANIFA – Mùa đông nào cũng là mùa của phong cách!
              </p>
              <p className="mt-3 text-sm text-[#fce6e4]">
                ẤM TRỌN MÙA ĐÔNG – ĐẸP TRỌN CHẤT RIÊNG
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-[#fce6e4] md:col-span-5 md:justify-end">
              <a
                href="#top"
                className="transition-colors hover:text-[#ffffff]"
              >
                Hành lang 3D ↑
              </a>
              <a
                href="#chat-lieu"
                className="transition-colors hover:text-[#ffffff]"
              >
                Chất liệu
              </a>
              <a
                href="#phoi-do"
                className="transition-colors hover:text-[#ffffff]"
              >
                Bốn phong cách
              </a>
              <a
                href="#quiz"
                className="transition-colors hover:text-[#ffffff]"
              >
                Quiz gu đông
              </a>
              <a
                href="#thu-thach"
                className="transition-colors hover:text-[#ffffff]"
              >
                Thử thách
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
