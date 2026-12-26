/**
 * 견본 내용. 이름, 연락처, 주소, 행사는 모두 가상이고 사진은 AI 로 만들었다(docs/images.md).
 * DB 를 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:church` 가 이 내용을 DB 로 옮긴다.
 */
import type { AlbumInput, BulletinInput, Church, NewsInput, SermonInput } from "@/lib/church";
import type { ImageAsset } from "@/lib/image";

const asset = (name: string, width: number, height: number): ImageAsset => ({
  url: `/church/${name}.webp`,
  width,
  height,
  thumb: `/church/${name}-s.webp`,
});
const wide = (name: string) => asset(name, 1536, 1024);
const tall = (name: string) => asset(name, 1024, 1536);

const NAME = "한빛언덕교회";
export const church: Church = {
  name: NAME,
  welcome: {
    title: "언덕 위 작은 교회에\n잘 오셨어요",
    image: wide("hill-morning"),
    mobileImage: tall("hill-morning-tall"),
  },
  pastor: { name: "", message: "", image: null },
  services: [
    { name: "주일 1부 예배", group: "주일", days: [0], time: "09:00", place: "본당" },
    { name: "주일 2부 예배", group: "주일", days: [0], time: "11:00", place: "본당", visitArrival: "10:50" },
    { name: "어린이 예배", group: "주일", days: [0], time: "11:00", place: "어린이 예배실" },
    { name: "청년 예배", group: "주일", days: [0], time: "14:00", place: "본당" },
    { name: "새벽기도회", group: "주중", days: [1, 2, 3, 4, 5], time: "05:30", place: "본당" },
    { name: "수요예배", group: "주중", days: [3], time: "19:30", place: "본당" },
    { name: "금요기도회", group: "주중", days: [5], time: "20:00", place: "본당" },
  ],
  worship: {
    image: wide("worship"),
    liveUrl: "",
    order: [
      { name: "예배로 부름", note: "인도자" },
      { name: "찬송", note: "다 함께" },
      { name: "기도", note: "맡은 이" },
      { name: "성경 읽기", note: "맡은 이" },
      { name: "찬양", note: "찬양대" },
      { name: "말씀", note: "목사" },
      { name: "봉헌", note: "다 함께" },
      { name: "축도", note: "목사" },
    ],
  },
  visit: {
    image: wide("greeting"),
    firstDay: [
      { title: "입구", text: "돌계단 위 나무문으로 들어오시면 안내하는 분이 자리를 알려 드립니다." },
      { title: "주차", text: "교회 마당과 옆 공터(주일)에 주차하실 수 있습니다. 만차일 때는 안내하는 분에게 문의해 주세요." },
      { title: "예배 후", text: "식당에서 함께 점심을 먹습니다." },
    ],
    guides: [
      { title: "아이와 함께 예배드릴 수 있나요?", text: "영아부실에서 아이와 함께 화면으로 예배를 보실 수 있습니다. 주일 오전 11시에는 어린이 예배실에서 어린이 예배도 드립니다." },
      { title: "예배는 얼마나 걸리나요?", text: "한 시간 정도 걸립니다." },
      { title: "혼자 가도 괜찮을까요?", text: "네. 원하시면 안내하는 분이 옆자리에 함께 앉아 드립니다." },
      { title: "무엇을 입고 가면 좋을까요?", text: "평소 입으시는 편한 옷으로 오시면 됩니다." },
      { title: "헌금을 꼭 해야 하나요?", text: "처음 오신 날은 헌금 없이 예배만 드리셔도 됩니다." },
      { title: "앞에 나가 인사해야 하나요?", text: "원하시는 분만 인사합니다." },
    ],
  },
  departments: [
    { name: "영아부", ages: "0–3세", time: "주일 오전 11:00", place: "영아부실", text: "부모와 함께 놀고 노래하며 예배드려요.", image: wide("toddlers") },
    { name: "유치부", ages: "4–7세", time: "주일 오전 11:00", place: "유치부실", text: "그림책과 이야기로 성경을 만나요.", image: wide("kindergarten") },
    { name: "어린이부", ages: "초등학생", time: "주일 오전 11:00", place: "어린이 예배실", text: "신나게 찬양하고 손으로 만들며 배워요.", image: wide("children-worship") },
    { name: "청소년부", ages: "중·고등학생", time: "주일 오전 9:30", place: "2층 나눔방", text: "학교 이야기도 신앙 이야기도 편하게 나눠요.", image: wide("teens") },
    { name: "청년부", ages: "20–30대", time: "주일 오후 2:00", place: "본당", text: "예배 뒤에 차 한잔하며 한 주를 나눠요.", image: wide("young-adults") },
  ],
  location: {
    address: "○○시 ○○구 언덕길 00",
    map: asset("map", 1600, 1000),
    mapUrl: "",
    guides: [
      { title: "지하철", text: "언덕역 2번 출구에서 걸어서 7분" },
      { title: "버스", text: "언덕교회 앞 정류장 하차" },
      { title: "주차", text: "교회 마당과 주일에 여는 옆 공터" },
      { title: "계단이 어려우시면", text: "왼쪽 찻길을 따라가면 계단 없이 입구까지 갈 수 있습니다." },
    ],
  },
  offering: {
    bank: "○○은행",
    account: "000-0000-000000",
    holder: NAME,
    note: "보내는 분 이름 뒤에 헌금 종류를 적어 주세요. 예: 홍길동감사\n기부금영수증은 교회 사무실에 요청해 주세요.",
  },
  contact: {
    phone: "000-0000-0000",
    hours: "화–토 오전 9시부터 오후 5시까지",
    email: "hello@example.com",
    registration: "000-00-00000",
  },
};

