# 운동 코치 — 안드로이드 앱(APK) 만들기

운동코치 v4 HTML을 안드로이드 앱으로 감싼 프로젝트예요(Capacitor 7).
앱 안에서는 가민·날씨·AI 요청을 기기의 네이티브 통신으로 보내서, 브라우저에서처럼 중계 서버(CORS) 없이 바로 연결돼요.

## 방법 1 — GitHub에서 자동으로 만들기 (컴퓨터에 설치할 것 없음)

1. github.com에서 새 저장소(Private 권장)를 만들어요.
2. 이 폴더의 파일을 모두 올려요. 저장소 화면의 **Add file → Upload files**에 폴더 안 내용을 끌어다 놓으면 돼요.
   `.github` 폴더도 꼭 함께 올려야 해요(숨김 폴더라 안 보이면 탐색기에서 ‘숨긴 항목 보기’를 켜세요).
3. 올리면 **Actions** 탭에서 ‘안드로이드 APK 만들기’가 자동으로 시작돼요(5~10분).
4. 끝나면 그 실행 화면 아래 **Artifacts**의 `workout-coach-apk`를 내려받아 압축을 풀면 `app-debug.apk`가 있어요.
5. 휴대폰으로 옮겨 열고, ‘출처를 알 수 없는 앱 설치’를 허용하면 설치돼요.

HTML을 고친 뒤에는 `www/index.html`만 바꿔 올리면 새 APK가 다시 만들어져요.

## 방법 2 — 내 컴퓨터에서 만들기

필요한 것: Node.js 22, Android Studio(JDK 21 포함)

```bash
npm install
npm run prepare-web
npm run android:add      # 처음 한 번만
npm run android:icons    # 처음 한 번만
npm run apk              # → android/app/build/outputs/apk/debug/app-debug.apk
```

Android Studio로 열려면 `npx cap open android`.

## 참고

- 지금 만들어지는 APK는 **디버그 서명**이라 내 휴대폰에 설치해 쓰기에 충분해요. 플레이 스토어에 올리려면 릴리스 키로 서명해야 해요.
- 앱 ID는 `capacitor.config.json`의 `com.workoutcoach.app`이에요. 바꾸려면 안드로이드 프로젝트를 만들기 전에 고치세요.
- 백업 내보내기는 공유 창으로 열려요(‘내 파일’ 저장이나 드라이브·메신저로 보내기).
- 데이터는 앱 안에만 저장돼요. 브라우저에서 쓰던 기록은 브라우저에서 JSON 내보내기 → 앱에서 가져오기로 옮기세요.
