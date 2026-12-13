// 위치 권한(날씨 브리핑의 현재 위치)을 AndroidManifest.xml에 넣고, 빠졌으면 빌드를 멈춥니다.
// 권한이 매니페스트에 없으면 안드로이드가 권한 창을 아예 띄우지 않습니다.
import { readFileSync, writeFileSync } from 'node:fs';
const f = 'android/app/src/main/AndroidManifest.xml';
let x = readFileSync(f, 'utf8');
const lines = [
  '<uses-permission android:name="android.permission.INTERNET" />',
  '<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
  '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
  '<uses-feature android:name="android.hardware.location.gps" android:required="false" />',
];
const add = lines.filter(l => !x.includes(l.match(/name="([^"]+)"/)[1]));
if (add.length) x = x.replace(/<\/manifest>\s*$/, `    ${add.join('\n    ')}\n</manifest>\n`);
writeFileSync(f, x);
for (const l of lines) {
  const n = l.match(/name="([^"]+)"/)[1];
  if (!x.includes(n)) { console.error('매니페스트에 없음: ' + n); process.exit(1); }
}
console.log('매니페스트 권한 확인 완료');
