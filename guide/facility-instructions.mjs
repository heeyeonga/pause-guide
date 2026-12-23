import { airConditioner } from './air-conditioner.mjs';

export const facilityInstructions = {
  ac: airConditioner,
  heating: {
    ko: {
      stepsTitle: '1층 난방 켜기',
      steps: [
        '벽 조절기 오른쪽 아래의 ‘전원’ 버튼을 누르세요.',
        '온도계가 그려진 ‘실내난방’ 버튼을 누르세요.',
        '가운데 ▲(올림) / ▼(내림) 버튼으로 온도를 20–24°C 사이로 맞춰 주세요.',
      ],
      note: '난방은 ‘실내난방’ 모드만 사용해 주세요. 온도 조절이 어려우면 예약 메시지로 호스트에게 연락해 주세요.',
      imageTitle: '난방 조절기 그림 안내',
    },
    en: {
      stepsTitle: 'Turn on the first-floor heating',
      steps: [
        'Press Power (전원) at the bottom right of the wall controller.',
        'Press Room Heating (실내난방), marked with a house and thermometer.',
        'Use the center Up (올림) and Down (내림) buttons to set the temperature between 20 and 24°C.',
      ],
      note: 'Use Room Heating mode only. If you need help adjusting the temperature, message your host through your booking platform.',
      imageTitle: 'Illustrated heating controller guide',
    },
    'zh-cn': {
      stepsTitle: '开启一楼暖气',
      steps: [
        '按下墙上控制器右下角的电源键（전원）。',
        '按下带房屋和温度计图标的室内供暖键（실내난방）。',
        '用中间的上调（올림）和下调（내림）键，将温度设在 20–24°C。',
      ],
      note: '请只使用室内供暖模式。如需帮助调温，请通过预订平台联系房东。',
      imageTitle: '暖气控制器图解',
    },
    ja: {
      stepsTitle: '1階の暖房をつける',
      steps: [
        '壁のリモコン右下にある電源ボタン（전원）を押します。',
        '家と温度計のマークが付いた室内暖房ボタン（실내난방）を押します。',
        '中央の上げる（올림）・下げる（내림）ボタンで、温度を20〜24°Cに設定します。',
      ],
      note: '暖房は室内暖房モードをご利用ください。温度調整がうまくいかないときは、予約サイトのメッセージでホストにご連絡ください。',
      imageTitle: '暖房リモコンの図解',
    },
  },
  'heating/2f-room': {
    ko: {
      stepsTitle: '바닥난방 켜기',
      steps: [
        '조절기의 전원 버튼(⏻)을 눌러 난방을 켜세요.',
        '▲(올림)와 ▼(내림) 버튼으로 온도를 20–24°C 사이로 맞춰 주세요.',
      ],
      note: '모드(M)는 변경하지 말아 주세요. 온도 조절이 필요하면 호스트에게 메시지를 보내 주세요.',
      imageTitle: 'TCM-300 조절기 그림 안내',
    },
    en: {
      stepsTitle: 'Turn on the floor heating',
      steps: [
        'Press the power button (⏻) on the controller to turn on the heating.',
        'Use the ▲ (up) and ▼ (down) buttons to set the temperature between 20 and 24°C.',
      ],
      note: 'Please leave the mode (M) unchanged. Message your host if you need help adjusting the temperature.',
      imageTitle: 'Illustrated TCM-300 controller guide',
    },
    'zh-cn': {
      stepsTitle: '开启地暖',
      steps: [
        '按下控制器上的电源键（⏻），开启地暖。',
        '使用 ▲（升高）和 ▼（降低）键，将温度设在 20–24°C。',
      ],
      note: '请保持模式（M）不变。如需帮助调节温度，请给房东发消息。',
      imageTitle: 'TCM-300 控制器图解',
    },
    ja: {
      stepsTitle: '床暖房をつける',
      steps: [
        'コントローラーの電源ボタン（⏻）を押して、床暖房をつけます。',
        '▲（上げる）と ▼（下げる）で、設定温度を20〜24°Cに調整してください。',
      ],
      note: 'モード（M）は変更しないでください。温度調整でお困りのときは、ホストにメッセージをお送りください。',
      imageTitle: 'TCM-300コントローラーの図解',
    },
  },
  'ceiling-fan': {
    ko: {
      stepsTitle: '실링팬 리모컨 조작',
      steps: [
        '빨간 전원 버튼으로 실링팬을 켜거나 끄세요.',
        '오른쪽 위의 전구 모양 ON/OFF 버튼으로 조명을 켜거나 끄세요.',
        '가운데 원형 버튼의 위쪽 바람 아이콘을 누르면 바람이 강해지고, 아래쪽을 누르면 약해져요.',
      ],
      imageTitle: '실링팬 리모컨 그림 안내',
    },
    en: {
      stepsTitle: 'Use the ceiling fan remote',
      steps: [
        'Use the red power button to turn the fan on or off.',
        'Use the bulb-shaped ON/OFF button at the top right to turn the light on or off.',
        'Press the upper airflow button in the center ring for a higher fan speed or the lower button for a lower speed.',
      ],
      imageTitle: 'Illustrated fan remote guide',
    },
    'zh-cn': {
      stepsTitle: '使用吊扇遥控器',
      steps: [
        '按红色电源键开启或关闭吊扇。',
        '按右上角带灯泡图标的 ON/OFF 键开启或关闭照明。',
        '按中央圆环上方的风量键提高风速，按下方的风量键降低风速。',
      ],
      imageTitle: '吊扇遥控器图解',
    },
    ja: {
      stepsTitle: 'シーリングファンの操作',
      steps: [
        '赤い電源ボタンでファンをつけたり止めたりできます。',
        '右上の電球マーク付き ON/OFF ボタンで照明をつけたり消したりできます。',
        '中央の丸いボタンの上側にある風マークで風量を強くし、下側の風マークで弱くします。',
      ],
      imageTitle: 'ファンのリモコン図解',
    },
  },
  tv: {
    ko: {
      stepsTitle: 'TV 켜고 시청하기',
      steps: [
        '리모컨 왼쪽 위의 빨간 전원 버튼으로 TV를 켜거나 끄세요.',
        'NETFLIX 또는 YouTube 버튼을 눌러 원하는 앱을 여세요.',
        '‘음량’의 ＋ / − 버튼으로 소리를 조절하세요.',
      ],
      note: '스트리밍 서비스는 본인 계정으로 로그인해 이용해 주세요.',
      imageTitle: 'TV 리모컨 그림 안내',
    },
    en: {
      stepsTitle: 'Use the TV remote',
      steps: [
        'Use the red power button at the top left to turn the TV on or off.',
        'Press the NETFLIX or YouTube button to open that app.',
        'Use the ＋ / − buttons marked 음량 to adjust the volume.',
      ],
      note: 'Please use your own account to sign in to streaming services.',
      imageTitle: 'Illustrated TV remote guide',
    },
    'zh-cn': {
      stepsTitle: '使用电视遥控器',
      steps: [
        '按遥控器左上角的红色电源键开启或关闭电视。',
        '按 NETFLIX 或 YouTube 键打开对应的应用。',
        '用标有「음량」的 ＋ / − 键调节音量。',
      ],
      note: '请使用自己的账号登录流媒体服务。',
      imageTitle: '电视遥控器图解',
    },
    ja: {
      stepsTitle: 'テレビの見方',
      steps: [
        'リモコン左上の赤い電源ボタンでテレビをつけたり消したりできます。',
        'NETFLIX または YouTube ボタンで、見たいアプリを開きます。',
        '音量ボタン（음량）の ＋ / − で音量を調節します。',
      ],
      note: '動画配信サービスはご自身のアカウントでログインしてご利用ください。',
      imageTitle: 'テレビのリモコン図解',
    },
  },
  washer: {
    ko: {
      stepsTitle: '표준세탁 시작하기',
      steps: [
        '세탁물을 세탁통에 넣고 문을 닫으세요.',
        '‘전원’ 버튼을 눌러 세탁기를 켜세요.',
        '다이얼을 돌려 ‘표준세탁’을 선택하세요.',
        '‘동작/일시정지’ 버튼을 눌러 시작하세요.',
      ],
      note: '세탁 중에는 문을 억지로 열지 마세요.',
      imageTitle: '세탁기 버튼 그림 안내',
    },
    en: {
      stepsTitle: 'Start a standard wash',
      steps: [
        'Load your laundry into the drum and close the door.',
        'Press Power (전원).',
        'Turn the dial to Standard Wash (표준세탁).',
        'Press Start/Pause (동작 일시정지) to begin.',
      ],
      note: 'Keep the door closed while the washer is running.',
      imageTitle: 'Illustrated washer control guide',
    },
    'zh-cn': {
      stepsTitle: '开始标准洗涤',
      steps: [
        '将衣物放入滚筒并关上门。',
        '按下电源键（전원）。',
        '转动旋钮，选择标准洗涤（표준세탁）。',
        '按开始／暂停键（동작 일시정지），启动洗涤。',
      ],
      note: '洗衣机运行时，请保持机门关闭。',
      imageTitle: '洗衣机按键图解',
    },
    ja: {
      stepsTitle: '標準コースで洗濯する',
      steps: [
        '洗濯物をドラムに入れ、ドアを閉めます。',
        '電源ボタン（전원）を押します。',
        'ダイヤルを回して標準洗濯（표준세탁）を選びます。',
        'スタート／一時停止ボタン（동작 일시정지）を押します。',
      ],
      note: '運転中はドアを閉めたままにしてください。',
      imageTitle: '洗濯機の操作パネル図解',
    },
  },
  dryer: {
    ko: {
      stepsTitle: '표준건조 시작하기',
      steps: [
        '세탁물과 건조기용 섬유유연제 시트 한 장을 넣고 문을 닫으세요.',
        '‘전원’ 버튼을 눌러 건조기를 켜세요.',
        '건조기 하단 조작부에서 ‘표준건조’를 터치하세요.',
        '‘동작/일시정지’ 버튼을 눌러 시작하세요.',
      ],
      imageTitle: '건조기 버튼 그림 안내',
    },
    en: {
      stepsTitle: 'Start a standard dry cycle',
      steps: [
        'Load your laundry and one dryer sheet, then close the door.',
        'Press Power (전원).',
        'Tap Standard Dry (표준건조) on the lower control panel.',
        'Press Start/Pause (동작 일시정지) to begin.',
      ],
      imageTitle: 'Illustrated dryer control guide',
    },
    'zh-cn': {
      stepsTitle: '开始标准烘干',
      steps: [
        '将衣物和一张烘干机专用柔顺纸放入滚筒，然后关上门。',
        '按下电源键（전원）。',
        '轻触下方操作面板上的标准烘干（표준건조）。',
        '按开始／暂停键（동작 일시정지），启动烘干。',
      ],
      imageTitle: '烘干机按键图解',
    },
    ja: {
      stepsTitle: '標準コースで乾燥する',
      steps: [
        '洗濯物と乾燥機用シート1枚をドラムに入れ、ドアを閉めます。',
        '電源ボタン（전원）を押します。',
        '下部の操作パネルにある「標準乾燥（표준건조）」をタッチします。',
        'スタート／一時停止ボタン（동작 일시정지）を押します。',
      ],
      imageTitle: '乾燥機の操作パネル図解',
    },
  },
};