type Item<T> = T & { id: string };

const PASTOR = "담임목사";
const EVANGELIST = "전도사";
export const sermons: Item<SermonInput>[] = [
  { id: "sermon-1220", preachedOn: "2026-12-20", service: "주일예배", title: "기다림 끝에 켜진 등불", scripture: "이사야 9:2", preacher: PASTOR, image: wide("lantern"), youtubeUrl: "", summary: "어두운 길을 걸어 본 사람은 작은 빛도 크게 봅니다. 오래 기다린 사람들에게 먼저 켜진 등불을 이야기합니다." },
  { id: "sermon-1216", preachedOn: "2026-12-16", service: "수요예배", title: "한 걸음 앞의 빛", scripture: "시편 119:105", preacher: EVANGELIST, image: wide("steps"), youtubeUrl: "", summary: "먼 길을 다 비추지 않아도 됩니다. 오늘 디딜 한 걸음이면 충분합니다." },
  { id: "sermon-1213", preachedOn: "2026-12-13", service: "주일예배", title: "가지는 애쓰지 않아도", scripture: "요한복음 15:1-8", preacher: PASTOR, image: wide("garden"), youtubeUrl: "", summary: "열매는 가지가 힘을 준다고 맺히지 않습니다. 붙어 있는 것과 애쓰는 것이 어떻게 다른지 살펴봅니다." },
  { id: "sermon-1209", preachedOn: "2026-12-09", service: "수요예배", title: "함께 나눈 빵 한 조각", scripture: "누가복음 24:28-35", preacher: EVANGELIST, image: wide("table"), youtubeUrl: "", summary: "낯선 이와 한 식탁에 앉은 저녁, 그제야 눈이 밝아진 두 사람을 만납니다." },
  { id: "sermon-1206", preachedOn: "2026-12-06", service: "주일예배", title: "목마른 사람에게", scripture: "요한복음 4:1-15", preacher: PASTOR, image: wide("sanctuary"), youtubeUrl: "", summary: "한낮의 우물가에서 시작된 대화를 따라갑니다. 내 목마름의 이름을 솔직하게 불러 봅니다." },
  { id: "sermon-1129", preachedOn: "2026-11-29", service: "주일예배", title: "작은 씨앗의 시간", scripture: "마가복음 4:26-32", preacher: PASTOR, image: wide("harvest"), youtubeUrl: "", summary: "자라는 일은 대개 보이지 않는 곳에서 일어납니다. 잠든 사이에도 자라는 씨앗을 함께 읽습니다." },
  { id: "sermon-1122", preachedOn: "2026-11-22", service: "주일예배", title: "쉬어 가는 물가", scripture: "시편 23편", preacher: PASTOR, image: wide("bench"), youtubeUrl: "", summary: "쉬는 것도 따라가는 일의 한 부분입니다. 지친 한 주를 물가에 내려놓습니다." },
  { id: "sermon-1115", preachedOn: "2026-11-15", service: "특별예배", title: "감사는 식탁에서 시작돼요", scripture: "데살로니가전서 5:16-18", preacher: PASTOR, image: wide("thanks"), youtubeUrl: "", summary: "추수감사주일에 온 세대가 함께 드린 예배입니다. 밥 한 그릇 앞의 감사부터 다시 배웁니다." },
  { id: "sermon-1108", preachedOn: "2026-11-08", service: "주일예배", title: "다시 그물을 내리며", scripture: "누가복음 5:1-11", preacher: PASTOR, image: wide("hymnbook"), youtubeUrl: "", summary: "밤새 빈손이었던 아침에 다시 배를 띄운 사람들의 이야기입니다." },
];

