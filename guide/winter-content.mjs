const festival = {
  ko: 'https://winterfestival.co.kr/program-festivals',
  en: 'https://www.winterfestival.co.kr/en/program-festivals',
  'zh-cn': 'https://www.winterfestival.co.kr/cn/program-festivals',
  ja: 'https://winterfestival.co.kr/jp/program-festivals',
};

export const winterCopy = {
  ko: {
    season: '2026 겨울 · 크리스마스',
    title: '서울 겨울 · 크리스마스',
    intro: '동대문 DDP의 빛 축제부터 명동의 크리스마스 야경까지, 파우제에서 찾아가기 좋은 다섯 곳.',
    link: '5곳 보기',
    through: '{date}까지',
  },
  en: {
    season: 'Winter & Christmas 2026',
    title: 'Christmas in Seoul',
    intro: 'Five stops within easy reach of PAUSE, from the light show at Dongdaemun DDP to the Christmas lights in Myeong-dong.',
    link: 'See all 5 places',
    through: 'Through {date}',
  },
  'zh-cn': {
    season: '2026 冬季 · 圣诞',
    title: '首尔冬日圣诞',
    intro: '从东大门设计广场的光影秀到明洞圣诞夜景，精选五处从 PAUSE 出发方便到达的去处。',
    link: '查看 5 个去处',
    through: '至 {date}',
  },
  ja: {
    season: '2026 冬・クリスマス',
    title: 'ソウルの冬とクリスマス',
    intro: '東大門DDPの光のショーから明洞のクリスマスイルミネーションまで。PAUSEから足を運びやすい5か所。',
    link: '5か所を見る',
    through: '{date}まで',
  },
};

export const winterPlaces = [
  {
    mapName: '동대문디자인플라자',
    start: '2026-12-17',
    end: '2026-12-31',
    official: festival,
    copy: {
      ko: ['서울라이트 DDP', '동대문디자인플라자 외벽이 거대한 크리스마스 선물 상자로 변해요. 아래 기간은 메인 미디어 파사드 상영 기간이에요.'],
      en: ['Seoul Light DDP', 'The facade of Dongdaemun Design Plaza becomes a giant Christmas gift box. Dates shown are for the main projection show.'],
      'zh-cn': ['首尔之光 DDP', '东大门设计广场的外墙化身巨型圣诞礼盒。下方日期为主秀灯光投影的演出期间。'],
      ja: ['ソウルライトDDP', '東大門デザインプラザの外壁が大きなクリスマスプレゼントに変身します。表示期間はメインの映像ショーの日程です。'],
    },
  },
  {
    mapName: '광장시장',
    official: {
      ko: 'https://korean.visitseoul.net/Tourist-Attractions-list1/%EA%B4%91%EC%9E%A5%EC%8B%9C%EC%9E%A5/KOP000286',
      en: 'https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=106345',
      'zh-cn': 'https://chinese.visitseoul.net/area/%E5%B9%BF%E8%97%8F%E5%B8%82%E5%9C%BA2/CNP000286',
    },
    copy: {
      ko: ['광장시장', '찬 바람을 피해 시장 먹자골목에 들러 갓 부친 녹두빈대떡과 꼬마김밥을 맛보세요. 종로5가역 8번 출구가 가까워요.'],
      en: ['Gwangjang Market', 'Warm up with freshly fried mung bean pancakes and mini gimbap. The food stalls are near Exit 8 of Jongno 5-ga Station.'],
      'zh-cn': ['广藏市场', '天冷时可以到美食街尝尝现煎绿豆饼和迷你紫菜包饭。钟路五街站 8 号出口离市场很近。'],
      ja: ['広蔵市場', '寒い日には、屋台通りで焼きたての緑豆チヂミやミニキンパを。鐘路5街駅の8番出口が近くです。'],
    },
  },
  {
    mapName: '청계광장',
    start: '2026-12-11',
    end: '2027-01-31',
    official: festival,
    copy: {
      ko: ['청계천 서울빛초롱축제', '청계광장에서 삼일교까지, 전통 한지 등과 빛 조형물을 보며 물길을 따라 걸어보세요.'],
      en: ['Seoul Lantern Festival', 'Walk along Cheonggyecheon from Cheonggye Plaza to Samilgyo Bridge past traditional paper lanterns and light installations.'],
      'zh-cn': ['清溪川首尔彩灯节', '从清溪广场沿河散步到三一桥，沿途可以欣赏传统韩纸灯笼和灯光装置。'],
      ja: ['清渓川 ソウルランタンフェスティバル', '清渓広場から三一橋まで、韓紙のランタンや光のアートを眺めながら水辺を散歩できます。'],
    },
  },
  {
    mapName: '신세계백화점 본점',
    end: '2027-01-31',
    official: {
      ko: 'https://www.shinsegaegroupnewsroom.com/2026-shinsegae-group-christmas-photo-spot-tour/',
    },
    copy: {
      ko: ['명동 신세계스퀘어', '명동에서 쇼핑을 마치고 신세계백화점 본점 앞에서 크리스마스 영상을 감상해 보세요.'],
      en: ['Shinsegae Square, Myeong-dong', 'After shopping in Myeong-dong, stop outside Shinsegae’s main department store for its Christmas display.'],
      'zh-cn': ['明洞新世界百货总店', '在明洞逛街后，可以到新世界百货总店外欣赏圣诞灯光秀。'],
      ja: ['明洞・新世界スクエア', '明洞でのお買い物のあと、新世界百貨店本店の外壁でクリスマス映像を楽しめます。'],
    },
  },
  {
    mapName: '광화문광장 남측',
    start: '2026-12-11',
    end: '2027-01-10',
    official: festival,
    copy: {
      ko: ['광화문 크리스마스 마켓', '광화문광장 남쪽의 큰 트리를 둘러보고, 크리스마스 소품과 겨울 간식도 구경해 보세요.'],
      en: ['Gwanghwamun Christmas Market', 'See the big Christmas tree, browse seasonal gifts and try winter snacks at the south end of Gwanghwamun Square.'],
      'zh-cn': ['光化门圣诞市集', '到光化门广场南侧看大型圣诞树，逛节日礼品摊，尝尝冬季小吃。'],
      ja: ['光化門クリスマスマーケット', '光化門広場の南側で大きなツリーを眺めながら、クリスマス雑貨や冬のおやつを楽しめます。'],
    },
  },
];
