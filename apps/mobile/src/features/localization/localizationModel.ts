import { webCopy } from './webCopy';

export const languageOptions = [
  { code: 'en', label: 'EN', short: 'EN', locale: 'en-US' },
  { code: 'ko', label: '한국어', short: 'KR', locale: 'ko-KR' },
  { code: 'uz', label: 'O‘Z', short: 'UZ', locale: 'uz-UZ' },
] as const;

export type MobileLanguage = typeof languageOptions[number]['code'];

// [English, Korean, Uzbek]
const messages = {
  ...webCopy,
  'search.all': ['Search doctors, treatments, services...', '의사, 치료, 서비스 검색...', 'Shifokor, muolaja, xizmat qidirish...'],
  'common.previous': ['Previous', '이전', 'Oldingi'],
  'common.next': ['Next', '다음', 'Keyingi'],
  'common.pause': ['Pause slideshow', '슬라이드 일시 정지', 'Slayderni pauza qilish'],
  'common.play': ['Play slideshow', '슬라이드 재생', 'Slayderni davom ettirish'],
  'common.close': ['Close', '닫기', 'Yopish'],
  'common.top': ['Back to top', '맨 위로', 'Yuqoriga'],
  'article.read': ['Read article', '기사 읽기', 'Maqolani o‘qish'],
  'nav.myPage': ['My page', '마이페이지', 'Shaxsiy kabinet'],
  'doctors.views': ['Views', '조회', 'Ko‘rishlar'],
  'doctors.likes': ['Likes', '좋아요', 'Yoqtirishlar'],
  'discussion.open': ['Read and comment on the website', '웹사이트에서 댓글 보기', 'Izohlarni saytda ko‘rish'],
  'filter.more': ['More filters', '상세 검색', 'Qo‘shimcha filtrlar'],
  'filter.priceHelp': ['Filter by the original service price.', '기본 가격으로 검색합니다.', 'Filtr xizmatning asosiy narxi bo‘yicha ishlaydi.'],
  'filter.min': ['Minimum', '최소', 'Eng kam'],
  'filter.max': ['Maximum', '최대', 'Eng ko‘p'],
  'filter.badRange': [
    'Enter prices from 0 to 1,000,000,000, with the maximum at least the minimum.',
    '가격은 0~1,000,000,000 범위로 입력하고, 최대 가격은 최소 가격 이상으로 설정해 주세요.',
    'Narxlar 0–1,000,000,000 oralig‘ida bo‘lsin; eng ko‘p narx eng kamidan past bo‘lmasin.',
  ],
  'filter.apply': ['Find services', '서비스 검색', 'Xizmatlarni topish'],
  'filter.reset': ['Clear filters', '필터 초기화', 'Filtrlarni tozalash'],
  'sort.recommended': ['Recommended', '추천순', 'Tavsiya etilgan'],
  'sort.newest': ['Recently added', '최신순', 'Yangi qo‘shilgan'],
  'sort.low': ['Base price: low to high', '기본 가격 낮은순', 'Narx: arzondan qimmatga'],
  'sort.high': ['Base price: high to low', '기본 가격 높은순', 'Narx: qimmatdan arzonga'],
  'sort.popular': ['Most viewed', '조회 많은순', 'Eng ko‘p ko‘rilgan'],
  'auth.title': ['Sign in', '로그인', 'Kirish'],
  'auth.patientOnly': ['For patient accounts.', '환자 계정 전용입니다.', 'Faqat bemor akkauntlari uchun.'],
  'auth.nick': ['Username', '아이디', 'Foydalanuvchi nomi'],
  'auth.password': ['Password', '비밀번호', 'Parol'],
  'auth.signIn': ['Sign in', '로그인', 'Kirish'],
  'auth.signOut': ['Sign out', '로그아웃', 'Chiqish'],
  'auth.join': ['Create an account on the website', '웹사이트에서 가입하기', 'Saytda ro‘yxatdan o‘tish'],
  'auth.website': ['Open my page on the website', '웹사이트 마이페이지 열기', 'Saytdagi kabinetni ochish'],
  'auth.rejected': ['The username or password was not accepted.', '아이디 또는 비밀번호를 확인해 주세요.', 'Foydalanuvchi nomi yoki parol qabul qilinmadi.'],
  'auth.throttled': ['Too many attempts. Try again in 15 minutes.', '시도 횟수가 많습니다. 15분 후 다시 시도해 주세요.', 'Urinishlar ko‘payib ketdi. 15 daqiqadan keyin qayta urinib ko‘ring.'],
  'auth.disabled': ['Sign-in in the app is not open yet. Use the website.', '앱 로그인은 아직 준비 중입니다. 웹사이트를 이용해 주세요.', 'Ilovada kirish hali yoqilmagan. Saytdan foydalaning.'],
  'chat.live': ['Live chat', '실시간 채팅', 'Jonli chat'],
  'stats.clinicTime': ['Clinic time', '병원 시간', 'Klinika vaqti'],
  'offers.title': ['Discounted services', '할인 서비스', 'Chegirmali xizmatlar'],
  'offers.intro': ['Explore care at a reduced price, with the original price clearly shown.', '기본 가격과 할인율을 확인하고 진료를 선택하세요.', 'Asosiy narxi va chegirmasi aniq ko‘rsatilgan xizmatlarni ko‘rib chiqing.'],
  'offers.all': ['View all discounted services', '모든 할인 서비스 보기', 'Barcha chegirmali xizmatlar'],
  'offers.off': ['off', '할인', 'chegirma'],
  'offers.view': ['View service', '서비스 보기', 'Xizmatni ko‘rish'],
  'language.label': ['Choose language', '언어 선택', 'Tilni tanlang'],
  'tabs.home': ['Home', '홈', 'Bosh sahifa'],
  'tabs.services': ['Services', '진료 서비스', 'Xizmatlar'],
  'tabs.doctors': ['Doctors', '의료진', 'Shifokorlar'],
  'tabs.articles': ['Articles', '건강 정보', 'Maqolalar'],
  'home.seeAll': ['See all', '전체 보기', 'Hammasi'],
  'services.listLabel': ['Hospital services', '병원 진료 서비스', 'Shifoxona xizmatlari'],
  'services.price': ['List price', '정가', 'Narxi'],
  'services.discount': ['Discount', '할인', 'Chegirma'],
  'services.duration': ['Duration', '소요 시간', 'Davomiyligi'],
  'services.book': ['Book on mnhospital.uz', 'mnhospital.uz에서 예약', 'mnhospital.uz saytida band qilish'],
  'services.bookHint': ['Opens the website in your browser', '브라우저에서 웹사이트를 엽니다', 'Saytni brauzerda ochadi'],
  'doctors.listLabel': ['Hospital doctors', '병원 의료진', 'Shifoxona shifokorlari'],
  'doctors.experience': ['Years of experience', '경력(년)', 'Tajriba (yil)'],
  'doctors.address': ['Address', '주소', 'Manzil'],
  'articles.listLabel': ['Health articles', '건강 정보 목록', 'Sog‘liq haqidagi maqolalar'],
  'detail.service': ['Service', '진료 서비스', 'Xizmat'],
  'detail.doctor': ['Doctor', '의료진', 'Shifokor'],
  'detail.article': ['Article', '건강 정보', 'Maqola'],
  'home.view': ['View', '보기', 'Ko‘rish'],
  'search.services': ['Search services', '진료 서비스 검색', 'Xizmat qidirish'],
  'search.doctors': ['Search doctors', '의료진 검색', 'Shifokor qidirish'],
  'search.articles': ['Search articles', '건강 정보 검색', 'Maqola qidirish'],
  'search.clear': ['Clear search', '검색어 지우기', 'Qidiruvni tozalash'],
  'filter.all': ['All', '전체', 'Hammasi'],
  'filter.discounted': ['Discounted only', '할인 항목만', 'Faqat chegirmalilar'],
  'detail.overview': ['Overview', '개요', 'Umumiy'],
  'detail.related': ['Related services', '관련 서비스', 'O‘xshash xizmatlar'],
  'doctors.services': ['Services by this doctor', '이 의료진의 진료', 'Shifokor xizmatlari'],
  'theme.toggle': ['Switch light or dark mode', '라이트/다크 모드 전환', 'Yorug‘ yoki tungi rejimga o‘tish'],
  'common.back': ['Back', '뒤로', 'Orqaga'],
  'common.minutes': ['min', '분', 'daqiqa'],
  'common.empty': ['Nothing is available right now.', '현재 표시할 항목이 없습니다.', 'Hozircha ma’lumot yo‘q.'],
  'common.loading': ['Loading', '불러오는 중', 'Yuklanmoqda'],
  'common.retry': ['Retry', '다시 시도', 'Qayta urinish'],
  'common.loadMore': ['Load more', '더 보기', 'Yana ko‘rsatish'],
  'common.unavailable': [
    'This information is unavailable. Please try again.',
    '정보를 불러올 수 없습니다. 다시 시도해 주세요.',
    'Ma’lumot hozir mavjud emas. Qayta urinib ko‘ring.',
  ],
  'common.configurationError': [
    'Set EXPO_PUBLIC_API_URL to an HTTPS GraphQL endpoint without credentials.',
    '자격 증명 없이 HTTPS GraphQL 엔드포인트로 EXPO_PUBLIC_API_URL을 설정하세요.',
    'EXPO_PUBLIC_API_URL ni login-parolsiz HTTPS GraphQL manziliga sozlang.',
  ],
} as const;

