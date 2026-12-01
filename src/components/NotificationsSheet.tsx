import { Bell, BellRing, CheckCheck, Heart, MessageCircle, PackagePlus, CalendarCheck2, X } from 'lucide-react';
import type { AppNotification } from '../types';

interface NotificationsSheetProps {
  isOpen: boolean;
  notifications: AppNotification[];
  pushPermission: NotificationPermission | 'unsupported';
  onClose: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (notif: AppNotification) => void;
  onEnablePush: () => void;
}

export function NotificationsSheet({
  isOpen,
  notifications,
  pushPermission,
  onClose,
  onMarkAllRead,
  onSelectNotification,
  onEnablePush,
}: NotificationsSheetProps) {
  if (!isOpen) return null;

  const getIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'like':
        return <Heart className="w-4 h-4 text-[#FF5A36] fill-[#FF5A36]" />;
      case 'chat':
        return <MessageCircle className="w-4 h-4 text-[#4F46E5]" />;
      case 'meetup':
        return <CalendarCheck2 className="w-4 h-4 text-emerald-600" />;
      default:
        return <PackagePlus className="w-4 h-4 text-[#4F46E5]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-end md:items-center justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-t-3xl md:rounded-3xl shadow-2xl max-h-[82vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mt-3 md:hidden" />

        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#4F46E5]" />
            <h2 className="text-base font-bold text-slate-900">캠퍼스 실시간 알림</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs font-medium text-[#4F46E5] hover:text-[#4338CA] flex items-center gap-1 px-2.5 py-1.5 rounded-lg hover:bg-indigo-50 cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              모두 읽음
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="알림 닫기"
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="px-5 py-3 bg-[#EEF2FF]/70 border-b border-indigo-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shrink-0">
              <BellRing className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-900 truncate">
                {pushPermission === 'granted'
                  ? '브라우저 푸시 알림이 활성화되어 있습니다'
                  : '공강 10분 전 · 새 채팅 푸시 알림 받기'}
              </p>
              <p className="text-[11px] text-slate-600 truncate">
                실시간 좋아요, 거래 확정, 과목 매칭 소식을 즉시 전달합니다
              </p>
            </div>
          </div>
          {pushPermission !== 'granted' && pushPermission !== 'unsupported' && (
            <button
              type="button"
              onClick={onEnablePush}
              className="px-3 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              알림 켜기
            </button>
          )}
        </div>

        <div className="overflow-y-auto divide-y divide-slate-100 flex-1">
          {notifications.length === 0 ? (
            <div className="py-14 text-center text-sm text-slate-400">
              새로운 캠퍼스 알림이 없습니다.
            </div>
          ) : (
            notifications.map((notif) => (
              <button
                key={notif.id}
                type="button"
                onClick={() => onSelectNotification(notif)}
                className={`w-full text-left px-5 py-4 flex items-start gap-3 transition-colors hover:bg-slate-50 cursor-pointer ${
                  notif.read ? 'bg-white' : 'bg-[#F5F7FF]'
                }`}
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-100 shadow-2xs flex items-center justify-center shrink-0 mt-0.5">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {notif.title}
                    </p>
                    <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                      {notif.timeLabel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {notif.body}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
