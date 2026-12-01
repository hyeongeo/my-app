import { useState } from 'react';
import {
  Bell,
  ChevronDown,
  Clock,
  Heart,
  HeartHandshake,
  MapPin,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import {
  CAMPUS_ZONES,
  CATEGORIES,
  formatPriceKRW,
  formatRelativeTime,
  getShortZoneLabel,
} from '../data/mockSeed';
import type { Listing, ListingCategory } from '../types';

interface HomeMarketplaceScreenProps {
  listings: Listing[];
  isLoading: boolean;
  selectedCategory: ListingCategory;
  searchQuery: string;
  selectedZoneFilter: string;
  likesMap: Record<string, { count: number; liked: boolean }>;
  unreadNotifications: number;
  liveTickerText: string;
  onSelectCategory: (cat: ListingCategory) => void;
  onSearchChange: (q: string) => void;
  onZoneFilterChange: (zone: string) => void;
  onToggleLike: (listingId: string) => void;
  onOpenDetail: (listing: Listing) => void;
  onOpenNotifications: () => void;
}

export function HomeMarketplaceScreen({
  listings,
  isLoading,
  selectedCategory,
  searchQuery,
  selectedZoneFilter,
  likesMap,
  unreadNotifications,
  liveTickerText,
  onSelectCategory,
  onSearchChange,
  onZoneFilterChange,
  onToggleLike,
  onOpenDetail,
  onOpenNotifications,
}: HomeMarketplaceScreenProps) {
  const [zoneMenuOpen, setZoneMenuOpen] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredListings = listings.filter((item) => {
    const matchCategory =
      selectedCategory === '전체' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.seller_name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.campus_zone.toLowerCase().includes(q);
    const matchZone =
      selectedZoneFilter === '전체' ||
      item.campus_zone.includes(selectedZoneFilter) ||
      selectedZoneFilter.includes(getShortZoneLabel(item.campus_zone));

    return matchCategory && matchSearch && matchZone;
  });

  const activeZoneDisplay =
    selectedZoneFilter === '전체'
      ? '인하공전 7호관 앞 · 800m'
      : selectedZoneFilter;

  return (
    <div className="min-h-screen bg-[#F6F7FB] pb-24">
      {/* Top Sticky Location + Search Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 pt-3 pb-3 space-y-3">
          <div className="flex items-center justify-between gap-3 relative">
            <button
              type="button"
              onClick={() => setZoneMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold hover:bg-indigo-100 transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate max-w-[210px]">{activeZoneDisplay}</span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            </button>

            {zoneMenuOpen && (
              <div className="absolute top-11 left-0 z-40 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onZoneFilterChange('전체');
                    setZoneMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                    selectedZoneFilter === '전체'
                      ? 'bg-[#EEF2FF] text-[#4F46E5]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  인하공전 캠퍼스 전체 (반경 800m)
                </button>
                {CAMPUS_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => {
                      onZoneFilterChange(z.fullName);
                      setZoneMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      selectedZoneFilter === z.fullName
                        ? 'bg-[#EEF2FF] text-[#4F46E5]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {z.fullName}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label="알림 열기"
              className="relative w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-100 flex items-center justify-center text-slate-800 transition-colors cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#FF5A36] ring-2 ring-white" />
              )}
            </button>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="실습 장비, 공구, 전공서적, 학과 돱바 검색"
              className="w-full h-11 pl-10 pr-9 rounded-full bg-[#F3F4F6] focus:bg-white border border-transparent focus:border-[#4F46E5] text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="검색어 지우기"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200/80 text-slate-600 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-3.5 space-y-4">
        {/* Live Campus Trade Ticker */}
        <div className="rounded-2xl bg-[#EEF2FF] px-4 py-3 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#4F46E5] shrink-0" />
          <p className="text-xs font-semibold text-[#3730A3] leading-snug">
            {liveTickerText}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#4F46E5] text-white shadow-sm'
                    : 'bg-white text-[#4B5563] border border-slate-200/80 hover:border-slate-300'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Campus Circulation Campaign Banner */}
        <div className="bg-white rounded-3xl p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 flex items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FFF0EC] text-[#D9381E] text-[11px] font-bold">
              캠퍼스 순환 캠페인
            </span>
            <p className="text-[13px] md:text-sm font-bold text-[#111827] leading-snug">
              선배들의 실습장비 물려받기 캠페인: 재학생 89%가 실습비 평균 35만 원을 절약 중!
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6" />
          </div>
        </div>

        {/* Listings Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 animate-pulse"
              >
                <div className="aspect-[4/3] bg-slate-200" />
                <div className="p-3.5 space-y-2">
                  <div className="h-4 w-20 bg-slate-200 rounded-full" />
                  <div className="h-4 w-full bg-slate-200 rounded" />
                  <div className="h-5 w-24 bg-slate-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredListings.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-100">
            <Wrench className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-800">
              조건에 맞는 실습 물품이 아직 없어요
            </p>
            <p className="text-xs text-slate-500 mt-1">
              검색어나 카테고리 필터를 변경하거나 새 물품을 등록해 보세요.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filteredListings.map((item) => {
              const likeState = likesMap[item.id] ?? { count: 0, liked: false };
              const showTimeOnly = item.urgency_badge === '오늘 직거래 가능';
              const isImgBroken = brokenImages[item.id];

              return (
                <article
                  key={item.id}
                  onClick={() => onOpenDetail(item)}
                  className="bg-white rounded-3xl overflow-hidden shadow-[0_3px_14px_rgba(15,23,42,0.04)] border border-slate-100 hover:shadow-[0_8px_24px_rgba(79,70,229,0.1)] transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    {!isImgBroken && item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#EEF2FF] to-slate-100 flex flex-col items-center justify-center p-3 text-center">
                        <Wrench className="w-7 h-7 text-[#4F46E5]/60 mb-1" />
                        <span className="text-[11px] font-semibold text-slate-500 line-clamp-2">
                          {item.title}
                        </span>
                      </div>
                    )}

                    {item.urgency_badge && (
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#D9381E] text-white text-[10px] font-bold shadow-xs">
                        {item.urgency_badge}
                      </span>
                    )}
                  </div>

                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold mb-1.5 max-w-full truncate">
                        {item.seller_name}
                      </span>
                      <h3 className="text-[13.5px] font-bold text-[#111827] leading-snug line-clamp-2 min-h-[38px]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="mt-2">
                      <p className="text-[16px] font-extrabold text-[#111827] tabular-nums">
                        {formatPriceKRW(item.price_krw)}
                      </p>

                      <div className="flex items-center justify-between gap-2 mt-2 pt-1">
                        <div className="flex items-center gap-1 text-[11px] text-[#6B7280] min-w-0">
                          {showTimeOnly ? (
                            <>
                              <Clock className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                              <span className="truncate">
                                {formatRelativeTime(item.created_at)}
                              </span>
                            </>
                          ) : (
                            <>
                              <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                              <span className="truncate">
                                {getShortZoneLabel(item.campus_zone)}
                              </span>
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLike(item.id);
                          }}
                          aria-label={`${item.title} 좋아요`}
                          className="inline-flex items-center gap-1 px-1.5 py-1 rounded-lg hover:bg-slate-50 text-xs font-semibold tabular-nums cursor-pointer shrink-0"
                        >
                          <Heart
                            className={`w-4 h-4 transition-transform active:scale-125 ${
                              likeState.liked
                                ? 'text-[#FF5A36] fill-[#FF5A36]'
                                : 'text-slate-400'
                            }`}
                          />
                          <span
                            className={
                              likeState.liked ? 'text-[#111827]' : 'text-[#6B7280]'
                            }
                          >
                            {likeState.count}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
