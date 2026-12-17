export const languages = [
  {
    key: 'ko', tag: 'ko', name: '한국어', back: '언어 다시 선택하기',
    flag: '🇰🇷', selectLanguage: '언어 선택',
    guideBack: '숙소 가이드로 돌아가기',
    zoom: '이미지 확대', decrease: '축소', increase: '확대', close: '닫기',
    pending: '안내서 이미지가 아직 등록되지 않았습니다.',
    failed: '안내서 이미지를 불러오지 못했습니다. 다시 열기',
  },
  {
    key: 'zh-cn', tag: 'zh-Hans', name: '简体中文', back: '重新选择语言',
    flag: '🇨🇳', selectLanguage: '选择语言',
    guideBack: '返回住宿指南',
    zoom: '放大图片', decrease: '缩小', increase: '放大', close: '关闭',
    pending: '使用指南图片尚未上传。', failed: '无法加载使用指南图片，请重新打开。',
  },
  {
    key: 'ja', tag: 'ja', name: '日本語', back: '言語を選び直す',
    flag: '🇯🇵', selectLanguage: '言語を選ぶ',
    guideBack: '宿泊ガイドに戻る',
    zoom: '画像を拡大', decrease: '縮小', increase: '拡大', close: '閉じる',
    pending: '案内画像はまだ登録されていません。',
    failed: '案内画像を読み込めませんでした。もう一度開く',
  },
  {
    key: 'en', tag: 'en', name: 'English', back: 'Choose another language',
    flag: '🇺🇸', selectLanguage: 'Choose a language',
    guideBack: 'Back to the guest guide',
    zoom: 'Enlarge image', decrease: 'Zoom out', increase: 'Zoom in', close: 'Close',
    pending: 'The guide image has not been added yet.',
    failed: 'The guide image could not be loaded. Open it again',
  },
];

export const appliances = [
  {
    route: 'ac', type: 'ac', label: '에어컨 · Air conditioner',
    shortTitles: { ko: '에어컨', 'zh-cn': '空调', ja: 'エアコン', en: 'Air conditioner' },
    titles: {
      ko: '에어컨 사용 안내', 'zh-cn': '空调使用指南',
      ja: 'エアコンの使い方', en: 'Air conditioner guide',
    },
  },
  {
    route: 'heating', type: 'heating', label: '온돌 · Heating',
    shortTitles: { ko: '온돌 난방', 'zh-cn': '地暖', ja: 'オンドル暖房', en: 'Underfloor heating' },
    titles: {
      ko: '온돌·난방 사용 안내', 'zh-cn': '供暖系统使用指南',
      ja: '暖房の操作方法', en: 'Heating controls',
    },
  },
  {
    route: 'heating/2f-room', type: 'heating', floor: 2, label: '2층 객실 난방 · 2F room heating',
    titles: {
      ko: '2층 객실 난방 사용 안내', 'zh-cn': '二楼客房地暖使用指南',
      ja: '2階客室の床暖房ガイド', en: '2F room floor heating controls',
    },
  },
  {
    route: 'ceiling-fan', type: 'ceiling-fan', label: '실링팬 · Ceiling fan',
    shortTitles: { ko: '실링팬·조명', 'zh-cn': '吊扇和照明', ja: 'シーリングファン・照明', en: 'Ceiling fan & light' },
    titles: {
      ko: '실링팬·조명 사용 안내', 'zh-cn': '吊扇（带灯）使用指南',
      ja: 'シーリングファン（照明付き）操作ガイド', en: 'Ceiling fan & light controls',
    },
  },
  {
    route: 'tv', type: 'tv', label: 'TV 리모컨 · TV remote',
    shortTitles: { ko: 'TV 리모컨', 'zh-cn': '电视遥控器', ja: 'テレビリモコン', en: 'TV remote' },
    titles: {
      ko: 'TV 리모컨 사용 안내', 'zh-cn': '电视遥控器使用指南',
      ja: 'テレビリモコンの使い方', en: 'TV remote control guide',
    },
  },
  {
    route: 'waste', type: 'waste', label: '객실 내 쓰레기 · Indoor waste',
    nextRoute: 'waste/outdoor',
    titles: {
      ko: '객실 내 쓰레기 안내', 'zh-cn': '厨余垃圾处理指南',
      ja: '生ゴミの処理方法', en: 'Food waste guide',
    },
  },
  {
    route: 'waste/outdoor', type: 'waste', label: '외부 쓰레기 배출 · Outdoor waste',
    titles: {
      ko: '외부 쓰레기 배출 안내', 'zh-cn': '室外垃圾投放指南',
      ja: '屋外でのゴミの出し方', en: 'Outdoor trash disposal',
    },
  },
  {
    route: 'washer', type: 'washer', label: '세탁기 · Washing machine',
    shortTitles: { ko: '세탁기', 'zh-cn': '洗衣机', ja: '洗濯機', en: 'Washing machine' },
    titles: {
      ko: '세탁기 사용 안내', 'zh-cn': '洗衣机使用指南',
      ja: '洗濯機の使い方', en: 'Washing machine guide',
    },
  },
  {
    route: 'dryer', type: 'dryer', label: '건조기 · Dryer',
    shortTitles: { ko: '건조기', 'zh-cn': '烘干机', ja: '乾燥機', en: 'Dryer' },
    titles: {
      ko: '건조기 사용 안내', 'zh-cn': '烘干机使用指南',
      ja: '乾燥機の使い方', en: 'Dryer guide',
    },
  },
];
