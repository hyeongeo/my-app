import { Home, LayoutGrid, MessageSquare, Plus, User } from 'lucide-react';
import type { ScreenId } from '../types';

interface BottomNavProps {
  activeScreen: ScreenId;
  unreadNotifications: number;
  unreadChatCount: number;
  onNavigate: (screen: ScreenId) => void;
}

export function BottomNav({
  activeScreen,
  unreadChatCount,
  onNavigate,
}: BottomNavProps) {
  const navBtnClass = (isActive: boolean) =>
    `flex flex-col items-center justify-center min-h-[48px] min-w-[52px] gap-0.5 transition-colors cursor-pointer ${
      isActive ? 'text-[#4F46E5]' : 'text-[#6B7280] hover:text-[#111827]'
    }`;

  return (
    <nav
      aria-label="하단 주 메뉴"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(15,23,42,0.04)]"
    >
      <div className="max-w-5xl mx-auto px-2 h-16 grid grid-cols-5 items-center relative">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={navBtnClass(activeScreen === 'home')}
        >
          <Home
            className="w-5 h-5"
            strokeWidth={activeScreen === 'home' ? 2.4 : 1.9}
            fill={activeScreen === 'home' ? 'currentColor' : 'none'}
          />
          <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
            홈
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('departments')}
          className={navBtnClass(activeScreen === 'departments')}
        >
          <LayoutGrid
            className="w-5 h-5"
            strokeWidth={activeScreen === 'departments' ? 2.4 : 1.9}
          />
          <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
            학과별탐색
          </span>
        </button>

        <div className="flex flex-col items-center justify-end h-full pb-1.5">
          <button
            type="button"
            onClick={() => onNavigate('register')}
            aria-label="물품등록"
            className="-mt-6 w-12 h-12 rounded-full bg-[#FF5A36] hover:bg-[#e94d2b] active:scale-95 text-white flex items-center justify-center shadow-[0_6px_16px_rgba(255,90,54,0.38)] transition-all cursor-pointer"
          >
            <Plus className="w-6 h-6" strokeWidth={2.5} />
          </button>
          <span className="text-[11px] font-semibold text-[#FF5A36] mt-0.5 whitespace-nowrap">
            물품등록
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('chat')}
          className={`${navBtnClass(activeScreen === 'chat')} relative`}
        >
          <div className="relative">
            <MessageSquare
              className="w-5 h-5"
              strokeWidth={activeScreen === 'chat' ? 2.4 : 1.9}
            />
            {unreadChatCount > 0 && (
              <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#FF5A36] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {unreadChatCount}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
            캠퍼스채팅
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className={navBtnClass(activeScreen === 'profile')}
        >
          <User
            className="w-5 h-5"
            strokeWidth={activeScreen === 'profile' ? 2.4 : 1.9}
            fill={activeScreen === 'profile' ? 'currentColor' : 'none'}
          />
          <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
            내프로필
          </span>
        </button>
      </div>
    </nav>
  );
}
