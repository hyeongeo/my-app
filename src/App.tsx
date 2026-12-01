import { createClient } from '@supabase/supabase-js';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BellRing } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { ChatScreen } from './components/ChatScreen';
import { DepartmentExplorerScreen } from './components/DepartmentExplorerScreen';
import { HomeMarketplaceScreen } from './components/HomeMarketplaceScreen';
import { ListingDetailScreen } from './components/ListingDetailScreen';
import { MyInhaScreen } from './components/MyInhaScreen';
import { NotificationsSheet } from './components/NotificationsSheet';
import { OnboardingScreen } from './components/OnboardingScreen';
import { RegisterListingScreen } from './components/RegisterListingScreen';
import {
  SEED_CHAT_MESSAGES,
  SEED_CHAT_ROOMS,
  SEED_INITIAL_LIKES,
  SEED_LISTINGS,
  SEED_META_BY_ID,
  SEED_NOTIFICATIONS,
  getShortZoneLabel,
} from './data/mockSeed';
import type {
  AppNotification,
  ChatMessage,
  ChatRoom,
  Listing,
  ListingCategory,
  ListingMeta,
  ScreenId,
  StudentProfile,
} from './types';

const SUPABASE_URL = 'https://dgmrdhymqexmzfqojgwa.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_M6pFV2MnJLJsASjqFz7RIw_zLddd_CE';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

const DEFAULT_PROFILE: StudentProfile = {
  email: '202245012@itc.ac.kr',
  studentId: '202245012',
  department: '컴퓨터정보과',
  admissionYear: '22학번',
  name: '김*하',
  displayLabel: '컴퓨터정보과 22학번 김*하',
  verifiedSemester: '2026-2학기 갱신됨',
  mannerTemp: 98.4,
  verifiedAt: new Date().toISOString(),
};

