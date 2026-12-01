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

  SITE_NAME: "철암중 선거관리위원회",
  TITLE: "철암중학교 회장, 부회장 선거 여론조사",
  TOTAL_STUDENTS: 31,

  // 학생 첫 화면에 보이는 '조사 목적' 안내 (선생님 검토에 따라 문구를 바꿔요)
  PURPOSE: {
    intro: "이 여론조사는 철암중학교 선거관리위원회가 학생회 선거를 앞두고 학생들의 관심과 생각을 미리 알아보기 위해 실시합니다.",
    why: [
      ["선거 참여 높이기", "후보와 공약을 미리 살펴보며 선거에 관심을 갖도록 해요."],
      ["민주주의 교육", "여론조사가 어떻게 이루어지고 왜 오차가 생기는지 직접 경험하며 배우는 학습 활동이에요."],
      ["공정한 선거 준비", "학생들의 의견을 모아 선거 운영에 참고해요."],
    ],
    promises: [
      "이름·학번을 묻지 않는 익명 조사예요.",
      "결과는 선거관리위원회만 확인하며, 학생들에게 공개하지 않아요.",
      "결과는 특정 후보를 돕거나 선거운동에 쓰지 않아요.",
      "실제 투표와 관계없는 참고용 조사예요.",
    ],
  },

  // 후보 이름, 공약, 포스터는 관리자 사이트(admin.html)에서 바꿔요.
};
