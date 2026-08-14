// 抓取 B 站「题叶」(UID 14227306) 投稿视频列表
// 使用 WBI 签名调用 /x/space/wbi/arc/search。
// 可通过 BILI_COOKIE 环境变量提供登录态 cookie（规避风控）。
// 用法: BILI_COOKIE="$(cat /tmp/bili-cookie.txt)" node scripts/fetch-bilibili.mjs [mid] [outfile]
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const MID = process.argv[2] || '14227306';
const OUT = process.argv[3] || `/tmp/tiye-videos-${MID}.json`;
const PS = 42;
const LOGIN_COOKIE = process.env.BILI_COOKIE || '';
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

const mixinKeyEncTab = [
  46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49,
  33, 9, 42, 19, 29, 28, 14, 39, 12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40,
  61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63, 57, 62, 11,
  36, 20, 34, 44, 52,
];

function getMixinKey(orig) {
  return mixinKeyEncTab.map((n) => orig[n]).join('').slice(0, 32);
}

function md5(str) {
  return createHash('md5').update(str, 'utf-8').digest('hex');
}

let cookieHeader = LOGIN_COOKIE;

async function fetchJson(url, referer) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': UA,
      ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      Referer: referer || 'https://space.bilibili.com/',
      Accept: 'application/json, text/plain, */*',
      Origin: 'https://space.bilibili.com',
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// 无登录态时补充 buvid 指纹 cookie；有登录态则跳过
async function setupFingerprint() {
  if (LOGIN_COOKIE) return;
  const data = await fetchJson('https://api.bilibili.com/x/frontend/finger/spi');
  if (!data || !data.data) throw new Error(`finger/spi failed: ${data.message} (${data.code})`);
  const { b_3, b_4 } = data.data;
  const b_nut = Math.round(Date.now() / 1000);
  cookieHeader = `buvid3=${b_3}; buvid4=${b_4}; b_nut=${b_nut}`;
}

async function getWbiKeys() {
  const data = await fetchJson('https://api.bilibili.com/x/web-interface/nav');
  // nav 接口即使未登录(code=-101)也会返回 wbi_img，只要求有 data.wbi_img
  if (!data || !data.data || !data.data.wbi_img) {
    throw new Error(`nav failed: ${data.message} (${data.code})`);
  }
  const { img_url, sub_url } = data.data.wbi_img;
  const imgKey = img_url.slice(img_url.lastIndexOf('/') + 1, img_url.lastIndexOf('.'));
  const subKey = sub_url.slice(sub_url.lastIndexOf('/') + 1, sub_url.lastIndexOf('.'));
  return { imgKey, subKey };
}

function signedQuery(params, imgKey, subKey) {
  const mixinKey = getMixinKey(imgKey + subKey);
  const wts = Math.round(Date.now() / 1000);
  params.wts = wts;
  const filter = /[!'()*]/g;
  const query = Object.keys(params)
    .sort()
    .map((key) => {
      const value = String(params[key]).replace(filter, '');
      return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
    })
    .join('&');
  const wRid = md5(query + mixinKey);
  return `${query}&w_rid=${wRid}`;
}

async function fetchPage(pn, imgKey, subKey) {
  const query = signedQuery(
    { mid: MID, pn, ps: PS, tid: 0, special_type: '', order: 'pubdate', order_avoided: true, platform: 'web', web_location: '333.1387' },
    imgKey,
    subKey
  );
  const url = `https://api.bilibili.com/x/space/wbi/arc/search?${query}`;
  const data = await fetchJson(url);
  if (data.code !== 0) {
    throw new Error(`page ${pn} failed: ${data.message} (${data.code})`);
  }
  return data.data;
}

await setupFingerprint();
const { imgKey, subKey } = await getWbiKeys();
const first = await fetchPage(1, imgKey, subKey);
if (!first || !first.list || !first.list.vlist) {
  console.error('unexpected first response:', JSON.stringify(first).slice(0, 1000));
  process.exit(1);
}
const { page, vlist } = first.list;
const total = page && page.count ? page.count : null;
const totalPages = total ? Math.ceil(total / PS) : null;
console.error(`total=${total} firstPageVlist=${vlist.length}`);

const all = [...vlist];
let pn = 2;
while (true) {
  if (totalPages && pn > totalPages) break;
  const data = await fetchPage(pn, imgKey, subKey);
  if (!data || !data.list || !data.list.vlist || data.list.vlist.length === 0) break;
  all.push(...data.list.vlist);
  pn += 1;
  await new Promise((r) => setTimeout(r, 600));
}

const payload = {
  dataset: 'tiye-bilibili-full-upload',
  creator: { name: '题叶', mid: MID, profile: `https://space.bilibili.com/${MID}` },
  collected_at: new Date().toISOString(),
  source: LOGIN_COOKIE ? 'wbi-login-cookie' : 'wbi-anonymous',
  count: total,
  got: all.length,
  videos: all,
};
writeFileSync(OUT, JSON.stringify(payload, null, 2));
console.error(`written ${OUT}: count=${total} got=${all.length}`);
