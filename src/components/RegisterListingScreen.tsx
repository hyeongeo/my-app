import { useEffect, useState } from 'react';
import { Camera, Check, Lightbulb, Wrench, X } from 'lucide-react';
import {
  CAMPUS_ZONES,
  CATEGORIES,
  DEPARTMENTS,
  SAMPLE_PRODUCT_IMAGES,
} from '../data/mockSeed';
import type { Listing, ListingMeta, StudentProfile } from '../types';

interface RegisterListingScreenProps {
  studentProfile: StudentProfile;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmitListing: (
    payload: Omit<Listing, 'id' | 'created_at'>,
    meta: ListingMeta,
  ) => Promise<void>;
}

const CONDITIONS = ['새상품급', '실습 1학기 사용', '부품 일부 사용', '고장/부품용'];

export function RegisterListingScreen({
  studentProfile,
  isSubmitting,
  onClose,
  onSubmitListing,
}: RegisterListingScreenProps) {
  const [photos, setPhotos] = useState<string[]>([
    SAMPLE_PRODUCT_IMAGES[4].url,
    SAMPLE_PRODUCT_IMAGES[0].url,
    SAMPLE_PRODUCT_IMAGES[2].url,
  ]);
  const [department, setDepartment] = useState('정보통신공학과');
  const [category, setCategory] = useState<string>('전자·회로 키트');
  const [courseTag, setCourseTag] = useState('마이크로프로세서응용실습');
  const [condition, setCondition] = useState('실습 1학기 사용');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priceInput, setPriceInput] = useState('');
  const [isFreeShare, setIsFreeShare] = useState(false);
  const [directTradeRequired, setDirectTradeRequired] = useState(true);
  const [campusZone, setCampusZone] = useState('7호관(종합실습관) 정문');
  const [urgentToday, setUrgentToday] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [draftToast, setDraftToast] = useState<string | null>(null);
  const [presetPickerOpen, setPresetPickerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('inhatc_register_draft');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.title) setTitle(parsed.title);
        if (parsed.description) setDescription(parsed.description);
        if (parsed.priceInput) setPriceInput(parsed.priceInput);
        if (parsed.courseTag) setCourseTag(parsed.courseTag);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSaveDraft = () => {
    try {
      localStorage.setItem(
        'inhatc_register_draft',
        JSON.stringify({ title, description, priceInput, courseTag }),
      );
      setDraftToast('작성 중인 물품 정보가 임시저장 되었습니다.');
      window.setTimeout(() => setDraftToast(null), 2600);
    } catch {
      setDraftToast('임시저장 완료');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotos((prev) => [reader.result as string, ...prev].slice(0, 10));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('게시글 제목을 입력해주세요.');
      return;
    }
    const numericPrice = isFreeShare
      ? 0
      : Number(priceInput.replace(/[^\d]/g, '')) || 0;

    if (!isFreeShare && numericPrice <= 0) {
      setErrorMsg('판매 금액을 입력하거나 무료 나눔을 선택해주세요.');
      return;
    }
    if (!directTradeRequired) {
      setErrorMsg('[필수] 캠퍼스 내 직거래 우선 진행에 동의해주세요.');
      return;
    }

    setErrorMsg(null);
    localStorage.removeItem('inhatc_register_draft');

    const sellerBadge = `${department} ${studentProfile.admissionYear}`;

    await onSubmitListing(
      {
        title: title.trim(),
        price_krw: numericPrice,
        category,
        seller_name: sellerBadge,
        campus_zone: campusZone,
        urgency_badge: urgentToday ? '오늘 직거래 가능' : null,
        image_url: photos[0] ?? SAMPLE_PRODUCT_IMAGES[4].url,
      },
      {
        description:
          description.trim() ||
          `${department} ${courseTag} 실습 수업에서 사용했습니다. ${campusZone}에서 직거래 희망합니다.`,
        condition,
        courseTag,
        mannerTemp: studentProfile.mannerTemp,
        tradeCount: 47,
        viewersCount: 1,
        hasTestVideo: true,
        extraImages: photos.length > 0 ? photos : [SAMPLE_PRODUCT_IMAGES[4].url],
      },
    );
  };

  const quickZones = [
    { label: '학생회관', full: CAMPUS_ZONES[1].fullName },
    { label: '7호관 앞', full: CAMPUS_ZONES[2].fullName },
    { label: '도서관 로비', full: CAMPUS_ZONES[0].fullName },
    { label: '본관 잔디광장', full: CAMPUS_ZONES[3].fullName },
  ];

  return (
    <div className="min-h-screen bg-[#F6F7FB] pb-28">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            aria-label="등록 닫기"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <h1 className="text-base font-extrabold text-[#111827]">
            캠퍼스 물품 판매 등록
          </h1>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="text-xs font-bold text-[#6B7280] hover:text-[#111827] px-2 py-1.5 cursor-pointer"
          >
            임시저장
          </button>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto px-4 pt-4 space-y-3.5"
      >
        {/* Photo Upload Card */}
        <section className="bg-white rounded-3xl p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-bold">
              <Wrench className="w-3.5 h-3.5" />
              3초 작동 영상 첨부 시 2배 빠른 판매 완료
            </span>
            <button
              type="button"
              onClick={() => setPresetPickerOpen((v) => !v)}
              className="text-[11px] font-bold text-[#4F46E5] hover:underline cursor-pointer"
            >
              샘플 사진 선택
            </button>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
            <label className="w-20 h-20 rounded-2xl border-2 border-dashed border-[#4F46E5]/60 bg-[#F8F9FE] hover:bg-[#EEF2FF] flex flex-col items-center justify-center shrink-0 cursor-pointer transition-colors">
              <Camera className="w-5 h-5 text-[#4F46E5]" />
              <span className="text-[11px] font-bold text-[#4F46E5] mt-1 tabular-nums">
                사진 등록
              </span>
              <span className="text-[10px] font-bold text-[#4F46E5] tabular-nums">
                ({photos.length}/10)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {photos.map((src, idx) => (
              <div
                key={`${src}-${idx}`}
                className="relative w-20 h-20 rounded-2xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200"
              >
                <img
                  src={src}
                  alt={`등록 사진 ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setPhotos((prev) => prev.filter((_, i) => i !== idx))
                  }
                  aria-label="사진 삭제"
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-900/80 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          {presetPickerOpen && (
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {SAMPLE_PRODUCT_IMAGES.map((sample) => (
                <button
                  key={sample.url}
                  type="button"
                  onClick={() => {
                    setPhotos((prev) => [sample.url, ...prev.filter((p) => p !== sample.url)].slice(0, 10));
                    setPresetPickerOpen(false);
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 text-[11px] font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  + {sample.label}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Department, Category, Course Tag & Condition Card */}
        <section className="bg-white rounded-3xl p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3.5">
          <div>
            <label className="block text-xs font-extrabold text-[#111827] mb-1.5">
              관련 학과 선택
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full h-11 px-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#4F46E5]"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  학과 선택: {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-[#111827] mb-1.5">
              물품 카테고리
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.filter((c) => c !== '전체').map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-slate-50 text-slate-600 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-[#111827] mb-1.5">
              수강 과목 태그
            </label>
            <input
              type="text"
              value={courseTag}
              onChange={(e) => setCourseTag(e.target.value)}
              placeholder="예: 마이크로프로세서응용실습"
              className="w-full h-11 px-3.5 rounded-2xl border-2 border-[#4F46E5]/80 focus:border-[#4F46E5] focus:outline-none text-sm font-semibold text-[#111827]"
            />
            <p className="text-[11px] font-semibold text-[#4F46E5] mt-1.5">
              선택 시 해당 과목 수강 학우에게 알림이 발송됩니다
            </p>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-[#111827] mb-1.5">
              물품 상태
            </label>
            <div className="flex flex-wrap gap-2">
              {CONDITIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCondition(item)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    condition === item
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Title & Description Card */}
        <section className="bg-white rounded-3xl p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3.5">
          <div>
            <label className="block text-xs font-extrabold text-[#111827] mb-1.5">
              게시글 제목
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="제목을 입력하세요 (예: 2학기 라즈베리파이 센서 키트)"
              className="w-full h-11 px-3.5 rounded-2xl bg-[#F3F4F6] focus:bg-white border border-transparent focus:border-[#4F46E5] text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-[#111827] mb-1.5">
              상세 설명
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="실습 장비 작동 상태와 공강 거래 선호 시간을 적어주시면 빠르게 거래돼요!"
              className="w-full p-3.5 rounded-2xl bg-[#F3F4F6] focus:bg-white border border-transparent focus:border-[#4F46E5] text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none resize-none"
            />
          </div>

          <div className="rounded-2xl bg-[#EEF2FF] px-3.5 py-2.5 flex items-start gap-2 text-xs font-semibold text-[#3730A3]">
            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>
              인하공전 학우들은 실습 팁이나 족보 포함 여부를 함께 적어줄 때 가장 신뢰해요.
            </span>
          </div>
        </section>

        {/* Price & Safe Zone Card */}
        <section className="bg-white rounded-3xl p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                ₩
              </span>
              <input
                type="number"
                min={0}
                disabled={isFreeShare}
                value={isFreeShare ? '0' : priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="금액 입력"
                className="w-full h-11 pl-8 pr-3.5 rounded-2xl bg-[#F3F4F6] focus:bg-white border border-transparent focus:border-[#4F46E5] text-sm font-bold text-[#111827] tabular-nums focus:outline-none disabled:opacity-50"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsFreeShare((prev) => !prev)}
              className={`h-11 px-3.5 rounded-2xl border text-xs font-bold flex items-center gap-2 cursor-pointer shrink-0 ${
                isFreeShare
                  ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span
                className={`w-4 h-4 rounded border flex items-center justify-center ${
                  isFreeShare
                    ? 'bg-[#4F46E5] border-[#4F46E5] text-white'
                    : 'border-slate-300'
                }`}
              >
                {isFreeShare && <Check className="w-3 h-3" />}
              </span>
              무료 나눔
            </button>
          </div>

          <div className="rounded-full bg-[#FFF3EF] px-4 py-2 text-center text-xs font-bold text-[#D9381E]">
            이 실습 키트의 추천 평균 거래가: ₩32,000
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setDirectTradeRequired((prev) => !prev)}
              className="flex items-center gap-2 text-xs font-extrabold text-[#111827] cursor-pointer"
            >
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                  directTradeRequired
                    ? 'bg-[#4F46E5] text-white'
                    : 'border border-slate-300 bg-white'
                }`}
              >
                {directTradeRequired && <Check className="w-3.5 h-3.5" />}
              </span>
              [필수] 캠퍼스 내 직거래 우선 진행
            </button>

            <button
              type="button"
              onClick={() => setUrgentToday((prev) => !prev)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                urgentToday
                  ? 'bg-[#D9381E] text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              오늘 직거래 가능
            </button>
          </div>

          <div>
            <p className="text-[11px] font-bold text-[#6B7280] mb-2">
              희망 안심거래 구역
            </p>
            <div className="flex flex-wrap gap-2">
              {quickZones.map((zone) => {
                const selected = campusZone === zone.full;
                return (
                  <button
                    key={zone.full}
                    type="button"
                    onClick={() => setCampusZone(zone.full)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#4F46E5] text-white'
                        : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    {zone.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {errorMsg && (
          <p className="text-xs font-bold text-[#DC2626] bg-red-50 px-4 py-2.5 rounded-2xl">
            {errorMsg}
          </p>
        )}

        {/* Fixed Bottom Submit CTA */}
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-100">
          <div className="max-w-2xl mx-auto px-4 py-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-13 rounded-2xl bg-[#FF5A36] hover:bg-[#e84b28] disabled:opacity-60 active:scale-[0.99] text-white text-[15px] font-bold shadow-[0_8px_22px_rgba(255,90,54,0.28)] transition-all cursor-pointer"
            >
              {isSubmitting
                ? 'Supabase에 물품 등록 중...'
                : '물품 등록 완료하고 학우들에게 알리기'}
            </button>
          </div>
        </div>
      </form>

      {draftToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg">
          {draftToast}
        </div>
      )}
    </div>
  );
}
