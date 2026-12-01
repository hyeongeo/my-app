import { useState } from 'react';
import { BookOpen, ChevronRight, Cpu, Plane, Wrench } from 'lucide-react';
import { DEPARTMENTS, formatPriceKRW, getShortZoneLabel } from '../data/mockSeed';
import type { Listing, ListingCategory } from '../types';

interface DepartmentExplorerScreenProps {
  listings: Listing[];
  onOpenDetail: (listing: Listing) => void;
  onJumpToCategory: (category: ListingCategory) => void;
}

const DEPT_INFO: Record<string, { building: string; courses: string[]; icon: typeof Plane }> = {
  항공정비과: {
    building: '7호관 · 항공실습동',
    courses: ['항공전자실습', '기체정비실습', '토크렌치 기초'],
    icon: Plane,
  },
  전자공학과: {
    building: '4호관 · 전자공학관',
    courses: ['디지털공학실습', '회로이론실험', '오실로스코프 측정'],
    icon: Cpu,
  },
  기계과: {
    building: '5호관 · 기계실습관',
    courses: ['기계요소설계', 'CAD/CAM실습', '학과 공식 돱바'],
    icon: Wrench,
  },
  정보통신공학과: {
    building: '2호관 · 정보통신관',
    courses: ['마이크로프로세서응용실습', '임베디드시스템', '네트워크실습'],
    icon: Cpu,
  },
  조선해양과: {
    building: '6호관 · 조선해양관',
    courses: ['선박설계제도', '선체구조역학', 'CAD 제도 실습'],
    icon: BookOpen,
  },
  컴퓨터정보과: {
    building: '3호관 · 컴퓨터관',
    courses: ['자료구조실습', '리눅스서버구축', '캡스톤디자인'],
    icon: Cpu,
  },
  항공운항과: {
    building: '본관 · 항공실습실',
    courses: ['객실서비스실무', '항공안전실습', '학과 유니폼'],
    icon: Plane,
  },
};

export function DepartmentExplorerScreen({
  listings,
  onOpenDetail,
  onJumpToCategory,
}: DepartmentExplorerScreenProps) {
  const [selectedDept, setSelectedDept] = useState<string>('전체');

  const matchingListings = listings.filter((item) => {
    if (selectedDept === '전체') return true;
    return (
      item.seller_name.includes(selectedDept.replace('학과', '').replace('과', '')) ||
      item.title.includes(selectedDept.replace('학과', '').replace('과', ''))
    );
  });

  return (
    <div className="min-h-screen bg-[#F6F7FB] pb-24">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-[#111827]">학과별 실습 물품 탐색</h1>
          <button
            type="button"
            onClick={() => onJumpToCategory('실습 기자재·공구')}
            className="text-xs font-bold text-[#4F46E5] hover:underline cursor-pointer"
          >
            전체 기자재 보기
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-4 space-y-5">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setSelectedDept('전체')}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedDept === '전체'
                ? 'bg-[#4F46E5] text-white'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            전체 학과
          </button>
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedDept === dept
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Department Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {(selectedDept === '전체' ? DEPARTMENTS : [selectedDept]).map((dept) => {
            const info = DEPT_INFO[dept] ?? DEPT_INFO['정보통신공학과'];
            const Icon = info.icon;
            return (
              <div
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className="bg-white rounded-3xl p-4 border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-[#4F46E5]/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-extrabold text-[#111827]">{dept}</h2>
                      <p className="text-[11px] text-[#6B7280]">{info.building}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {info.courses.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold"
                    >
                      #{course}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Filtered Listings */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#111827]">
              {selectedDept === '전체' ? '추천 학과 실습 물품' : `${selectedDept} 등록 물품`}
            </h2>
            <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
              {matchingListings.length}건
            </span>
          </div>

          {matchingListings.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-slate-100 text-xs text-slate-500">
              해당 학과의 등록 물품이 아직 없습니다. 전체 학과로 둘러보세요!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {matchingListings.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenDetail(item)}
                  className="bg-white rounded-2xl p-3 border border-slate-100 flex items-center gap-3.5 text-left hover:border-[#4F46E5]/30 transition-colors cursor-pointer"
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-xl object-cover bg-slate-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-bold text-[#4F46E5]">
                      {item.seller_name}
                    </span>
                    <p className="text-sm font-bold text-[#111827] truncate mt-0.5">
                      {item.title}
                    </p>
                    <p className="text-sm font-extrabold text-[#111827] tabular-nums mt-1">
                      {formatPriceKRW(item.price_krw)}
                    </p>
                    <p className="text-[11px] text-[#6B7280] mt-0.5">
                      {getShortZoneLabel(item.campus_zone)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
