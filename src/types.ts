export type ScreenId =
  | 'onboarding'
  | 'home'
  | 'departments'
  | 'detail'
  | 'register'
  | 'chat'
  | 'profile';

export type ListingCategory =
  | '전체'
  | '실습 기자재·공구'
  | '전자·회로 키트'
  | '항공·기계 유니폼';

export interface Listing {
  id: string;
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string | null;
  image_url: string;
  created_at: string;
}

export interface ListingMeta {
  description: string;
  condition: string;
  courseTag: string;
  mannerTemp: number;
  tradeCount: number;
  viewersCount: number;
  hasTestVideo: boolean;
  extraImages?: string[];
}

export interface CampusZoneInfo {
  id: number;
  shortLabel: string;
  fullName: string;
  cctvNote: string;
  mapX: number;
  mapY: number;
}

export interface ChatMessage {
  id: string;
  room_id: string;
  sender_role: 'buyer' | 'seller' | 'system';
  sender_name: string;
  text: string;
  timestamp: string;
  type?: 'text' | 'appointment_confirmed' | 'safe_pay';
  appointment?: {
    dayTime: string;
    zone: string;
  };
}

export interface ChatRoom {
  id: string;
  listingId: string;
  listingTitle: string;
  listingPrice: number;
  listingImage: string;
  partnerName: string;
  partnerTemp: number;
  status: '예약진행중' | '예약확정' | '거래완료';
  selectedZone: string;
  sellerFreeSlot: string;
  buyerFreeSlot: string;
  matchedSlot: string;
  proposedMeeting: string;
  appointmentConfirmed?: {
    dayTime: string;
    zone: string;
  };
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  timeLabel: string;
  read: boolean;
  type: 'like' | 'chat' | 'listing' | 'meetup';
  listingId?: string;
}

export interface StudentProfile {
  email: string;
  studentId: string;
  department: string;
  admissionYear: string;
  name: string;
  displayLabel: string;
  verifiedSemester: string;
  mannerTemp: number;
  verifiedAt: string;
}
