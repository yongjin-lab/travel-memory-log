import type { PersistedState } from "./types";

export const STORAGE_KEY = "travel-memory-log:v1";

export const SAMPLE_STATE: PersistedState = {
  trip: {
    name: "제주도 봄 여행",
    startDate: "2026-05-01",
    endDate: "2026-05-04",
  },
  entries: [
    {
      id: "sample-1",
      placeName: "제주국제공항",
      visitedAt: "2026-05-01T10:20:00",
      category: "transit",
      amount: 128000,
      photoUrl:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
      memo: "김포에서 아침 비행. 렌터카 픽업 후 제주시로 이동.",
      lat: 33.507,
      lng: 126.493,
    },
    {
      id: "sample-2",
      placeName: "돈사돈 본점",
      visitedAt: "2026-05-01T13:10:00",
      category: "restaurant",
      amount: 54000,
      photoUrl:
        "https://images.unsplash.com/photo-1544025162-d76690232b2a?auto=format&fit=crop&w=1200&q=80",
      memo: "첫 끼는 흑돼지. 근고기 구이 + 된장찌개 세트로 든든하게.",
      lat: 33.4789,
      lng: 126.4682,
    },
    {
      id: "sample-3",
      placeName: "성산일출봉",
      visitedAt: "2026-05-02T06:40:00",
      category: "attraction",
      amount: 5000,
      photoUrl:
        "https://images.unsplash.com/photo-1596422846543-75c6fd206c91?auto=format&fit=crop&w=1200&q=80",
      memo: "일출은 구름에 가렸지만 분화구 능선 산책이 좋았다.",
      lat: 33.4581,
      lng: 126.9425,
    },
    {
      id: "sample-4",
      placeName: "우도 해안도로",
      visitedAt: "2026-05-02T11:30:00",
      category: "attraction",
      amount: 18000,
      photoUrl:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      memo: "배 타고 건너 땅콩아이스크림. 자전거로 한 바퀴.",
      lat: 33.5066,
      lng: 126.954,
    },
    {
      id: "sample-5",
      placeName: "오설록 티 뮤지엄",
      visitedAt: "2026-05-03T14:00:00",
      category: "shopping",
      amount: 42000,
      photoUrl:
        "https://images.unsplash.com/photo-1556679343-c7306c197480?auto=format&fit=crop&w=1200&q=80",
      memo: "녹차 롤케이크와 말차 세트. 기념품으로 티백 몇 개.",
      lat: 33.3059,
      lng: 126.2895,
    },
    {
      id: "sample-6",
      placeName: "호텔 난타 제주",
      visitedAt: "2026-05-03T18:30:00",
      category: "lodging",
      amount: 186000,
      memo: "중문 숙소. 일몰 보고 간단히 씻고 근처에서 저녁.",
      lat: 33.2506,
      lng: 126.415,
    },
    {
      id: "sample-7",
      placeName: "동문재래시장",
      visitedAt: "2026-05-04T11:00:00",
      category: "shopping",
      amount: 37000,
      photoUrl:
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
      memo: "공항 가기 전 한라봉·옥돔 포장. 여행 마무리.",
      lat: 33.5119,
      lng: 126.526,
    },
  ],
};
