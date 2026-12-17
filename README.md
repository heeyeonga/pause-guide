# PAUSE 숙소 가이드

GitHub Pages용 정적 가이드입니다. 방문자는 각 QR을 스캔해 바로 언어를 고르고 안내 이미지를 볼 수 있습니다.

- 숙소 가이드 홈: `https://heeyeonga.github.io/pause-guide/`
- 에어컨: `https://heeyeonga.github.io/pause-guide/ac/`
- 온돌·난방: `https://heeyeonga.github.io/pause-guide/heating/`
- 2층 객실 난방(TCM-300): `https://heeyeonga.github.io/pause-guide/heating/2f-room/`
- 실링팬·조명: `https://heeyeonga.github.io/pause-guide/ceiling-fan/`
- TV 리모컨: `https://heeyeonga.github.io/pause-guide/tv/`
- 객실 내 쓰레기: `https://heeyeonga.github.io/pause-guide/waste/`
- 외부 쓰레기 배출: `https://heeyeonga.github.io/pause-guide/waste/outdoor/`
- 세탁기: `https://heeyeonga.github.io/pause-guide/washer/`
- 건조기: `https://heeyeonga.github.io/pause-guide/dryer/`

## 원본 이미지 등록 및 배포

- 로고는 `assets/brand/pause-logo.확장자`에 둡니다.
- 안내서는 각 가전 경로의 `images/` 폴더에 `ko.확장자`, `zh-cn.확장자`, `ja.확장자`, `en.확장자`로 둡니다. 온돌은 `heating/images/`를 사용합니다. 내용은 원본 그대로 등록하며, 확장자는 실제 파일 형식과 같아야 합니다. 한 언어에 파일 하나만 둡니다.
- 프로젝트 루트에서 `node guide/build.mjs`로 정적 페이지를 생성하고 `node guide/build.mjs --check`로 최신인지 확인합니다. 생성된 페이지와 이미지, 소스 파일을 커밋합니다. 로고나 안내서가 빠진 상태에서 시안을 보려면 `node guide/build.mjs --preview`를 실행합니다.
- GitHub Pages의 **Settings → Pages**에서 **Deploy from a branch**, `main`, `/(root)`를 선택합니다. 방문자는 Node.js나 앱을 설치할 필요가 없습니다.
- 안내서를 새 원본으로 교체한 뒤 같은 명령으로 페이지를 다시 생성합니다. 이미지 URL의 버전만 바뀌며 QR 주소와 언어별 페이지 주소는 유지됩니다.

## 가이드 추가

`guide/catalog.mjs`에 경로와 네 언어의 제목을 등록하고 해당 경로의 `images/`에 언어별 원본을 둡니다. 인덕션 안내를 추가할 때는 예약된 `induction` 경로를 사용합니다. 층별 모델이 다르면 예를 들어 `ac/2f`와 같이 추가합니다. 이미 인쇄한 QR이 있다면 기존 경로를 처음 연결한 모델용으로 유지합니다. 홈은 등록된 가이드의 언어별 페이지로 연결합니다. 홈 문구는 `guide/home-content.mjs`에서 관리합니다.
