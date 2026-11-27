import { AtmosphereCue, DiaryEntry, EmotionTone } from '../types/diary';

export const HERO_DESK_IMAGE = '/src/assets/images/hero_diary_desk_1795744059043.jpg';

export const PRESET_SCENE_IMAGES: Array<{ id: string; label: string; url: string }> = [
  {
    id: 'morning-light',
    label: '아침 햇살과 동백',
    url: '/src/assets/images/keepsake_morning_light_1795744059113.jpg',
  },
  {
    id: 'rainy-window',
    label: '빗방울 맺힌 창가',
    url: '/src/assets/images/keepsake_rainy_window_1795744059582.jpg',
  },
  {
    id: 'evening-sky',
    label: '노을과 잔잔한 바다',
    url: '/src/assets/images/keepsake_evening_sky_1795744059511.jpg',
  },
];

export const EMOTION_OPTIONS: Array<{ value: EmotionTone; description: string }> = [
  { value: '잔잔한 울림', description: '오래도록 마음속에 번지는 고요한 파동' },
  { value: '따스한 고마움', description: '누군가의 다정함에 데워진 하루의 온도' },
  { value: '벅찬 뭉클함', description: '코끝이 시큰해질 만큼 깊었던 순간' },
  { value: '고요한 위로', description: '지친 어깨를 말없이 다독여 준 장면' },
  { value: '반짝이는 기쁨', description: '뜻밖의 선물처럼 찾아온 환한 웃음' },
];

export const ATMOSPHERE_OPTIONS: AtmosphereCue[] = [
  '햇살 스민 오후',
  '비 온 뒤 맑음',
  '노을 진 저녁',
  '고요한 밤공기',
  '이른 새벽녘',
];

export const GENTLE_PROMPTS: string[] = [
  '오늘 누군가의 사소한 말이나 손길에서 뜻밖의 다정함을 느꼈던 순간이 있었나요?',
  '바쁘게 지나가던 걸음을 잠시 멈추게 만들었던 풍경이나 소리가 있었나요?',
  '스스로에게 "오늘 정말 고생 많았어"라고 조용히 건네고 싶은 장면은 무엇인가요?',
  '예상치 못했던 고마운 일이나 마음 한구석이 환해진 작은 우연이 있었나요?',
  '오래 기억해 두고 싶어서 오늘 밤 잠들기 전에 꼭 꺼내 적고 싶은 한 장면은 무엇인가요?',
  '누군가의 진심이 담긴 표정이나 한마디가 마음에 오래 남았던 때가 있었나요?',
];

export const INITIAL_ENTRIES: DiaryEntry[] = [
  {
    id: 'sample-2026-11-24',
    date: '2026-11-24',
    title: '횡단보도 앞에서 건네받은 작은 우산의 배려',
    content:
      '갑자기 쏟아진 비에 편의점 처마 밑에서 발을 동동 구르고 있었는데, 옆에 서 계시던 어르신이 가방에서 접이식 우산을 하나 더 꺼내 조용히 건네주셨다. 집이 바로 앞이라 괜찮다고 사양해도, 감기 걸리면 안 된다며 손에 꼭 쥐여 주시고 총총히 사라지셨다. 집으로 돌아오는 길 내내 빗소리보다 마음속 온기가 훨씬 더 크게 들렸다.',
    emotion: '따스한 고마움',
    atmosphere: '비 온 뒤 맑음',
    imageUrl: '/src/assets/images/keepsake_rainy_window_1795744059582.jpg',
    bookmarked: true,
    reflection: {
      themeLabel: '다정한 손길',
      openingNote:
        '예고 없이 내린 비보다 더 빠르게 건네진 온기가 하루의 풍경을 완전히 바꾸어 놓았군요. 낯선 이의 조용한 배려는 세상이 여전히 살 만한 곳임을 조용히 증명해 줍니다.',
      poeticQuote: '누군가의 작은 친절은 젖은 하루를 건너게 해 주는 가장 튼튼한 다리가 된다.',
      quoteAuthor: '여운의 문장집',
      closingWish: '오늘 건네받은 그 다정함이 내일은 당신의 미소가 되어 또 다른 누군가에게 닿기를 바랍니다.',
    },
    createdAt: '2026-11-24T20:15:00.000Z',
    updatedAt: '2026-11-24T20:15:00.000Z',
  },
  {
    id: 'sample-2026-11-21',
    date: '2026-11-21',
    title: '창가 틈으로 들어온 늦가을 오후의 햇살',
    content:
      '오전 내내 머리가 복잡해 책상 앞에만 앉아 있다가 잠깐 고개를 들었을 뿐인데, 커튼 사이로 들어온 햇빛이 찻잔 위로 길게 내려앉아 있었다. 아무것도 해결되지 않았는데도 그 빛이 너무 고요해서 잠시 숨을 고르게 되었다. 바쁘다는 핑계로 지나쳤을 5분의 평온이 오늘 하루를 버티게 해 주었다.',
    emotion: '고요한 위로',
    atmosphere: '햇살 스민 오후',
    imageUrl: '/src/assets/images/keepsake_morning_light_1795744059113.jpg',
    bookmarked: false,
    reflection: {
      themeLabel: '고요한 쉼표',
      openingNote:
        '어지러운 생각들 사이로 비집고 들어온 한 줄기 빛을 알아본 마음의 여유가 참 귀합니다. 잠시 멈춰 숨을 고른 그 5분이 오늘 하루의 가장 단단한 버팀목이었네요.',
      poeticQuote: '빛은 언제나 가장 조용한 틈을 통해 찾아와 우리의 하루를 어루만진다.',
      quoteAuthor: '여운의 문장집',
      closingWish: '오늘 밤에는 복잡했던 마음도 그 햇살처럼 잔잔히 가라앉아 편안한 쉼을 얻으시길 바랍니다.',
    },
    createdAt: '2026-11-21T16:40:00.000Z',
    updatedAt: '2026-11-21T16:40:00.000Z',
  },
  {
    id: 'sample-2026-11-18',
    date: '2026-11-18',
    title: '오랜 친구가 보낸 짧은 안부 메시지 한 통',
    content:
      '별일 없이 지내냐며 저녁 무렵 도착한 친구의 톡. 내가 말하지 않아도 요즘 조금 지쳐 있다는 걸 눈치챈 듯, 그저 하늘 사진 한 장과 함께 "네 생각나서 보낸다"고 적어 두었다. 그 짧은 다섯 글자 덕분에 퇴근길 하늘이 유난히 깊고 고와 보였다.',
    emotion: '벅찬 뭉클함',
    atmosphere: '노을 진 저녁',
    imageUrl: '/src/assets/images/keepsake_evening_sky_1795744059511.jpg',
    bookmarked: true,
    reflection: {
      themeLabel: '변치 않는 마음',
      openingNote:
        '긴 설명 없이도 서로의 계절을 알아보는 마음이 곁에 있다는 사실은 얼마나 큰 축복인지 모릅니다. 짧은 안부 한 통이 하루 끝의 공기를 이토록 따뜻하게 채워 주었네요.',
      poeticQuote: '말보다 먼저 도착하는 마음은 언제나 가장 오래 기억에 남는다.',
      quoteAuthor: '여운의 문장집',
      closingWish: '당신을 생각해 주는 그 따뜻한 시선처럼, 오늘 밤 스스로도 다정히 아껴 주시길 바랍니다.',
    },
    createdAt: '2026-11-18T19:30:00.000Z',
    updatedAt: '2026-11-18T19:30:00.000Z',
  },
];
