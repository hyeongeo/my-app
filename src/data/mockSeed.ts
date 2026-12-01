import type {
  AppNotification,
  CampusZoneInfo,
  ChatMessage,
  ChatRoom,
  Listing,
  ListingCategory,
  ListingMeta,
} from '../types';

export const CATEGORIES: ListingCategory[] = [
  '전체',
  '실습 기자재·공구',
  '전자·회로 키트',
  '항공·기계 유니폼',
];

export const DEPARTMENTS = [
  '정보통신공학과',
  '항공정비과',
  '전자공학과',
  '기계과',
  '조선해양과',
  '컴퓨터정보과',
  '항공운항과',
];

export const CAMPUS_ZONES: CampusZoneInfo[] = [
  {
    id: 1,
    shortLabel: '중앙도서관 1층 로비 쉼터',
    fullName: '중앙도서관 1층 로비 쉼터',
    cctvNote: 'CCTV 4대 상시 녹화 · 학생 휴게 벤치 앞',
    mapX: 52,
    mapY: 36,
  },
  {
    id: 2,
    shortLabel: '학생회관 라운지',
    fullName: '학생회관 라운지',
    cctvNote: 'CCTV 집중 구역 · 1층 카페테리아 입구',
    mapX: 82,
    mapY: 38,
  },
  {
    id: 3,
    shortLabel: '7호관(종합실습관) 정문',
    fullName: '7호관(종합실습관) 정문',
    cctvNote: 'CCTV 3대 · 실습실 출입구 앞 무인택배함 옆',
    mapX: 20,
    mapY: 38,
  },
  {
    id: 4,
    shortLabel: '본관 앞 잔디광장',
    fullName: '본관 앞 잔디광장',
    cctvNote: 'CCTV 2대 · 정문 안내데스크 시야 확보',
    mapX: 52,
    mapY: 74,
  },
];

export const SAMPLE_PRODUCT_IMAGES = [
  {
    label: '멀티미터 & 브레드보드 키트',
    url: '/src/assets/images/listing_multimeter_kit_1796096220872.jpg',
  },
  {
    label: '학과 공식 돱바 (네이비)',
    url: '/src/assets/images/listing_mech_jacket_1796096220345.jpg',
  },
  {
    label: '오실로스코프 프로브 세트',
    url: '/src/assets/images/listing_oscilloscope_kit_1796096221189.jpg',
  },
  {
    label: '설계 제도 삼각자 & 매트',
    url: '/src/assets/images/listing_drafting_set_1796096222050.jpg',
  },
  {
    label: '마이크로프로세서 센서 키트',
    url: '/src/assets/images/listing_arduino_sensors_1796096222577.jpg',
  },
];

export const SEED_LISTINGS: Listing[] = [
  {
    id: 'seed-1',
    title: '디지털공학실습 풀세트 (작동 확인)',
    price_krw: 28000,
    category: '전자·회로 키트',
    seller_name: '전자공학 22학번',
    campus_zone: '중앙도서관 1층 로비 쉼터',
    urgency_badge: null,
    image_url: '/src/assets/images/listing_multimeter_kit_1796096220872.jpg',
    created_at: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
  },
  {
    id: 'seed-2',
    title: '기계과 공식 돱바 L사이즈 (드라이 완료)',
    price_krw: 45000,
    category: '항공·기계 유니폼',
    seller_name: '기계과 21학번',
    campus_zone: '7호관(종합실습관) 정문',
    urgency_badge: '오늘 직거래 가능',
    image_url: '/src/assets/images/listing_mech_jacket_1796096220345.jpg',
    created_at: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
  },
  {
    id: 'seed-3',
    title: '항공전자실습 오실로스코프 프로브 키트 + 실습교재',
    price_krw: 35000,
    category: '실습 기자재·공구',
    seller_name: '항공정비과 21학번 최*우',
    campus_zone: '중앙도서관 1층 로비 쉼터',
    urgency_badge: null,
    image_url: '/src/assets/images/listing_oscilloscope_kit_1796096221189.jpg',
    created_at: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
  },
  {
    id: 'seed-4',
    title: '선박설계제도용 삼각자 & 커팅매트',
    price_krw: 18000,
    category: '실습 기자재·공구',
    seller_name: '조선해양과 23학번 이*민',
    campus_zone: '중앙도서관 1층 로비 쉼터',
    urgency_badge: '예약진행중',
    image_url: '/src/assets/images/listing_drafting_set_1796096222050.jpg',
    created_at: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
  },
  {
    id: 'seed-5',
    title: '마이크로프로세서응용실습 아두이노 센서 종합 키트',
    price_krw: 24000,
    category: '전자·회로 키트',
    seller_name: '정보통신공학과 22학번 박*준',
    campus_zone: '학생회관 라운지',
    urgency_badge: '오늘 직거래 가능',
    image_url: '/src/assets/images/listing_arduino_sensors_1796096222577.jpg',
    created_at: new Date(Date.now() - 1000 * 60 * 140).toISOString(),
  },
];

