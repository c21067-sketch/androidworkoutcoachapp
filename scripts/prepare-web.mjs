// Chart.js · Leaflet 사본을 www/vendor/ 에 넣어, 인터넷이 없어도 그래프·지도 코드가 앱 안에서 바로 열리게 합니다.
import { cpSync, mkdirSync, existsSync } from 'node:fs';
const v = 'www/vendor';
mkdirSync(v, { recursive: true });
const copy = (from, to) => { if (!existsSync(from)) throw new Error('없음: ' + from); cpSync(from, to, { recursive: true }); console.log('복사', from, '→', to); };
copy('node_modules/chart.js/dist/chart.umd.js', `${v}/chart.umd.js`);
copy('node_modules/leaflet/dist/leaflet.js', `${v}/leaflet.js`);
copy('node_modules/leaflet/dist/leaflet.css', `${v}/leaflet.css`);
copy('node_modules/leaflet/dist/images', `${v}/images`);