export default function App() {
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem('inhatc_student_profile');
      return saved ? (JSON.parse(saved) as StudentProfile) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const [screen, setScreen] = useState<ScreenId>(() => {
    try {
      return localStorage.getItem('inhatc_verified') === 'true'
        ? 'home'
        : 'onboarding';
    } catch {
      return 'onboarding';
    }
  });

  const [listings, setListings] = useState<Listing[]>(SEED_LISTINGS);
  const [customMeta, setCustomMeta] = useState<Record<string, ListingMeta>>({});
  const [isLoadingListings, setIsLoadingListings] = useState<boolean>(true);
  const [isSubmittingListing, setIsSubmittingListing] = useState<boolean>(false);

  const [selectedCategory, setSelectedCategory] = useState<ListingCategory>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState('전체');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

  const [likesMap, setLikesMap] = useState<
    Record<string, { count: number; liked: boolean }>
  >(() => {
    try {
      const saved = localStorage.getItem('inhatc_likes_map');
      return saved
        ? { ...SEED_INITIAL_LIKES, ...JSON.parse(saved) }
        : SEED_INITIAL_LIKES;
    } catch {
      return SEED_INITIAL_LIKES;
    }
  });

  const [chatRooms, setChatRooms] = useState<ChatRoom[]>(SEED_CHAT_ROOMS);
  const [activeRoomId, setActiveRoomId] = useState<string>(SEED_CHAT_ROOMS[0].id);
  const [messagesByRoom, setMessagesByRoom] =
    useState<Record<string, ChatMessage[]>>(SEED_CHAT_MESSAGES);

  const [notifications, setNotifications] =
    useState<AppNotification[]>(SEED_NOTIFICATIONS);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [pushBanner, setPushBanner] = useState<{
    title: string;
    body: string;
  } | null>(null);
  const [liveTickerText, setLiveTickerText] = useState(
    '방금 항공정비과 학우가 종합실습관 앞에서 토크렌치를 직거래했습니다! 🛠️',
  );

  const [pushPermission, setPushPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'unsupported';
    }
    return Notification.permission;
  });

  const realtimeChannelRef = useRef<ReturnType<typeof supabase.channel> | null>(
    null,
  );
  const clientIdRef = useRef<string>(
    `client-${Math.random().toString(36).slice(2, 10)}`,
  );

  const pushNotification = useCallback(
    (notif: Omit<AppNotification, 'id' | 'timeLabel' | 'read'>) => {
      const newItem: AppNotification = {
        ...notif,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timeLabel: '방금 전',
        read: false,
      };
      setNotifications((prev) => [newItem, ...prev]);
      setPushBanner({ title: notif.title, body: notif.body });
      window.setTimeout(() => setPushBanner(null), 3800);

      if (
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted'
      ) {
        try {
          new Notification(notif.title, { body: notif.body });
        } catch {
          // ignore browser Notification error in restricted iframe
        }
      }
    },
    [],
  );

  // Initial Supabase listings fetch
  const fetchListings = useCallback(async () => {
    setIsLoadingListings(true);
    try {
      const { data, error } = await supabase
        .from('listings')
        .select(
          'id, title, price_krw, category, seller_name, campus_zone, urgency_badge, image_url, created_at',
        )
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data) && data.length > 0) {
        const dbIds = new Set(data.map((row) => row.id));
        const merged = [
          ...(data as Listing[]),
          ...SEED_LISTINGS.filter((seed) => !dbIds.has(seed.id)),
        ];
        setListings(merged);
      } else {
        setListings(SEED_LISTINGS);
      }
    } catch {
      setListings(SEED_LISTINGS);
    } finally {
      setIsLoadingListings(false);
    }
  }, []);

  useEffect(() => {
    void fetchListings();
  }, [fetchListings]);

  // Supabase Realtime subscriptions (Postgres Changes + Broadcast for likes/chat/push)
  useEffect(() => {
    const dbChannel = supabase
      .channel('listings-db-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'listings' },
        (payload) => {
          const inserted = payload.new as Listing;
          if (!inserted?.id) return;
          setListings((prev) => {
            if (prev.some((item) => item.id === inserted.id)) return prev;
            return [inserted, ...prev];
          });
          setLiveTickerText(
            `방금 ${inserted.seller_name} 학우가 ${getShortZoneLabel(inserted.campus_zone)}에 '${inserted.title}'을(를) 올렸습니다!`,
          );
          pushNotification({
            title: '실시간 새 실습 물품 등록',
            body: `${inserted.seller_name} · ${inserted.title}`,
            type: 'listing',
            listingId: inserted.id,
          });
        },
      )
      .subscribe();

    const liveChannel = supabase
      .channel('inhatc-campus-live')
      .on('broadcast', { event: 'new_listing' }, ({ payload }) => {
        if (!payload || payload.senderClientId === clientIdRef.current) return;
        const item = payload.listing as Listing;
        setListings((prev) =>
          prev.some((x) => x.id === item.id) ? prev : [item, ...prev],
        );
        pushNotification({
          title: '실시간 새 물품 등록',
          body: `${item.seller_name} · ${item.title}`,
          type: 'listing',
          listingId: item.id,
        });
      })
      .on('broadcast', { event: 'listing_like' }, ({ payload }) => {
        if (!payload || payload.senderClientId === clientIdRef.current) return;
        const { listingId, count, title } = payload as {
          listingId: string;
          count: number;
          title: string;
        };
        setLikesMap((prev) => ({
          ...prev,
          [listingId]: {
            count,
            liked: prev[listingId]?.liked ?? false,
          },
        }));
        pushNotification({
          title: '게시글 좋아요 알림',
          body: `'${title}' 물품에 학우가 관심을 표시했어요.`,
          type: 'like',
          listingId,
        });
      })
      .on('broadcast', { event: 'chat_message' }, ({ payload }) => {
        if (!payload || payload.senderClientId === clientIdRef.current) return;
        const { roomId, message } = payload as {
          roomId: string;
          message: ChatMessage;
        };
        setMessagesByRoom((prev) => ({
          ...prev,
          [roomId]: [...(prev[roomId] ?? []), message],
        }));
        pushNotification({
          title: `${message.sender_name}님의 새 메시지`,
          body: message.text,
          type: 'chat',
        });
      })
      .subscribe();

    realtimeChannelRef.current = liveChannel;

    return () => {
      void supabase.removeChannel(dbChannel);
      void supabase.removeChannel(liveChannel);
    };
  }, [pushNotification]);

  const handleCompleteOnboarding = (profile: StudentProfile) => {
    setStudentProfile(profile);
    try {
      localStorage.setItem('inhatc_student_profile', JSON.stringify(profile));
      localStorage.setItem('inhatc_verified', 'true');
    } catch {
      // ignore storage errors
    }
    setScreen('home');
    pushNotification({
      title: '인하공전 재학생 인증 완료',
      body: `${profile.displayLabel}님, 안전한 캠퍼스 장터에 오신 것을 환영합니다!`,
      type: 'meetup',
    });
  };

  const handleToggleLike = (listingId: string) => {
    const targetListing = listings.find((l) => l.id === listingId);
    setLikesMap((prev) => {
      const current = prev[listingId] ?? { count: 0, liked: false };
      const nextLiked = !current.liked;
      const nextCount = Math.max(0, current.count + (nextLiked ? 1 : -1));
      const updated = {
        ...prev,
        [listingId]: { count: nextCount, liked: nextLiked },
      };
      try {
        localStorage.setItem('inhatc_likes_map', JSON.stringify(updated));
      } catch {
        // ignore
      }

      if (nextLiked && targetListing) {
        void realtimeChannelRef.current?.send({
          type: 'broadcast',
          event: 'listing_like',
          payload: {
            senderClientId: clientIdRef.current,
            listingId,
            count: nextCount,
            title: targetListing.title,
          },
        });
      }
      return updated;
    });

    const wasLiked = likesMap[listingId]?.liked ?? false;
    if (!wasLiked && targetListing) {
      pushNotification({
        title: '관심 물품에 추가되었습니다',
        body: `'${targetListing.title}' 찜 목록에 저장되었어요.`,
        type: 'like',
        listingId,
      });
    }
  };

  const handleSubmitListing = async (
    payload: Omit<Listing, 'id' | 'created_at'>,
    meta: ListingMeta,
  ) => {
    setIsSubmittingListing(true);
    const optimisticId = `local-${Date.now()}`;
    const createdAt = new Date().toISOString();

    let savedListing: Listing = {
      ...payload,
      id: optimisticId,
      created_at: createdAt,
    };

    try {
      const { data, error } = await supabase
        .from('listings')
        .insert([
          {
            title: payload.title,
            price_krw: payload.price_krw,
            category: payload.category,
            seller_name: payload.seller_name,
            campus_zone: payload.campus_zone,
            urgency_badge: payload.urgency_badge,
            image_url: payload.image_url,
            created_at: createdAt,
          },
        ])
        .select(
          'id, title, price_krw, category, seller_name, campus_zone, urgency_badge, image_url, created_at',
        )
        .single();

      if (!error && data) {
        savedListing = data as Listing;
      }
    } catch {
      // keep optimistic listing when DB table is unavailable
    } finally {
      setIsSubmittingListing(false);
    }

    setCustomMeta((prev) => ({ ...prev, [savedListing.id]: meta }));
    setListings((prev) =>
      prev.some((item) => item.id === savedListing.id)
        ? prev
        : [savedListing, ...prev],
    );
    setLikesMap((prev) => ({
      ...prev,
      [savedListing.id]: { count: 0, liked: false },
    }));

    setLiveTickerText(
      `방금 ${savedListing.seller_name} 학우가 ${getShortZoneLabel(savedListing.campus_zone)}에 '${savedListing.title}'을(를) 등록했습니다!`,
    );

    void realtimeChannelRef.current?.send({
      type: 'broadcast',
      event: 'new_listing',
      payload: {
        senderClientId: clientIdRef.current,
        listing: savedListing,
      },
    });

    pushNotification({
      title: `${meta.courseTag || savedListing.category} 수강 학우 알림 발송`,
      body: `'${savedListing.title}' 물품이 홈 피드에 실시간 등록되었습니다.`,
      type: 'listing',
      listingId: savedListing.id,
    });

    setSelectedCategory('전체');
    setSearchQuery('');
    setScreen('home');
  };

  const handleOpenDetail = (listing: Listing) => {
    setSelectedListing(listing);
    setScreen('detail');
  };

  const handleReserveChat = (listing: Listing, selectedZone: string) => {
    const existingRoom = chatRooms.find((r) => r.listingId === listing.id);
    if (existingRoom) {
      setChatRooms((prev) =>
        prev.map((r) =>
          r.id === existingRoom.id ? { ...r, selectedZone } : r,
        ),
      );
      setActiveRoomId(existingRoom.id);
      setScreen('chat');
      return;
    }

    const newRoomId = `room-${listing.id}`;
    const shortZone = getShortZoneLabel(selectedZone).includes('도서관')
      ? '도서관 1층 로비'
      : selectedZone;

    const newRoom: ChatRoom = {
      id: newRoomId,
      listingId: listing.id,
      listingTitle: listing.title,
      listingPrice: listing.price_krw,
      listingImage: listing.image_url,
      partnerName: listing.seller_name,
      partnerTemp:
        customMeta[listing.id]?.mannerTemp ??
        SEED_META_BY_ID[listing.id]?.mannerTemp ??
        98.6,
      status: '예약진행중',
      selectedZone,
      sellerFreeSlot: '화요일 3~4교시 공강',
      buyerFreeSlot: '화요일 3교시 공강',
      matchedSlot: '화요일 12:15 ~ 12:50 사이에 35분 공강이 일치합니다!',
      proposedMeeting: `화 12:20 ${shortZone}에서 만나요`,
    };

    const initialMsgs: ChatMessage[] = [
      {
        id: `msg-init-${Date.now()}`,
        room_id: newRoomId,
        sender_role: 'buyer',
        sender_name: studentProfile.displayLabel,
        text: `안녕하세요! '${listing.title}' ${selectedZone}에서 직거래 예약 요청드려요.`,
        timestamp: new Date().toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
        type: 'text',
      },
    ];

    setChatRooms((prev) => [newRoom, ...prev]);
    setMessagesByRoom((prev) => ({ ...prev, [newRoomId]: initialMsgs }));
    setActiveRoomId(newRoomId);
    setScreen('chat');
  };

  const handleSendChatMessage = (roomId: string, text: string) => {
    const msg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      room_id: roomId,
      sender_role: 'buyer',
      sender_name: studentProfile.displayLabel,
      text,
      timestamp: new Date().toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
      type: 'text',
    };

    setMessagesByRoom((prev) => ({
      ...prev,
      [roomId]: [...(prev[roomId] ?? []), msg],
    }));

    void realtimeChannelRef.current?.send({
      type: 'broadcast',
      event: 'chat_message',
      payload: {
        senderClientId: clientIdRef.current,
        roomId,
        message: msg,
      },
    });
  };

  const handleConfirmAppointment = (
    roomId: string,
    dayTime: string,
    zone: string,
  ) => {
    const confirmMsg: ChatMessage = {
      id: `msg-confirm-${Date.now()}`,
      room_id: roomId,
      sender_role: 'system',
      sender_name: '안심직거래 알림',
      text: `직거래 약속이 확정되었습니다: ${dayTime} (${zone})`,
      timestamp: new Date().toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
      type: 'appointment_confirmed',
      appointment: { dayTime, zone },
    };

    setChatRooms((prev) =>
      prev.map((room) =>
        room.id === roomId
          ? {
              ...room,
              status: '예약확정',
              appointmentConfirmed: { dayTime, zone },
            }
          : room,
      ),
    );
    setMessagesByRoom((prev) => ({
      ...prev,
      [roomId]: [...(prev[roomId] ?? []), confirmMsg],
    }));

    pushNotification({
      title: `직거래 약속 확정 (${dayTime})`,
      body: `${zone} 거래 10분 전에 푸시 알림을 보내드립니다.`,
      type: 'meetup',
    });
  };

  const handleCompleteSafePay = (roomId: string) => {
    const payMsg: ChatMessage = {
      id: `msg-pay-${Date.now()}`,
      room_id: roomId,
      sender_role: 'system',
      sender_name: '인하 안전페이',
      text: '인하 안전페이 에스크로 결제가 예치되었습니다. 직거래 현장 확인 후 구매확정을 눌러주세요.',
      timestamp: new Date().toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
      type: 'safe_pay',
    };
    setMessagesByRoom((prev) => ({
      ...prev,
      [roomId]: [...(prev[roomId] ?? []), payMsg],
    }));
    pushNotification({
      title: '인하 안전페이 에스크로 예치 완료',
      body: '실습 장비 수령 확인 후 판매자에게 대금이 정산됩니다.',
      type: 'meetup',
    });
  };

  const handleEnablePush = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setPushPermission('unsupported');
      return;
    }
    const perm = await Notification.requestPermission();
    setPushPermission(perm);
    if (perm === 'granted') {
      pushNotification({
        title: '인하공전 마켓 푸시 알림 활성화',
        body: '공강 직거래 10분 전 알림과 실시간 채팅 알림을 받을 수 있습니다.',
        type: 'meetup',
      });
    }
  };

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const showBottomNav =
    screen === 'home' || screen === 'departments' || screen === 'profile';

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#111827]">
      {/* Real-Time In-App Push Toast */}
      {pushBanner && (
        <div
          onClick={() => setNotificationsOpen(true)}
          className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-slate-900/95 backdrop-blur-md text-white rounded-2xl px-4 py-3 shadow-2xl flex items-start gap-3 cursor-pointer border border-white/10"
        >
          <div className="w-8 h-8 rounded-xl bg-[#FF5A36] flex items-center justify-center shrink-0 mt-0.5">
            <BellRing className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-extrabold truncate">{pushBanner.title}</p>
            <p className="text-[11px] text-slate-300 truncate mt-0.5">
              {pushBanner.body}
            </p>
          </div>
        </div>
      )}

      {screen === 'onboarding' && (
        <OnboardingScreen onComplete={handleCompleteOnboarding} />
      )}

      {screen === 'home' && (
        <HomeMarketplaceScreen
          listings={listings}
          isLoading={isLoadingListings}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          selectedZoneFilter={selectedZoneFilter}
          likesMap={likesMap}
          unreadNotifications={unreadNotifications}
          liveTickerText={liveTickerText}
          onSelectCategory={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onZoneFilterChange={setSelectedZoneFilter}
          onToggleLike={handleToggleLike}
          onOpenDetail={handleOpenDetail}
          onOpenNotifications={() => setNotificationsOpen(true)}
        />
      )}

      {screen === 'departments' && (
        <DepartmentExplorerScreen
          listings={listings}
          onOpenDetail={handleOpenDetail}
          onJumpToCategory={(cat) => {
            setSelectedCategory(cat);
            setScreen('home');
          }}
        />
      )}

      {screen === 'detail' && selectedListing && (
        <ListingDetailScreen
          listing={selectedListing}
          meta={customMeta[selectedListing.id] ?? SEED_META_BY_ID[selectedListing.id]}
          likeState={likesMap[selectedListing.id] ?? { count: 0, liked: false }}
          onBack={() => setScreen('home')}
          onToggleLike={handleToggleLike}
          onReserveChat={handleReserveChat}
        />
      )}

      {screen === 'register' && (
        <RegisterListingScreen
          studentProfile={studentProfile}
          isSubmitting={isSubmittingListing}
          onClose={() => setScreen('home')}
          onSubmitListing={handleSubmitListing}
        />
      )}

      {screen === 'chat' && (
        <ChatScreen
          rooms={chatRooms}
          activeRoomId={activeRoomId}
          messagesByRoom={messagesByRoom}
          onSelectRoom={setActiveRoomId}
          onBack={() => setScreen('home')}
          onSendMessage={handleSendChatMessage}
          onConfirmAppointment={handleConfirmAppointment}
          onCompleteSafePay={handleCompleteSafePay}
        />
      )}

      {screen === 'profile' && (
        <MyInhaScreen
          profile={studentProfile}
          listings={listings}
          likesMap={likesMap}
          onOpenRegister={() => setScreen('register')}
          onOpenDetail={handleOpenDetail}
          onResetOnboarding={() => {
            localStorage.removeItem('inhatc_verified');
            setScreen('onboarding');
          }}
        />
      )}

      {showBottomNav && (
        <BottomNav
          activeScreen={screen}
          unreadNotifications={unreadNotifications}
          unreadChatCount={chatRooms.length}
          onNavigate={setScreen}
        />
      )}

      <NotificationsSheet
        isOpen={notificationsOpen}
        notifications={notifications}
        pushPermission={pushPermission}
        onClose={() => setNotificationsOpen(false)}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
        onSelectNotification={(notif) => {
          setNotifications((prev) =>
            prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n)),
          );
          setNotificationsOpen(false);
          if (notif.type === 'chat') {
            setScreen('chat');
            return;
          }
          if (notif.listingId) {
            const target = listings.find((l) => l.id === notif.listingId);
            if (target) {
              handleOpenDetail(target);
            }
          }
        }}
        onEnablePush={handleEnablePush}
      />
    </div>
  );
}
