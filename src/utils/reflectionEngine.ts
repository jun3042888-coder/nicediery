import { AtmosphereCue, EmotionTone, LiteraryReflection } from '../types/diary';

interface ThemeRule {
  themeLabel: string;
  keywords: string[];
  openingByEmotion: Partial<Record<EmotionTone, string>>;
  defaultOpening: string;
  quotes: Array<{ text: string; author: string }>;
  closingWish: string;
}

const THEME_RULES: ThemeRule[] = [
  {
    themeLabel: '가족의 온기',
    keywords: ['엄마', '어머니', '아빠', '아버지', '부모', '동생', '언니', '오빠', '누나', '형', '가족', '할머니', '할아버지', '아들', '딸', '집밥'],
    defaultOpening:
      '가까이 있어 때로는 당연하게 지나칠 수 있는 가족의 진심이 오늘 유난히 깊게 마음에 와닿았군요. 말로 다 꺼내지 못했던 애정이 작은 순간 속에 고스란히 담겨 있었던 하루입니다.',
    openingByEmotion: {
      '벅찬 뭉클함':
        '가족이 건넨 사소한 배려나 목소리 하나가 이토록 코끝을 찡하게 만드는 건, 그 안에 오래 쌓인 시간과 사랑이 녹아 있기 때문일 거예요.',
      '따스한 고마움':
        '서툴지만 진심이 담긴 가족의 마음이 오늘 당신의 하루를 든든하게 감싸 안아 주었네요. 오래 간직할수록 빛이 나는 기억입니다.',
    },
    quotes: [
      { text: '가장 가까운 이가 건넨 조용한 온기는 계절이 바뀌어도 식지 않는다.', author: '여운의 문장집' },
      { text: '사랑은 거창한 약속보다 하루 끝에 묻어오는 작은 안부 속에 산다.', author: '여운의 문장집' },
    ],
    closingWish: '오늘 마음에 남은 그 따뜻한 감정이 내일의 걸음도 넉넉히 지켜 주기를 바랍니다.',
  },
  {
    themeLabel: '다정한 인연',
    keywords: ['친구', '동료', '선배', '후배', '선생님', '이웃', '사람', '손님', '어르신', '아이', '우산', '자리', '인사', '미소', '친절', '응원', '고맙', '고마', '도움', '배려', '편지', '메시지', '안부'],
    defaultOpening:
      '사람과 사람 사이에 오간 조용한 선의가 오늘 하루의 공기를 부드럽게 바꾸어 놓았군요. 작은 다정함을 놓치지 않고 마음으로 받아 적은 당신의 시선 또한 참 따뜻합니다.',
    openingByEmotion: {
      '따스한 고마움':
        '누군가의 무심한 듯 다정한 배려를 이렇게 고마움으로 기억해 주는 마음이 있기에, 그 친절도 비로소 완성되는 것 같습니다.',
      '반짝이는 기쁨':
        '예상치 못한 순간에 마주한 다정한 눈빛과 웃음이 하루 전체를 환하게 밝혀 주었네요. 두고두고 꺼내 보고 싶은 선물 같은 장면입니다.',
    },
    quotes: [
      { text: '세상을 건너게 하는 힘은 거대한 기적이 아니라, 누군가 건넨 작은 친절이다.', author: '여운의 문장집' },
      { text: '마음이 닿는 순간, 평범했던 하루는 오래 기억될 한 편의 이야기가 된다.', author: '여운의 문장집' },
    ],
    closingWish: '오늘 당신의 마음을 데워 준 그 다정함이 내일도 곁에 머물기를 바랍니다.',
  },
  {
    themeLabel: '자연의 위로',
    keywords: ['하늘', '구름', '노을', '햇살', '햇빛', '비', '빗소리', '눈', '바람', '꽃', '나무', '바다', '산', '달', '별', '산책', '풍경', '계절', '아침', '저녁'],
    defaultOpening:
      '바쁘게 흘러가는 시간 속에서 잠시 발걸음을 멈추고 풍경이 건네는 말을 들어주었군요. 말없이 제 자리를 지키는 자연의 빛과 바람이 오늘 당신의 마음을 조용히 어루만져 주었습니다.',
    openingByEmotion: {
      '고요한 위로':
        '아무런 조건 없이 펼쳐진 하늘과 바람을 바라보는 것만으로도 마음이 한결 가벼워질 때가 있지요. 오늘의 풍경이 다정한 쉼표가 되어 주었네요.',
      '잔잔한 울림':
        '스쳐 지나갈 수도 있었던 찰나의 빛과 계절의 숨결을 마음속에 담아둔 오늘이 참 아름답습니다.',
    },
    quotes: [
      { text: '잠시 멈춰 올려다본 하늘 한 조각이 지친 마음을 다시 숨 쉬게 한다.', author: '여운의 문장집' },
      { text: '자연은 서두르는 법 없이, 제때에 가장 알맞은 빛으로 우리를 위로한다.', author: '여운의 문장집' },
    ],
    closingWish: '오늘 바라본 고요한 풍경처럼, 당신의 밤도 흔들림 없이 평안하기를 바랍니다.',
  },
  {
    themeLabel: '스스로를 향한 다독임',
    keywords: ['나', '스스로', '혼자', '노력', '버텼', '해냈', '끝냈', '마무리', '연습', '도전', '용기', '울', '눈물', '괜찮', '다행', '수고', '고생', '성장'],
    defaultOpening:
      '누구보다 가까이에서 오늘을 버텨낸 스스로의 마음을 가만히 들여다본 기록이네요. 작은 성취든, 조용히 넘긴 고비든, 오늘 여기까지 걸어온 것만으로도 충분히 빛나는 하루입니다.',
    openingByEmotion: {
      '벅찬 뭉클함':
        '묵묵히 버텨온 시간들이 오늘 한순간에 보답받는 기분이 들었을지도 모르겠어요. 애써온 자신에게 마음껏 박수를 보내주어도 좋은 날입니다.',
      '고요한 위로':
        '완벽하지 않아도 괜찮다고, 오늘도 잘 해냈다고 스스로를 토닥여 준 이 기록이 참 든든합니다.',
    },
    quotes: [
      { text: '오늘을 성실히 건너온 나에게 건네는 한마디가 가장 깊은 위로가 된다.', author: '여운의 문장집' },
      { text: '작은 걸음이라도 멈추지 않았다면, 오늘은 이미 충분히 아름다운 날이다.', author: '여운의 문장집' },
    ],
    closingWish: '무엇보다 오늘 수고한 자신의 마음을 가장 따뜻하게 안아 주는 밤이 되기를 바랍니다.',
  },
  {
    themeLabel: '일상의 작은 쉼표',
    keywords: ['책', '노래', '음악', '영화', '커피', '차', '빵', '밥', '맛있', '강아지', '고양이', '고양', '반려', '카페', '일기', '글', '잠'],
    defaultOpening:
      '거창한 사건이 아니어도 마음의 결을 부드럽게 만들어 주는 소소한 순간을 발견했군요. 일상의 틈새에서 건져 올린 이 작은 행복이 삶을 더욱 단단하고 풍요롭게 만듭니다.',
    openingByEmotion: {
      '반짝이는 기쁨':
        '좋아하는 향기, 마음을 울린 한 구절, 작고 귀여운 온기처럼 일상에 숨어 있던 기쁨을 알아본 오늘이 참 사랑스럽습니다.',
      '잔잔한 울림':
        '조용히 흘러나온 선율이나 따뜻한 한 모금처럼, 작은 것에서 깊은 여운을 느낄 줄 아는 마음의 깊이가 느껴집니다.',
    },
    quotes: [
      { text: '행복은 멀리 있는 축제보다 오늘 손안에 쥔 따뜻한 한 잔 속에 자주 숨어 있다.', author: '여운의 문장집' },
      { text: '소소한 기쁨을 알아보는 눈은 평범한 하루를 보석으로 바꾼다.', author: '여운의 문장집' },
    ],
    closingWish: '이 작은 기쁨의 여운이 내일의 하루를 여는 기분 좋은 시작이 되어 줄 거예요.',
  },
];

