export const walkingRoute = {
  ko: {
    label: '용두역에서 파우제까지 · 도보 사진',
    steps: [
      '용두역 1번 출구 에스컬레이터를 타고 지상으로 나오세요.',
      '지상에 나오면 왼쪽으로 돌아 횡단보도를 건너세요.',
      '동대문구청을 왼쪽에 두고 큰길을 따라 직진하세요.',
      '왼쪽의 세븐일레븐을 지나 계속 직진하세요.',
      '철길 다리를 건너기 직전에 왼쪽으로 도세요.',
      '다음 교차로에서 다시 왼쪽으로 돌아 주택가 골목에 들어가세요.',
      '왼쪽에 초록색 대문이 있는 붉은 벽돌집을 지나 조금 더 걸으세요.',
      '붉은 벽돌 벽에 그려진 흰 화살표를 찾으세요.',
      '두 붉은 벽돌 건물 사이의 좁은 골목으로 들어가세요.',
      '파란색 38-2 주소 표지판 옆 갈색 대문이 파우제 입구예요.',
    ],
  },
  en: {
    label: 'Walk from Yongdu Station to PAUSE · Photo guide',
    steps: [
      'Take the Exit 1 escalator up to street level.',
      'At street level, turn left and use the crosswalk.',
      'Follow the main road with Dongdaemun-gu Office on your left.',
      'Walk past the 7-Eleven on your left and keep going straight.',
      'Turn left just before the railway bridge.',
      'At the next intersection, turn left again into the residential street.',
      'Walk a little farther past the red-brick house with green gates on your left.',
      'Look for the white arrow painted on the red-brick wall.',
      'Enter the narrow passage between the two red-brick buildings.',
      'The PAUSE entrance is the brown gate beside the blue 38-2 address plate.',
    ],
  },
  'zh-cn': {
    label: '从龙头站步行至 PAUSE · 图解',
    steps: [
      '从龙头站 1 号出口乘自动扶梯到地面。',
      '到地面后左转，走人行横道过马路。',
      '沿大路直走，东大门区厅在左手边。',
      '经过左手边的 7-Eleven 便利店，继续直走。',
      '在铁路桥前左转。',
      '在下一个路口再次左转，进入居民区。',
      '经过左手边有绿色大门的红砖房，继续往前走一小段。',
      '寻找红砖墙上画的白色箭头。',
      '走进两栋红砖建筑之间的窄巷。',
      '蓝底白字的 38-2 号门牌旁，棕色大门就是 PAUSE 的入口。',
    ],
  },
  ja: {
    label: '龍頭駅からPAUSEまでの徒歩ルート（写真付き）',
    steps: [
      '龍頭駅1番出口のエスカレーターで地上に出ます。',
      '地上に出たら左に曲がり、横断歩道を渡ります。',
      '東大門区庁を左手に見ながら、大通りを直進します。',
      '左手のセブンイレブンを通り過ぎ、そのまま直進します。',
      '鉄道橋の手前で左に曲がります。',
      '次の交差点で再び左に曲がり、住宅街に入ります。',
      '左手に緑色の門がある赤レンガの家を過ぎ、少し先まで進みます。',
      '赤レンガの壁に描かれた白い矢印を探してください。',
      '2棟の赤レンガの建物の間にある細い路地に入ります。',
      '青い「38-2」の住所プレートの横にある茶色い門がPAUSEの入口です。',
    ],
  },
};

export function renderWalkingRoute(key, { exitNotice, standardWalk }, escape) {
  const { label, steps } = walkingRoute[key];
  return `              <details class="fold travel-card walking-route" id="walking-route">
                <summary>${escape(label)}</summary>
                <div class="walking-route-body">
                  <p class="arrival-exit-notice">${escape(exitNotice)}</p>
                  <p class="arrival-intro">${escape(standardWalk)}</p>
                  <ol class="walking-steps" id="walking-steps">
${steps.map((step, index) => {
    // The photos are evenly spaced in the original 900 × 7950 guide.
    const portrait = index === 0 || index === steps.length - 1;
    const left = portrait ? 302 : 186;
    const top = 1657 + 630 * index;
    const width = portrait ? 296 : 528;
    const height = 394;
    const frame = `--photo-ratio:${width}/${height};--photo-width:${900 / width * 100}%;--photo-left:${-left / width * 100}%;--photo-top:${-top / height * 100}%`;
    return `                  <li>
                    <p>${escape(step)}</p>
                    <div class="walk-photo${portrait ? ' walk-photo--portrait' : ''}" style="${frame}">
                      <img src="assets/home/yongdu-walk-photos.jpg" width="680" height="6006" alt="" loading="lazy" decoding="async">
                    </div>
                  </li>`;
  }).join('\n')}
                  </ol>
                </div>
              </details>`;
}
