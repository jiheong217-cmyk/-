/* ===================== 설정: 여기만 고치면 돼요 ===================== */
window.POLL_CONFIG = {
  // Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에서 복사해 붙여넣기.
  // apiKey 가 비어 있으면 "데모 모드"로 동작해요 (각자 브라우저에만 저장).
  // (웹사이트에 넣도록 만든 공개용 값이에요. 비밀번호가 아니에요.)
  firebaseConfig: {
    apiKey: "AIzaSyA7N8zF2R4U3c630B9SdluuJ1Y9oxXJ3SM",
    authDomain: "cheoram-middle-school.firebaseapp.com",
    databaseURL: "https://cheoram-middle-school-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "cheoram-middle-school",
    storageBucket: "cheoram-middle-school.firebasestorage.app",
    messagingSenderId: "257674870763",
    appId: "1:257674870763:web:4bcf4c22be949a8bc123ae",
  },

  // 관리자 이메일은 개인정보라 여기(누구나 볼 수 있는 파일)에 적지 않아요.
  // 누가 관리자인지는 Firebase 콘솔의 데이터베이스 규칙에서만 정해요.
  // (적어 두면 로그인할 때 화면에서 한 번 더 확인해요. 비워 둬도 돼요.)
  ADMIN_EMAIL: "",

  // 디자인 테마: "public"(학교 공식형) · "edu"(교육청 그린) · "notice"(가정통신문) · "crest"(교표 클래식) · "classic"(네이비) · "poster"(선거 포스터) · "pastel"(파스텔 캠퍼스) · "neon"(네온 나이트)
  // 주소 끝에 ?theme=poster 처럼 붙이면 바꾸기 전에 미리 볼 수 있어요.
  THEME: "public",

  SITE_NAME: "철암중 선거관리위원회",
  TITLE: "철암중학교 회장, 부회장 선거 여론조사",
  TOTAL_STUDENTS: 31,

  // 학생 첫 화면에 보이는 '조사 목적' 안내 (선생님 검토에 따라 문구를 바꿔요)
  PURPOSE: {
    intro: "이 여론조사는 철암중학교 선거관리위원회가 학생회 선거를 앞두고 실시하는 학습용 여론조사입니다. 여러분의 선거에 대한 관심과 민주주의 의식을 높이는 것을 목적으로 합니다.",
    why: [
      ["여론조사와 실제 투표 비교", "여론조사 결과와 실제 투표 결과가 어떻게 다른지, 수학적·통계적·사회적 차이를 분석해 봐요."],
      ["선거에 대한 관심", "후보와 공약을 미리 살펴보며 선거에 관심을 갖도록 해요."],
      ["민주주의 의식 향상", "여론조사가 어떻게 이루어지고 왜 오차가 생기는지 직접 경험하며 민주주의를 배워요."],
    ],
    promises: [
      "이름은 묻지 않는 익명 조사예요. 학번을 확인하더라도 응답 내용과 연결되지 않아, 누가 누구를 골랐는지는 아무도 알 수 없어요.",
      "결과는 관리자와 선거관리위원회도 투표 전에는 확인하지 않아요.",
      "결과는 실제 투표가 끝난 뒤에 공개해요.",
      "결과는 특정 후보를 돕거나 선거운동에 쓰지 않아요.",
    ],
  },

  // 후보 이름, 공약, 포스터는 관리자 사이트(admin.html)에서 바꿔요.
};