// Server enum values: service types, doctor specialties and article categories.
const enumLabels: Record<string, readonly [string, string, string]> = {
  CONSULTATION: ['Consultation', '상담', 'Konsultatsiya'],
  DIAGNOSTIC: ['Diagnostics', '진단', 'Diagnostika'],
  PROCEDURE: ['Procedure', '시술', 'Muolaja'],
  THERAPY: ['Therapy', '치료', 'Terapiya'],
  LABORATORY: ['Laboratory', '검사실', 'Laboratoriya'],
  DENTISTRY: ['Dentistry', '치과', 'Stomatologiya'],
  PEDIATRICS: ['Pediatrics', '소아청소년과', 'Pediatriya'],
  NEUROLOGY: ['Neurology', '신경과', 'Nevrologiya'],
  CARDIOLOGY: ['Cardiology', '심장내과', 'Kardiologiya'],
  DERMATOLOGY: ['Dermatology', '피부과', 'Dermatologiya'],
  OPHTHAL: ['Ophthalmology', '안과', 'Oftalmologiya'],
  UROLOGY: ['Urology', '비뇨의학과', 'Urologiya'],
  NEUROSURGERY: ['Neurosurgery', '신경외과', 'Neyroxirurgiya'],
  PLASTIC_SURGERY: ['Plastic surgery', '성형외과', 'Plastik jarrohlik'],
  OBSTETRICS_GYNECOLOGY: ['Obstetrics and gynecology', '산부인과', 'Akusherlik va ginekologiya'],
  FAMILY_MEDICINE: ['Family medicine', '가정의학과', 'Oilaviy tibbiyot'],
  GENERAL_PRACTITIONER: ['General practitioner', '일반의', 'Umumiy amaliyot shifokori'],
  CARDIOLOGIST: ['Cardiologist', '심장 전문의', 'Kardiolog'],
  DERMATOLOGIST: ['Dermatologist', '피부과 전문의', 'Dermatolog'],
  NEUROLOGIST: ['Neurologist', '신경과 전문의', 'Nevrolog'],
  PEDIATRICIAN: ['Pediatrician', '소아과 전문의', 'Pediatr'],
  SURGEON: ['Surgeon', '외과 전문의', 'Jarroh'],
  DENTIST: ['Dentist', '치과 의사', 'Stomatolog'],
  UROLOGIST: ['Urologist', '비뇨의학과 전문의', 'Urolog'],
  OPHTHALMOLOGIST: ['Ophthalmologist', '안과 전문의', 'Oftalmolog'],
  NEUROSURGEON: ['Neurosurgeon', '신경외과 전문의', 'Neyroxirurg'],
  PLASTIC_SURGEON: ['Plastic surgeon', '성형외과 전문의', 'Plastik jarroh'],
  OBSTETRICIAN_GYNECOLOGIST: ['Obstetrician-gynecologist', '산부인과 전문의', 'Akusher-ginekolog'],
  FAMILY_PHYSICIAN: ['Family physician', '가정의학 전문의', 'Oilaviy shifokor'],
  HEALTH: ['Health', '건강', 'Salomatlik'],
  NEWS: ['News', '소식', 'Yangiliklar'],
  TIPS: ['Tips', '생활 팁', 'Maslahatlar'],
  RESEARCH: ['Research', '연구', 'Tadqiqot'],
  ANNOUNCEMENT: ['Announcement', '공지', 'E’lon'],
};

export type MobileCopyKey = keyof typeof messages;
export const copyKeys = Object.keys(messages) as MobileCopyKey[];

const column = (language: MobileLanguage) => languageOptions.findIndex(({ code }) => code === language);

export function translate(language: MobileLanguage, key: MobileCopyKey): string {
  return messages[key][column(language)];
}

export function enumLabel(language: MobileLanguage, value: string | null): string | null {
  if (!value) return null;
  return enumLabels[value]?.[column(language)] ?? value.replace(/_/g, ' ');
}
