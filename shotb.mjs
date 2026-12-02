import { chromium } from '/root/video-kit/node_modules/playwright/index.mjs';
const b=await chromium.launch({args:['--no-sandbox']});
for (const [f,out] of [['assets/banner-dark.svg','/root/rubenmuqui-profile/banner-dark.png'],['assets/banner-light.svg','/root/rubenmuqui-profile/banner-light.png']]) {
  const p=await (await b.newContext({viewport:{width:1200,height:300},deviceScaleFactor:2})).newPage();
  await p.goto('file:///root/rubenmuqui-profile/'+f,{waitUntil:'networkidle'});
  await p.screenshot({path:out});
  await p.close();
}
await b.close(); console.log('ok');
