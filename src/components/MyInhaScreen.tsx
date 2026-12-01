import { useState } from 'react';
import {
  ChevronRight,
  Plane,
  QrCode,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import { formatPriceKRW } from '../data/mockSeed';
import type { Listing, StudentProfile } from '../types';

interface MyInhaScreenProps {
  profile: StudentProfile;
  listings: Listing[];
  likesMap: Record<string, { count: number; liked: boolean }>;
  onOpenRegister: () => void;
  onOpenDetail: (listing: Listing) => void;
  onResetOnboarding: () => void;
}

const PEER_REVIEWS = [
  { text: '공강 시간 약속을 칼같이 지켜요 ⏱️', count: 52 },
  { text: '실습 장비 관리가 새것 같아요 ✨', count: 41 },
  { text: '실습 팁과 족보도 친절히 알려줘요 🎓', count: 28 },
  { text: '부품 누락 없이 꼼꼼히 챙겨줘요 📦', count: 19 },
];

export function MyInhaScreen({
  profile,
  listings,
  likesMap,
  onOpenRegister,
  onOpenDetail,
  onResetOnboarding,
}: MyInhaScreenProps) {
  const [activeTab, setActiveTab] = useState<'selling' | 'completed' | 'liked' | 'gear'>('selling');
  const [qrOpen, setQrOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [safetyGuideOpen, setSafetyGuideOpen] = useState(false);

  const likedListings = listings.filter((item) => likesMap[item.id]?.liked);
  const myListings = listings.slice(0, 3);

  const visibleTabItems =
    activeTab === 'liked'
      ? likedListings
      : activeTab === 'selling'
      ? myListings
      : [];

  return (
    <div className="min-h-screen bg-[#F6F7FB] pb-24">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-[#111827]">
            마이 캠퍼스 프로필
          </h1>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              aria-label="모바일 학생증 QR 보기"
              className="w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <QrCode className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="프로필 설정"
              className="w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-4 space-y-4">
        {/* Indigo Verified Student Banner Card */}
        <section className="rounded-3xl bg-[#4F46E5] p-5 text-white shadow-[0_10px_24px_rgba(79,70,229,0.24)] flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-full border-2 border-white/80 bg-white/15 flex items-center justify-center text-xl font-extrabold shrink-0">
            {profile.name.slice(0, 1)}
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-amber-400 text-[#111827] flex items-center justify-center border-2 border-[#4F46E5]">
              <Plane className="w-3.5 h-3.5 -rotate-12 fill-current" />
            </span>
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-extrabold tracking-tight truncate">
              {profile.displayLabel}
            </h2>
            <p className="text-xs text-indigo-100 mt-1 font-medium">
              @itc.ac.kr 재학생 인증 완료 ({profile.verifiedSemester})
            </p>
          </div>
        </section>

        {/* Flight Trust Gauge Card */}
        <section className="bg-white rounded-3xl p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#6B7280]">
                인하공전 캠퍼스 비행 신뢰도
              </p>
              <div className="flex items-center gap-2.5 mt-1">
                <span className="text-[28px] font-extrabold text-[#D9381E] tabular-nums leading-none">
                  {profile.mannerTemp.toFixed(1)}°C
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FFF0EC] text-[#D9381E] text-[11px] font-bold">
                  상위 2% 매너 학우
                </span>
              </div>
            </div>

            <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
              <Plane className="w-5 h-5 -rotate-12" />
            </div>
          </div>

          {/* Progress Gauge Bar */}
          <div className="w-full h-2.5 rounded-full bg-[#EEF2FF] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] transition-all duration-500"
              style={{ width: `${Math.min(100, profile.mannerTemp)}%` }}
            />
          </div>

          {/* 3-Column Trust Metrics */}
          <div className="grid grid-cols-3 divide-x divide-slate-100 pt-1 text-center">
            <div>
              <p className="text-base font-extrabold text-[#111827] tabular-nums">47회</p>
              <p className="text-[11px] text-[#6B7280] mt-0.5">직거래 완료</p>
            </div>
            <div>
              <p className="text-base font-extrabold text-[#4F46E5] tabular-nums">100%</p>
              <p className="text-[11px] text-[#6B7280] mt-0.5">약속 준수율</p>
            </div>
            <div>
              <p className="text-base font-extrabold text-[#111827] tabular-nums">5분 이내</p>
              <p className="text-[11px] text-[#6B7280] mt-0.5">응답 시간</p>
            </div>
          </div>
        </section>

        {/* Peer Reviews Card */}
        <section className="bg-white rounded-3xl p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3">
          <h3 className="text-sm font-extrabold text-[#111827]">
            동료 학우들이 남긴 생생한 후기
          </h3>
          <div className="space-y-2">
            {PEER_REVIEWS.map((review) => (
              <div
                key={review.text}
                className="px-4 py-3 rounded-2xl bg-[#F8FAFC] flex items-center justify-between gap-3"
              >
                <span className="text-[13px] font-semibold text-[#111827]">
                  {review.text}
                </span>
                <span className="text-sm font-extrabold text-[#4F46E5] tabular-nums shrink-0">
                  {review.count}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Tabs & Management List */}
        <section className="bg-white rounded-3xl shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-4 border-b border-slate-100">
            {[
              { key: 'selling' as const, label: `판매중 ${myListings.length}` },
              { key: 'completed' as const, label: '거래완료 47' },
              { key: 'liked' as const, label: `찜목록 ${likedListings.length}` },
              { key: 'gear' as const, label: '내 기자재 5' },
            ].map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-3.5 text-xs font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'border-[#4F46E5] text-[#4F46E5]'
                      : 'border-transparent text-[#6B7280] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {visibleTabItems.length > 0 && (
            <div className="p-3 bg-[#F8FAFC] border-b border-slate-100 space-y-2">
              {visibleTabItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenDetail(item)}
                  className="w-full bg-white rounded-2xl p-2.5 border border-slate-100 flex items-center gap-3 text-left hover:border-[#4F46E5]/30 cursor-pointer"
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#111827] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs font-extrabold text-[#4F46E5] tabular-nums mt-0.5">
                      {formatPriceKRW(item.price_krw)}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}

          <div className="divide-y divide-slate-100">
            <button
              type="button"
              onClick={onOpenRegister}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="text-sm font-semibold text-[#111827]">
                내 실습 기자재 물려주기 등록
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              type="button"
              onClick={() => setQrOpen(true)}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="text-sm font-semibold text-[#111827]">
                인하공전 모바일 학생증 재인증 관리
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              type="button"
              onClick={() => setSafetyGuideOpen(true)}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="text-sm font-semibold text-[#111827]">
                캠퍼스 안전거래 가이드 및 신고 센터
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </section>
      </main>

      {/* Mobile Student ID QR Modal */}
      {qrOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQrOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#4F46E5]">
                인하공업전문대학 스마트캠퍼스
              </span>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 rounded-2xl bg-[#F8F9FE] border border-indigo-100 inline-flex flex-col items-center">
              <QrCode className="w-32 h-32 text-[#111827]" />
              <p className="text-xs font-bold text-[#4F46E5] mt-2 tabular-nums">
                학번 {profile.studentId} · 재학 인증 완료
              </p>
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#111827]">
                {profile.displayLabel}
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">{profile.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Safety Guide Modal */}
      {safetyGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSafetyGuideOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#4F46E5]">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="text-base font-extrabold text-slate-900">
                  캠퍼스 안전거래 수칙
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSafetyGuideOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <li className="p-3 rounded-xl bg-slate-50">
                1. 반드시 캠퍼스 내 CCTV 집중 안심존(중앙도서관 로비, 학생회관 라운지, 7호관 정문, 본관 앞 잔디광장)에서 공강 직거래를 진행하세요.
              </li>
              <li className="p-3 rounded-xl bg-slate-50">
                2. 전자·회로 키트 및 공구류는 현장에서 전원 인가 및 구성품 누락 여부를 확인한 뒤 인하 안전페이 구매확정을 눌러주세요.
              </li>
              <li className="p-3 rounded-xl bg-slate-50">
                3. @itc.ac.kr 재학생 인증이 만료된 계정은 자동으로 거래가 제한됩니다.
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">계정 및 알림 설정</h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600">
              현재 로그인 계정: <strong className="text-slate-900">{profile.email}</strong>
            </p>
            <button
              type="button"
              onClick={() => {
                setSettingsOpen(false);
                onResetOnboarding();
              }}
              className="w-full h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
            >
              로그아웃 및 학생 인증 화면 다시 보기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