const bulletin = (month: number, day: number, title: string): Item<BulletinInput> => {
  const date = `${String(month).padStart(2, "0")}${String(day).padStart(2, "0")}`;
  return {
    id: `bulletin-${date}`,
    title,
    issuedOn: `2026-${date.slice(0, 2)}-${date.slice(2)}`,
    pages: [asset(`bulletin-${date}-1`, 1131, 1600), asset(`bulletin-${date}-2`, 1131, 1600)],
    file: { url: `/church/bulletin-${date}.pdf`, name: `${NAME} 주보 2026-${date.slice(0, 2)}-${date.slice(2)}.pdf` },
  };
};
export const bulletins: Item<BulletinInput>[] = [
  bulletin(12, 20, "대림절 넷째 주일 주보"),
  bulletin(12, 13, "대림절 셋째 주일 주보"),
  bulletin(12, 6, "대림절 둘째 주일 주보"),
  bulletin(11, 29, "대림절 첫째 주일 주보"),
];

export const news: Item<NewsInput>[] = [
  {
    id: "news-christmas", pinned: false, postedOn: "2026-12-20", category: "소식", title: "12월 25일 오전 11시 성탄예배", image: wide("christmas"),
    body: "온 세대가 본당에 모여 함께 예배드려요. 어린이부가 노래를 준비했어요.\n\n- **날짜** 12월 25일 금요일 오전 11시\n- **장소** 본당\n- **점심** 예배 뒤 식당에서 떡국을 함께 먹어요\n\n이날은 금요기도회를 쉽니다.",
  },
  {
    id: "news-reading", pinned: false, postedOn: "2026-12-18", category: "모임", title: "새해 읽기 모임, 1월 9일 시작", image: wide("young-adults"),
    body: "하루 한 장씩 읽고 토요일 아침에 만나 이야기를 나눠요. 책 읽기가 오랜만인 분도 편하게 오세요.\n\n- **첫 모임** 1월 9일 토요일 오전 10시\n- **장소** 2층 나눔방\n- **신청** 주일 예배 뒤 안내 책상",
  },
  {
    id: "news-winter-school", pinned: false, postedOn: "2026-12-14", category: "모집", title: "겨울 성경학교 선생님을 찾아요", image: wide("children-craft"),
    body: "아이들과 만들기를 하고 간식을 나눠 줄 분을 기다려요. 처음이어도 괜찮아요. 미리 모여 함께 준비해요.\n\n- **기간** 1월 22일 금요일부터 24일 주일까지\n- **준비 모임** 1월 16일 토요일 오전 10시",
  },
  {
    id: "news-snow", pinned: false, postedOn: "2026-12-10", category: "모집", title: "눈 오는 날 계단을 함께 쓸어요", image: wide("winter"),
    body: "눈이 온 아침, 예배 30분 전에 오셔서 돌계단을 함께 쓸어 주세요. 빗자루와 장갑은 현관에 있어요.",
  },
  {
    id: "news-kimchi", pinned: false, postedOn: "2026-11-30", category: "소식", title: "김장 나눔을 잘 마쳤어요", image: wide("kimchi"),
    body: "토요일 아침부터 마당에 모여 김치를 담갔어요. 담근 김치는 혼자 지내시는 이웃에게 전해 드렸어요. 손을 보태 주신 모든 분께 고맙습니다.\n\n그날 사진은 사진첩에 있어요.",
  },
  {
    id: "news-choir", pinned: false, postedOn: "2026-11-21", category: "모집", title: "찬양대에서 함께 노래해요", image: wide("choir"),
    body: "악보를 못 읽어도 괜찮아요. 주일 2부 예배를 마치고 한 시간 연습해요. 관심 있는 분은 예배 뒤 찬양대실로 오세요.",
  },
  {
    id: "news-wednesday", pinned: false, postedOn: "2026-11-07", category: "소식", title: "수요예배 시간 변경 안내", image: null,
    body: "수요일 저녁 7시 30분에 본당에서 예배드립니다. 퇴근 후 오시는 분들을 위해 시작 시간을 30분 늦췄습니다.",
  },
];

export const albums: Item<AlbumInput>[] = [
  { id: "album-christmas", title: "성탄을 기다리며", takenOn: "2026-12-13", photos: ["christmas", "tree", "snowman", "winter", "lantern"].map(wide) },
  { id: "album-kimchi", title: "김장 나눔", takenOn: "2026-11-28", photos: ["kimchi", "kitchen", "lunchbox", "delivery"].map(wide) },
  { id: "album-thanks", title: "추수감사주일", takenOn: "2026-11-15", photos: ["table", "thanks", "choir", "harvest", "autumn"].map(wide) },
  { id: "album-sunday", title: "가을 주일 풍경", takenOn: "2026-10-11", photos: ["praise", "coffee", "worship", "reading", "greeting", "hymnbook", "quiet", "sanctuary"].map(wide) },
  { id: "album-summer", title: "여름 성경학교", takenOn: "2026-07-25", photos: ["summer-school", "summer", "watermelon", "children-craft", "kindergarten"].map(wide) },
  { id: "album-spring", title: "봄 언덕 나들이", takenOn: "2026-04-19", photos: ["picnic", "spring", "garden", "swing", "bench", "steps"].map(wide) },
];