export const SEED_META_BY_ID: Record<string, ListingMeta> = {
  'seed-1': {
    description:
      '1학기 디지털공학실습 수업에서 사용한 멀티미터 + 브레드보드 + 점퍼선 풀세트입니다. LED 및 IC 동작 테스트 모두 완료했고 7호관/도서관 직거래 선호합니다.',
    condition: '실습 1학기 사용',
    courseTag: '디지털공학실습',
    mannerTemp: 97.8,
    tradeCount: 19,
    viewersCount: 3,
    hasTestVideo: true,
    extraImages: [
      '/src/assets/images/listing_multimeter_kit_1796096220872.jpg',
      '/src/assets/images/listing_arduino_sensors_1796096222577.jpg',
    ],
  },
  'seed-2': {
    description:
      '기계과 정품 돱바 L사이즈(100~105)입니다. 이번 주 드라이클리닝 완료해서 바로 입으실 수 있습니다. 오늘 3~4교시 공강 직거래 시 2천원 네고 가능해요.',
    condition: '새상품급',
    courseTag: '학과 공식 단체복',
    mannerTemp: 98.2,
    tradeCount: 22,
    viewersCount: 6,
    hasTestVideo: false,
    extraImages: ['/src/assets/images/listing_mech_jacket_1796096220345.jpg'],
  },
  'seed-3': {
    description:
      '지난 학기 A+ 받은 항공전자실습 수업에 사용했습니다.\n부품 누락 전혀 없고 리드선 모두 정상 작동합니다.',
    condition: '실습 1학기 사용',
    courseTag: '항공전자실습',
    mannerTemp: 98.6,
    tradeCount: 34,
    viewersCount: 4,
    hasTestVideo: true,
    extraImages: [
      '/src/assets/images/listing_oscilloscope_kit_1796096221189.jpg',
      '/src/assets/images/listing_multimeter_kit_1796096220872.jpg',
      '/src/assets/images/listing_arduino_sensors_1796096222577.jpg',
      '/src/assets/images/listing_drafting_set_1796096222050.jpg',
    ],
  },
  'seed-4': {
    description:
      '선박설계제도 필수 준비물 일괄 정리합니다. 알루미늄 스케일자, 아크릴 삼각자 2종, 컴퍼스, A3 커팅매트 모두 깨끗합니다.',
    condition: '실습 1학기 사용',
    courseTag: '선박설계제도',
    mannerTemp: 99.1,
    tradeCount: 28,
    viewersCount: 2,
    hasTestVideo: false,
    extraImages: ['/src/assets/images/listing_drafting_set_1796096222050.jpg'],
  },
  'seed-5': {
    description:
      '정보통신공학과 마이크로프로세서응용실습 키트입니다. 초음파 센서, LCD 모듈, 저항 팩 전부 칸별로 정리되어 있어 바로 실습 투입 가능합니다.',
    condition: '새상품급',
    courseTag: '마이크로프로세서응용실습',
    mannerTemp: 97.5,
    tradeCount: 15,
    viewersCount: 5,
    hasTestVideo: true,
    extraImages: ['/src/assets/images/listing_arduino_sensors_1796096222577.jpg'],
  },
};

