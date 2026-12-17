# 나만의 정보함 (필기 코드 아카이브)

종이 필기에 적은 코드(`A-2612-M-01`)로 필기를 등록하고 찾는 사이트예요. 파일 하나(`index.html`)로 동작하고, Tailwind CSS와 Firebase v10 (Auth + Firestore)을 써요.

- 주소: `https://jiheong217-cmyk.github.io/-/notes/` (main 브랜치에 올린 뒤)
- 데모: 주소 끝에 `?demo` 를 붙이면 로그인 없이 이 기기 브라우저(IndexedDB)에만 저장하며 둘러볼 수 있어요.

## 필기 코드 규칙
`[종이]-[연월 YYMM]-[과목]-[번호]` · 예: `A-2612-M-01`

| 종이 | 과목 | 상태 · 연결 |
|---|---|---|
| `A` A4 용지 · `B` B5 공책 · `S` 메모지·포스트잇 · `C` 인덱스 카드 | 국어 `K` (문학 `KL`, 비문학 `KR`) · 수학 `M` (오답 `MX`) · 영어 `E` (단어·숙어 `EV`) · 과학 `S` (물리 `SP`, 화학 `SC`, 생명 `SB`, 지구 `SE`) · 사회·역사 `H` (역사 `HK`) · 기타 `X` | `★` 중요 · `?` 모름 · `✓` 복습완료 · 이어지는 필기는 번호 뒤 `a, b` |

## 기능
- **코드 해독기 & 검색**: 검색창에 코드를 적는 대로 종이·연월·과목·번호·보관 위치를 해독. 대시 없이 `A2612M01` 도 OK.
  - 등록된 코드면 **열기**, 없으면 **이 코드로 등록**, `A-2612-M` 까지만 적으면 **다음 빈 번호** 추천 (Enter 키로도 돼요).
  - 제목·메모·태그·PDF 이름 검색, `#태그` 로 태그만, `★` `?` `✓` 로 상태 검색. `/` 키로 검색창 바로 가기.
- **스마트 필터**: 과목(세부 과목까지) · 연월 · 종이 · 상태(★ ? ✓ 복습 전) · 사진 있음 · PDF 있음. 같은 줄은 "또는", 다른 줄끼리는 "그리고".
- **필기 사진**: 최대 4장. Canvas로 자동 압축 (원본 보기용 ≤ 약 700KB, 목록용 썸네일 따로). 상세 보기에서 누르면 확대, 좌우 넘기기, 저장.
- **PDF**: 최대 3개, 개당 5MB 이하. 700KB씩 잘라 `pdf_chunks` 에 나눠 저장. 앱 안 미리보기, 원래 파일 이름으로 다운로드.
- **상세 보기**: 상태 기호 바로 켜고 끄기, 이어지는 필기(a, b …) 모아 보기, **＋ 이어지는 필기** 로 다음 글자 자동.
- **규칙표**, 등록·수정·삭제 (삭제하면 사진과 PDF 조각도 함께 지워요), 같은 코드 중복 등록 막기.

## Firebase 설정 (처음 한 번)
여론조사 사이트와 같은 Firebase 프로젝트를 써요. (Realtime Database와는 별개인 **Firestore**에 저장해요.)
1. Firebase 콘솔 → **Firestore Database** → 데이터베이스 만들기 (위치 `asia-northeast3` 서울 추천, 프로덕션 모드).
2. Firestore **규칙** 탭에 `notes/firestore.rules` 내용을 통째로 붙여 넣고 **게시**.
3. **Authentication → 로그인 방법**에서 **이메일/비밀번호**가 켜져 있는지 확인 (여론조사 관리자용으로 이미 켜져 있어요).
4. 사이트에서 **계정 만들기** 로 내 계정을 만들고 시작해요.

로그인은 여론조사 사이트와 섞이지 않도록 따로 관리해요 (같은 주소라도 서로 로그인·로그아웃에 영향 없음).
다른 Firebase 프로젝트를 쓰고 싶으면 `index.html` 위쪽의 `FIREBASE_CONFIG` 만 바꾸면 돼요.

## 데이터 구조 (Firestore)
```
users/{uid}/notes/{noteId}
  code, base, paper, yymm, subject, num, suffix   코드와 해독 값 (base = a·b 뺀 코드)
  title, memo, tags[], location                    location 이 비면 자동 보관 위치를 보여 줌
  marks {star, unknown, done}
  photos [{id, thumb, w, h}]                       thumb = 목록용 작은 사진
  pdfs   [{id, name, size, chunks}]
  createdAt, updatedAt                             밀리초 시각
users/{uid}/notes/{noteId}/photos/{photoId}        {data}  원본 보기용 압축 사진
users/{uid}/notes/{noteId}/pdf_chunks/{pdfId}_{i}  {pdfId, i, data}  PDF 조각 (base64)
```
원본 사진을 자료 문서가 아닌 `photos` 에 따로 두어서, 목록을 열 때 큰 사진을 모두 내려받지 않아요 (문서 1MB 제한도 여유 있게).
