import { chromium } from '/root/video-kit/node_modules/playwright/index.mjs';
const b=await chromium.launch({args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:900,height:1400},deviceScaleFactor:1.5})).newPage();
await p.goto('file:///root/rubenmuqui-profile/preview.html',{waitUntil:'networkidle'});
await p.screenshot({path:'/root/rubenmuqui-profile/readme.png', fullPage:true});
await b.close(); console.log('ok');
