import { useRef, useState } from 'react';
import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  Clock,
  MoreVertical,
  Phone,
  Plane,
  Plus,
  Send,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { CAMPUS_ZONES, formatPriceKRW, getShortZoneLabel } from '../data/mockSeed';
import type { ChatMessage, ChatRoom } from '../types';

interface ChatScreenProps {
  rooms: ChatRoom[];
  activeRoomId: string;
  messagesByRoom: Record<string, ChatMessage[]>;
  onSelectRoom: (roomId: string) => void;
  onBack: () => void;
  onSendMessage: (roomId: string, text: string) => void;
  onConfirmAppointment: (roomId: string, dayTime: string, zone: string) => void;
  onCompleteSafePay: (roomId: string) => void;
}

export function ChatScreen({
  rooms,
  activeRoomId,
  messagesByRoom,
  onSelectRoom,
  onBack,
  onSendMessage,
  onConfirmAppointment,
  onCompleteSafePay,
}: ChatScreenProps) {
  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? rooms[0];
  const messages = messagesByRoom[activeRoom.id] ?? [];

  const [inputText, setInputText] = useState('');
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [safePayOpen, setSafePayOpen] = useState(false);
  const [customTimeOpen, setCustomTimeOpen] = useState(false);
  const [customDayTime, setCustomDayTime] = useState('수요일 13:30');
  const [customZone, setCustomZone] = useState(activeRoom.selectedZone);
  const [chatToast, setChatToast] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setChatToast(msg);
    window.setTimeout(() => setChatToast(null), 2600);
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;
    onSendMessage(activeRoom.id, trimmed);
    setInputText('');
    window.setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex flex-col">
      {/* Top Chat Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              aria-label="뒤로가기"
              className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-800 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-[#EEF2FF] to-indigo-100 border border-indigo-200 flex items-center justify-center text-[#4F46E5] font-extrabold text-sm shrink-0">
              {activeRoom.partnerName.slice(-2, -1) || '학'}
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4F46E5] fill-white absolute -bottom-0.5 -right-0.5" />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-extrabold text-[#111827] truncate">
                {activeRoom.partnerName}
              </p>
              <p className="text-[11px] font-bold text-[#FF5A36] flex items-center gap-1 tabular-nums">
                <Plane className="w-3 h-3 -rotate-12" />
                {activeRoom.partnerTemp.toFixed(1)}°C
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => showToast('안심번호 통화 연결: 캠퍼스 내 거래 시간에만 활성화됩니다.')}
              aria-label="안심 통화"
              className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCustomTimeOpen(true)}
              aria-label="약속 시간 변경"
              className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Multi-Room Selector Bar if user has > 1 conversation */}
        {rooms.length > 1 && (
          <div className="max-w-3xl mx-auto px-4 pb-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {rooms.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => onSelectRoom(room.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  room.id === activeRoom.id
                    ? 'bg-[#4F46E5] text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {room.partnerName} · {room.listingTitle.slice(0, 10)}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Scrollable Chat Body */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pt-3 pb-24 space-y-3.5">
        {/* Pinned Item Banner */}
        <div className="bg-white rounded-2xl p-3 shadow-[0_2px_10px_rgba(15,23,42,0.04)] border border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={activeRoom.listingImage}
              alt={activeRoom.listingTitle}
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-[#111827] truncate">
                {activeRoom.listingTitle}
              </p>
              <p className="text-sm font-extrabold text-[#111827] tabular-nums mt-0.5">
                {formatPriceKRW(activeRoom.listingPrice)}
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-[#4F46E5] text-white text-[11px] font-bold shrink-0">
            {activeRoom.status}
          </span>
        </div>

        {/* Automatic Timetable Overlap Detection Card */}
        <div className="rounded-3xl bg-[#F2F4FF] border-2 border-[#4F46E5]/30 p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[#4F46E5] text-xs font-extrabold">
            <span className="w-5 h-5 rounded-full bg-[#4F46E5] text-white flex items-center justify-center">
              <Clock className="w-3 h-3" />
            </span>
            <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>공강 시간표 겹침 자동 감지!</span>
          </div>

          <p className="text-xs font-semibold text-slate-700">
            판매자: {activeRoom.sellerFreeSlot} vs 구매자: {activeRoom.buyerFreeSlot}
          </p>

          <div className="rounded-full bg-[#C8371D] text-white px-4 py-2 text-center text-xs font-bold">
            {activeRoom.matchedSlot}
          </div>

          <button
            type="button"
            onClick={() => {
              onConfirmAppointment(
                activeRoom.id,
                '화요일 12:20',
                getShortZoneLabel(activeRoom.selectedZone).includes('도서관')
                  ? '중앙도서관 1층 로비'
                  : activeRoom.selectedZone,
              );
              showToast('공강 직거래 제안 및 약속이 확정되었습니다!');
            }}
            className="w-full py-2.5 rounded-full bg-white border border-[#4F46E5]/40 text-[#4F46E5] text-xs font-extrabold hover:bg-indigo-50 transition-colors cursor-pointer"
          >
            [{activeRoom.proposedMeeting}] 제안 전송
          </button>
        </div>

        {/* Messages Stream */}
        <div className="space-y-3 pt-1">
          {messages.map((msg) => {
            if (msg.type === 'appointment_confirmed' && msg.appointment) {
              return (
                <div
                  key={msg.id}
                  className="bg-white rounded-3xl p-4 shadow-[0_3px_14px_rgba(15,23,42,0.05)] border border-slate-100 space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0 mt-0.5">
                      <CalendarCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[13px] font-extrabold text-[#111827] leading-snug">
                        직거래 약속이 확정되었습니다: {msg.appointment.dayTime} (
                        {msg.appointment.zone})
                      </p>
                      <p className="text-[11px] text-[#6B7280] mt-1">
                        알림: 거래 10분 전에 푸시 알림을 보내드립니다.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMapModalOpen(true)}
                    className="w-full py-2.5 rounded-xl bg-[#EEF2FF] hover:bg-indigo-100 text-[#4F46E5] text-xs font-bold transition-colors cursor-pointer"
                  >
                    캠퍼스 안심존 지도 보기
                  </button>
                </div>
              );
            }

            if (msg.type === 'safe_pay') {
              return (
                <div
                  key={msg.id}
                  className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-center gap-2.5 text-xs font-bold text-emerald-800"
                >
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{msg.text}</span>
                </div>
              );
            }

            const isMine = msg.sender_role === 'buyer';
            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${
                  isMine ? 'justify-end' : 'justify-start'
                }`}
              >
                {isMine && (
                  <span className="text-[10px] text-[#9CA3AF] tabular-nums mb-1">
                    {msg.timestamp}
                  </span>
                )}
                <div
                  className={`max-w-[78%] px-4 py-3 text-[13px] leading-relaxed ${
                    isMine
                      ? 'bg-[#4F46E5] text-white rounded-2xl rounded-br-sm font-medium'
                      : 'bg-white text-[#111827] rounded-2xl rounded-bl-sm shadow-2xs border border-slate-100 font-medium'
                  }`}
                >
                  {msg.text}
                </div>
                {!isMine && (
                  <span className="text-[10px] text-[#9CA3AF] tabular-nums mb-1">
                    {msg.timestamp}
                  </span>
                )}
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>
      </main>

      {/* Bottom Chat Composer */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100">
        <form
          onSubmit={handleSend}
          className="max-w-3xl mx-auto px-3 py-2.5 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => {
              onSendMessage(activeRoom.id, '혹시 실습 교재나 여분 케이블도 포함되어 있나요?');
            }}
            aria-label="빠른 질문"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setCustomTimeOpen(true)}
            aria-label="직거래 일정 제안"
            className="w-9 h-9 rounded-full bg-[#EEF2FF] hover:bg-indigo-100 flex items-center justify-center text-[#4F46E5] shrink-0 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setSafePayOpen(true)}
            className="px-3 h-9 rounded-full bg-[#EEF2FF] hover:bg-indigo-100 text-[#4F46E5] text-[11px] font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
          >
            인하 안전페이
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="메시지를 입력하세요..."
            className="flex-1 min-w-0 h-10 px-4 rounded-full bg-[#F3F4F6] focus:bg-white border border-transparent focus:border-[#4F46E5] text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none"
          />

          <button
            type="submit"
            aria-label="메시지 전송"
            className="w-10 h-10 rounded-full bg-[#FF5A36] hover:bg-[#e84b28] text-white flex items-center justify-center shrink-0 shadow-sm cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Campus Safe Zone Map Modal */}
      {mapModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setMapModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900">
                인하공전 캠퍼스 CCTV 안심존
              </h3>
              <button
                type="button"
                onClick={() => setMapModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {CAMPUS_ZONES.map((z) => (
                <div
                  key={z.id}
                  className={`p-3 rounded-2xl border ${
                    activeRoom.selectedZone.includes(z.fullName.slice(0, 4))
                      ? 'bg-[#EEF2FF] border-[#4F46E5]'
                      : 'bg-slate-50 border-slate-100'
                  }`}
                >
                  <p className="text-xs font-extrabold text-slate-900">
                    {z.id}. {z.fullName}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5">{z.cctvNote}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Custom Appointment Modal */}
      {customTimeOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCustomTimeOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-extrabold text-slate-900">
              공강 직거래 약속 확정하기
            </h3>
            <div className="space-y-2.5">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  희망 요일 및 시간
                </label>
                <input
                  type="text"
                  value={customDayTime}
                  onChange={(e) => setCustomDayTime(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  안심거래 구역
                </label>
                <select
                  value={customZone}
                  onChange={(e) => setCustomZone(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm font-semibold bg-white"
                >
                  {CAMPUS_ZONES.map((z) => (
                    <option key={z.id} value={z.fullName}>
                      {z.fullName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onConfirmAppointment(activeRoom.id, customDayTime, customZone);
                setCustomTimeOpen(false);
                showToast('새 직거래 약속이 확정되고 10분 전 푸시 알림이 예약되었습니다.');
              }}
              className="w-full h-11 rounded-xl bg-[#4F46E5] text-white text-xs font-bold cursor-pointer"
            >
              약속 확정 및 알림 예약
            </button>
          </div>
        </div>
      )}

      {/* Inha Safe Pay Escrow Modal */}
      {safePayOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSafePayOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-[#4F46E5]">
              <ShieldCheck className="w-5 h-5" />
              <h3 className="text-base font-extrabold text-slate-900">
                인하 안전페이 에스크로 결제
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              직거래 현장에서 실습 장비 작동 상태를 직접 확인하고 구매 확정을 누를 때까지 결제 금액({formatPriceKRW(activeRoom.listingPrice)})을 안전하게 보호합니다. 수수료는 인하공전 학우 0원입니다.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSafePayOpen(false)}
                className="flex-1 h-11 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                취소
              </button>
              <button
                type="button"
                onClick={() => {
                  onCompleteSafePay(activeRoom.id);
                  setSafePayOpen(false);
                  showToast('인하 안전페이 에스크로 예치가 완료되었습니다.');
                }}
                className="flex-1 h-11 rounded-xl bg-[#4F46E5] text-white text-xs font-bold cursor-pointer"
              >
                안전결제 진행하기
              </button>
            </div>
          </div>
        </div>
      )}

      {chatToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg">
          {chatToast}
        </div>
      )}
    </div>
  );
}