const FALLBACK_BY_EMOTION: Record<EmotionTone, LiteraryReflection> = {
  '잔잔한 울림': {
    themeLabel: '마음의 파동',
    openingNote:
      '크게 소리 내지 않고도 마음 깊은 곳까지 번져나간 오늘의 울림을 소중히 붙잡아 두셨군요. 이렇게 글로 남긴 순간은 시간이 흘러도 바래지 않는 한 장의 페이지가 됩니다.',
    poeticQuote: '조용히 스며든 감동은 시끄러운 기쁨보다 오래도록 마음의 결을 지킨다.',
    quoteAuthor: '여운의 문장집',
    closingWish: '오늘 남긴 잔잔한 여운이 내일의 마음에도 고요한 등불처럼 켜져 있기를 바랍니다.',
  },
  '따스한 고마움': {
    themeLabel: '고마움의 기록',
    openingNote:
      '고마운 마음을 잊지 않고 문장으로 옮겨 적은 시간 자체가 참 아름답습니다. 감사할 줄 아는 마음은 하루의 온도를 몇 도쯤은 거뜬히 높여 주지요.',
    poeticQuote: '고마움을 기억하는 사람의 하루에는 언제나 작은 빛이 한 뼘 더 머문다.',
    quoteAuthor: '여운의 문장집',
    closingWish: '마음속에 쌓인 고마움만큼이나 포근하고 든든한 밤 보내시기를 바랍니다.',
  },
  '벅찬 뭉클함': {
    themeLabel: '진심의 순간',
    openingNote:
      '말로 다 담기 어려울 만큼 벅차고 뭉클했던 오늘의 장면을 천천히 풀어내셨군요. 가슴이 뜨거워졌던 그 순간은 살아 있음의 다정한 증거처럼 오래 남을 거예요.',
    poeticQuote: '마음이 움직였다는 것은, 오늘 당신이 진심으로 이 순간을 살아냈다는 뜻이다.',
    quoteAuthor: '여운의 문장집',
    closingWish: '오늘 느낀 뭉클한 감동이 앞으로 다가올 날들에도 든든한 용기가 되어 주기를 바랍니다.',
  },
  '고요한 위로': {
    themeLabel: '다정한 쉼',
    openingNote:
      '지나가는 하루 끝에서 마음을 달래준 장면을 조용히 꺼내어 적어 주셨군요. 위로가 되었던 기억을 기록으로 남겨 두면, 훗날 다시 흔들리는 날에도 꺼내 볼 수 있습니다.',
    poeticQuote: '가장 깊은 위로는 많은 말 대신 곁에 가만히 머물러 주는 시간에서 온다.',
    quoteAuthor: '여운의 문장집',
    closingWish: '오늘의 기록이 당신의 하루를 다정히 덮어 주는 포근한 이불이 되기를 바랍니다.',
  },
  '반짝이는 기쁨': {
    themeLabel: '환한 기억',
    openingNote:
      '읽는 이의 마음까지 환해지는 기분 좋은 순간을 기록하셨네요. 작은 기쁨을 소중히 여길 줄 아는 마음 덕분에 오늘의 페이지는 유난히 맑게 빛납니다.',
    poeticQuote: '오늘 웃었던 기억 한 조각은 내일의 어떤 그늘도 가볍게 건너게 한다.',
    quoteAuthor: '여운의 문장집',
    closingWish: '오늘의 반짝이는 미소가 꿈결까지 이어져 내일 아침도 가볍게 맞이하시길 바랍니다.',
  },
};

