import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  Flame,
  Heart,
  Plane,
  Play,
  Share2,
  Shield,
  X,
} from 'lucide-react';
import {
  CAMPUS_ZONES,
  SEED_META_BY_ID,
  formatPriceKRW,
} from '../data/mockSeed';
import type { Listing, ListingMeta } from '../types';

interface ListingDetailScreenProps {
  listing: Listing;
  meta?: ListingMeta;
  likeState: { count: number; liked: boolean };
  onBack: () => void;
  onToggleLike: (listingId: string) => void;
  onReserveChat: (listing: Listing, selectedZone: string) => void;
}

export function ListingDetailScreen({
  listing,
  meta,
  likeState,
  onBack,
  onToggleLike,
  onReserveChat,
}: ListingDetailScreenProps) {
  const resolvedMeta: ListingMeta = meta ??
    SEED_META_BY_ID[listing.id] ?? {
      description: `${listing.campus_zone}에서 인하공전 학우와 안전하게 직거래 가능합니다. 실습 수업 정상 사용 확인 완료했습니다.`,
      condition: '실습 1학기 사용',
      courseTag: listing.category,
      mannerTemp: 98.4,
      tradeCount: 16,
      viewersCount: 4,
      hasTestVideo: true,
      extraImages: [listing.image_url],
    };

  const gallery =
    resolvedMeta.extraImages && resolvedMeta.extraImages.length > 0
      ? resolvedMeta.extraImages
      : [listing.image_url];

  const [photoIdx, setPhotoIdx] = useState(0);
  const [selectedZone, setSelectedZone] = useState(
    CAMPUS_ZONES.find((z) => listing.campus_zone.includes(z.shortLabel.slice(0, 3)))
      ?.fullName ?? CAMPUS_ZONES[0].fullName,
  );
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [actionToast, setActionToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setActionToast(msg);
    window.setTimeout(() => setActionToast(null), 2600);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('상품 링크가 클립보드에 복사되었습니다.');
    } catch {
      showToast('인하공전 학우에게 공유할 준비가 되었습니다.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] pb-28">
      <div className="max-w-5xl mx-auto md:px-4 md:pt-5">
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-6 items-start">
          {/* Top / Left Image Carousel */}
          <div className="md:col-span-6 relative bg-slate-200 md:rounded-3xl overflow-hidden aspect-[4/3] md:sticky md:top-5">
            <img
              src={gallery[photoIdx] ?? listing.image_url}
              alt={listing.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />

            {/* Top Floating Action Controls */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onBack}
                aria-label="뒤로가기"
                className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs shadow-md flex items-center justify-center text-[#111827] hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="공유하기"
                  className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs shadow-md flex items-center justify-center text-[#111827] hover:bg-white cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setReportModalOpen(true)}
                  aria-label="신고하기"
                  className="w-10 h-10 rounded-full bg-white/95 backdrop-blur-xs shadow-md flex items-center justify-center text-[#111827] hover:bg-white cursor-pointer"
                >
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Carousel Next/Prev on Multi-Photo */}
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setPhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                  }
                  aria-label="이전 사진"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoIdx((prev) => (prev + 1) % gallery.length)}
                  aria-label="다음 사진"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {/* Bottom Overlays: Test Video & Image Counter */}
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-xs text-white text-xs font-semibold hover:bg-slate-900 cursor-pointer"
              >
                <span className="w-4 h-4 rounded-full bg-[#FF5A36] flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
                </span>
                실습 장비 전원 테스트 영상 (0:08)
              </button>

              <span className="px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-bold tabular-nums">
                {photoIdx + 1} / {Math.max(4, gallery.length)}
              </span>
            </div>
          </div>

          {/* Content Column */}
          <div className="md:col-span-6 px-4 md:px-0 pt-4 md:pt-0 space-y-3.5">
            {/* Seller Card */}
            <section className="bg-white rounded-3xl p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#4F46E5] to-[#6366F1] text-white font-extrabold text-base flex items-center justify-center shrink-0">
                  {listing.seller_name.slice(-2, -1) || '학'}
                  <CheckCircle2 className="w-4 h-4 text-[#4F46E5] fill-white absolute -bottom-0.5 -right-0.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#111827] truncate">
                    {listing.seller_name}
                  </p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold">
                    학생증 인증 완료 · 거래 {resolvedMeta.tradeCount}회 무사고
                  </span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="inline-flex items-center gap-1 text-[#FF5A36] font-extrabold text-sm tabular-nums">
                  <Plane className="w-4 h-4 -rotate-12" />
                  <span>{resolvedMeta.mannerTemp.toFixed(1)}°C</span>
                </div>
                <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1 ml-auto">
                  <div
                    className="h-full bg-[#FF5A36] rounded-full"
                    style={{ width: `${Math.min(100, resolvedMeta.mannerTemp)}%` }}
                  />
                </div>
                <p className="text-[10px] text-[#6B7280] mt-1 font-medium">
                  비행 매너온도
                </p>
              </div>
            </section>

            {/* Product Details Card */}
            <section className="bg-white rounded-3xl p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4F46E5]">
                <span>{listing.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#6B7280]">{resolvedMeta.condition}</span>
              </div>

              <h1 className="text-[19px] font-extrabold text-[#111827] leading-snug text-balance">
                {listing.title}
              </h1>

              <p className="text-[22px] font-extrabold text-[#111827] tabular-nums">
                {formatPriceKRW(listing.price_krw)}
              </p>

              <div className="rounded-2xl bg-[#FFF3EF] px-3.5 py-2.5 flex items-center gap-2 text-[#D9381E] text-xs font-bold">
                <Flame className="w-4 h-4 shrink-0 fill-[#FF5A36] text-[#FF5A36]" />
                <span>
                  현재 같은 학과 학우 {resolvedMeta.viewersCount}명이 이 물품을 동시에 보고 있어요
                </span>
              </div>

              <p className="text-[13.5px] text-[#4B5563] leading-relaxed whitespace-pre-line pt-1">
                {resolvedMeta.description}
              </p>
            </section>

            {/* Campus CCTV Safe Trade Zone Card */}
            <section className="bg-white rounded-3xl p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#4F46E5]" />
                  <h2 className="text-sm font-extrabold text-[#111827]">
                    안심거래 구역 (CCTV 집중)
                  </h2>
                </div>
                <span className="text-xs font-bold text-[#4F46E5]">
                  인하공전 캠퍼스
                </span>
              </div>

              {/* Stylized InhaTC Campus Schematic Map */}
              <div className="relative h-40 rounded-2xl bg-[#F8FAFC] border border-slate-100 overflow-hidden">
                {/* Campus Pathways */}
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-2 bg-slate-200/70" />
                <div className="absolute top-0 bottom-0 left-[38%] w-2 bg-slate-200/70" />
                <div className="absolute top-0 bottom-0 left-[66%] w-2 bg-slate-200/70" />

                {/* Buildings */}
                <div className="absolute left-3 top-5 w-20 h-11 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[11px] font-semibold text-slate-600 shadow-2xs">
                  7호관
                </div>
                <div className="absolute left-[40%] top-4 w-24 h-12 rounded-lg bg-[#EEF2FF] border-2 border-[#4F46E5] flex items-center justify-center text-[11px] font-bold text-[#4F46E5] shadow-2xs">
                  중앙도서관
                </div>
                <div className="absolute right-3 top-5 w-20 h-11 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[11px] font-semibold text-slate-600 shadow-2xs">
                  학생회관
                </div>
                <div className="absolute left-[38%] bottom-3 w-28 h-8 rounded-lg bg-emerald-50 border border-emerald-400 flex items-center justify-center text-[11px] font-semibold text-emerald-700">
                  본관 잔디광장
                </div>

                {/* Clickable Numbered Pins */}
                {CAMPUS_ZONES.map((zone) => {
                  const isSelected = selectedZone === zone.fullName;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZone(zone.fullName)}
                      style={{ left: `${zone.mapX}%`, top: `${zone.mapY}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center transition-all cursor-pointer tabular-nums ${
                        isSelected
                          ? 'bg-[#4F46E5] text-white scale-110 shadow-[0_4px_12px_rgba(79,70,229,0.4)] ring-3 ring-white'
                          : 'bg-white text-slate-700 border-2 border-slate-500 hover:border-[#4F46E5]'
                      }`}
                    >
                      {zone.id}
                    </button>
                  );
                })}
              </div>

              {/* 4 Selectable Zone Chips */}
              <div className="flex flex-wrap gap-2">
                {CAMPUS_ZONES.map((zone) => {
                  const isSelected = selectedZone === zone.fullName;
                  const numBadge = ['①', '②', '③', '④'][zone.id - 1];
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZone(zone.fullName)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#4F46E5] text-white shadow-sm'
                          : 'bg-white text-[#374151] border border-slate-200 hover:border-[#4F46E5]/50'
                      }`}
                    >
                      {isSelected ? `[선택됨] ${numBadge} ${zone.fullName}` : `${numBadge} ${zone.fullName}`}
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-[#6B7280] bg-slate-50 rounded-xl px-3 py-2">
                {CAMPUS_ZONES.find((z) => z.fullName === selectedZone)?.cctvNote}
              </p>
            </section>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleLike(listing.id)}
            className="w-14 h-12 rounded-2xl border border-[#FF5A36]/50 bg-white hover:bg-[#FFF5F2] flex flex-col items-center justify-center shrink-0 cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${
                likeState.liked ? 'text-[#FF5A36] fill-[#FF5A36]' : 'text-[#FF5A36]'
              }`}
            />
            <span className="text-[11px] font-bold text-[#FF5A36] tabular-nums leading-none mt-1">
              {likeState.count}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onReserveChat(listing, selectedZone)}
            className="flex-1 h-12 rounded-2xl bg-[#FF5A36] hover:bg-[#e84b28] active:scale-[0.99] text-white text-sm font-bold shadow-[0_8px_20px_rgba(255,90,54,0.28)] transition-all cursor-pointer"
          >
            공강 맞춤 안심 직거래 예약하기 ({formatPriceKRW(listing.price_krw)})
          </button>
        </div>
      </div>

      {/* Test Video Preview Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                실습 장비 전원 테스트 인증 (0:08)
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-900 flex items-center justify-center">
                <img
                  src={listing.image_url}
                  alt="테스트 영상 스틸컷"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 flex flex-col justify-between p-4">
                  <span className="self-start px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-bold">
                    전원·출력 정상 작동 확인됨
                  </span>
                  <div className="text-white">
                    <p className="text-xs font-semibold">
                      판매자 직접 촬영 · 인하공전 7호관 실습실 테스트
                    </p>
                    <div className="w-full h-1.5 bg-white/30 rounded-full mt-2 overflow-hidden">
                      <div className="w-3/4 h-full bg-[#FF5A36] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="w-full h-11 rounded-xl bg-[#4F46E5] text-white text-xs font-bold cursor-pointer"
              >
                확인 완료
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setReportModalOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-extrabold text-slate-900">게시글 신고</h3>
            <p className="text-xs text-slate-600">
              외부인 의심, 허위 매물, 과도한 가격 등 사유를 선택하면 학생자치 안심센터에 즉시 접수됩니다.
            </p>
            <div className="space-y-2">
              {['외부인/사기 의심 계정', '실습 장비 고장 미고지', '부적절한 게시글'].map(
                (reason) => (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => {
                      setReportModalOpen(false);
                      showToast(`'${reason}' 신고가 접수되었습니다.`);
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 text-xs font-semibold text-slate-800 cursor-pointer"
                  >
                    {reason}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      )}

      {actionToast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg">
          {actionToast}
        </div>
      )}
    </div>
  );
}
