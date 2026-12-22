"use client";

import React, { useEffect, useState } from "react";
import {
  TUNNEL_LOOKS,
  MATERIAL_CHAPTERS,
  ONE_ITEM_VERSIONS,
  CHALLENGE_STEPS,
  CHALLENGE_PRIZES,
} from "@/data/campaign";

interface LookbookSectionsProps {
  externalLookId?: string | null;
  onOpenInTunnel: (lookId: string) => void;
}

const FOUR_STYLES = TUNNEL_LOOKS.slice(0, 4);

export default function LookbookSections({
  externalLookId,
  onOpenInTunnel,
}: LookbookSectionsProps) {
  const [activeStyleIdx, setActiveStyleIdx] = useState(0);
  const [styleSlatKey, setStyleSlatKey] = useState(0);
  const [activeVersionIdx, setActiveVersionIdx] = useState(0);
  const [copiedHashtags, setCopiedHashtags] = useState(false);
  const [zoomMedia, setZoomMedia] = useState<{
    src: string;
    title: string;
    caption: string;
  } | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOrigin, setPanOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  useEffect(() => {
    if (!zoomMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomMedia(null);
        setZoomLevel(1);
      } else if (e.key === "+" || e.key === "=") {
        setZoomLevel((z) => Math.min(2.6, Number((z + 0.6).toFixed(1))));
      } else if (e.key === "-") {
        setZoomLevel((z) => Math.max(1, Number((z - 0.6).toFixed(1))));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomMedia]);

  const openZoom = (src: string, title: string, caption: string) => {
    setZoomMedia({ src, title, caption });
    setZoomLevel(1);
    setPanOrigin({ x: 50, y: 50 });
  };

  useEffect(() => {
    if (!externalLookId) return;
    const found = FOUR_STYLES.findIndex((s) => s.id === externalLookId);
    if (found >= 0) {
      setActiveStyleIdx(found);
      setStyleSlatKey((k) => k + 1);
    }
  }, [externalLookId]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal-item"));
    if (!("IntersectionObserver" in window)) return;

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight + 120) {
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
      { threshold: 0.01, rootMargin: "200px 0px 200px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const currentStyle = FOUR_STYLES[activeStyleIdx] ?? FOUR_STYLES[0];
  const currentVersion = ONE_ITEM_VERSIONS[activeVersionIdx] ?? ONE_ITEM_VERSIONS[0];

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
    <div id="top">
      {/* ================================================================
          MỞ ĐẦU: MANIFESTO (Crisp CANIFA White Ground)
      ================================================================= */}
      <section
        id="mo-dau"
        className="bg-[#ffffff] py-20 text-[#333f48] md:py-32"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-14 md:px-10">
          <div className="reveal-item md:col-span-6 md:flex md:flex-col md:justify-between">
            <div>
              <h2 className="font-display text-[32px] leading-[1.06] tracking-[-0.025em] text-[#333f48] md:text-[52px]">
                Ấm áp, trọn chất riêng
              </h2>
              <p className="mt-7 text-base font-medium leading-relaxed text-[#333f48]">
                Có bao giờ bạn cảm thấy, mùa đông chỉ cần mặc sao cho đủ ấm là được?
              </p>
              <div className="mt-5 space-y-5 text-base leading-relaxed text-[#5c6b7a]">
                <p>
                  Mỗi khi những cơn gió lạnh ùa về, chúng ta lại vội vàng khoác lên mình những chiếc áo dày cộp, những bộ trang phục quen thuộc đã mặc từ mùa đông năm trước. Ngày qua ngày, vẫn là chiếc áo ấy, cách phối đồ ấy và những gam màu an toàn.
                </p>
                <p>
                  Nhưng giữa những lớp áo dày lặp đi lặp lại, mùa đông vốn không phải là mùa của những lựa chọn nhàm chán. Giữ ấm chưa bao giờ đồng nghĩa với việc phải từ bỏ phong cách. Cùng CANIFA biến từng lớp trang phục mùa đông thành cơ hội sáng tạo và thể hiện chất riêng mỗi ngày.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="#chat-lieu"
                className="bg-[#333f48] px-6 py-3 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#da291c]"
              >
                Chạm vào chất liệu ↓
              </a>
              <span className="text-sm text-[#5c6b7a]">CANIFA · Patterns of Life</span>
            </div>
          </div>

          <div className="reveal-item md:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 overflow-hidden bg-[#f4f6f9]">
                <img
                  src="/images/minimal-camel-couple.jpg"
                  alt="Trang phục mùa đông tông be ấm CANIFA"
                  className="aspect-[3/4] h-full w-full object-cover object-[center_20%]"
                />
              </div>
              <div className="col-span-5 flex flex-col justify-between gap-4">
                <div className="overflow-hidden bg-[#f4f6f9]">
                  <img
                    src="/images/office-chic-cafe.jpg"
                    alt="Phối áo khoác sáng màu CANIFA dạo phố mùa đông"
                    className="aspect-[3/4] h-full w-full object-cover object-[center_20%]"
                  />
                </div>
                <p className="text-sm leading-relaxed text-[#5c6b7a]">
                  Ấm áp, thoải mái và luôn mở ra nhiều cách phối mới cho mỗi ngày đông.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHƯƠNG 1: CHẠM VÀO CHẤT LIỆU (Alternating #f4f6f9 & #ffffff)
      ================================================================= */}
      <section id="chat-lieu" className="bg-[#f4f6f9] pt-20 text-[#333f48] md:pt-28">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="reveal-item grid grid-cols-1 items-end gap-8 pb-14 md:grid-cols-12">
            <div className="md:col-span-6">
              <h2 className="font-display text-[32px] leading-[1.06] tracking-[-0.025em] md:text-[52px]">
                Chạm vào chất liệu
              </h2>
            </div>
            <div className="md:col-span-6">
              <p className="text-base leading-relaxed text-[#5c6b7a]">
                Một bộ trang phục mùa đông phù hợp không chỉ nằm ở độ dày của chiếc áo, mà ở chất liệu, thiết kế và khả năng kết hợp linh hoạt trong đời sống hằng ngày.
              </p>
            </div>
          </div>
        </div>

        <div>
          {MATERIAL_CHAPTERS.map((mat, index) => {
            const isLightGray = index % 2 === 0;
            const reverse = index % 2 === 1;
            return (
              <article
                key={mat.id}
                className={`py-16 md:py-24 ${
                  isLightGray ? "bg-[#f4f6f9] text-[#333f48]" : "bg-[#ffffff] text-[#333f48]"
                }`}
              >
                <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-6 md:grid-cols-12 md:gap-14 md:px-10">
                  <div
                    className={`reveal-item md:col-span-5 ${
                      reverse ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <h3 className="font-display text-[24px] leading-[1.12] tracking-[-0.02em] text-[#333f48] md:text-[32px]">
                      {mat.headline}
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-[#333f48]">
                      {mat.lead}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-[#5c6b7a]">
                      {mat.detail}
                    </p>

                    {mat.proofImage && (
                      <div className="mt-7 flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            openZoom(
                              mat.proofImage!,
                              `${mat.name} · Chi tiết chất liệu`,
                              mat.proofCaption ?? mat.headline
                            )
                          }
                          aria-label={`Phóng to ảnh chi tiết ${mat.name}`}
                          className="group relative h-20 w-20 shrink-0 cursor-zoom-in overflow-hidden bg-[#e8edf3]"
                        >
                          <img
                            src={mat.proofImage}
                            alt={mat.proofCaption ?? mat.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </button>
                        <div>
                          <p className="text-sm leading-snug text-[#5c6b7a]">
                            {mat.proofCaption}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              openZoom(
                                mat.proofImage!,
                                `${mat.name} · Chi tiết chất liệu`,
                                mat.proofCaption ?? mat.headline
                              )
                            }
                            className="mt-1.5 cursor-pointer text-sm font-medium text-[#da291c] hover:text-[#b82015]"
                          >
                            Phóng to xem chi tiết +
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    className={`reveal-item md:col-span-7 ${
                      reverse ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => openZoom(mat.image, mat.headline, mat.lead)}
                      aria-label={`Phóng to ảnh ${mat.headline}`}
                      className="group relative mx-auto block w-full max-w-[580px] cursor-zoom-in overflow-hidden bg-[#e8edf3] text-left"
                    >
                      <img
                        src={mat.image}
                        alt={mat.headline}
                        className="aspect-[4/5] w-full object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute right-4 bottom-4 bg-[#333f48]/90 px-3.5 py-2 text-sm font-medium text-[#ffffff] transition-colors group-hover:bg-[#da291c]">
                        Phóng to +
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full-width CANIFA Slate Statement Band */}
        <div className="bg-[#333f48] py-16 text-center md:py-24">
          <div className="mx-auto max-w-[820px] px-6">
            <blockquote className="reveal-item text-[20px] font-medium leading-[1.4] text-[#ffffff] md:text-[28px]">
              “Ấm áp bắt đầu từ những lựa chọn phù hợp. Phong cách bắt đầu từ cách bạn kết hợp chúng.”
            </blockquote>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHƯƠNG 2: ĐỔI CÁCH PHỐI, BẬT CHẤT RIÊNG (Interactive 4-Look Studio)
      ================================================================= */}
      <section id="phoi-do" className="bg-[#ffffff] py-20 text-[#333f48] md:py-32">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="reveal-item grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <h2 className="font-display text-[32px] leading-[1.06] tracking-[-0.025em] md:text-[52px]">
                Đổi cách phối, bật chất riêng
              </h2>
            </div>
            <div className="md:col-span-6">
              <p className="text-base leading-relaxed text-[#5c6b7a]">
                Bạn không cần một tủ đồ hoàn toàn mới để làm mới diện mạo. Chọn một phong cách bên dưới để khám phá 4 gợi ý phối đồ mùa đông từ CANIFA.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-4">
              <div role="tablist" aria-label="Bốn phong cách mùa đông CANIFA" className="space-y-2">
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
                      className={`w-full cursor-pointer px-6 py-5 text-left transition-colors ${
                        active
                          ? "bg-[#333f48] text-[#ffffff]"
                          : "bg-[#f4f6f9] text-[#333f48] hover:bg-[#e8edf3]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display whitespace-nowrap text-[18px] leading-none sm:text-[20px]">
                          {style.title}
                        </span>
                        <span
                          className={`text-right text-sm ${
                            active ? "text-[#c9d2dc]" : "text-[#5c6b7a]"
                          }`}
                        >
                          {style.category}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 bg-[#f4f6f9] p-6">
                <p className="text-sm font-semibold text-[#da291c]">Bạn thuộc phong cách nào?</p>
                <p className="mt-2 text-sm leading-relaxed text-[#5c6b7a]">
                  {currentStyle.quote}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenInTunnel(currentStyle.id)}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#333f48] underline decoration-[#da291c] underline-offset-8 transition-colors hover:text-[#da291c]"
                >
                  Mở {currentStyle.title} trong hành lang 3D ↑
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="relative overflow-hidden bg-[#f4f6f9] text-[#333f48]">
                <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#e8edf3] md:col-span-7 md:aspect-auto md:min-h-[540px]">
                    <img
                      key={`style-img-${styleSlatKey}`}
                      src={currentStyle.image}
                      alt={`${currentStyle.title}, ${currentStyle.category}`}
                      className="h-full w-full object-cover object-[center_20%]"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-7 md:col-span-5 md:p-9">
                    <div>
                      <div className="overflow-hidden">
                        <h3
                          key={`style-title-${styleSlatKey}`}
                          className="title-clip-enter font-display text-[24px] leading-[1.1] tracking-[-0.02em] text-[#333f48] md:text-[32px]"
                        >
                          {currentStyle.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm text-[#5c6b7a]">{currentStyle.lookTag}</p>
                      <p className="mt-5 text-base leading-relaxed text-[#333f48]">
                        {currentStyle.description}
                      </p>

                      <div className="mt-6">
                        <p className="text-sm font-semibold text-[#333f48]">Gợi ý phối lớp</p>
                        <ul className="mt-3 space-y-2 text-sm text-[#5c6b7a]">
                          {currentStyle.pieces.map((piece) => (
                            <li key={piece}>· {piece}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-7">
                      <img
                        src={currentStyle.secondaryImage}
                        alt={`Chi tiết phối đồ ${currentStyle.title}`}
                        className="aspect-[4/4.6] w-full object-cover object-[center_22%]"
                      />
                      <p className="mt-3 text-sm text-[#5c6b7a]">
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
                      className="slat-bar h-full w-full bg-[#f4f6f9]"
                      style={{ animationDelay: `${idx * 38}ms` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHƯƠNG 3: MỘT ÁO, NHIỀU CÁCH PHỐI (Cool Light Gray #f4f6f9)
      ================================================================= */}
      <section className="bg-[#f4f6f9] py-20 text-[#333f48] md:py-32">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="reveal-item grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <h2 className="font-display text-[32px] leading-[1.06] tracking-[-0.025em] md:text-[52px]">
                Một áo, nhiều cách phối
              </h2>
            </div>
            <div className="md:col-span-6">
              <p className="text-base leading-relaxed text-[#5c6b7a]">
                Thời trang không bắt đầu từ việc mua thật nhiều món đồ, mà từ cách bạn khám phá những kiểu kết hợp mới từ chính những item mùa đông CANIFA mình yêu thích.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {ONE_ITEM_VERSIONS.map((ver, idx) => {
              const active = idx === activeVersionIdx;
              return (
                <button
                  key={ver.id}
                  type="button"
                  onClick={() => setActiveVersionIdx(idx)}
                  className={`cursor-pointer px-6 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#333f48] text-[#ffffff]"
                      : "bg-[#ffffff] text-[#333f48] hover:bg-[#e8edf3]"
                  }`}
                >
                  {ver.occasion}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-7">
              <div className="mx-auto max-w-[580px] overflow-hidden bg-[#e8edf3]">
                <img
                  src={currentVersion.image}
                  alt={currentVersion.title}
                  className="aspect-[4/5] w-full object-cover object-[center_22%]"
                />
              </div>
            </div>
            <div className="md:col-span-5">
              <h3 className="font-display text-[24px] leading-[1.12] tracking-[-0.02em] text-[#333f48] md:text-[32px]">
                {currentVersion.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#333f48]">
                {currentVersion.description}
              </p>
              <div className="mt-6 bg-[#ffffff] p-5">
                <p className="text-sm text-[#5c6b7a]">Công thức gợi ý</p>
                <p className="mt-1.5 text-sm font-medium text-[#333f48]">
                  {currentVersion.formula}
                </p>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href="#thu-thach"
                  className="bg-[#da291c] px-6 py-3 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#b82015]"
                >
                  Khám phá thử thách mùa đông →
                </a>
                <a
                  href="https://canifa.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-[#333f48] underline decoration-[#74869b] underline-offset-8 transition-colors hover:text-[#da291c]"
                >
                  Bộ sưu tập CANIFA ↗
                </a>
              </div>
            </div>
          </div>

          {/* Brand Proof Strip */}
          <div className="reveal-item mt-16 grid grid-cols-1 gap-6 bg-[#ffffff] p-7 md:grid-cols-3 md:p-9">
            <div className="flex items-center gap-4">
              <img
                src="/images/cert-woolmark.jpg"
                alt="Chứng chỉ Woolmark CANIFA"
                className="h-16 w-16 shrink-0 object-cover"
              />
              <div>
                <p className="font-display text-[20px] leading-tight text-[#333f48]">Woolmark</p>
                <p className="mt-1 text-sm text-[#5c6b7a]">
                  Thương hiệu Việt Nam đầu tiên đạt chứng chỉ len quốc tế.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <img
                src="/images/cert-cotton-usa.jpg"
                alt="Chứng nhận Cotton USA CANIFA"
                className="h-16 w-16 shrink-0 object-cover"
              />
              <div>
                <p className="font-display text-[20px] leading-tight text-[#333f48]">Cotton USA</p>
                <p className="mt-1 text-sm text-[#5c6b7a]">
                  Cùng mặc xanh, sống lành với sợi bông thân thiện môi trường.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <img
                src="/images/cert-vietnam-value.jpg"
                alt="Thương hiệu Quốc gia Việt Nam CANIFA"
                className="h-16 w-16 shrink-0 object-cover"
              />
              <div>
                <p className="font-display text-[20px] leading-tight text-[#333f48]">Thương hiệu Quốc gia</p>
                <p className="mt-1 text-sm text-[#5c6b7a]">
                  Đồng hành cùng tủ đồ mùa đông của hàng triệu gia đình Việt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          CHƯƠNG 4: THỬ THÁCH ĐÔNG CHẤT RIÊNG (Deep CANIFA Slate #333f48)
      ================================================================= */}
      <section id="thu-thach" className="bg-[#333f48] py-20 text-[#ffffff] md:py-32">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="reveal-item grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="font-display text-[32px] leading-[1.06] tracking-[-0.025em] md:text-[52px]">
                Đông Chất Riêng
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-base leading-relaxed text-[#e1e7ee]">
                CANIFA mời bạn tham gia thử thách sáng tạo outfit mùa đông, nơi mỗi người tự do thể hiện gu thẩm mỹ và cá tính qua từng lớp trang phục.
              </p>
            </div>
          </div>

          <div className="reveal-item mt-14 grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
            <ol className="space-y-8 md:col-span-6">
              {CHALLENGE_STEPS.map((step, idx) => (
                <li key={step.title} className="grid grid-cols-12 gap-4">
                  <span className="col-span-3 font-display text-[20px] leading-tight text-[#ff8b82]">
                    Bước {idx + 1}
                  </span>
                  <div className="col-span-9">
                    <h3 className="font-display text-[20px] leading-tight text-[#ffffff]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#c9d2dc]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="grid grid-cols-2 gap-4 md:col-span-6">
              <img
                src="/images/street-hoodie-couple.jpg"
                alt="Outfit mùa đông trẻ trung tham gia thử thách CANIFA"
                className="aspect-[3/4] w-full object-cover object-[center_20%]"
              />
              <img
                src="/images/family-holiday-colors.jpg"
                alt="Outfit mùa đông gia đình CANIFA"
                className="aspect-[3/4] w-full object-cover object-[center_20%]"
              />
            </div>
          </div>

          {/* Prizes & Hashtag CTA */}
          <div className="reveal-item mt-16 grid grid-cols-1 gap-10 bg-[#252f37] p-8 md:grid-cols-12 md:items-center md:p-12">
            <div className="md:col-span-5">
              <h3 className="font-display text-[24px] leading-[1.12] text-[#ffffff] md:text-[32px]">
                Giải thưởng dành cho bạn
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#c9d2dc]">
                Hãy thử một cách phối mới, chọn một gam màu khác biệt và tự tin xuất hiện với diện mạo bạn yêu thích.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleCopyHashtags}
                  className="cursor-pointer whitespace-nowrap bg-[#da291c] px-6 py-3 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#b82015]"
                >
                  {copiedHashtags
                    ? "Đã sao chép hashtag dự thi"
                    : "Sao chép hashtag tham gia"}
                </button>
              </div>
              <p className="mt-3 text-sm text-[#c9d2dc]">
                #AmTronMuaDong #DepTronChatRieng #CANIFAWinterStyle
              </p>
            </div>

            <div className="space-y-6 md:col-span-7">
              {CHALLENGE_PRIZES.map((prize) => (
                <div key={prize.name} className="grid grid-cols-12 gap-4">
                  <span className="col-span-3 text-sm font-semibold text-[#ff8b82]">
                    {prize.count}
                  </span>
                  <div className="col-span-9">
                    <p className="font-display text-[20px] leading-tight text-[#ffffff]">
                      {prize.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#c9d2dc]">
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
          MATERIAL IMAGE ZOOM LIGHTBOX
      ================================================================= */}
      {zoomMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Phóng to ${zoomMedia.title}`}
          onClick={() => {
            setZoomMedia(null);
            setZoomLevel(1);
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1b2329] p-4 text-[#ffffff] md:p-8"
        >
          {/* Top toolbar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4"
          >
            <div>
              <p className="font-display text-[20px] leading-tight text-[#ffffff]">
                {zoomMedia.title}
              </p>
              <p className="mt-1 text-sm text-[#c9d2dc]">
                Nhấn vào ảnh để phóng to 2.2x và di chuyển chuột để soi kỹ bề mặt vải
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.6).toFixed(1))))}
                className="cursor-pointer bg-[#333f48] px-3.5 py-2 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#465561]"
                aria-label="Thu nhỏ"
              >
                Thu nhỏ -
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(2.6, Number((z + 0.6).toFixed(1))))}
                className="cursor-pointer bg-[#333f48] px-3.5 py-2 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#465561]"
                aria-label="Phóng to"
              >
                Phóng to +
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomMedia(null);
                  setZoomLevel(1);
                }}
                className="cursor-pointer bg-[#da291c] px-4 py-2 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#b82015]"
              >
                Đóng
              </button>
            </div>
          </div>

          {/* Zoomable image canvas */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              setZoomLevel((z) => (z > 1 ? 1 : 2.2));
            }}
            onMouseMove={(e) => {
              if (zoomLevel <= 1) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
              const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
              setPanOrigin({ x, y });
            }}
            className={`mx-auto my-4 flex w-full max-w-[1000px] flex-1 items-center justify-center overflow-hidden bg-[#1b2329] ${
              zoomLevel > 1 ? "cursor-zoom-out" : "cursor-zoom-in"
            }`}
          >
            <img
              src={zoomMedia.src}
              alt={zoomMedia.title}
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: `${panOrigin.x}% ${panOrigin.y}%`,
              }}
              className="max-h-[72svh] w-auto object-contain transition-transform duration-200"
            />
          </div>

          {/* Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto w-full max-w-[1200px] text-center"
          >
            <p className="text-sm text-[#c9d2dc]">{zoomMedia.caption}</p>
          </div>
        </div>
      )}

      {/* ================================================================
          DESIGNED CANIFA FOOTER CLOSE
      ================================================================= */}
      <footer className="bg-[#252f37] py-16 text-[#ffffff] md:py-24">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-display text-[20px] leading-[1.25] text-[#ffffff] md:text-[28px]">
                CANIFA, mùa đông nào cũng là mùa của phong cách.
              </p>
              <p className="mt-3 text-sm text-[#c9d2dc]">
                Ấm trọn mùa đông · Đẹp trọn chất riêng · Patterns of Life
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-[#c9d2dc] md:col-span-5 md:justify-end">
              <a href="#top" className="transition-colors hover:text-[#ffffff]">
                Hành lang 3D ↑
              </a>
              <a href="#chat-lieu" className="transition-colors hover:text-[#ffffff]">
                Chất liệu
              </a>
              <a href="#phoi-do" className="transition-colors hover:text-[#ffffff]">
                Bốn phong cách
              </a>
              <a href="#thu-thach" className="transition-colors hover:text-[#ffffff]">
                Thử thách
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