export const SEED_INITIAL_LIKES: Record<string, { count: number; liked: boolean }> = {
  'seed-1': { count: 8, liked: false },
  'seed-2': { count: 15, liked: true },
  'seed-3': { count: 14, liked: false },
  'seed-4': { count: 6, liked: false },
  'seed-5': { count: 11, liked: false },
};

export const SEED_CHAT_ROOMS: ChatRoom[] = [
  {
    id: 'room-seed-4',
    listingId: 'seed-4',
    listingTitle: '선박설계제도용 삼각자 & 커팅매트',
    listingPrice: 18000,
    listingImage: '/src/assets/images/listing_drafting_set_1796096222050.jpg',
    partnerName: '조선해양과 23학번 이*민',
    partnerTemp: 99.1,
    status: '예약진행중',
    selectedZone: '중앙도서관 1층 로비 쉼터',
    sellerFreeSlot: '화요일 3~4교시 공강',
    buyerFreeSlot: '화요일 3교시 공강',
    matchedSlot: '화요일 12:15 ~ 12:50 사이에 35분 공강이 일치합니다!',
    proposedMeeting: '화 12:20 도서관 1층 로비에서 만나요',
    appointmentConfirmed: {
      dayTime: '화요일 12:20',
      zone: '중앙도서관 1층 로비',
    },
  },
];

export const SEED_CHAT_MESSAGES: Record<string, ChatMessage[]> = {
  'room-seed-4': [
    {
      id: 'msg-1',
      room_id: 'room-seed-4',
      sender_role: 'seller',
      sender_name: '조선해양과 23학번 이*민',
      text: '안녕하세요 선배님! 혹시 오늘 4교시 끝나고 바로 직거래 가능할까요?',
      timestamp: '11:42',
      type: 'text',
    },
    {
      id: 'msg-2',
      room_id: 'room-seed-4',
      sender_role: 'buyer',
      sender_name: '컴퓨터정보과 22학번 김*하',
      text: '네 학우님! 공강 매칭된 대로 12시 20분에 도서관 로비 벤치에서 뵙겠습니다.',
      timestamp: '11:44',
      type: 'text',
    },
    {
      id: 'msg-3',
      room_id: 'room-seed-4',
      sender_role: 'system',
      sender_name: '안심직거래 알림',
      text: '직거래 약속이 확정되었습니다: 화요일 12:20 (중앙도서관 1층 로비)',
      timestamp: '11:44',
      type: 'appointment_confirmed',
      appointment: {
        dayTime: '화요일 12:20',
        zone: '중앙도서관 1층 로비',
      },
    },
  ],
};

export const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: '공강 직거래 10분 전 알림 예약됨',
    body: '화요일 12:20 중앙도서관 1층 로비에서 조선해양과 23학번 이*민님과의 거래가 예정되어 있습니다.',
    timeLabel: '방금 전',
    read: false,
    type: 'meetup',
    listingId: 'seed-4',
  },
  {
    id: 'notif-2',
    title: '관심 학과 새 실습 물품 등록',
    body: '정보통신공학과 마이크로프로세서응용실습 키트가 학생회관 라운지에 올라왔어요.',
    timeLabel: '14분 전',
    read: false,
    type: 'listing',
    listingId: 'seed-5',
  },
];

export function formatPriceKRW(price: number): string {
  if (price === 0) return '무료 나눔';
  return `₩${price.toLocaleString('ko-KR')}`;
}

export function formatRelativeTime(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const diffMin = Math.max(0, Math.floor(diffMs / 60000));
  if (diffMin < 5) return '방금 전';
  if (diffMin < 60) return `${diffMin}분 전`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}시간 전`;
  return `${Math.floor(diffHr / 24)}일 전`;
}

export function getShortZoneLabel(zone: string): string {
  if (zone.includes('도서관')) return '도서관 앞';
  if (zone.includes('7호관')) return '7호관 앞';
  if (zone.includes('학생회관')) return '학생회관';
  if (zone.includes('본관')) return '본관 광장';
  return zone;
}