export function generateLiteraryReflection(
  title: string,
  content: string,
  emotion: EmotionTone,
  atmosphere: AtmosphereCue
): LiteraryReflection {
  const combined = `${title} ${content}`.toLowerCase();

  let matchedRule: ThemeRule | null = null;
  let bestScore = 0;

  for (const rule of THEME_RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (combined.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      matchedRule = rule;
    }
  }

  if (!matchedRule) {
    const base = FALLBACK_BY_EMOTION[emotion];
    return {
      ...base,
      openingNote: `${atmosphere}의 공기 속에서 마주한 이야기네요. ${base.openingNote}`,
    };
  }

  const opening =
    matchedRule.openingByEmotion[emotion] ??
    `${atmosphere}의 결이 묻어나는 기록입니다. ${matchedRule.defaultOpening}`;

  const quoteIndex = (title.length + content.length) % matchedRule.quotes.length;
  const chosenQuote = matchedRule.quotes[quoteIndex];

  return {
    themeLabel: matchedRule.themeLabel,
    openingNote: opening,
    poeticQuote: chosenQuote.text,
    quoteAuthor: chosenQuote.author,
    closingWish: matchedRule.closingWish,
  };
}

export async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('이미지를 불러오지 못했습니다.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('지원하지 않는 이미지 형식입니다.'));
      img.onload = () => {
        const maxSide = 960;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('이미지 변환에 실패했습니다.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
