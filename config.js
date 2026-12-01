/* ===================== 설정: 여기만 고치면 돼요 ===================== */
window.POLL_CONFIG = {
  // Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에서 복사해 붙여넣기.
  // apiKey 가 비어 있으면 "데모 모드"로 동작해요 (각자 브라우저에만 저장).
  firebaseConfig: {
    apiKey: "",
    authDomain: "",
    databaseURL: "",
    projectId: "",
    appId: "",
  },

  // 관리자 로그인 이메일. database.rules.json 에도 똑같이 적어야 해요.
  ADMIN_EMAIL: "",

  SITE_NAME: "철암중 선거관리위원회",
  TITLE: "철암중학교 회장, 부회장 선거 여론조사",
  TOTAL_STUDENTS: 31,

  // 후보 이름, 공약, 포스터는 관리자 사이트(admin.html)에서 바꿔요.
};
