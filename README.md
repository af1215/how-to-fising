<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>사슬 낚시</title>
<meta name="description" content="사슬로 물고기를 낚아채고 공중에서 휘둘러 파는 도트 그래픽 낚시 액션">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/galmuri@latest/dist/galmuri.css">
<style>
:root{--panel:rgba(10,18,40,.88);--line:#7fd1ff;--gold:#ffd23f;--red:#ff5a4a}
*{box-sizing:border-box}
html,body{margin:0;height:100%;background:#03070f;overflow:hidden;color:#fff;
  font-family:'Galmuri11','Galmuri9','DotGothic16','Malgun Gothic',system-ui,sans-serif;
  -webkit-user-select:none;user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent}
#wrap{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}
#stage{position:relative;width:min(100vw,calc(100vh * 16 / 9));aspect-ratio:16/9;overflow:hidden;background:#000;font-size:16px}
canvas{display:block;width:100%;height:100%;image-rendering:pixelated;touch-action:none}
.panel{position:absolute;background:var(--panel);border:.2em solid var(--line);padding:.35em .65em;
  box-shadow:.2em .2em 0 rgba(0,0,0,.5);line-height:1.4;pointer-events:none}
#hudL{left:.8em;top:.8em;min-width:13em}
#hudL .g{color:var(--gold);font-size:1.25em}
#hudL .s{color:#bfe6ff;font-size:.85em}
#hudL .b{color:#ffb0a0;font-size:.85em}
#fight{left:50%;top:.8em;transform:translateX(-50%);width:26em;display:none}
#fight .n{text-align:center;margin-bottom:.2em}
.bar{height:.9em;background:#101a30;border:.12em solid #3a4f78;margin:.2em 0;position:relative}
.bar>i{position:absolute;left:0;top:0;bottom:0;width:0}
#stbar>i{background:#4ade80}
#tbar>i{background:#ffd23f}
.lab{font-size:.75em;color:#bfe6ff;display:flex;justify-content:space-between}
#hudR{right:.8em;top:.8em;display:flex;gap:.5em;background:none;border:none;box-shadow:none;padding:0;pointer-events:auto}
button{font:inherit;color:#fff;background:#16305a;border:.2em solid var(--line);padding:.3em .8em;cursor:pointer;box-shadow:.15em .15em 0 rgba(0,0,0,.5)}
button:hover:not(:disabled){background:#24498a}
button:active:not(:disabled){transform:translate(.1em,.1em);box-shadow:none}
button:disabled{opacity:.45;cursor:default}
button.sub{background:#2a2f40;border-color:#69708a;font-size:.8em}
#hint{left:0;right:0;bottom:.7em;text-align:center;font-size:.95em;text-shadow:.12em .12em 0 #000,-.08em -.08em 0 #000;pointer-events:none;position:absolute}
#toasts{position:absolute;left:50%;transform:translateX(-50%);bottom:3em;display:flex;flex-direction:column;align-items:center;pointer-events:none}
.toast{background:var(--panel);border:.15em solid var(--line);padding:.25em .8em;margin-top:.3em;font-size:.95em;animation:tin .15s,tout .4s 1.9s forwards}
@keyframes tin{from{transform:translateY(.6em);opacity:0}to{transform:none;opacity:1}}
@keyframes tout{to{opacity:0}}
.overlay{position:absolute;inset:0;background:rgba(2,6,16,.78);display:none;align-items:center;justify-content:center;z-index:5}
.overlay.on{display:flex}
.card{background:var(--panel);border:.25em solid var(--line);padding:1em 1.4em;max-width:36em;width:92%;max-height:94%;overflow:auto;box-shadow:.3em .3em 0 rgba(0,0,0,.6);text-align:center;line-height:1.55}
.card h1{margin:.1em 0 .3em;font-size:2em;color:var(--gold)}
.card h2{margin:.1em 0 .5em;color:var(--gold)}
.card ul{text-align:left;font-size:.82em;color:#cfe9ff;padding-left:1.3em;margin:.6em 0 1em}
.row{display:flex;justify-content:space-between;align-items:center;gap:1em;text-align:left;padding:.4em 0;border-bottom:.1em dashed #2c4268}
.row small{color:#9fc4e6}
.row i{color:#9fe8b0;font-style:normal;font-size:.85em}
.gamble{margin-top:.8em;font-size:.9em}
.gamble button{margin:0 .2em;padding:.2em .6em}
.foot{margin-top:.8em}
#endStats{color:var(--gold)}
.tabs{display:flex;gap:.4em;justify-content:center;margin-bottom:.6em}
.tabs button.on,.btns button.on{background:#2f6bd0;border-color:#ffd23f}
.bp{color:#ffd23f;font-style:normal;font-size:.85em}
.owned{color:#9fe8b0}
.lock{color:#8a94a8}
.btns{display:flex;gap:.3em}
#hudR{flex-wrap:wrap;justify-content:flex-end;width:19em}
#tunnel{left:.8em;top:8.4em;display:none;flex-direction:column;gap:.3em;pointer-events:auto;align-items:stretch}
#tunnel small{color:#bfe6ff}
#cutin{position:absolute;left:0;right:0;top:33%;height:3.6em;display:none;flex-direction:column;align-items:center;justify-content:center;
  background:linear-gradient(90deg,transparent,rgba(130,10,10,.9) 14%,rgba(130,10,10,.9) 86%,transparent);pointer-events:none;z-index:4;text-align:center}
#cutin.on{display:flex;animation:cut 2.2s forwards}
#cutin b{font-size:1.6em;color:#ffe27a;text-shadow:.1em .1em 0 #000}
#cutin small{color:#ffd0c0}
@keyframes cut{0%{opacity:0;transform:scaleY(.1)}10%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}
#quip{right:55%;top:22%;max-width:17em;display:none;font-size:.9em;background:#f4f4ff;color:#14182a;border-color:#14182a}
#quip.on{display:block;animation:tin .15s}
.pick{display:flex;flex-wrap:wrap;gap:.3em;padding:.4em 0;justify-content:center}
.pick button{font-size:.85em;padding:.2em .5em}
.pick button.boss{border-color:#ffd23f}
.cxg{display:flex;flex-wrap:wrap;gap:.3em;text-align:left;margin:.3em 0 .6em}
.cxi{border:.12em solid #3a4f78;padding:.1em .45em;font-size:.8em;color:#6f7d98}
.cxi.on{color:#fff;border-color:#7fd1ff}
.cxi.boss.on{border-color:#ffd23f;color:#ffe9a0}
.pbar{height:.5em;background:#101a30;border:.1em solid #3a4f78;margin-top:.2em}
.pbar i{display:block;height:100%;background:#4ade80}
input{font:inherit;color:#fff;background:#0c1630;border:.15em solid #3a4f78;padding:.3em .5em;width:100%;-webkit-user-select:text;user-select:text;margin:.15em 0}
.form{margin:.5em 0}
</style>
</head>
<body>
<div id="wrap">
  <div id="stage">
    <canvas id="cv"></canvas>

    <div id="hudL" class="panel">
      <div class="g" id="gold">0 G</div>
      <div class="s" id="depth">수심 0m</div>
      <div class="b" id="bossinfo"></div>
      <div class="s" id="gearinfo"></div>
    </div>

    <div id="fight" class="panel">
      <div class="n" id="fname"></div>
      <div class="lab"><span>체력</span></div>
      <div class="bar" id="stbar"><i></i></div>
      <div class="lab"><span>장력</span><span id="tnote"></span></div>
      <div class="bar" id="tbar"><i></i></div>
    </div>

    <div id="hudR" class="panel">
      <button id="btnMap">지도 (N)</button>
      <button id="btnShop">상점 (S)</button>
      <button id="btnJournal">도감 (J)</button>
      <button id="btnFarm">양식장 (F)</button>
      <button id="btnSet">설정 (O)</button>
      <button id="btnSound">소리 ON</button>
    </div>

    <div id="toasts"></div>
    <div id="tunnel" class="panel"></div>
    <div id="cutin"><b id="cutName"></b><small id="cutSub"></small></div>
    <div id="quip" class="panel"></div>
    <div id="hint" class="panel" style="background:none;border:none;box-shadow:none"></div>

    <div id="shop" class="overlay"><div class="card" id="shopBox"></div></div>
    <div id="maps" class="overlay"><div class="card" id="mapBox"></div></div>
    <div id="farm" class="overlay"><div class="card" id="farmBox"></div></div>
    <div id="settings" class="overlay"><div class="card" id="setBox"></div></div>
    <div id="journal" class="overlay"><div class="card" id="jBox"></div></div>

    <div id="ending" class="overlay"><div class="card">
      <h1 id="endTitle">집으로 가는 길</h1>
      <p id="endBody">리바이어던이 사슬에 휘감겨 하늘을 날았다.<br>파도가 잔잔해지고, 수평선 너머로 고향 쪽 항로가 열렸다.<br>이제 당신은 낚시를 안다. <small>(사슬로.)</small></p>
      <p id="endStats"></p>
      <button id="btnContinue">계속 낚시하기</button>
    </div></div>

    <div id="intro" class="overlay on"><div class="card">
      <h1>사슬 낚시</h1>
      <p>술 마시고 배를 몰다 외딴 섬에 좌초했다.<br>집에 돌아가려면... 낚시를 배워야 한다.<br><small>(물론 사슬로.)</small></p>
      <ul>
        <li>클릭 / 터치 / 스페이스: 사슬 던지기, 누르고 있으면 감기</li>
        <li>마우스를 좌우로 움직여 물속 갈고리를 조종</li>
        <li>물고기에 !가 뜨면 손을 떼라. 장력이 가득 차면 사슬이 끊어진다</li>
        <li>낚여 올라온 물고기는 공중에서 다시 눌러 사슬 채찍. 정점에서 치면 완벽!</li>
        <li>돈으로 사슬을 강화하고, 보스를 잡아 깊은 바다의 봉인을 풀자 (S 상점, M 소리)</li>
        <li>돌연변이 물고기는 비싸지만 거칠다. 아주 드물게 나타나는 황금 물고기는 놓치지 마!</li>
        <li>설계도 조각은 보물상자, 도전 과제, 낚시 중 드롭으로 얻는다. 상점의 총기 공방에서 목표를 정하고 총을 만들자!</li>
        <li>보스를 처음 잡으면 그 보스의 총을 받는다. 수배 보스도 가끔 나타난다</li>
        <li>총을 들면 공중의 물고기를 직접 조준해 쏜다. 연속 명중하면 콤보 배율! 도둑갈매기도 쏴서 떨어뜨리자</li>
        <li>상어는 물기 직전에 !가 뜬다. 가오리는 돌진하고, 복어는 부풀면 감아도 소용없다. 해파리와 기뢰는 피해라</li>
        <li>폭풍, 밤, 물고기 떼 같은 바다의 사건이 일어난다</li>
        <li>J 도감·퀘스트, F 양식장: 도감에 등록한 물고기를 키워서 팔 수 있다</li>
        <li>보스를 쓰러뜨려 새 지도를 열자 (N 지도): 얼어붙은 만 → 화산 해역</li>
      </ul>
      <button id="btnStart">시작</button>
      <button id="btnReset" class="sub">데이터 초기화</button>
    </div></div>
  </div>
</div>
<noscript>이 게임은 JavaScript가 필요합니다.</noscript>

<script>
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d');
const W=320,H=180;
cv.width=W;cv.height=H;ctx.imageSmoothingEnabled=false;

/* ---------- 상수 / 데이터 ---------- */
const WATER=70,BOAT_X=150,DECK_Y=WATER-7;
const ANCHOR={x:BOAT_X+16,y:WATER-22};
const WORLD_H=WATER+345,SEABED=WATER+335;
const G_AIR=220,G_FISH=260,NEED=6;
const ZONES=[{a:12,b:110},{a:112,b:212},{a:214,b:322}];
const MAPS=[
 {name:'외딴 섬 앞바다',zones:['얕은 바다','산호초','심해'],desc:'좌초한 섬 주변의 따뜻한 바다'},
 {name:'얼어붙은 만',zones:['빙하 표층','얼음 동굴','극한의 심연'],desc:'오로라가 흐르는 얼음 바다. 물고기가 훨씬 거칠고 비싸다'},
 {name:'화산 해역',zones:['용암 해안','불의 동굴','마그마 심연'],desc:'화산이 끓는 붉은 바다. 가장 거칠고 가장 비싸다'}
];
const BARRIERS=[WATER+111,WATER+213];
const TYPES=[
 {name:'멸치',z:0,w:14,h:6,c:'#7fa8c8',b:'#dcefff',spd:40,st:1.2,pw:.35,val:6,calm:1.8,shape:'fish',wt:5},
 {name:'도미',z:0,w:20,h:10,c:'#e0675a',b:'#ffd1c4',spd:30,st:2.4,pw:.5,val:14,calm:1.6,shape:'fish',wt:3},
 {name:'복어',z:0,w:16,h:13,c:'#e8c24a',b:'#fff3b0',spd:22,st:3.2,pw:.6,val:24,calm:1.4,shape:'puffer',wt:2},
 {name:'흰동가리',z:1,w:16,h:9,c:'#ff8a1f',b:'#ffd9a0',stripes:1,spd:44,st:3.6,pw:.7,val:45,calm:1.4,shape:'fish',wt:5},
 {name:'쏠배감펭',z:1,w:22,h:13,c:'#c8402e',b:'#f3e3d6',stripes:1,spd:28,st:5.5,pw:.9,val:80,calm:1.3,shape:'fish',wt:3},
 {name:'가오리',z:1,w:32,h:10,c:'#5a8fc4',b:'#d7ecff',spd:26,st:8,pw:1.1,val:130,calm:1.2,shape:'ray',wt:2},
 {name:'아귀',z:2,w:26,h:18,c:'#4a3a6a',b:'#8a78b0',spd:20,st:11,pw:1.6,val:260,calm:1.1,shape:'angler',wt:4},
 {name:'철갑고기',z:2,w:26,h:12,c:'#7f8da0',b:'#cfd8e4',spd:28,st:13,pw:1.8,val:340,calm:1.0,shape:'fish',wt:3},
 {name:'상어',z:2,w:46,h:17,c:'#7d8794',b:'#e8eef4',spd:52,st:17,pw:2.2,val:520,calm:.9,shape:'shark',wt:2}
];
const BOSSES=[
 {name:'심술 농어왕',z:0,w:56,h:26,c:'#b5622f',b:'#f1c690',spd:18,st:14,pw:1.0,val:250,calm:1.5,thr:1.1,shape:'fish',boss:1,crown:1},
 {name:'전기뱀장어왕',z:1,w:80,h:12,c:'#e6d02a',b:'#fff6a0',spd:22,st:21,pw:1.5,val:900,calm:1.2,thr:1.2,shape:'eel',boss:1},
 {name:'리바이어던',z:2,w:96,h:44,c:'#2b6f7a',b:'#9fd4cf',spd:14,st:28,pw:2.6,val:5000,calm:1.0,thr:1.3,shape:'fish',boss:1,glow:1}
];
TYPES.forEach(t=>t.m=0);BOSSES.forEach(b=>b.m=0);
const T2=(name,z,w,h,c,b,spd,st,pw,val,calm,shape,wt,x)=>Object.assign({name,z,w,h,c,b,spd,st,pw,val,calm,shape,wt,m:1},x||{});
TYPES.push(
 T2('빙어',0,14,6,'#bfe6f5','#f2fcff',42,1.8,.45,22,1.7,'fish',5),
 T2('대구',0,24,11,'#8a98a8','#e6edf3',30,3.4,.6,45,1.5,'fish',4),
 T2('얼음복어',0,17,13,'#dff4ff','#ffffff',24,4.5,.7,70,1.4,'puffer',2),
 T2('북극곤들매기',1,20,10,'#e88a5a','#ffe3cc',46,5,.9,140,1.3,'fish',4,{stripes:1}),
 T2('서리가오리',1,34,10,'#7fb4dc','#eaf6ff',26,11,1.2,240,1.2,'ray',3),
 T2('빙하쏠배감펭',1,24,14,'#5aa0d8','#f4fbff',30,8,1.1,400,1.2,'fish',3,{stripes:1}),
 T2('얼음아귀',2,28,19,'#3a3f7a','#8a95d6',20,16,1.8,700,1.1,'angler',4),
 T2('서리철갑상어',2,30,12,'#a8bccf','#f0f6fb',28,18,2.0,1000,1.0,'fish',3),
 T2('백상어',2,48,18,'#b9c6d4','#ffffff',54,24,2.4,1600,.9,'shark',2)
);
BOSSES.push(
 {m:1,name:'서리 도미왕',z:0,w:60,h:28,c:'#8fd0ee',b:'#eaf8ff',spd:20,st:24,pw:1.4,val:1500,calm:1.3,thr:1.1,shape:'fish',boss:1,crown:1},
 {m:1,name:'빙하 가오리왕',z:1,w:88,h:22,c:'#4a7fc0',b:'#cfe8ff',spd:22,st:34,pw:1.9,val:6000,calm:1.1,thr:1.2,shape:'ray',boss:1},
 {m:1,name:'심연의 아귀 제왕',z:2,w:92,h:56,c:'#2a2250',b:'#6a58a8',spd:14,st:40,pw:3.0,val:24000,calm:1.0,thr:1.3,shape:'angler',boss:1,glow:1}
);
const GUNS=[
 {k:'pistol',name:'낚시 권총',bp:3,cost:250,sell:.15,whips:1,desc:'판매가 +15% · 채찍 +1회'},
 {k:'shotgun',name:'산탄총',bp:5,cost:900,sell:.30,wb:.25,desc:'판매가 +30% · 채찍당 배율 +0.25'},
 {k:'sniper',name:'저격총',bp:7,cost:2500,sell:.40,pw:45,perf:.5,desc:'판매가 +40% · 완벽 판정 확대 · 완벽 배율 +0.5'},
 {k:'harpoon',name:'작살 대포',bp:10,cost:6000,sell:.60,tn:.25,boss:.5,desc:'판매가 +60% · 장력 -25% · 보스 판매가 +50%'}
];
GUNS[0].r=14;GUNS[1].r=22;GUNS[2].r=9;GUNS[3].r=16;
const MUTS=[
 {k:'giant',name:'거대',sc:1.45,st:2.2,val:3,pw:1.15,tint:null,ic:'#6aff6a'},
 {k:'volt',name:'전기',sc:1,st:1.3,val:2.6,pw:1.5,tint:'#ffe94a',ic:'#ffe94a'},
 {k:'ghost',name:'유령',sc:1,st:1,val:2.4,spd:1.6,tint:null,ic:'#b8d8ff'},
 {k:'rage',name:'광폭',sc:1,st:1.4,val:2.2,pw:1.3,calm:.6,tint:'#ff4a3a',ic:'#ff4a3a'},
 {k:'iron',name:'무쇠',sc:1.1,st:2.6,val:2.8,spd:.8,tint:'#8a94a4',ic:'#c8d0dc'}
];
/* 수배 보스 (메인 보스를 잡은 뒤 가끔 나타나는 선택 보스) */
BOSSES.push(
 {m:0,extra:1,name:'가시복어 대장',z:0,w:50,h:36,c:'#e0b030',b:'#fff3b0',spd:16,st:18,pw:1.2,val:500,calm:1.4,thr:1.1,shape:'puffer',boss:1},
 {m:0,extra:1,name:'독침 쏠배감펭왕',z:1,w:62,h:30,c:'#b02a20',b:'#f3e3d6',stripes:1,spd:20,st:26,pw:1.6,val:1600,calm:1.2,thr:1.2,shape:'fish',boss:1,crown:1},
 {m:0,extra:1,name:'대왕 백상아리',z:2,w:96,h:34,c:'#7d8794',b:'#e8eef4',spd:34,st:36,pw:2.4,val:8000,calm:1.0,thr:1.3,shape:'shark',boss:1},
 {m:1,extra:1,name:'서리 대구 사령관',z:0,w:66,h:30,c:'#7a8ea8',b:'#e6edf3',spd:20,st:28,pw:1.5,val:2200,calm:1.3,thr:1.1,shape:'fish',boss:1,crown:1},
 {m:1,extra:1,name:'빙하 복어 군주',z:1,w:56,h:40,c:'#cfeeff',b:'#ffffff',spd:16,st:36,pw:1.9,val:7000,calm:1.2,thr:1.2,shape:'puffer',boss:1},
 {m:1,extra:1,name:'북극 대왕 상어',z:2,w:104,h:38,c:'#aebdd0',b:'#ffffff',spd:36,st:44,pw:3.0,val:30000,calm:.95,thr:1.3,shape:'shark',boss:1,glow:1}
);
/* 세 번째 지도: 화산 해역 */
const T3=(name,z,w,h,c,b,spd,st,pw,val,calm,shape,wt,x)=>T2(name,z,w,h,c,b,spd,st,pw,val,calm,shape,wt,Object.assign({m:2},x||{}));
TYPES.push(
 T3('용암멸치',0,14,6,'#ff9a4a','#ffe0a0',44,2.4,.5,80,1.7,'fish',5),
 T3('화염도미',0,22,11,'#d8452a','#ffb090',32,4.5,.7,150,1.5,'fish',4),
 T3('불꽃복어',0,17,13,'#ff7a1a','#fff0a0',24,6,.8,240,1.4,'puffer',2),
 T3('마그마가오리',1,36,11,'#a03a2a','#ffb070',28,14,1.3,480,1.2,'ray',3),
 T3('재가시고기',1,21,10,'#55505a','#c0b8b0',46,8,1.1,840,1.3,'fish',4,{stripes:1}),
 T3('용암쏠배감펭',1,24,14,'#e0502a','#ffe0b0',30,12,1.2,1400,1.2,'fish',3,{stripes:1}),
 T3('불꽃아귀',2,30,20,'#6a1a2a','#ff7a4a',22,22,2.0,2500,1.1,'angler',4),
 T3('흑요석고기',2,32,13,'#2a2a38','#9a8ab8',30,26,2.2,3800,1.0,'fish',3),
 T3('화염상어',2,50,19,'#8a2a22','#ffa070',56,34,2.6,6000,.9,'shark',2)
);
BOSSES.push(
 {m:2,name:'용암 농어왕',z:0,w:62,h:28,c:'#d8452a',b:'#ffd09a',spd:20,st:34,pw:1.6,val:6000,calm:1.3,thr:1.1,shape:'fish',boss:1,crown:1},
 {m:2,name:'불꽃 뱀장어왕',z:1,w:92,h:13,c:'#ff9a1a',b:'#fff0a0',spd:24,st:48,pw:2.1,val:24000,calm:1.1,thr:1.2,shape:'eel',boss:1},
 {m:2,name:'마그마 리바이어던',z:2,w:104,h:48,c:'#8a2a1a',b:'#ff8a3a',spd:15,st:58,pw:3.4,val:96000,calm:1.0,thr:1.3,shape:'fish',boss:1,glow:1},
 {m:2,extra:1,name:'재의 대장 복어',z:0,w:56,h:42,c:'#ff7a1a',b:'#fff0a0',spd:16,st:44,pw:2.0,val:9000,calm:1.3,thr:1.1,shape:'puffer',boss:1},
 {m:2,extra:1,name:'용암 가오리 군주',z:1,w:96,h:24,c:'#a03a2a',b:'#ffb070',spd:24,st:60,pw:2.4,val:30000,calm:1.1,thr:1.2,shape:'ray',boss:1},
 {m:2,extra:1,name:'지옥 대왕 상어',z:2,w:110,h:40,c:'#7a1f1a',b:'#ffa070',spd:38,st:70,pw:3.5,val:120000,calm:.95,thr:1.3,shape:'shark',boss:1,glow:1}
);
/* 보스 순서 = 전리품 총 순서 (메인 6 → 수배 6 → 화산 6) */
BOSSES.forEach((b,i)=>{b.tg=i;});
function gunDesc(g){
  const a=[];
  if(g.sell)a.push(`판매가 +${Math.round(g.sell*100)}%`);
  if(g.whips)a.push(`채찍 +${g.whips}회`);
  if(g.wb)a.push(`채찍당 배율 +${g.wb}`);
  if(g.perf)a.push(`완벽 배율 +${g.perf}`);
  if(g.pw)a.push('완벽 판정 확대');
  if(g.tn)a.push(`장력 -${Math.round(g.tn*100)}%`);
  if(g.boss)a.push(`보스 판매가 +${Math.round(g.boss*100)}%`);
  return a.join(' · ');
}
/* 전리품 총: 제작 총의 1/3~1/2 수준 */
const TROPHY=[
 {name:'농어왕의 엽총',sell:.06},
 {name:'뱀장어 전격총',sell:.04,tn:.06},
 {name:'리바이어던 포',sell:.08,boss:.10},
 {name:'서리 도미 소총',sell:.06},
 {name:'가오리 쇠뇌',sell:.04,wb:.10},
 {name:'심연 촉수총',sell:.10,perf:.20},
 {name:'가시 연발총',sell:.05,whips:1},
 {name:'독침 쇠뇌',sell:.04,tn:.08},
 {name:'백상 사냥총',sell:.08,pw:20},
 {name:'서리 지휘관 권총',sell:.05,wb:.10},
 {name:'빙하 군주 산탄총',sell:.07,perf:.15},
 {name:'북극 대왕 소총',sell:.10,boss:.08},
 {name:'용암 농어 소총',sell:.08},
 {name:'불꽃 뱀장어 포',sell:.06,tn:.08},
 {name:'마그마 리바이어던 포',sell:.12,boss:.12},
 {name:'화염 복어 산탄총',sell:.07,wb:.12},
 {name:'용암 가오리 쇠뇌',sell:.07,perf:.20},
 {name:'지옥 사냥총',sell:.12,boss:.10}
];
TROPHY.forEach((t,i)=>{t.k='t'+i;t.trophy=1;t.desc=gunDesc(t);});
const ALLG=GUNS.concat(TROPHY);
const PITY=25;
const LOCKHINT=['','산호초를 열면 해금','심해를 열면 해금','첫 지도를 클리어하면 해금'];
const CHEST={name:'난파선 보물상자',w:14,h:11,c:'#8a5428',b:'#c9a227',spd:6,st:1,pw:.1,val:40,calm:1,shape:'chest'};
const CHALL=[
 {id:'perfect',name:'완벽한 사슬꾼',desc:'완벽 트릭샷 15번',goal:15,rw:1},
 {id:'whip3',name:'채찍 장인',desc:'채찍을 최대 횟수로 쳐서 팔기 20번',goal:20,rw:1},
 {id:'tense',name:'아슬아슬한 줄타기',desc:'장력 85% 이상을 견디고 잡기 8번',goal:8,rw:1},
 {id:'mut',name:'돌연변이 사냥꾼',desc:'돌연변이 물고기 5마리',goal:5,rw:2},
 {id:'gold',name:'황금을 낚는 자',desc:'황금 물고기 1마리',goal:1,rw:3},
 {id:'chest',name:'보물 탐험가',desc:'보물상자 5개',goal:5,rw:2},
 {id:'boss',name:'보스 슬레이어',desc:'보스 3마리',goal:3,rw:2},
 {id:'deep',name:'심해 어부',desc:'심해 구역에서 물고기 30마리',goal:30,rw:2},
 {id:'ice',name:'얼음 낚시꾼',desc:'얼어붙은 만에서 물고기 60마리',goal:60,rw:3},
 {id:'total',name:'베테랑',desc:'물고기 150마리',goal:150,rw:2},
 {id:'lava',name:'화산 낚시꾼',desc:'화산 해역에서 물고기 60마리',goal:60,rw:3},
 {id:'farm',name:'양식업자',desc:'양식장 수확 10번',goal:10,rw:2}
];
const UPG=[
 {k:'len',name:'사슬 길이',desc:'더 깊은 곳까지 닿는다',max:4,cost:[40,150,400,900],eff:l=>`최대 수심 ${120+55*l-22}m`},
 {k:'str',name:'사슬 강도',desc:'장력이 천천히 찬다',max:6,cost:[30,90,220,500,1000,2000],eff:l=>`장력 증가 ${Math.round(100/(1+.28*l))}%`},
 {k:'reel',name:'감는 힘',desc:'물고기 체력을 빨리 깎는다',max:6,cost:[30,80,200,450,900,1800],eff:l=>`감기 ${Math.round((1+.3*l)*100)}%`},
 {k:'hook',name:'갈고리 크기',desc:'물고기에 더 잘 걸린다',max:4,cost:[25,70,180,400],eff:l=>`판정 ${(5+1.6*l).toFixed(1)}`},
 {k:'luck',name:'거래 솜씨',desc:'물고기를 비싸게 판다',max:5,cost:[50,140,320,700,1500],eff:l=>`판매가 ${Math.round((1+.15*l)*100)}%`}
];

/* ---------- 상태 ---------- */
const KEY='chainfish_save_v1';
const MPROG=()=>({unlocked:1,bossDone:[false,false,false],extra:[false,false,false],catches:[0,0,0],ended:false});
const S={t:0,gold:0,upg:{len:0,str:0,reel:0,hook:0,luck:0},map:0,mp:[MPROG(),MPROG(),MPROG()],
  guns:ALLG.map(()=>false),gun:-1,bp:[0,0,0,0],target:-1,pity:0,ch:{},chDone:{},goldCaught:0,mutCaught:0,total:0,playtime:0,shake:0,quests:[],cx:{},mutSeen:{},rec:{best:0,combo:0,gull:0,harvest:0,qdone:0,coreUsed:0},farm:{pens:2,list:[null,null,null,null,null,null]},opt:{autoAim:false},tunnel:false,cores:0,coreFail:0,
  get unlocked(){return this.mp[this.map].unlocked;},set unlocked(v){this.mp[this.map].unlocked=v;},
  get bossDone(){return this.mp[this.map].bossDone;},
  get extraDone(){return this.mp[this.map].extra;},
  get catches(){return this.mp[this.map].catches;},
  get ended(){return this.mp[this.map].ended;},set ended(v){this.mp[this.map].ended=v;}};
const ui={shop:false,intro:true,ending:false,maps:false,farm:false,journal:false,settings:false,tab:0,jtab:0,pick:-1};
const panelOpen=()=>ui.shop||ui.maps||ui.farm||ui.journal||ui.settings;
const mapOpen=i=>i===0||(i>0&&i<MAPS.length&&S.mp[i-1].ended);
const zname=z=>MAPS[S.map].zones[z];
const gun=()=>S.gun>=0&&S.guns[S.gun]?ALLG[S.gun]:null;
function gunOpen(k){
  const p0=S.mp[0];
  if(k===0)return true;
  if(k===1)return p0.unlocked>=2||p0.ended;
  if(k===2)return p0.unlocked>=3||p0.ended;
  if(k===3)return p0.ended;
  return false;
}
function targetGun(){
  const ok=k=>k>=0&&k<GUNS.length&&!S.guns[k]&&S.bp[k]<GUNS[k].bp&&gunOpen(k);
  if(ok(S.target))return S.target;
  for(let k=0;k<GUNS.length;k++)if(ok(k))return k;
  return -1;
}
const gv=k=>{const g=gun();return g&&g[k]!=null?g[k]:0;};
const hk={st:'idle',x:ANCHOR.x,y:ANCHOR.y,vx:0,vy:0,fish:null,tension:0,stun:0,dive:null};
const inp={down:false,pressed:false,lock:false,sx:ANCHOR.x+70,sy:WATER+30};
const cam={y:0};
const fishes=[],parts=[],floats=[];
let whipT=0,spawnT=0,lastBarrierToast=-99,lastZone=0;

const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rnd=(a,b)=>a+Math.random()*(b-a);
const TUNNEL=100000;
const chainLen=()=>S.tunnel?Math.max(120+55*S.upg.len,480):120+55*S.upg.len;
const strMul=()=>1+.28*S.upg.str;
const reelPow=()=>1+.3*S.upg.reel;
const hookR=()=>5+1.6*S.upg.hook;
const luckMul=()=>1+.15*S.upg.luck+gv('sell');
const maxWhips=()=>3+gv('whips');
const limitY=()=>S.unlocked<2?BARRIERS[0]-3:S.unlocked<3?BARRIERS[1]-3:SEABED-4;
const obs=[];
const ev={gull:null,gullT:rnd(40,70),storm:0,stormT:rnd(100,170),flash:0,school:0,schoolT:rnd(120,200),wasNight:false};
const DAY=300;
function dark(){const c=(S.t/DAY)%1,k=.5-.5*Math.cos(c*6.2832);return clamp((k-.6)*3.5,0,1);}
let shotCd=0;

let reloading=false;
function snapshot(){return {gold:S.gold,upg:S.upg,map:S.map,mp:S.mp,guns:S.guns,gun:S.gun,bp:S.bp,pity:S.pity,target:S.target,ch:S.ch,chDone:S.chDone,quests:S.quests,cx:S.cx,mutSeen:S.mutSeen,rec:S.rec,farm:S.farm,opt:S.opt,tunnel:S.tunnel,cores:S.cores,coreFail:S.coreFail,goldCaught:S.goldCaught,mutCaught:S.mutCaught,total:S.total,playtime:Math.round(S.playtime)};}
function save(){if(reloading)return;try{localStorage.setItem(KEY,JSON.stringify(snapshot()));}catch(e){}cloud.dirty=true;}
const num=v=>Number.isFinite(v)?v:0;
function loadProg(p,d){
  if(!d||typeof d!=='object')return;
  p.unlocked=clamp(Math.round(num(d.unlocked))||1,1,3);
  p.ended=!!d.ended;
  if(Array.isArray(d.bossDone))for(let i=0;i<3;i++)p.bossDone[i]=!!d.bossDone[i];
  if(Array.isArray(d.catches))for(let i=0;i<3;i++)p.catches[i]=Math.max(0,num(d.catches[i]));
  if(Array.isArray(d.extra))for(let i=0;i<3;i++)p.extra[i]=!!d.extra[i];
}
function load(){
  try{
    const d=JSON.parse(localStorage.getItem(KEY)||'null'); if(!d)return false;
    S.gold=Math.max(0,num(d.gold));S.total=num(d.total);S.playtime=num(d.playtime);
    S.goldCaught=Math.max(0,num(d.goldCaught));S.mutCaught=Math.max(0,num(d.mutCaught));
    if(Array.isArray(d.mp)){for(let i=0;i<MAPS.length;i++)loadProg(S.mp[i],d.mp[i]);}
    else loadProg(S.mp[0],d);
    S.map=clamp(Math.round(num(d.map)),0,MAPS.length-1);
    if(S.map>0&&!mapOpen(S.map))S.map=0;
    if(Array.isArray(d.guns))for(let i=0;i<ALLG.length;i++)S.guns[i]=!!d.guns[i];
    S.pity=Math.max(0,Math.round(num(d.pity)));
    S.target=Number.isInteger(d.target)?d.target:-1;
    if(d.ch&&typeof d.ch==='object')for(const c of CHALL){S.ch[c.id]=Math.max(0,num(d.ch[c.id]));S.chDone[c.id]=!!(d.chDone&&d.chDone[c.id]);}
    if(Array.isArray(d.bp))for(let i=0;i<GUNS.length;i++)S.bp[i]=clamp(Math.round(num(d.bp[i])),0,GUNS[i].bp);
    S.gun=Math.round(num(d.gun));
    if(!(S.gun>=0&&S.gun<ALLG.length&&S.guns[S.gun]))S.gun=-1;
    if(d.upg)for(const u of UPG)S.upg[u.k]=clamp(Math.round(num(d.upg[u.k])),0,u.max);
    const known=new Set(TYPES.concat(BOSSES).map(t=>t.name));
    if(d.cx&&typeof d.cx==='object')for(const k of Object.keys(d.cx)){const c=d.cx[k];if(known.has(k)&&c&&typeof c==='object')S.cx[k]={n:Math.max(1,Math.round(num(c.n))),best:Math.max(0,num(c.best))};}
    if(d.mutSeen&&typeof d.mutSeen==='object')for(const m of MUTS)S.mutSeen[m.k]=!!d.mutSeen[m.k];
    if(d.rec&&typeof d.rec==='object')for(const k of Object.keys(S.rec))S.rec[k]=Math.max(0,num(d.rec[k]));
    if(Array.isArray(d.quests))S.quests=d.quests.slice(0,3).filter(q=>q&&QTYPES.includes(q.t)).map(q=>({t:q.t,sp:typeof q.sp==='string'?q.sp:'',goal:Math.max(1,num(q.goal)),p:Math.max(0,num(q.p)),gold:Math.max(0,num(q.gold)),pc:clamp(num(q.pc),0,1)}));
    S.tunnel=!!d.tunnel;S.cores=Math.max(0,Math.round(num(d.cores)));S.coreFail=clamp(Math.round(num(d.coreFail)),0,10);
    if(d.opt&&typeof d.opt==='object')S.opt.autoAim=!!d.opt.autoAim;
    if(d.farm&&typeof d.farm==='object'){
      S.farm.pens=clamp(Math.round(num(d.farm.pens))||2,2,6);
      if(Array.isArray(d.farm.list))for(let i=0;i<6;i++){const p=d.farm.list[i];S.farm.list[i]=(p&&spInfo(p.sp)&&num(p.T)>0)?{sp:p.sp,t0:num(p.t0),T:num(p.T),feeds:clamp(Math.round(num(p.feeds)),0,3),mut:MUTS.some(m=>m.k===p.mut)?p.mut:null}:null;}
    }
    return true;
  }catch(e){return false;}
}

/* ---------- 소리 ---------- */
let AC=null,muted=false;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}return AC;}
function tone(f,d,type,vol,sl,delay){
  const c=AC;if(!c)return;const t=c.currentTime+(delay||0);
  const o=c.createOscillator(),g=c.createGain();o.type=type||'square';
  o.frequency.setValueAtTime(f,t);
  if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(20,f+sl),t+d);
  g.gain.setValueAtTime(vol||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02);
}
function sfx(n,a){
  if(muted||!AC)return;
  try{
    switch(n){
      case'cast':tone(420,.18,'triangle',.06,-250);break;
      case'splash':tone(220,.16,'sawtooth',.05,-140);break;
      case'hook':tone(520,.08,'square',.05);tone(780,.1,'square',.05,0,.07);break;
      case'thrash':tone(90,.25,'sawtooth',.06,-30);break;
      case'snap':tone(320,.3,'sawtooth',.08,-280);break;
      case'launch':tone(300,.25,'triangle',.06,500);break;
      case'whip':tone(480+(a||1)*130,.12,'square',.06,200);break;
      case'sell':[660,880,1100].forEach((f,i)=>tone(f,.1,'square',.045,0,i*.06));break;
      case'boss':tone(80,.7,'sawtooth',.09,-30);tone(60,.7,'square',.06,-20,.1);break;
      case'unlock':[440,554,659,880,1108].forEach((f,i)=>tone(f,.14,'square',.05,0,i*.08));break;
      case'shot':tone(160,.12,'sawtooth',.09,-120);tone(1000,.06,'square',.04,-700);break;
      case'gold':[784,988,1175,1568,1975].forEach((f,i)=>tone(f,.12,'triangle',.06,0,i*.07));break;
      case'bp':tone(660,.09,'square',.05);tone(990,.14,'square',.05,0,.09);break;
      case'zap':tone(900,.2,'sawtooth',.05,-700);tone(300,.2,'square',.04,300,.05);break;
      case'boom':tone(70,.4,'sawtooth',.1,-40);tone(140,.3,'square',.06,-100);break;
      case'thunder':tone(60,.8,'sawtooth',.07,-30);break;
      case'gull':tone(1400,.1,'triangle',.05,-500);tone(1200,.12,'triangle',.05,-400,.1);break;
      case'harv':[523,659,784].forEach((f,i)=>tone(f,.1,'triangle',.05,0,i*.06));break;
      case'craft':[330,415,523,659,830,1046].forEach((f,i)=>tone(f,.12,'square',.05,0,i*.07));break;
    }
  }catch(e){}
}

/* ---------- 파티클 ---------- */
function addP(o){parts.push(o);if(parts.length>400)parts.shift();}
function splash(x,y,n){for(let i=0;i<n;i++)addP({k:'drop',x,y,vx:rnd(-45,45),vy:rnd(-110,-30),life:rnd(.4,.8),max:.8,col:Math.random()<.5?'#ffffff':'#9fe0ff',s:1});}
function bubble(x,y){addP({k:'bub',x:x+rnd(-2,2),y,vx:0,vy:rnd(-30,-14),life:rnd(.6,1.4),max:1.4,col:'#cfeeff',s:Math.random()<.3?2:1,ph:Math.random()*6});}
function spark(x,y,n,col){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=rnd(30,110);addP({k:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,life:rnd(.2,.5),max:.5,col,s:1});}}
function coins(x,y,n){for(let i=0;i<n;i++)addP({k:'coin',x,y,vx:rnd(-50,50),vy:rnd(-130,-60),life:rnd(.7,1.1),max:1.1,col:'#ffd23f',s:2});}
function links(x,y,n){for(let i=0;i<n;i++)addP({k:'link',x,y,vx:rnd(-40,40),vy:rnd(-60,0),life:rnd(.6,1.2),max:1.2,col:'#aab2c2',s:2});}
function floatTxt(x,y,txt,col){floats.push({x,y,txt,col,life:1.2});}
function updateParts(dt){
  for(let i=parts.length-1;i>=0;i--){
    const p=parts[i];p.life-=dt;if(p.life<=0){parts.splice(i,1);continue;}
    if(p.k==='bub'){p.x+=Math.sin(S.t*4+p.ph)*6*dt;p.y+=p.vy*dt;if(p.y<WATER){parts.splice(i,1);}}
    else{
      p.vy+=(p.k==='spark'?120:260)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.k==='coin'&&p.y>DECK_Y&&p.vy>0){p.y=DECK_Y;p.vy*=-.4;}
    }
  }
  for(let i=floats.length-1;i>=0;i--){const f=floats[i];f.life-=dt;f.y-=16*dt;if(f.life<=0)floats.splice(i,1);}
}

/* ---------- 물고기 ---------- */
function makeFish(d,edge,plain){
  const zn=ZONES[d.z],y0=WATER+zn.a+d.h/2+2,y1=WATER+zn.b-d.h/2-2,dir=Math.random()<.5?-1:1;
  const f={d,name:d.name,z:d.z,boss:!!d.boss,w:d.w,h:d.h,c:d.c,b:d.b,shape:d.shape,
    spd:d.spd*rnd(.85,1.15),maxSt:d.st,stam:d.st,pw:d.pw,val:d.val,calmDur:d.calm,thrDur:d.thr||(.7+d.pw*.35),
    x:edge?(dir>0?-30:W+30):rnd(20,W-20),y:rnd(y0,Math.max(y0+1,y1)),y0,y1,dir,st:'swim',
    seed:Math.random()*10,wf:rnd(1,2.5),wa:rnd(4,10),turnT:rnd(2,7),cool:0,
    phase:'calm',phT:0,whips:0,bonus:0,rot:0,tdx:1,tdy:0,mut:null,gold:0};
  if(!plain&&!d.boss&&Math.random()<.07+.03*d.z+(S.map?.03:0)+(dark()>.5?.06:0))applyMut(f,MUTS[(Math.random()*MUTS.length)|0]);
  return f;
}
function applyMut(f,m){
  f.mut=m;f.name=m.name+' '+f.name;
  f.w=Math.round(f.w*m.sc);f.h=Math.round(f.h*m.sc);
  f.maxSt=f.stam=+(f.maxSt*m.st).toFixed(2);
  f.pw*=(m.pw||1);f.val=Math.round(f.val*m.val);f.spd*=(m.spd||1);f.calmDur*=(m.calm||1);
  if(m.tint)f.c=m.tint;
  if(!f.d.thr)f.thrDur=.7+f.pw*.35;
}
function pickType(z){
  const list=TYPES.filter(t=>t.m===S.map&&t.z===z);let tot=0;list.forEach(t=>tot+=t.wt);
  let r=Math.random()*tot;for(const t of list){r-=t.wt;if(r<=0)return t;}return list[0];
}
function removeFish(f){const i=fishes.indexOf(f);if(i>=0)fishes.splice(i,1);}
function initFish(){fishes.length=0;for(let z=0;z<S.unlocked;z++)for(let i=0;i<7;i++)fishes.push(makeFish(pickType(z),false));initObs();ev.school=0;ev.gull=null;}
function spawnBoss(z,extra,rem){
  const def=BOSSES.find(b=>b.m===S.map&&b.z===z&&!!b.extra===!!extra);if(!def)return;
  const f=makeFish(def,true);f.extra=!!extra;f.y=(f.y0+f.y1)/2;
  if(rem){f.rematch=1;f.maxSt=f.stam=+(f.maxSt*1.4).toFixed(1);f.pw*=1.15;f.val=Math.round(f.val*1.5);f.name+=' (재도전)';}
  fishes.push(f);
  toast((extra?'⚠ 수배 보스 출현! ':'⚠ 보스 출현! ')+f.name,3200);sfx('boss');S.shake=8;
  cutin(f.name,rem?'— 재도전 —':extra?'— 수배 보스 —':'— 보스 출현 —');quip('boss',true);
}
function spawnChest(){
  const z=(Math.random()*S.unlocked)|0;
  const val=Math.round(40*(1+z*2)*(1+S.map*3));
  const f=makeFish(Object.assign({},CHEST,{z,m:S.map,val}),true,true);
  f.chest=1;f.life=60;fishes.push(f);
  toast('난파선 보물상자 발견! 갈고리로 건져 올려',3200);sfx('bp');quip('chest');
}
function spawnGold(){
  const z=(Math.random()*S.unlocked)|0,base=pickType(z),f=makeFish(base,true,true);
  f.gold=1;f.name='황금 '+base.name;f.c='#ffcf2a';f.b='#fff2a8';
  f.val=Math.max(300,Math.round(base.val*12));f.spd*=2.2;
  f.maxSt=f.stam=+(base.st*1.2+3).toFixed(2);f.pw=Math.max(f.pw*1.2,.8);f.thrDur=.7+f.pw*.35;
  f.life=50;fishes.push(f);
  toast('✨ 황금 물고기 출현! 놓치지 마!',3400);sfx('gold');quip('gold');
}
function updateFish(dt){
  for(const f of fishes){
    if(f.st!=='swim')continue;
    f.cool=Math.max(0,f.cool-dt);
    if(f.school){f.life-=dt;if(f.life<=0){f.dead=1;continue;}}
    let spd=f.spd*(f.cool>0?2.4:1);
    const dx=hk.x-f.x,dy=hk.y-f.y;
    if(f.chest){
      f.life-=dt;
      if(f.life<=0){f.dead=1;toast('보물상자가 가라앉았다...',2000);continue;}
      if(Math.random()<dt*3)addP({k:'spark',x:f.x+rnd(-f.w/2,f.w/2),y:f.y+rnd(-f.h/2,f.h/2),vx:0,vy:-12,life:.5,max:.5,col:'#9fe8ff',s:1});
    }else if(f.gold){
      f.life-=dt;f.dashT=Math.max(0,(f.dashT||0)-dt);f.rollT=Math.max(0,(f.rollT||0)-dt);
      if(f.life<=0){f.dead=1;toast('황금 물고기가 사라졌다...',2000);continue;}
      if(f.dashT>0)spd*=2.2;
      else if(hk.st==='sink'&&f.rollT<=0&&Math.abs(dx)<60&&Math.abs(dy)<35){
        f.rollT=2.5;if(Math.random()<.5){f.dashT=.7;f.dir=dx>0?-1:1;}
      }
      if(Math.random()<dt*14)addP({k:'spark',x:f.x+rnd(-f.w/2,f.w/2),y:f.y+rnd(-f.h/2,f.h/2),vx:0,vy:-14,life:.5,max:.5,col:'#ffe27a',s:1});
    }else{
      if(hk.st==='sink'&&f.cool<=0&&Math.abs(dx)<60&&Math.abs(dy)<35){f.dir=dx>0?1:-1;f.y+=Math.sign(dy)*Math.min(Math.abs(dy),10)*dt;}
      if(f.mut&&f.mut.k==='volt'&&Math.random()<dt*4)spark(f.x+rnd(-f.w/2,f.w/2),f.y+rnd(-f.h/2,f.h/2),1,'#ffe94a');
    }
    f.x+=f.dir*spd*dt;
    f.y+=Math.sin(S.t*f.wf+f.seed)*f.wa*dt;
    f.y=clamp(f.y,f.y0,f.y1);
    if(f.dir>0&&f.x>W+40)f.x=-40;
    if(f.dir<0&&f.x<-40)f.x=W+40;
    f.turnT-=dt;if(f.turnT<=0){f.turnT=rnd(3,8);if(Math.random()<.35)f.dir*=-1;}
  }
  for(let i=fishes.length-1;i>=0;i--)if(fishes[i].dead)fishes.splice(i,1);
}
function spawnLogic(dt){
  spawnT-=dt;if(spawnT>0)return;spawnT=1.1;
  if(!fishes.some(f=>f.gold)&&Math.random()<.005){spawnGold();return;}
  if(!fishes.some(f=>f.chest)&&Math.random()<.008){spawnChest();return;}
  for(let z=0;z<S.unlocked;z++){
    if(!S.bossDone[z]&&S.catches[z]>=NEED&&!fishes.some(f=>f.boss&&f.z===z)){spawnBoss(z);return;}
  }
  if(!fishes.some(f=>f.boss)){
    for(let z=0;z<S.unlocked;z++){
      if(S.bossDone[z]&&!S.extraDone[z]&&Math.random()<.012){spawnBoss(z,true);return;}
    }
  }
  for(let z=0;z<S.unlocked;z++){
    const cnt=fishes.filter(f=>f.z===z&&!f.boss&&!f.gold&&!f.chest&&!f.school&&f.st!=='air').length;
    if(cnt<7){fishes.push(makeFish(pickType(z),true));return;}
  }
}

/* ---------- 말풍선 / 컷인 ---------- */
const QUIPS={
 snap:['으아악! 사슬이 끊어졌다!','아이고, 내 사슬...','장력을 보면서 하자, 장력을.'],
 gold:['황금이다!! 이건 운명이야!','집에 갈 수 있겠는데?!'],
 boss:['저건... 보통 물고기가 아니야!','침착하자. 사슬은 튼튼하다.','이건 낚시가 아니라 전쟁이다.'],
 chest:['난파선 보물이다!','상자 안엔 뭐가 있을까?'],
 storm:['폭풍이다! 그래도 낚시는 계속된다!','파도가 거칠어졌어!'],
 night:['해가 졌다. 랜턴을 켜자.','밤에는 이상한 놈들이 나온다던데.'],
 gullS:['내 물고기 내놔, 이 도둑 갈매기!','으악, 물고기가!'],
 gullK:['명중! 새 사냥 완료.','날 건드리지 마라, 갈매기!'],
 gullA:['저 갈매기... 눈빛이 수상한데?'],
 harvest:['양식은 인내심이지.','오늘의 수확물!'],
 school:['물고기 떼다! 대박이야!','바다가 온통 물고기네!'],
 perfect:['완벽한 트릭샷!','이게 사슬의 맛이지!'],
 big:['오늘 장사 잘 되는데?','집이 가까워진다!'],
 jelly:['앗, 따가워! 해파리다!','저 해파리는 피해 다니자.'],
 mine:['으악, 기뢰?! 누가 이런 걸!','쾅! 귀가 먹먹하다...'],
 bite:['물렸다!!','상어가 문다! 놔야 했는데!'],
 idle:['집에 가고 싶다...','술은 이제 끊어야지.','오늘도 사슬은 무겁다.','갈매기가 비웃는 것 같다.']
};
let lastQuip=-99;
function quip(k,force){
  const a=QUIPS[k];if(!a||(!force&&S.t-lastQuip<5))return;
  lastQuip=S.t;const q=$('quip');q.textContent=a[(Math.random()*a.length)|0];
  q.classList.add('on');
  setTimeout(()=>q.classList.remove('on'),2600);
}
function cutin(name,sub){
  const c=$('cutin');$('cutName').textContent=name;$('cutSub').textContent=sub;
  c.classList.remove('on');void c.offsetWidth;c.classList.add('on');
  setTimeout(()=>c.classList.remove('on'),2300);
}

/* ---------- 퀘스트 / 도감 ---------- */
const QTYPES=['catch','mut','perfect','gull','harvest','earn'];
const mBase=()=>1+S.map*3;
function newQuest(avoid){
  avoid=avoid||[];
  const kinds=['catch','catch','mut','perfect','gull','harvest','earn'].filter(k=>!avoid.includes(k));
  const k=kinds.length?kinds[(Math.random()*kinds.length)|0]:'catch';
  const b=mBase(),q={t:k,p:0,goal:1,gold:0,pc:0,sp:''};
  if(k==='catch'){
    const list=TYPES.filter(x=>x.m===S.map&&x.z<S.unlocked),x=list[(Math.random()*list.length)|0];
    q.sp=x.name;q.goal=3+((Math.random()*4)|0);q.gold=Math.round(x.val*q.goal*2.5);q.pc=.2;
  }else if(k==='mut'){q.goal=2;q.gold=300*b;q.pc=.4;}
  else if(k==='perfect'){q.goal=4+((Math.random()*3)|0);q.gold=70*b*q.goal;q.pc=.2;}
  else if(k==='gull'){q.goal=1+((Math.random()*2)|0);q.gold=150*b*q.goal;q.pc=.3;}
  else if(k==='harvest'){q.goal=1+((Math.random()*2)|0);q.gold=200*b*q.goal;q.pc=.3;}
  else{q.goal=Math.round(600*b*rnd(1,2)/50)*50;q.gold=Math.round(q.goal*.5);q.pc=.25;}
  return q;
}
const otherKinds=(i)=>S.quests.filter((_,j)=>j!==i).map(x=>x.t==='catch'?'':x.t);
function fillQuests(){
  S.quests=S.quests.filter(q=>q&&q.t);
  while(S.quests.length<3)S.quests.push(newQuest(otherKinds(-1)));
}
function qDesc(q){
  switch(q.t){
    case'catch':return `${q.sp} ${q.goal}마리 잡기`;
    case'mut':return `돌연변이 ${q.goal}마리 잡기`;
    case'perfect':return `완벽 트릭샷 ${q.goal}번`;
    case'gull':return `도둑갈매기 ${q.goal}마리 격추`;
    case'harvest':return `양식장 수확 ${q.goal}번`;
    default:return `골드 ${q.goal} G 벌기`;
  }
}
function qEvt(t,sp,n){
  n=n||1;
  for(let i=0;i<S.quests.length;i++){
    const q=S.quests[i];
    if(q.t!==t||(t==='catch'&&q.sp!==sp))continue;
    q.p=Math.min(q.goal,q.p+n);
    if(q.p>=q.goal){
      S.gold+=q.gold;S.rec.qdone++;
      toast(`퀘스트 완료! ${qDesc(q)} → +${q.gold} G`,3000);sfx('unlock');
      S.quests[i]=newQuest(otherKinds(i));
      if(Math.random()<q.pc)addPieces(1);
    }
  }
}
function cxAdd(name,val){
  const c=S.cx[name]||(S.cx[name]={n:0,best:0});
  if(!c.n)toast('도감 등록: '+name,2200);
  c.n++;c.best=Math.max(c.best,val);
}

/* ---------- 장애물 (해파리 / 기뢰) ---------- */
function addObs(k,z){
  const zn=ZONES[z];
  obs.push({k,z,x:rnd(30,W-30),y:WATER+rnd(zn.a+12,zn.b-12),vx:k==='jelly'?rnd(8,16)*(Math.random()<.5?-1:1):0,r:k==='jelly'?6:5,ph:Math.random()*6,cd:0});
}
function initObs(){
  obs.length=0;
  for(let z=0;z<S.unlocked;z++){addObs('jelly',z);if(S.map>0)addObs('jelly',z);if(z>=1)addObs('mine',z);}
}
function updateObs(dt){
  for(const o of obs){
    o.cd=Math.max(0,o.cd-dt);
    if(o.k==='jelly'){
      o.x+=o.vx*dt;if(o.x<10||o.x>W-10)o.vx*=-1;
      const zn=ZONES[o.z];o.y=clamp(o.y+Math.sin(S.t*1.4+o.ph)*6*dt,WATER+zn.a+8,WATER+zn.b-8);
    }
  }
}
function checkObs(){
  if(hk.st!=='sink')return;
  for(const o of obs){
    if(o.cd>0)continue;
    if(Math.hypot(hk.x-o.x,hk.y-o.y)<o.r+3){hitObs(o);return;}
  }
}
function hitObs(o){
  if(o.k==='jelly'){
    hk.stun=.8;hk.vy=-40;o.cd=2.5;spark(hk.x,hk.y,12,'#f0a0ff');sfx('zap');S.shake=Math.max(S.shake,3);
    toast('해파리에 쏘였다! 잠깐 조종 불능',1600);quip('jelly');
  }else{
    hk.stun=.5;hk.y=Math.max(WATER+2,hk.y-34);hk.vy=-30;S.shake=Math.max(S.shake,8);
    spark(o.x,o.y,24,'#ffb04a');splash(o.x,o.y,10);sfx('boom');
    const zn=ZONES[o.z];o.x=rnd(30,W-30);o.y=WATER+rnd(zn.a+12,zn.b-12);o.cd=10;
    toast('기뢰 폭발! 갈고리가 튕겨 올라갔다',1800);quip('mine');
  }
}

/* ---------- 바다의 사건 ---------- */
function maybeGull(){
  if(ev.gull||ev.gullT>0)return;
  if(Math.random()>.35){ev.gullT=8;return;}
  const side=Math.random()<.5?-1:1;
  ev.gull={x:BOAT_X+side*130,y:rnd(10,30),vx:0,side,state:'chase',life:8,ph:Math.random()*6};
  toast('도둑갈매기다! 쏴서 떨어뜨려!',2000);quip('gullA',true);
}
function killGull(){
  const g=ev.gull;if(!g)return;
  if(gun())tracer(g.x,g.y);else sfx('gull');
  S.rec.gull++;qEvt('gull');
  const v=40*mBase();S.gold+=v;floatTxt(g.x,g.y,'+'+v,'#ffd23f');coins(g.x,g.y,6);spark(g.x,g.y,10,'#ffffff');
  ev.gull=null;ev.gullT=rnd(40,80);quip('gullK',true);
}
function startSchool(){
  const z=(Math.random()*S.unlocked)|0,dir=Math.random()<.5?-1:1;
  ev.school=25;ev.schoolT=rnd(150,260);
  let by=null;
  for(let i=0;i<12;i++){
    const f=makeFish(pickType(z),true,true);
    if(by===null)by=rnd(f.y0,f.y1);
    f.dir=dir;f.x=dir>0?-20-i*9:W+20+i*9;f.y=clamp(by+rnd(-12,12),f.y0,f.y1);
    f.school=1;f.life=40;f.turnT=999;f.val=Math.round(f.val*1.4);fishes.push(f);
  }
  toast('물고기 떼 출현! 대박 타임',2800);sfx('unlock');quip('school',true);
}
function updateEvents(dt){
  if(!ev.gull)ev.gullT-=dt;
  else{
    const g=ev.gull;
    if(g.state==='chase'){
      const f=hk.st==='air'&&hk.fish?hk.fish:null,tx=f?f.x:BOAT_X+g.side*30,ty=f?f.y:22;
      const dx=tx-g.x,dy=ty-g.y,d=Math.hypot(dx,dy)||1,sp=f?120:55;
      g.x+=dx/d*sp*dt;g.y+=dy/d*sp*dt;g.life-=dt*(f?1:3);
      if(f&&d<11&&!f.stolen){
        f.stolen=true;f.val=Math.round(f.val*.7);
        floatTxt(f.x,f.y-6,'-30','#ff6a5a');toast('도둑갈매기가 물고기를 물어갔다! (-30%)',2200);sfx('gull');quip('gullS',true);
        g.state='flee';g.vx=(g.x>BOAT_X?1:-1)*90;
      }else if(g.life<=0){g.state='flee';g.vx=(g.x>BOAT_X?1:-1)*80;}
    }else{g.x+=g.vx*dt;g.y-=18*dt;}
    if(g.x<-40||g.x>W+40||g.y<-30){ev.gull=null;ev.gullT=rnd(40,90);}
  }
  if(ev.storm>0){
    ev.storm-=dt;ev.flash=Math.max(0,ev.flash-dt);
    if(Math.random()<dt*.22){ev.flash=.2;sfx('thunder');S.shake=Math.max(S.shake,3);}
    if(ev.storm<=0){ev.stormT=rnd(110,200);toast('폭풍이 지나갔다',2000);}
  }else{
    ev.stormT-=dt;
    if(ev.stormT<=0){ev.storm=35;toast('폭풍우! 판매가 +30% · 조준이 흔들린다',3200);sfx('thunder');quip('storm',true);}
  }
  const nt=dark()>.5;
  if(nt!==ev.wasNight){ev.wasNight=nt;if(nt){toast('밤이 됐다 — 돌연변이가 더 자주 나온다',3000);quip('night',true);}else toast('해가 떴다',1800);}
  if(ev.school>0)ev.school-=dt;
  else{ev.schoolT-=dt;if(ev.schoolT<=0&&!fishes.some(f=>f.boss))startSchool();}
}

/* ---------- 배경음 (WebAudio 간단 시퀀서) ---------- */
const SCALES=[[0,2,4,7,9],[0,3,5,7,10],[0,1,5,7,8]],ROOT=[196,174.6,155.6];
let bgmT=0,bgmStep=0;
function bgm(dt){
  if(muted||!AC||ui.intro)return;
  bgmT-=dt;if(bgmT>0)return;
  bgmT=hk.st==='hooked'?.3:.45;
  try{
    const sc=SCALES[S.map],r=ROOT[S.map];
    if(bgmStep%4===0)tone(r/2,.7,'triangle',.03);
    if(bgmStep%2===0||Math.random()<.35){
      const deg=sc[(bgmStep*3+((Math.random()*3)|0))%sc.length];
      tone(r*Math.pow(2,deg/12+(ev.storm>0?0:1)),.32,'sine',.018);
    }
  }catch(e){}
  bgmStep++;
}

/* ---------- 양식장 ---------- */
const spInfo=n=>TYPES.find(t=>t.name===n)||BOSSES.find(t=>t.name===n);
const tierOf=t=>t.z+3*t.m;
const growT=t=>t.boss?900+300*tierOf(t):120+60*tierOf(t);
const fingerCost=t=>Math.max(5,Math.round(t.val*(t.boss?.4:.35)));
const feedCost=t=>Math.max(3,Math.round(t.val*.15));
const harvVal=t=>Math.round(t.val*(t.boss?1:1.3)*luckMul());
const PEN_COST=[500,1500,4000,9000];
const fmtT=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const penLeft=p=>p.T-(Date.now()-p.t0)/1000;
/* 돌연변이 코어: 양식 중인 물고기에 주입. 확률형이며 실패하면 코어가 사라지고, 연속 실패할수록 확률이 오른다(10연패 시 확정) */
const coreRate=()=>S.coreFail>=10?1:Math.min(1,.25+.05*S.coreFail);
function giveCore(n,why){
  S.cores+=n;toast(`돌연변이 코어 +${n} (${why}) · 보유 ${S.cores}`,2600);sfx('bp');
}
function useCore(i){
  const p=S.farm.list[i];
  if(!p||i>=S.farm.pens||p.mut||penLeft(p)<=0||S.cores<1)return 0;
  S.cores--;S.rec.coreUsed++;
  if(Math.random()<coreRate()){
    const m=MUTS[(Math.random()*MUTS.length)|0];
    p.mut=m.k;S.coreFail=0;S.mutSeen[m.k]=true;
    toast(`코어 성공! ${p.sp}이(가) ${m.name} 돌연변이가 됐다`,3000);sfx('gold');return 1;
  }
  S.coreFail++;toast(`코어 실패... 코어가 사라졌다 (연속 실패 ${S.coreFail})`,2400);sfx('snap');return -1;
}
function harvest(i){
  const p=S.farm.list[i];if(!p||i>=S.farm.pens||penLeft(p)>0)return false;
  const t=spInfo(p.sp);if(!t){S.farm.list[i]=null;return false;}
  let v=harvVal(t),tag='';
  const pm=p.mut?MUTS.find(m=>m.k===p.mut):null;
  if(pm){v=Math.round(v*pm.val);tag=pm.name+' ';}
  else if(Math.random()<.01){v*=8;tag='황금 ';}
  else if(Math.random()<.08){const m=MUTS[(Math.random()*MUTS.length)|0];v=Math.round(v*m.val);tag=m.name+' ';S.mutSeen[m.k]=true;}
  v=Math.round(v);S.gold+=v;S.farm.list[i]=null;
  S.rec.harvest++;S.rec.best=Math.max(S.rec.best,v);
  toast(`${tag}${p.sp} 수확! +${v} G`,2600);sfx(tag==='황금 '?'gold':'harv');
  qEvt('harvest');qEvt('earn',null,v);chEvt('farm');
  if(Math.random()<(t.boss?.3:.15))addPieces(1);
  quip('harvest');save();
  return true;
}

/* ---------- 갈고리 / 전투 ---------- */
function cast(){
  const T=.6,dx=inp.sx-ANCHOR.x,dy=(inp.sy+cam.y)-ANCHOR.y;
  let vx=dx/T,vy=(dy-.5*G_AIR*T*T)/T;
  const sp=Math.hypot(vx,vy),MAX=300;if(sp>MAX){vx*=MAX/sp;vy*=MAX/sp;}
  hk.st='fly';hk.x=ANCHOR.x;hk.y=ANCHOR.y;hk.vx=vx;hk.vy=vy;inp.lock=true;sfx('cast');
}
function startDive(z){
  if(!S.tunnel||hk.st!=='sink'||!(z>=0&&z<S.unlocked))return;
  hk.dive=WATER+(ZONES[z].a+ZONES[z].b)/2;hk.stun=0;sfx('cast');
  toast(`터널 이동 → ${z+1}층 ${zname(z)}`,1400);
}
function constrainHook(h){
  const L=chainLen();const dx=h.x-ANCHOR.x,dy=h.y-ANCHOR.y,d=Math.hypot(dx,dy);
  if(d>L){h.x=ANCHOR.x+dx/d*L;h.y=ANCHOR.y+dy/d*L;}
  h.x=clamp(h.x,3,W-3);
  const lim=limitY();
  if(h.y>lim){
    h.y=lim;h.vy=0;
    if(S.unlocked<3&&S.t-lastBarrierToast>8){lastBarrierToast=S.t;toast('사슬 봉인! 이 구역의 보스를 쓰러뜨리면 열린다',2800);}
  }
}
function checkHit(){
  const R=hookR()*.8;
  for(const f of fishes){
    if(f.st!=='swim'||f.cool>0)continue;
    const nx=(hk.x-f.x)/(f.w/2+R),ny=(hk.y-f.y)/(f.h/2+R);
    if(nx*nx+ny*ny<1){hookFish(f);return;}
  }
}
function hookFish(f){
  f.st='hooked';f.phase='calm';f.phT=f.calmDur*rnd(.9,1.3);f.puff=0;f.biteAt=0;f.biteT=0;f.bitten=false;
  hk.fish=f;hk.st='hooked';hk.tension=0;sfx('hook');S.shake=3;spark(f.x,f.y,8,'#ffffff');
  if(f.boss)toast('보스가 걸렸다! '+f.name,2400);
  else if(f.gold)toast('황금 물고기가 걸렸다!!',2000);
  else if(f.mut)toast('돌연변이! '+f.name,1800);
  else if(f.chest){f.st='reel';hk.st='reel';toast('보물상자를 건졌다!',1800);}
}
function snap(f){
  f.st='swim';f.cool=2.2;f.stam=f.maxSt;f.dir=f.x<W/2?-1:1;
  spark(hk.x,hk.y,18,'#ffb070');links(hk.x,hk.y,8);
  hk.fish=null;hk.st='retract';hk.tension=0;sfx('snap');S.shake=7;
  toast('사슬이 끊어졌다! 장력을 조심해');quip('snap');
}
function fight(dt,hold){
  const f=hk.fish,sm=strMul()/(1-gv('tn'));
  f.phT-=dt;
  if(f.puff>0)f.puff-=dt;
  if(f.biteT>0)f.biteT-=dt;
  if(f.gold&&Math.random()<dt*16)addP({k:'spark',x:f.x+rnd(-f.w/2,f.w/2),y:f.y+rnd(-f.h/2,f.h/2),vx:0,vy:-14,life:.5,max:.5,col:'#ffe27a',s:1});
  if(f.mut&&f.mut.k==='volt'&&f.phase==='thrash'&&Math.random()<dt*20)spark(f.x,f.y,1,'#ffe94a');
  if(f.phT<=0){
    if(f.phase==='calm'){f.phase='warn';f.phT=(f.mut&&f.mut.k==='rage')?.3:.45;}
    else if(f.phase==='warn'){
      f.phase='thrash';f.phT=f.thrDur*rnd(.8,1.3);
      f.tdx=Math.random()<.5?-1:1;f.tdy=rnd(-.4,.6);sfx('thrash');S.shake=Math.max(S.shake,2);
    }else{
      f.phase='calm';f.phT=f.calmDur*rnd(.8,1.4);
      if(f.shape==='puffer'&&Math.random()<.6)f.puff=Math.min(1.4,f.phT*.7);
      if(f.shape==='shark'&&Math.random()<.5)f.biteAt=f.phT*.55;
    }
  }
  /* 상어: 칼맞춤 직전에 ! 가 뜨고, 그 순간 감고 있으면 물려서 값이 깎인다 */
  if(f.biteAt>0&&f.phase==='calm'&&f.phT<=f.biteAt){f.biteAt=0;f.biteT=.45;f.bitten=false;sfx('thrash');spark(f.x,f.y,6,'#ff6a5a');}
  if(f.phase!=='calm')f.biteAt=0;
  if(f.biteT>0&&hold&&!f.bitten){
    f.bitten=true;f.val=Math.round(f.val*.88);hk.tension+=14;
    floatTxt(f.x,f.y-10,'-12','#ff6a5a');S.shake=Math.max(S.shake,4);sfx('snap');quip('bite');
  }
  if(f.phase==='thrash'){
    const sp=(60+55*f.pw)*(f.shape==='ray'?1.9:1);
    f.x+=f.tdx*sp*dt;f.y+=f.tdy*sp*dt;f.dir=f.tdx>0?1:-1;
    if(f.x<16||f.x>W-16)f.tdx*=-1;
    if(hold){hk.tension+=85*f.pw/sm*dt;}else{hk.tension-=35*dt;f.stam=Math.min(f.maxSt,f.stam+f.maxSt*.03*dt);}
    if(Math.random()<dt*25)bubble(f.x,f.y);
  }else{
    f.x+=Math.sin(S.t*3+f.seed)*8*dt;f.y+=Math.cos(S.t*2.3+f.seed)*5*dt;
    if(hold){
      if(f.puff>0){hk.tension+=24*f.pw/sm*dt;if(Math.random()<dt*10)spark(f.x,f.y-f.h/2,1,'#fff6c0');}
      else f.stam-=reelPow()*dt;
      hk.tension+=8*f.pw/sm*dt;
      f.x+=(ANCHOR.x+34-f.x)*.25*dt;f.y+=(WATER+26-f.y)*.2*dt;
      if(Math.random()<dt*12)bubble(f.x,f.y);
    }else{
      hk.tension-=30*dt;f.stam=Math.min(f.maxSt,f.stam+f.maxSt*.015*dt);
    }
  }
  hk.tension=clamp(hk.tension,0,100);
  f.maxTn=Math.max(f.maxTn||0,hk.tension);
  f.x=clamp(f.x,12,W-12);f.y=clamp(f.y,WATER+8,limitY()-4);
  const dx=f.x-ANCHOR.x,dy=f.y-ANCHOR.y,d=Math.hypot(dx,dy),L=chainLen();
  if(d>L){f.x=ANCHOR.x+dx/d*L;f.y=ANCHOR.y+dy/d*L;}
  hk.x=f.x+f.dir*f.w*.45;hk.y=f.y;
  if(hk.tension>75){S.shake=Math.max(S.shake,1.5);if(Math.random()<dt*14)spark((ANCHOR.x+hk.x)/2,(ANCHOR.y+hk.y)/2,2,'#ff9a7a');}
  if(hk.tension>=100){snap(f);return;}
  if(f.stam<=0){f.st='reel';hk.st='reel';f.phase='calm';f.puff=0;toast(f.boss?'보스가 지쳤다! 끌어올려!':'지쳤다! 끌어올린다',1400);}
}
function autoReel(dt){
  const f=hk.fish,dx=ANCHOR.x-f.x,dy=WATER-f.y,d=Math.hypot(dx,dy)||1,sp=f.boss?150:220;
  hk.tension=Math.max(0,hk.tension-60*dt);
  if(f.y<=WATER+4||d<8){launch(f);return;}
  f.x+=dx/d*sp*dt;f.y+=dy/d*sp*dt;f.dir=dx>0?1:-1;
  hk.x=f.x;hk.y=f.y;if(Math.random()<dt*20)bubble(f.x,f.y);
}
function launch(f){
  f.st='air';hk.st='air';f.whips=0;f.bonus=0;f.rot=0;f.combo=0;f.stolen=false;maybeGull();
  const T=f.boss?1.2:.9,tx=BOAT_X+rnd(-8,12),dy=DECK_Y-WATER;
  f.y=WATER;f.vx=(tx-f.x)/T;f.vy=(dy-.5*G_FISH*T*T)/T;
  splash(f.x,WATER,f.boss?24:14);sfx('launch');S.shake=Math.max(S.shake,f.boss?6:3);
}
function tracer(tx,ty){
  const g=gun();if(!g)return;
  const mx=BOAT_X+14,my=WATER-11,rays=g.k==='shotgun'?3:1;
  for(let r=0;r<rays;r++){
    const ex=tx+(rays>1?rnd(-8,8):0),ey=ty+(rays>1?rnd(-8,8):0),n=10;
    for(let i=1;i<=n;i++)addP({k:'spark',x:mx+(ex-mx)*i/n,y:my+(ey-my)*i/n,vx:0,vy:0,life:g.k==='sniper'?.22:.1,max:.22,col:g.k==='harpoon'?'#cfd8e4':'#fff3b0',s:g.k==='harpoon'?2:1});
  }
  spark(mx,my,7,'#ffe27a');sfx('shot');
}
/* 총을 들면 공중의 물고기를 직접 조준한다. 명중=채찍+콤보, 빗나가면 콤보가 끊긴다 */
function fireAimed(f,ax,ay){
  const g=gun();if(!g)return;
  if(shotCd>0||f.whips>=maxWhips())return;
  shotCd=.16;
  const r=g.r||12,nx=(ax-f.x)/(f.w/2+r),ny=(ay-f.y)/(f.h/2+r);
  if(nx*nx+ny*ny<1){tracer(f.x,f.y);whip(f);}
  else{tracer(ax,ay);f.combo=0;floatTxt(ax,ay-6,'x','#ff8a7a');}
}
function whip(f){
  const perfect=Math.abs(f.vy)<50+gv('pw');
  f.combo=(f.combo||0)+1;
  const cm=gun()?1+Math.min(.5,.1*(f.combo-1)):1,add=((perfect?.75+gv('perf'):.5)+gv('wb'))*cm;
  f.bonus+=add;f.whips++;whipT=.14;
  const T=.95,dy=DECK_Y-f.y,tx=BOAT_X+rnd(-6,12);
  f.vx=(tx-f.x)/T;f.vy=(dy-.5*G_FISH*T*T)/T;
  spark(f.x,f.y,perfect?16:9,perfect?'#ffe27a':'#ffffff');
  floatTxt(f.x,f.y-8,'x'+(1+f.bonus).toFixed(1),perfect?'#ffe27a':'#ffffff');
  sfx('whip',f.whips);S.shake=Math.max(S.shake,2);
  if(f.combo>S.rec.combo)S.rec.combo=f.combo;
  if(perfect){toast('완벽한 트릭샷!',900);chEvt('perfect');qEvt('perfect');if(Math.random()<.25)quip('perfect');}
}
function airFish(dt){
  const f=hk.fish;
  f.vy+=G_FISH*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.rot+=dt*(6+f.whips*6)*f.dir;
  hk.x=f.x;hk.y=f.y;whipT=Math.max(0,whipT-dt);
  if(inp.pressed){
    const jit=ev.storm>0?7:0,ax=inp.sx+rnd(-jit,jit),ay=inp.sy+cam.y+rnd(-jit,jit),g=gun();
    const aa=g&&S.opt.autoAim;
    if(ev.gull&&Math.hypot(ax-ev.gull.x,ay-ev.gull.y)<(aa?40:12+(g?(g.r||12)*.5:4)))killGull();
    else if(g)aa?fireAimed(f,f.x,f.y):fireAimed(f,ax,ay);
    else if(f.whips<maxWhips())whip(f);
  }
  if(f.vy>0&&f.y>=DECK_Y)land(f);
}
/* 설계도 조각은 '목표'로 정한 총에 쌓인다. 목표가 없으면 첫 번째 미완성 총 */
function addPieces(n){
  const got={};let any=0;
  for(let i=0;i<n;i++){
    const k=targetGun();if(k<0)break;
    S.bp[k]++;got[k]=(got[k]||0)+1;any++;
  }
  for(const k in got){
    const g=GUNS[k];
    toast(`설계도 조각 +${got[k]}: ${g.name} (${S.bp[k]}/${g.bp})`,2600);
    if(S.bp[k]>=g.bp)toast(`${g.name} 설계도 완성! 총기 공방에서 제작하자`,3200);
  }
  const rest=n-any;
  if(rest>0){const v=rest*200*(1+S.map*3);S.gold+=v;toast(`남는 설계도 조각 → +${v} G`,2400);}
  S.pity=0;
  if(any)sfx('bp');
}
function chEvt(id,n){
  const c=CHALL.find(x=>x.id===id);if(!c||S.chDone[id])return;
  S.ch[id]=Math.min(c.goal,(S.ch[id]||0)+(n||1));
  if(S.ch[id]>=c.goal){
    S.chDone[id]=true;
    toast(`도전 과제 완료: ${c.name}`,3000);sfx('unlock');
    addPieces(c.rw);
  }
}
function openChest(f){
  const n=1+(f.whips>=2?1:0);
  spark(f.x,DECK_Y-6,24,'#ffe27a');coins(f.x,DECK_Y,14);
  toast(n>1?'상자 열림! 채찍 보너스로 조각 +1':'보물상자를 열었다!',2400);
  addPieces(n);chEvt('chest');
  if(Math.random()<.6)giveCore(1,'난파선');
}
function giveTrophy(tg){
  if(!(tg>=0))return;
  const idx=GUNS.length+tg;
  if(S.guns[idx])return;
  S.guns[idx]=true;
  toast(`전리품 획득: ${ALLG[idx].name}`,3600);sfx('craft');
  if(S.gun<0)S.gun=idx;
}
function land(f){
  const stm=ev.storm>0?1.3:1;
  const val=Math.round(f.val*luckMul()*(1+f.bonus)*(f.boss?1+gv('boss'):1)*stm);
  S.gold+=val;S.total++;if(!f.boss&&!f.chest)S.catches[f.z]++;
  if(f.mut){S.mutCaught++;S.mutSeen[f.mut.k]=true;}
  S.rec.best=Math.max(S.rec.best,val);
  floatTxt(BOAT_X,DECK_Y-14,'+'+val,f.gold?'#ffe27a':'#ffd23f');
  if(f.combo>=3)floatTxt(BOAT_X+22,DECK_Y-24,'x'+f.combo,'#7ffff0');
  coins(f.x,DECK_Y,Math.min(18,4+Math.floor(val/25)));
  if(f.gold){S.goldCaught++;coins(f.x,DECK_Y,18);coins(f.x,DECK_Y,18);spark(f.x,DECK_Y-6,30,'#ffe27a');S.shake=Math.max(S.shake,6);sfx('gold');toast(`황금 물고기 획득! +${val} G`,3200);quip('gold');}
  else{
    sfx('sell');
    if(val>=300*mBase()){coins(f.x,DECK_Y,10);spark(f.x,DECK_Y-6,14,'#ffe27a');S.shake=Math.max(S.shake,4);quip('big');}
  }
  const boss=f.boss,z=f.z,extra=!!f.extra,tg=f.d?f.d.tg:-1;
  removeFish(f);hk.st='idle';hk.fish=null;whipT=0;hk.x=ANCHOR.x;hk.y=ANCHOR.y;
  if(f.chest)openChest(f);
  else{
    cxAdd(f.d.name,val);
    qEvt('catch',f.d.name);if(f.mut)qEvt('mut');
    if(boss||f.gold)addPieces(1);
    else{S.pity++;if(S.pity>=PITY||Math.random()<(f.mut?0.20:0.05))addPieces(1);}
    chEvt('total');
    if(f.mut)chEvt('mut');
    if(f.gold)chEvt('gold');
    if(boss&&!f.rematch)chEvt('boss');
    if(z===2)chEvt('deep');
    if(S.map===1)chEvt('ice');
    if(S.map===2)chEvt('lava');
    if(f.whips>=maxWhips())chEvt('whip3');
    if((f.maxTn||0)>=85)chEvt('tense');
  }
  qEvt('earn',null,val);
  if(boss){giveTrophy(tg);giveCore(extra?2:1,'보스');if(!f.rematch)bossDown(z,extra);}
  else if(f.mut&&Math.random()<.08)giveCore(1,'돌연변이');
  save();
}
function bossDown(z,extra){
  if(extra){S.extraDone[z]=true;S.shake=10;toast('수배 보스 격파!',2600);sfx('unlock');return;}
  S.bossDone[z]=true;S.shake=10;
  if(z<2){
    S.unlocked=Math.max(S.unlocked,z+2);initObs();
    for(let x=0;x<W;x+=14)links(x,BARRIERS[z],1);
    toast('사슬 봉인이 풀렸다! 새 바다가 열렸다',3200);sfx('unlock');
  }else if(!S.ended){
    S.ended=true;sfx('unlock');
    const m=Math.floor(S.playtime/60),s=Math.floor(S.playtime%60);
    if(S.map===0){
      $('endTitle').textContent='집으로 가는 길';
      $('endBody').innerHTML='리바이어던이 사슬에 휘감겨 하늘을 날았다.<br>파도가 잔잔해지고, 수평선 너머로 고향 쪽 항로가 열렸다.<br>그런데 북쪽 하늘에 오로라가 흐른다...<br><b>새 지도 「얼어붙은 만」이 열렸다! (N)</b>';
    }else if(S.map===1){
      $('endTitle').textContent='얼음 바다의 지배자';
      $('endBody').innerHTML='심연의 아귀 제왕이 얼음 위로 끌려 올라왔다.<br>오로라 아래, 얼어붙은 만이 고요해졌다.<br>그런데 남쪽 수평선이 붉게 타오른다...<br><b>새 지도 「화산 해역」이 열렸다! (N)</b>';
    }else{
      $('endTitle').textContent='불바다의 정복자';
      $('endBody').innerHTML='마그마 리바이어던이 용암 위로 끌려 올라왔다.<br>화산이 잠잠해지고, 붉은 바다에 별이 비쳤다.<br>당신은 이제 어떤 바다에서도 사슬을 던질 수 있다.';
    }
    $('endStats').textContent=`플레이 시간 ${m}분 ${s}초 · 낚은 물고기 ${S.total}마리 · 황금 ${S.goldCaught} · 돌연변이 ${S.mutCaught}`;
    ui.ending=true;$('ending').classList.add('on');
  }
}
function updateHook(dt){
  const h=hk;
  if(!inp.down)inp.lock=false;
  const hold=inp.down&&!inp.lock;
  switch(h.st){
    case'idle':
      h.x=ANCHOR.x;h.y=ANCHOR.y;h.vx=h.vy=0;h.tension=0;
      if(inp.pressed)cast();
      break;
    case'fly':
      h.vy+=G_AIR*dt;h.x+=h.vx*dt;h.y+=h.vy*dt;
      if(h.x<3){h.x=3;h.vx=Math.abs(h.vx)*.3;}
      if(h.x>W-3){h.x=W-3;h.vx=-Math.abs(h.vx)*.3;}
      if(h.y>=WATER){h.y=WATER;splash(h.x,WATER,12);sfx('splash');h.st='sink';h.vx*=.35;h.vy=Math.max(25,h.vy*.2);}
      break;
    case'sink':{
      if(h.stun>0)h.stun-=dt;
      const stn=h.stun>0,hd=hold&&!stn;
      if(!stn)h.vx+=(inp.sx-h.x)*2.4*dt;
      if(ev.storm>0)h.vx+=Math.sin(S.t*1.7)*34*dt;
      h.vx*=Math.pow(.15,dt);h.vx=clamp(h.vx,S.tunnel?-90:-48,S.tunnel?90:48);
      if(hd)h.dive=null;
      if(h.dive!=null){
        const dir=Math.sign(h.dive-h.y)||1;h.y+=dir*260*dt;h.vy=0;
        if(Math.random()<dt*30)bubble(h.x,h.y);
        if(dir*(h.dive-h.y)<=0){h.y=h.dive;h.dive=null;h.vy=42;}
      }
      if(hd){
        const dx=ANCHOR.x-h.x,dy=ANCHOR.y-h.y,d=Math.hypot(dx,dy)||1;
        h.x+=dx/d*110*dt;h.y+=dy/d*110*dt;
        if(d<10){h.st='idle';h.x=ANCHOR.x;h.y=ANCHOR.y;}
      }else{h.x+=h.vx*dt;if(h.dive==null){h.vy+=(42-h.vy)*2*dt;h.y+=h.vy*dt;}}
      if(h.st==='sink'){
        constrainHook(h);
        if(h.y>WATER+3&&Math.random()<dt*6)bubble(h.x,h.y);
        checkHit();if(h.dive==null)checkObs();
      }
      break;}
    case'hooked':fight(dt,hold);break;
    case'reel':autoReel(dt);break;
    case'air':airFish(dt);break;
    case'retract':{
      const dx=ANCHOR.x-h.x,dy=ANCHOR.y-h.y,d=Math.hypot(dx,dy)||1;
      if(d<10)h.st='idle';else{h.x+=dx/d*300*dt;h.y+=dy/d*300*dt;}
      break;}
  }
}

/* ---------- 업데이트 ---------- */
function update(dt){
  S.t+=dt;S.playtime+=dt;
  shotCd=Math.max(0,shotCd-dt);
  updateHook(dt);updateFish(dt);spawnLogic(dt);updateParts(dt);updateObs(dt);updateEvents(dt);bgm(dt);
  if(hk.st==='idle'&&S.t-lastQuip>60&&Math.random()<dt*.05)quip('idle');
  let target=0;
  if(hk.st==='sink'||hk.st==='retract')target=clamp(hk.y-95,0,WORLD_H-H);
  else if(hk.st==='hooked'||hk.st==='reel')target=clamp(hk.fish.y-95,0,WORLD_H-H);
  cam.y+=(target-cam.y)*Math.min(1,dt*4);
  S.shake=Math.max(0,S.shake-18*dt);
  const dep=Math.max(0,hk.y-WATER);
  let z=0;if(dep>=ZONES[1].a)z=1;if(dep>=ZONES[2].a)z=2;
  if(z!==lastZone&&hk.y>WATER+3){lastZone=z;toast('— '+zname(z)+' —',1600);}
  inp.pressed=false;
}

/* ---------- 그리기 ---------- */
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
function pline(x0,y0,x1,y1,c){
  const dx=x1-x0,dy=y1-y0,n=Math.max(Math.abs(dx),Math.abs(dy))|0||1;
  ctx.fillStyle=c;for(let i=0;i<=n;i++)ctx.fillRect(Math.round(x0+dx*i/n),Math.round(y0+dy*i/n),1,1);
}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t|0,a[1]+(b[1]-a[1])*t|0,a[2]+(b[2]-a[2])*t|0];
const PAL=[[[47,176,230],[11,58,120],[2,10,28]],[[150,226,240],[26,86,150],[5,12,38]],[[132,70,96],[56,22,52],[10,4,14]]];
const WBS=PAL.map(([c0,c1,c2])=>{
  const a=[];
  for(let y=WATER;y<WORLD_H;y+=4){
    const t=(y-WATER)/(WORLD_H-WATER),c=t<.5?mix(c0,c1,t*2):mix(c1,c2,(t-.5)*2);
    a.push(`rgb(${c[0]},${c[1]},${c[2]})`);
  }
  return a;
});
const GL={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001001001001','8':'111101111101111','9':'111101111001111','-':'000000111000000','x':'101101010101101','+':'000010111010000','.':'000000000000010',' ':'000000000000000'};
function bitText(str,x,y,col){
  const cx0=Math.round(x-str.length*2),yy=Math.round(y);
  for(let pass=0;pass<2;pass++){
    let cx=cx0;
    for(const ch of str){
      const g=GL[ch]||GL[' '];
      for(let i=0;i<15;i++)if(g[i]==='1'){
        ctx.fillStyle=pass?col:'#000';
        ctx.fillRect(cx+(i%3)+(pass?0:1),yy+((i/3)|0)+(pass?0:1),1,1);
      }
      cx+=4;
    }
  }
}
function drawSky2(){
  const cols=['#16264f','#233a74','#3a5a98','#6f8fc0','#aac4e2'];
  for(let i=0;i<5;i++)rect(0,i*14,W,14,cols[i]);
  for(let i=0;i<26;i++){const x=(i*47)%W,y=(i*29)%48;if(((S.t*2+i)|0)%5)rect(x,y,1,1,'#ffffff');}
  ctx.globalAlpha=.35;
  for(let x=0;x<W;x+=2){
    const a=20+Math.sin(x*.035+S.t*.7)*10+Math.sin(x*.09+S.t*1.3)*3,l=18+Math.sin(x*.05+S.t*.5)*8;
    rect(x,Math.round(a),2,Math.round(l),'#5dffb0');
    rect(x,Math.round(a+l*.5),2,Math.round(l*.5),'#a06bff');
  }
  ctx.globalAlpha=1;
  for(let yy=-8;yy<=8;yy++){const half=Math.round(Math.sqrt(64-yy*yy));rect(272-half,22+yy,half*2,1,'#eaf2ff');}
  for(let i=0;i<40;i++){
    const x=Math.round(((i*53)+Math.sin(S.t*.6+i)*6+W*10)%W),y=Math.round(((i*37)+S.t*(10+(i%5)*3))%(WATER-2));
    rect(x,y,1,1,'#ffffff');
  }
}
function drawSky(){
  if(S.map===1){drawSky2();return;}
  if(S.map===2){drawSky3();return;}
  const cols=['#79d0ff','#8fd8ff','#a6e0ff','#bde8ff','#d3f0ff'];
  for(let i=0;i<5;i++)rect(0,i*14,W,14,cols[i]);
  ctx.fillStyle='#fff3a0';
  for(let yy=-9;yy<=9;yy++){const half=Math.round(Math.sqrt(100-yy*yy));rect(270-half,24+yy,half*2,1,'#fff3a0');}
  ctx.globalAlpha=.25;for(let yy=-14;yy<=14;yy++){const half=Math.round(Math.sqrt(196-yy*yy));rect(270-half,24+yy,half*2,1,'#fff3a0');}ctx.globalAlpha=1;
  for(let i=0;i<3;i++){
    const x=Math.round((i*140+S.t*(4+i*1.5))%(W+80))-40,y=10+i*13;
    rect(x,y,26,5,'#ffffff');rect(x+4,y-3,15,4,'#ffffff');rect(x+11,y-5,8,3,'#ffffff');rect(x+2,y+5,22,1,'#dff3ff');
  }
  for(let i=0;i<2;i++){
    const x=Math.round((S.t*11+i*170)%(W+40))-20,y=Math.round(22+i*14+Math.sin(S.t*1.5+i*2)*3),f=((S.t*5+i)|0)%2;
    pline(x-3,y+(f?-1:1),x,y,'#ffffff');pline(x,y,x+3,y+(f?-1:1),'#ffffff');
  }
}
function drawIsland2(){
  for(let yy=0;yy<16;yy++){
    const half=Math.round(46*Math.sqrt(1-((15-yy)/16)*((15-yy)/16)));
    rect(34-half,WATER-15+yy,half*2,1,yy<3?'#ffffff':yy<9?'#dff3ff':'#b4dcf0');
  }
  rect(0,WATER-4,70,4,'#a8d4ea');
  for(let i=0;i<6;i++){
    const bx=10+i*9,hh=8+((i*7)%6);
    for(let k=0;k<hh;k++){const w=Math.max(1,3-((k/3)|0));rect(bx-((w/2)|0),WATER-15-k,w,1,k%3?'#eaf8ff':'#ffffff');}
  }
  for(let yy=-8;yy<=0;yy++){const half=Math.round(Math.sqrt(64-yy*yy));rect(46-half,WATER-14+yy,half*2,1,'#f2fbff');}
  rect(43,WATER-18,6,4,'#2a3f78');
  rect(12,WATER-8,16,3,'#6e4120');rect(14,WATER-11,3,3,'#8a5428');rect(23,WATER-10,2,2,'#8a5428');
}
function drawIsland(){
  if(S.map===1){drawIsland2();return;}
  if(S.map===2){drawIsland3();return;}
  for(let yy=0;yy<15;yy++){
    const half=Math.round(46*Math.sqrt(1-((14-yy)/15)*((14-yy)/15)));
    rect(34-half,WATER-14+yy,half*2,1,yy<3?'#f0dc9a':'#e2c97c');
  }
  rect(0,WATER-4,70,4,'#d6bb6a');
  for(let i=0;i<9;i++)rect(40+(i>>1),WATER-15-i*2,3,2,'#7a5230');
  const tx=44,ty=WATER-34;
  for(let k=0;k<5;k++){
    const a=-1.2+k*.6;pline(tx,ty,tx+Math.cos(a)*10,ty+Math.sin(a)*6+4+(k%2)*2,'#2f9a4a');
    pline(tx,ty+1,tx+Math.cos(a)*10,ty+Math.sin(a)*6+5+(k%2)*2,'#46c05f');
  }
  rect(tx-1,ty+1,3,2,'#7a5230');
  rect(12,WATER-8,16,3,'#6e4120');rect(14,WATER-11,3,3,'#8a5428');rect(23,WATER-10,2,2,'#8a5428');
}
function drawWater(){
  const WB=WBS[S.map],y0=Math.max(0,Math.floor((cam.y-WATER)/4)),y1=Math.min(WB.length,Math.ceil((cam.y+H-WATER)/4)+1);
  for(let i=Math.max(0,y0);i<y1;i++)rect(0,WATER+i*4,W,4,WB[i]);
  for(let x=0;x<W;x+=4)rect(x,WATER+Math.round(Math.sin(x*.12+S.t*2.2)),4,1,'#c9f0ff');
  for(let x=2;x<W;x+=9)rect(x,WATER+3+Math.round(Math.sin(x*.2+S.t*1.7)*1.4),3,1,'#7fd3f5');
  if(cam.y<WATER+160){
    ctx.globalAlpha=.07;ctx.fillStyle='#ffffff';
    for(let i=0;i<3;i++){
      const x0=40+i*105+Math.sin(S.t*.3+i)*8;
      ctx.beginPath();ctx.moveTo(x0,WATER);ctx.lineTo(x0+18,WATER);ctx.lineTo(x0+62,WATER+150);ctx.lineTo(x0+28,WATER+150);ctx.closePath();ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  for(let yy=0;yy<26;yy++){const w=Math.round(54*(1-yy/26)*(1-yy/26)+4);rect(34-w,WATER+yy,w*2,1,S.map===2?(yy<6?'#4a3a40':'#2a1f26'):S.map===1?(yy<6?'#cfe8f5':'#7fb0cc'):(yy<6?'#b89b55':'#7c6a3e'));}
}
function drawSeabed(){
  if(cam.y+H<SEABED-10)return;
  if(S.map===2){drawSeabed3();return;}
  if(S.map===1){
    rect(0,SEABED,W,WORLD_H-SEABED,'#1b2c48');
    for(let x=0;x<W;x+=5)rect(x,SEABED+((x*7)%3),5,2,'#34527c');
    for(let i=0;i<9;i++){
      const kx=18+i*36,hh=10+((i*5)%12);
      for(let s=0;s<hh;s++){const w=Math.max(1,3-((s/4)|0));rect(kx-((w/2)|0),SEABED-s,w,1,s%4?'#9fe0f5':'#e8fbff');}
    }
    rect(70,SEABED-5,14,5,'#3a5578');rect(200,SEABED-7,18,7,'#2e4868');rect(260,SEABED-4,10,4,'#456488');
    return;
  }
  rect(0,SEABED,W,WORLD_H-SEABED,'#2a3544');
  for(let x=0;x<W;x+=5)rect(x,SEABED+((x*7)%3),5,2,'#3a4758');
  for(let i=0;i<9;i++){
    const kx=18+i*36;
    for(let s=0;s<26;s+=3)rect(kx+Math.round(Math.sin(S.t*1.5+s*.15+i)*2),SEABED-s,2,3,i%2?'#1c6b4a':'#25885c');
  }
  rect(70,SEABED-5,14,5,'#44505f');rect(200,SEABED-7,18,7,'#3a4553');rect(260,SEABED-4,10,4,'#4a5766');
}
function drawChain(ax,ay,px,py,sag,hi,tn){
  const dx=px-ax,dy=py-ay,d=Math.hypot(dx,dy),n=Math.max(2,Math.floor(d/3.2)),horiz=Math.abs(dx)>Math.abs(dy);
  const hot=tn>70&&((S.t*18|0)%2);
  for(let i=0;i<=n;i++){
    const t=i/n,x=Math.round(ax+dx*t),y=Math.round(ay+dy*t+Math.sin(Math.PI*t)*sag),alt=i%2;
    ctx.fillStyle=hi?(alt?'#ffffff':'#ffe08a'):hot?(alt?'#ffb09a':'#d4553f'):(alt?'#dfe4ee':'#7c8394');
    if(horiz!==!!alt)ctx.fillRect(x-1,y,3,2);else ctx.fillRect(x,y-1,2,3);
  }
}
function drawHook(x,y){
  x=Math.round(x);y=Math.round(y);
  rect(x-1,y-2,2,5,'#d8dde6');rect(x-1,y+3,3,1,'#d8dde6');rect(x+1,y+2,1,1,'#d8dde6');rect(x+2,y+1,1,1,'#aab2c2');
}
function drawFish(f){
  ctx.save();ctx.translate(Math.round(f.x),Math.round(f.y));
  if(f.st==='air')ctx.rotate(f.rot);
  let sx=0,sy=0;
  if(f.st==='hooked'){
    if(f.phase==='warn')sx=Math.random()<.5?-1:1;
    if(f.phase==='thrash'){sx=Math.round(rnd(-1.5,1.5));sy=Math.round(rnd(-1,1));}
  }
  ctx.translate(sx,sy);
  if(f.puff>0)ctx.scale(1.35,1.35);
  const d=f.dir,w=f.w,h=f.h,hw=Math.floor(w/2),hh=Math.floor(h/2);
  const R=(x0,y0,ww,hh2,col)=>{ctx.fillStyle=col;ctx.fillRect(d>0?x0:-x0-ww,y0,ww,hh2);};
  let body=f.c;
  const bb=f.gold?'#fff6b0':f.b;
  if(f.mut&&f.mut.k==='ghost'&&f.st==='swim')ctx.globalAlpha=.4+.15*Math.sin(S.t*3+f.seed);
  if(f.mut&&f.mut.k==='volt'&&((S.t*10|0)%2))body='#fff7a0';
  if(f.gold){
    body=(((S.t*6+f.seed)|0)%2)?'#fff06a':'#ffb800';
    ctx.globalAlpha=.34+.16*Math.sin(S.t*8+f.seed);ctx.fillStyle='#ffe27a';ctx.fillRect(-hw-3,-hh-3,w+6,h+6);ctx.globalAlpha=1;
  }
  if(f.st==='hooked'&&f.phase==='warn'&&((S.t*14|0)%2))body='#ff4a4a';
  if(f.shape==='chest'){
    ctx.fillStyle='#5a3418';ctx.fillRect(-7,-5,14,10);
    ctx.fillStyle='#8a5428';ctx.fillRect(-6,-4,12,8);
    ctx.fillStyle='#b4763a';ctx.fillRect(-6,-4,12,2);
    ctx.fillStyle='#c9a227';ctx.fillRect(-7,-1,14,1);ctx.fillRect(-1,-2,3,4);
    ctx.fillStyle='#ffe27a';ctx.fillRect(0,-1,1,2);
    if(((S.t*4+f.seed)|0)%3===0){ctx.fillStyle='#ffffff';ctx.fillRect(5,-7,1,1);ctx.fillRect(-6,-6,1,1);}
  }else if(f.shape==='eel'){
    const n=Math.round(w/3);
    for(let i=0;i<n;i++){
      const px=hw-i*3,py=Math.round(Math.sin(S.t*6+i*.5+f.seed)*3);
      R(px-1,py-Math.floor(h/2),3,h,i%6<2?'#4a3d0a':body);
      R(px-1,py+Math.floor(h/2)-2,3,2,bb);
    }
    R(hw-3,-hh-1,6,h+2,body);R(hw-1,-hh+1,2,2,'#fff');R(hw,-hh+1,1,1,'#111');
    if(f.boss){for(let i=0;i<4;i++)R(Math.round(rnd(-hw,hw)),Math.round(rnd(-hh-5,hh+5)),1,1,'#ffffff');}
  }else if(f.shape==='ray'){
    for(let yy=-hh;yy<=hh;yy++){const half=Math.round(hw*(1-Math.abs(yy)/(hh+1.5)));R(-half,yy,half*2,1,yy>0?bb:body);}
    R(-hw-9,0,9,1,body);R(-hw-11,-1,2,3,body);R(hw-8,-2,2,2,'#fff');R(hw-7,-1,1,1,'#111');
  }else{
    for(let yy=-hh;yy<=hh;yy++){
      const k=Math.sqrt(Math.max(0,1-(yy*yy)/((hh+.5)*(hh+.5)))),half=Math.round(hw*k);
      R(-half,yy,half*2,1,yy>hh*.35?bb:body);
    }
    const tl=Math.max(3,Math.round(w*.2)),th=Math.max(2,Math.round(h*.55));
    for(let i=0;i<tl;i++){const ht=Math.round(1+(th-1)*i/(tl-1));R(-hw-i,-ht,1,ht*2+1,body);}
    R(-Math.floor(w*.1),-hh-2,Math.max(3,Math.round(w*.25)),2,body);
    if(f.d.stripes){R(Math.round(-w*.22),-hh+1,2,h-1,'#f8f4ee');R(Math.round(w*.08),-hh+1,2,h-1,'#f8f4ee');}
    if(f.shape==='puffer'){
      for(let i=0;i<8;i++){const a=i*.785;R(Math.round(Math.cos(a)*(hw+1)),Math.round(Math.sin(a)*(hh+1)),1,1,'#fff6c0');}
    }
    if(f.shape==='shark'){
      for(let i=0;i<7;i++)R(-2-Math.floor(i*.5),-hh-1-i,7-i,1,body);
      R(hw-10,-2,1,5,'rgba(0,0,0,.3)');R(hw-8,-2,1,5,'rgba(0,0,0,.3)');
    }
    if(f.shape==='angler'){
      R(hw-8,-hh-2,1,3,'#222');R(hw-7,-hh-5,1,3,'#222');R(hw-5,-hh-6,3,1,'#222');
      ctx.globalAlpha=.3;R(hw-6,-hh-12,9,9,'#fff6a0');ctx.globalAlpha=1;
      R(hw-3,-hh-8,3,3,'#fff6a0');R(hw-4,1,1,2,'#fff');R(hw-2,1,1,2,'#fff');
    }
    const ex=hw-Math.max(3,Math.round(w*.2)),ey=-Math.max(1,Math.round(h*.2));
    R(ex,ey-1,2,2,'#fff');R(ex+1,ey,1,1,f.d.glow?'#ff4a4a':'#111');
    if(f.d.crown){const cx=Math.round(hw*.15);R(cx,-hh-4,8,2,'#ffd23f');R(cx,-hh-6,2,2,'#ffd23f');R(cx+3,-hh-6,2,2,'#ffd23f');R(cx+6,-hh-6,2,2,'#ffd23f');}
    if(f.d.glow){for(let i=0;i<5;i++)R(Math.round(-hw*.6+i*hw*.25),Math.round(Math.sin(i*2)*hh*.4),1,1,'#7ffff0');}
  }
  const ic=f.gold?'#ffe27a':(f.mut?f.mut.ic:(f.chest?'#9fe8ff':null));
  if(ic&&f.st!=='air'){
    ctx.restore();ctx.save();ctx.translate(Math.round(f.x),Math.round(f.y-hh-5));
    rect(-1,-1,3,3,ic);rect(0,-2,1,5,ic);rect(-2,0,5,1,ic);
  }
  if(f.st==='hooked'&&(f.phase==='warn'||f.biteT>0||(f.biteAt>0&&f.phT<=f.biteAt+.45))){
    ctx.restore();ctx.save();ctx.translate(Math.round(f.x),Math.round(f.y-hh-9));
    rect(-1,0,2,5,'#ff4a4a');rect(-1,6,2,2,'#ff4a4a');
  }
  ctx.restore();
}
function drawBoat(){
  const bob=Math.round(Math.sin(S.t*2)),bx=BOAT_X,by=WATER+bob;
  rect(bx-23,by-6,46,3,'#8a5428');rect(bx-23,by-6,46,1,'#b4763a');rect(bx-20,by-3,40,2,'#6e4120');rect(bx-16,by-1,32,2,'#55321a');
  rect(bx-12,by-3,1,2,'#3d2410');rect(bx,by-3,1,2,'#3d2410');rect(bx+12,by-3,1,2,'#3d2410');
  rect(bx-18,by-22,1,16,'#d9d2c0');rect(bx-17,by-22,7,4,'#ff4a4a');
  const px=bx+2,py=by-6;
  rect(px,py-3,2,3,'#2a4a9a');rect(px+3,py-3,2,3,'#2a4a9a');
  rect(px-1,py-9,6,6,'#e8e8f0');rect(px-1,py-8,6,1,'#d94a4a');rect(px-1,py-6,6,1,'#d94a4a');
  rect(px,py-13,4,4,'#f0c090');rect(px-1,py-15,6,2,'#3a2a1a');rect(px+3,py-12,1,1,'#222');
  rect(px-3,py-8,2,5,'#2f8a3f');rect(px-3,py-9,2,1,'#c9e8cc');
  pline(px+5,py-8,ANCHOR.x,ANCHOR.y,'#8a5a2a');
  const g=gun();
  if(g){
    rect(px+5,py-6,8,2,'#2b2f38');rect(px+5,py-4,2,3,'#5a3a20');
    if(g.k==='shotgun'){rect(px+6,py-8,7,1,'#2b2f38');rect(px+12,py-6,2,2,'#8a8f9c');}
    if(g.k==='sniper'){rect(px+8,py-8,3,2,'#6c7384');rect(px+13,py-6,4,1,'#2b2f38');}
    if(g.k==='harpoon'){rect(px+5,py-7,10,4,'#4a5060');rect(px+14,py-8,3,6,'#cfd8e4');}
    rect(px+5,py-6,1,1,'#d8dde6');
  }
}
function drawSky3(){
  const cols=['#1c0c1e','#3a1228','#6a1e2c','#a63a2c','#e0702e'];
  for(let i=0;i<5;i++)rect(0,i*14,W,14,cols[i]);
  for(let yy=-8;yy<=8;yy++){const half=Math.round(Math.sqrt(64-yy*yy));rect(272-half,24+yy,half*2,1,'#ff6a3a');}
  for(let yy=0;yy<34;yy++){const half=Math.round(5+yy*1.4);rect(214-half,WATER-34+yy,half*2,1,yy<3?'#3a2230':'#2a1420');}
  rect(210,WATER-35,8,2,((S.t*3|0)%2)?'#ff9a3a':'#ff6a1a');
  for(let k=0;k<12;k++)rect(213+((k*3)%3),WATER-33+k*2,2,2,'#ff5a1a');
  ctx.globalAlpha=.55;
  for(let i=0;i<6;i++){
    const t=((S.t*.12+i/6)%1),x=214+Math.sin(S.t*.6+i)*7+t*26,y=WATER-38-t*36;
    rect(Math.round(x-3-t*3),Math.round(y),Math.round(7+t*6),Math.round(3+t*2),'#4a3040');
  }
  ctx.globalAlpha=1;
  for(let i=0;i<34;i++){
    const x=Math.round(((i*41)+Math.sin(S.t+i)*5+W*10)%W),y=Math.round(WATER-((S.t*(14+(i%5)*4)+i*17)%WATER));
    if(((S.t*3+i)|0)%4)rect(x,y,1,1,i%3?'#ffb050':'#ff7a2a');
  }
}
function drawIsland3(){
  for(let yy=0;yy<15;yy++){
    const half=Math.round(46*Math.sqrt(1-((14-yy)/15)*((14-yy)/15)));
    rect(34-half,WATER-14+yy,half*2,1,yy<3?'#4a3a40':'#2e2429');
  }
  rect(0,WATER-4,70,4,'#3a2c30');
  for(let i=0;i<5;i++){
    rect(12+i*10,WATER-10+((i*3)%5),5,1,((S.t*2+i)|0)%2?'#ff8a2a':'#ff5a1a');
    rect(16+i*10,WATER-9+((i*3)%5),1,3,'#ff5a1a');
  }
  for(let k=0;k<12;k++){const w=2+k;rect(46-((w/2)|0),WATER-15-(11-k),w,1,'#3a2c30');}
  rect(44,WATER-26,5,1,((S.t*3|0)%2)?'#ff9a3a':'#ff6a1a');
  rect(12,WATER-8,16,3,'#4a2a20');rect(14,WATER-11,3,3,'#6a3a28');rect(23,WATER-10,2,2,'#6a3a28');
}
function drawSeabed3(){
  rect(0,SEABED,W,WORLD_H-SEABED,'#1a1218');
  for(let x=0;x<W;x+=5)rect(x,SEABED+((x*7)%3),5,2,'#2c1e26');
  for(let i=0;i<9;i++){
    const kx=18+i*36,hh=6+((i*5)%9);
    for(let s=0;s<hh;s++){const w=Math.max(1,4-((s/3)|0));rect(kx-((w/2)|0),SEABED-s,w,1,s%4?'#3a2a34':'#4a3640');}
    rect(kx-1,SEABED-hh,2,1,((S.t*3+i)|0)%2?'#ff8a2a':'#ff5a1a');
  }
  for(let i=0;i<12;i++)rect(8+i*26,SEABED+1,10,1,((S.t*2+i)|0)%3?'#ff6a1a':'#ffaa3a');
  rect(70,SEABED-5,14,5,'#2e2229');rect(200,SEABED-7,18,7,'#241a20');rect(260,SEABED-4,10,4,'#34262c');
}
function penState(p){return penLeft(p)<=0?2:1;}
function drawPens(){
  for(let i=0;i<6;i++){
    const x=204+i*15,p=S.farm.list[i];
    if(i>=S.farm.pens){ctx.globalAlpha=.3;rect(x,WATER-2,12,1,'#8a5a2a');ctx.globalAlpha=1;continue;}
    rect(x,WATER-3,1,4,'#6e4120');rect(x+11,WATER-3,1,4,'#6e4120');rect(x,WATER-2,12,1,'#b4763a');
    ctx.globalAlpha=.4;rect(x+1,WATER+1,10,6,'#dff3ff');ctx.globalAlpha=1;
    rect(x,WATER+7,12,1,'#b4763a');
    if(p){
      const info=spInfo(p.sp),st=penState(p),n=st===2?3:1+Math.min(2,((1-penLeft(p)/p.T)*3)|0);
      for(let k=0;k<n;k++){
        const fx=x+2+Math.round(4+3.5*Math.sin(S.t*1.3+k*2+i)),fy=WATER+2+((k*2+i)%4);
        rect(fx,fy,3,2,info?info.c:'#fff');rect(fx+1,fy,1,1,info?info.b:'#fff');if(info&&info.boss)rect(fx,fy-1,3,1,'#ffd23f');
        if(p.mut&&((S.t*4+k)|0)%2){const pm=MUTS.find(m=>m.k===p.mut);rect(fx+1,fy-2,1,1,pm?pm.ic:'#fff');}
      }
      if(st===2&&((S.t*3|0)%2)){rect(x+5,WATER-10,2,4,'#ffe27a');rect(x+5,WATER-5,2,1,'#ffe27a');}
    }
  }
}
function drawObs(){
  for(const o of obs){
    if(o.y<cam.y-20||o.y>cam.y+H+20)continue;
    const x=Math.round(o.x),y=Math.round(o.y);
    if(o.cd>0)ctx.globalAlpha=.3;
    if(o.k==='jelly'){
      const w=Math.sin(S.t*5+o.ph)>0?1:0;
      rect(x-4,y-5,8,2,'#f6caff');rect(x-5,y-3,10,2,'#f0b0ff');rect(x-6,y-1,12,2,'#e08aff');
      for(let i=-4;i<=4;i+=2)rect(x+i,y+1,1,3+(((i+w)&1)?2:0),'#c070e8');
    }else{
      rect(x-4,y-4,9,9,'#3a404c');rect(x-3,y-3,7,7,'#59606e');rect(x-1,y-1,3,3,'#262a32');
      rect(x-1,y-6,3,2,'#59606e');rect(x-1,y+5,3,2,'#59606e');rect(x-6,y-1,2,3,'#59606e');rect(x+5,y-1,2,3,'#59606e');
      if(((S.t*2+o.ph)|0)%2)rect(x,y-1,1,1,'#ff4a3a');
    }
    ctx.globalAlpha=1;
  }
}
function drawGull(){
  const g=ev.gull;if(!g)return;
  const x=Math.round(g.x),y=Math.round(g.y),fl=((S.t*10)|0)%2;
  rect(x-1,y,3,2,'#ffffff');
  pline(x-5,y+(fl?-2:2),x-1,y,'#ffffff');pline(x+1,y,x+5,y+(fl?-2:2),'#ffffff');
  rect(x+(g.x<BOAT_X?2:-3),y,1,1,'#ffb020');
}
function drawAim(){
  if(hk.st!=='air'||!gun())return;
  const g=gun(),r=g.r||12,fa=S.opt.autoAim&&hk.fish,x=Math.round(fa?hk.fish.x:inp.sx),y=Math.round(fa?hk.fish.y:inp.sy+cam.y);
  ctx.globalAlpha=.8;
  for(let a=0;a<16;a++){const t=a/16*6.2832;rect(Math.round(x+Math.cos(t)*r),Math.round(y+Math.sin(t)*r),1,1,'#ffe27a');}
  rect(x-2,y,5,1,'#ffffff');rect(x,y-2,1,5,'#ffffff');ctx.globalAlpha=1;
}
function drawWeather(){
  ctx.setTransform(1,0,0,1,0,0);
  const dk=dark();
  if(ev.storm>0){
    const it=Math.min(1,ev.storm/2,(35-ev.storm)/1.5+.2);
    ctx.globalAlpha=.28*it;rect(0,0,W,H,'#1a2030');
    ctx.globalAlpha=.7*it;
    for(let i=0;i<70;i++){
      const x=Math.round(((i*53)+S.t*90)%W),y=Math.round(((i*29)+S.t*230)%H);
      rect(x,y,1,3,'#bcd8ff');
    }
    if(ev.flash>0){ctx.globalAlpha=Math.min(.45,ev.flash*2);rect(0,0,W,H,'#ffffff');}
    ctx.globalAlpha=1;
  }
  if(dk>0){
    ctx.globalAlpha=.5*dk;rect(0,0,W,H,'#040a28');ctx.globalAlpha=1;
    const cx=BOAT_X-14,cy=Math.round(WATER-20-cam.y);
    for(const [r,a] of [[30,.07],[22,.09],[14,.12]]){
      ctx.globalAlpha=a*dk*2;
      for(let yy=-r;yy<=r;yy++){const hw=Math.round(Math.sqrt(r*r-yy*yy));rect(cx-hw,cy+yy,hw*2,1,'#ffd890');}
    }
    ctx.globalAlpha=1;rect(cx,cy,2,2,((S.t*6|0)%5)?'#ffe9a0':'#ffb050');
  }
}

function drawBarriers(){
  for(let i=0;i<2;i++){
    if(S.unlocked>i+1)continue;
    const y=BARRIERS[i];if(y<cam.y-10||y>cam.y+H+10)continue;
    for(let x=0;x<W;x+=6){
      const yy=y+Math.round(Math.sin(x*.05+S.t)*1);
      if((x/6|0)%2)rect(x,yy,4,2,'#aab2c2');else rect(x,yy-1,2,4,'#6c7384');
    }
    rect(W/2-8,y-7,16,13,'#c9a227');rect(W/2-8,y-7,16,2,'#ffe27a');rect(W/2-1,y-2,2,4,'#3a2a05');
    rect(W/2-5,y-13,2,7,'#aab2c2');rect(W/2+3,y-13,2,7,'#aab2c2');rect(W/2-5,y-14,10,2,'#aab2c2');
  }
}
function draw(){
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
  const sh=S.shake>.1?S.shake:0,ox=sh?Math.round(rnd(-sh,sh)):0,oy=sh?Math.round(rnd(-sh,sh)):0;
  ctx.translate(ox,-Math.round(cam.y)+oy);
  drawSky();drawIsland();drawWater();drawSeabed();drawBarriers();drawPens();drawObs();
  for(const f of fishes)if(f.st!=='air'&&f.y>cam.y-60&&f.y<cam.y+H+60)drawFish(f);
  if(hk.st!=='idle'){
    const tn=hk.st==='hooked'?hk.tension:0;
    let sag=Math.min(10,Math.hypot(hk.x-ANCHOR.x,hk.y-ANCHOR.y)*.08);
    if(hk.st==='hooked')sag*=(1-hk.tension/100);
    if(hk.st==='air')sag=3;
    drawChain(ANCHOR.x,ANCHOR.y,hk.x,hk.y,sag,hk.st==='air'&&whipT>0,tn);
    if(hk.st!=='air')drawHook(hk.x,hk.y);
  }else drawHook(ANCHOR.x,ANCHOR.y+2);
  drawBoat();
  for(const f of fishes)if(f.st==='air')drawFish(f);
  for(const p of parts){
    ctx.globalAlpha=clamp(p.life/(p.max*.5),0,1);
    if(p.k==='link'){rect(Math.round(p.x),Math.round(p.y),3,2,p.col);}
    else rect(Math.round(p.x),Math.round(p.y),p.s,p.s,p.col);
  }
  ctx.globalAlpha=1;
  drawGull();drawAim();
  for(const f of floats)bitText(f.txt,f.x,f.y,f.col);
  drawWeather();
}

/* ---------- HUD / UI ---------- */
const el={gold:$('gold'),depth:$('depth'),boss:$('bossinfo'),fight:$('fight'),fname:$('fname'),st:$('stbar').firstElementChild,tn:$('tbar').firstElementChild,tnote:$('tnote'),hint:$('hint'),toasts:$('toasts'),shopBox:$('shopBox'),mapBox:$('mapBox'),farmBox:$('farmBox'),jBox:$('jBox'),setBox:$('setBox'),bf:$('btnFarm'),gear:$('gearinfo')};
const cache={};
function setText(k,node,v){if(cache[k]!==v){cache[k]=v;node.textContent=v;}}
function toast(msg,ms){
  const d=document.createElement('div');d.className='toast';d.textContent=msg;
  el.toasts.appendChild(d);
  while(el.toasts.children.length>3)el.toasts.firstChild.remove();
  setTimeout(()=>d.remove(),ms||2300);
}
function hintText(){
  switch(hk.st){
    case'idle':return'눌러서 사슬 던지기 (물 쪽을 겨냥!)';
    case'fly':return'';
    case'sink':return'꾹 누르면 감아올림 · 좌우로 움직여 조종 · 물고기에 닿으면 걸린다';
    case'hooked':{const f=hk.fish,p=f.phase;if(f.puff>0)return'복어가 부풀었다! 감아도 소용없어, 놓아!';if(f.biteT>0||(f.biteAt>0&&f.phT<=f.biteAt+.45))return'상어가 문다! 놓아!';return p==='calm'?'누르고 있어! 감아서 체력을 깎아라':p==='warn'?'놓아! 곧 날뛴다!':'놓고 버텨! 장력을 낮춰라';}
    case'reel':return'끌려온다…!';
    case'air':return gun()?`${S.opt.autoAim?'탭하면 자동 조준!':'물고기를 조준해서 탭!'} 연속 명중 = 콤보 (채찍 ${hk.fish.whips}/${maxWhips()})`:`탭! 사슬 채찍 (정점에서 치면 완벽!) ${hk.fish.whips}/${maxWhips()}`;
    case'retract':return'사슬을 회수하는 중…';
  }
  return'';
}
function updateHud(){
  setText('gold',el.gold,S.gold+' G');
  const dep=Math.max(0,Math.round(hk.y-WATER));
  let z=0;if(dep>=ZONES[1].a)z=1;if(dep>=ZONES[2].a)z=2;
  setText('depth',el.depth,`${MAPS[S.map].name} · 수심 ${dep}m · ${zname(z)}`);
  let b;
  const front=Math.min(S.unlocked,3)-1;
  if(S.ended)b='자유 낚시';
  else if(fishes.some(f=>f.boss))b='⚠ 보스 출현!';
  else b=`${zname(front)} 보스까지 ${Math.min(NEED,S.catches[front])}/${NEED}`;
  setText('boss',el.boss,b);
  const g=gun(),tk=targetGun();
  setText('gear',el.gear,`${g?'총: '+g.name:'총: 없음'}${tk>=0?` · 설계도 ${GUNS[tk].name} ${S.bp[tk]}/${GUNS[tk].bp}`:''} · 황금 ${S.goldCaught}`);
  const fighting=hk.st==='hooked'||hk.st==='reel';
  el.fight.style.display=fighting?'block':'none';
  if(fighting&&hk.fish){
    const f=hk.fish;
    setText('fname',$('fname'),(f.boss?'★ ':f.gold?'✦ ':'')+f.name);
    el.st.style.width=clamp(f.stam/f.maxSt*100,0,100)+'%';
    el.tn.style.width=hk.tension+'%';
    el.tn.style.background=hk.tension>75?'#ff5a4a':hk.tension>45?'#ffb03f':'#ffd23f';
    setText('tnote',el.tnote,hk.tension>75?'위험!':'');
  }
  setText('hint',el.hint,hintText());
  const tv=S.tunnel&&hk.st==='sink'?S.unlocked:0,tkey=tv+':'+S.map;
  if(cache.tkey!==tkey){
    cache.tkey=tkey;const tn=$('tunnel');tn.style.display=tv?'flex':'none';
    tn.innerHTML=tv?`<small>터널 (1~${tv}키)</small>`+Array.from({length:tv},(_,z)=>`<button data-z="${z}">${z+1}층 ${zname(z)}</button>`).join(''):'';
  }
  const rd=S.farm.list.some((p,i)=>i<S.farm.pens&&p&&penLeft(p)<=0);
  setText('bf',el.bf,'양식장 (F)'+(rd?' !':''));
}
function renderShop(){
  let h=`<h2>상점 <span style="font-size:.8em">${S.gold} G</span></h2>`;
  const tabs=['강화','총기 공방','전리품','도전'];
  h+=`<div class="tabs">${tabs.map((n,i)=>`<button data-t="${i}" class="${ui.tab===i?'on':''}">${n}</button>`).join('')}</div>`;
  if(ui.tab===0){
    for(const u of UPG){
      const lv=S.upg[u.k],maxed=lv>=u.max,cost=u.cost[lv];
      h+=`<div class="row"><div><b>${u.name}</b> <i>Lv ${lv}/${u.max}</i><br><small>${u.desc} · ${u.eff(lv)}${maxed?'':' → '+u.eff(lv+1)}</small></div><button data-k="${u.k}" ${maxed||S.gold<cost?'disabled':''}>${maxed?'MAX':cost+' G'}</button></div>`;
    }
    h+=`<div class="row"><div><b>터널</b> ${S.tunnel?'<i class="owned">보유</i>':''}<br><small>물속 터널로 개방한 층까지 곧장 이동 (1~3키 / 화면 버튼) · 옆 이동 속도 증가 · 사슬 길이 제한 없음</small></div><button data-tunnel="1" ${S.tunnel||S.gold<TUNNEL?'disabled':''}>${S.tunnel?'구매 완료':TUNNEL+' G'}</button></div>`;
    h+=`<div class="gamble">도박 (성공 45%, 두 배): <button data-b="10">10</button><button data-b="50">50</button><button data-b="100">100</button><button data-b="all">올인</button></div>`;
  }else if(ui.tab===1){
    h+=`<small>설계도 조각은 <b>★ 목표</b>로 정한 총에 쌓인다. 보물상자, 도전 과제, 낚시 중 드롭(돌연변이는 더 잘 나옴)으로 얻고, 조각 없이 ${PITY}마리를 잡으면 다음 한 마리에서 확정으로 나온다. (천장 ${Math.min(S.pity,PITY)}/${PITY})<br>장착한 총은 공중에서 탭할 때마다 발사된다.</small>`;
    const tg=targetGun();
    GUNS.forEach((g,k)=>{
      const have=S.bp[k],owned=S.guns[k],eq=S.gun===k,open=gunOpen(k);
      let btn;
      if(owned)btn=`<button data-eq="${k}">${eq?'해제':'장착'}</button>`;
      else if(!open)btn=`<button disabled>잠김</button>`;
      else btn=`<div class="btns"><button data-tg="${k}" class="${tg===k?'on':''}" ${have>=g.bp?'disabled':''}>${tg===k?'★ 목표':'목표'}</button><button data-craft="${k}" ${have<g.bp||S.gold<g.cost?'disabled':''}>제작 ${g.cost} G</button></div>`;
      const tag=owned?`<i class="owned">${eq?'장착 중':'보유'}</i>`:(open?`<i class="bp">설계도 ${have}/${g.bp}</i>`:`<i class="lock">${LOCKHINT[k]}</i>`);
      h+=`<div class="row"><div><b>${g.name}</b> ${tag}<br><small>${g.desc}</small></div>${btn}</div>`;
    });
  }else if(ui.tab===2){
    h+=`<small>보스를 처음 쓰러뜨리면 그 보스의 총을 받는다. 제작하는 총보다 약하지만 바로 쓸 수 있다. 수배 보스는 구역의 보스를 잡은 뒤 가끔 나타난다.</small>`;
    TROPHY.forEach((t,i)=>{
      const idx=GUNS.length+i,owned=S.guns[idx],eq=S.gun===idx,bs=BOSSES[i];
      const tag=owned?`<i class="owned">${eq?'장착 중':'보유'}</i>`:'';
      const sub=owned?t.desc:`처치: ${bs.name}${bs.extra?' (수배)':''} · ${MAPS[bs.m].name}`;
      h+=`<div class="row"><div><b>${owned?t.name:'???'}</b> ${tag}<br><small>${sub}</small></div>${owned?`<button data-eq="${idx}">${eq?'해제':'장착'}</button>`:''}</div>`;
    });
  }else{
    h+=`<small>달성하면 설계도 조각이 목표 총에 자동으로 쌓인다.</small>`;
    CHALL.forEach(c=>{
      const n=S.ch[c.id]||0,done=!!S.chDone[c.id];
      h+=`<div class="row"><div><b>${c.name}</b> ${done?'<i class="owned">완료</i>':`<i class="bp">${n}/${c.goal}</i>`}<br><small>${c.desc} · 보상 조각 ${c.rw}개</small></div></div>`;
    });
  }
  h+=`<div class="foot"><button id="shopClose">닫기 (S)</button></div>`;
  el.shopBox.innerHTML=h;
}
const RENDER={};
function openPanel(k){
  if(ui.intro||ui.ending)return;
  const cur=['shop','maps','farm','journal','settings'].find(p=>ui[p]);
  if(cur&&cur!==k)return;
  ui[k]=!ui[k];$(k).classList.toggle('on',ui[k]);
  if(ui[k])RENDER[k]();
  if(k==='farm')ui.pick=-1;
  inp.down=false;inp.pressed=false;
}
const toggleShop=()=>openPanel('shop'),toggleMaps=()=>openPanel('maps'),toggleFarm=()=>openPanel('farm'),toggleJournal=()=>openPanel('journal');
function renderMaps(){
  let h=`<h2>지도</h2>`;
  MAPS.forEach((m,i)=>{
    const locked=!mapOpen(i),cur=S.map===i,p=S.mp[i];
    const prog=p.ended?'정복 완료':`개방 ${p.unlocked}/3`;
    const hint=i===1?'첫 지도의 리바이어던을 잡아라':'얼어붙은 만의 제왕을 잡아라';
    h+=`<div class="row"><div><b>${m.name}</b> ${cur?'<i class="owned">현재 위치</i>':''}${locked?`<i class="lock">잠김 — ${hint}</i>`:''}<br><small>${m.desc}${locked?'':' · '+prog}</small></div><button data-m="${i}" ${locked||cur?'disabled':''}>이동</button></div>`;
  });
  h+=`<div class="foot"><button id="mapClose">닫기 (N)</button></div>`;
  el.mapBox.innerHTML=h;
}
function switchMap(i){
  if(i===S.map||i<0||i>=MAPS.length||!mapOpen(i))return;
  if(hk.st!=='idle'){toast('사슬을 회수한 뒤에 이동할 수 있다');return;}
  S.map=i;fishes.length=0;parts.length=0;floats.length=0;cam.y=0;lastZone=0;spawnT=0;
  initFish();save();
  toast('— '+MAPS[i].name+' —',2600);sfx('unlock');
  ui.maps=false;$('maps').classList.remove('on');inp.down=false;inp.pressed=false;
}
/* ----- 양식장 ----- */
let farmKey='';
const farmSig=()=>S.farm.list.map((p,i)=>i<S.farm.pens&&p?(penLeft(p)<=0?'r':'g'):'e').join('');
function renderFarm(){
  const F=S.farm,known=TYPES.concat(BOSSES).filter(t=>S.cx[t.name]);
  let h=`<h2>양식장 <span style="font-size:.8em">${S.gold} G</span></h2>`;
  h+=`<div class="row"><div><b>돌연변이 코어 ${S.cores}개</b><br><small>양식 중인 물고기에 주입하면 돌연변이로 자란다 (수확가 2.2~3배). 성공 확률 ${Math.round(coreRate()*100)}% (연속 실패 ${S.coreFail}/10, 10연패 시 확정) · 실패하면 코어 소멸. 난파선·보스·돌연변이 낚시로 얻는다.</small></div></div>`;
  h+=`<small>도감에 등록된 물고기만 입식할 수 있다. 시간이 지나면 자라고, 사료를 주면 빨라진다(최대 3번). 창을 닫아도, 게임을 꺼도 계속 자란다. 수확하면 판매가의 약 1.3배! 처치한 보스(★)도 입식할 수 있다(오래 걸리고 비싸지만 수확가는 판매가 1배).</small>`;
  for(let i=0;i<F.pens;i++){
    const p=F.list[i];
    if(!p){
      h+=`<div class="row"><div><b>${i+1}번 가두리</b> <i class="lock">비어 있음</i></div><button data-stock="${i}" ${known.length?'':'disabled'}>${ui.pick===i?'선택 중…':'입식'}</button></div>`;
      if(ui.pick===i)h+=`<div class="pick">`+known.map(t=>`<button data-sp="${t.name}" class="${t.boss?'boss':''}" ${S.gold<fingerCost(t)?'disabled':''}>${t.boss?'★ ':''}${t.name}<br><small>${fingerCost(t)} G · ${fmtT(growT(t))}</small></button>`).join('')+`<button data-cancel="1" class="sub">취소</button></div>`;
      if(!known.length&&i===0)h+=`<small class="lock">아직 도감에 등록된 물고기가 없다. 먼저 낚아 보자!</small>`;
    }else{
      const t=spInfo(p.sp),left=penLeft(p),ready=left<=0,pct=Math.max(0,Math.min(100,Math.round((1-left/p.T)*100)));
      const pm=p.mut?MUTS.find(m=>m.k===p.mut):null,mtag=pm?` <i class="bp">[${pm.name}]</i>`:'',ev2=Math.round(harvVal(t)*(pm?pm.val:1));
      if(ready)h+=`<div class="row"><div><b>${i+1}번 · ${p.sp}</b>${mtag} <i class="owned">수확 가능!</i><br><small>예상 수확 ≈ ${ev2} G</small></div><button data-harv="${i}">수확</button></div>`;
      else h+=`<div class="row"><div><b>${i+1}번 · ${p.sp}</b>${mtag} <i class="bp">성장 ${pct}% · <span data-tm="${i}">${fmtT(left)}</span></i><br><small>사료 ${p.feeds}/3 · 수확 ≈ ${ev2} G</small><div class="pbar"><i style="width:${pct}%"></i></div></div><div class="btns"><button data-core="${i}" ${p.mut||S.cores<1?'disabled':''}>${p.mut?'변이 완료':'코어 주입 '+Math.round(coreRate()*100)+'%'}</button><button data-feed="${i}" ${p.feeds>=3||S.gold<feedCost(t)?'disabled':''}>사료 ${feedCost(t)} G</button></div></div>`;
    }
  }
  if(F.pens<6)h+=`<div class="row"><div><b>가두리 확장</b><br><small>${F.pens+1}번째 가두리 추가</small></div><button data-exp="1" ${S.gold<PEN_COST[F.pens-2]?'disabled':''}>${PEN_COST[F.pens-2]} G</button></div>`;
  h+=`<div class="foot"><button id="farmClose">닫기 (F)</button></div>`;
  el.farmBox.innerHTML=h;farmKey=farmSig();
}
function tickFarm(){
  if(farmSig()!==farmKey){renderFarm();return;}
  S.farm.list.forEach((p,i)=>{
    if(p&&i<S.farm.pens){const sp=el.farmBox.querySelector('[data-tm="'+i+'"]');if(sp)sp.textContent=fmtT(penLeft(p));}
  });
}
/* ----- 도감 / 퀘스트 / 기록 ----- */
function renderJournal(){
  let h=`<h2>수첩</h2><div class="tabs">${['퀘스트','도감','기록','보스'].map((n,i)=>`<button data-jt="${i}" class="${ui.jtab===i?'on':''}">${n}</button>`).join('')}</div>`;
  if(ui.jtab===0){
    h+=`<small>의뢰를 달성하면 골드와(가끔) 설계도 조각을 받는다. 마음에 안 들면 교체!</small>`;
    S.quests.forEach((q,i)=>{
      const pct=Math.round(q.p/q.goal*100);
      h+=`<div class="row"><div><b>${qDesc(q)}</b><br><small>${Math.min(q.goal,Math.floor(q.p))}/${q.goal} · 보상 ${q.gold} G${q.pc>=.3?' + 조각 확률 높음':''}</small><div class="pbar"><i style="width:${pct}%"></i></div></div><button class="sub" data-qre="${i}">교체</button></div>`;
    });
  }else if(ui.jtab===1){
    const all=TYPES.length+BOSSES.length,got=TYPES.concat(BOSSES).filter(t=>S.cx[t.name]).length;
    h+=`<small>도감 ${got}/${all} (${Math.round(got/all*100)}%) · 낚으면 등록돼요</small>`;
    MAPS.forEach((m,mi)=>{
      h+=`<div style="text-align:left;margin-top:.4em"><b>${m.name}</b></div><div class="cxg">`;
      TYPES.filter(t=>t.m===mi).concat(BOSSES.filter(b=>b.m===mi)).forEach(t=>{
        const c=S.cx[t.name];
        h+=`<span class="cxi ${t.boss?'boss':''} ${c?'on':''}">${c?t.name+' ×'+c.n:'???'}</span>`;
      });
      h+=`</div>`;
    });
    h+=`<div style="text-align:left"><b>돌연변이</b></div><div class="cxg">`+MUTS.map(m=>`<span class="cxi ${S.mutSeen[m.k]?'on':''}">${S.mutSeen[m.k]?m.name:'???'}</span>`).join('')+`</div>`;
  }else if(ui.jtab===3){
    const busy=hk.st!=='idle'||fishes.some(f=>f.boss);
    h+=`<small>처치한 보스에게 다시 도전한다. 재도전 보스는 체력 ×1.4, 판매가 ×1.5. 설계도 조각과 코어도 다시 나온다. 갈고리를 회수한 상태에서만 가능.</small>`;
    BOSSES.forEach((b,bi)=>{
      if(b.m!==S.map)return;
      const c=S.cx[b.name];
      h+=`<div class="row"><div><b>${c?b.name:'???'}</b> ${b.extra?'<i class="bp">수배</i>':''}<br><small>${c?`${MAPS[b.m].zones[b.z]} · 처치 ${c.n}회 · 기본 ${b.val} G`:'아직 처치하지 못했다'}</small></div><button data-rm="${bi}" ${!c||busy?'disabled':''}>재도전</button></div>`;
    });
  }else{
    const m=Math.floor(S.playtime/60),r=S.rec,tc=S.guns.slice(GUNS.length).filter(Boolean).length;
    const rows=[['플레이 시간',`${Math.floor(m/60)}시간 ${m%60}분`],['낚은 물고기',S.total+'마리'],['황금 물고기',S.goldCaught+'마리'],['돌연변이',S.mutCaught+'마리'],['최고 판매가',r.best+' G'],['최대 콤보',r.combo+'연속'],['격추한 갈매기',r.gull+'마리'],['양식 수확',r.harvest+'번'],['코어 사용',r.coreUsed+'번'],['완료한 퀘스트',r.qdone+'개'],['전리품 총',tc+'/'+TROPHY.length]];
    h+=rows.map(([a,b])=>`<div class="row"><span>${a}</span><b>${b}</b></div>`).join('');
  }
  h+=`<div class="foot"><button id="jClose">닫기 (J)</button></div>`;
  el.jBox.innerHTML=h;
}
/* ---------- 클라우드 세이브 (Neon Postgres, 서버 경유) ---------- */
const CKEY='chainfish_cloud_v1';
const cloud={token:'',name:'',ver:0,api:'',busy:false,dirty:false,conflict:false,pending:null,pendingData:null,last:0,lastTry:0,msg:'',fName:''};
try{const c=JSON.parse(localStorage.getItem(CKEY)||'null');if(c){cloud.token=String(c.token||'');cloud.name=String(c.name||'');cloud.ver=Math.max(0,Math.round(num(c.ver)));cloud.api=String(c.api||'');cloud.last=Math.max(0,num(c.last));}}catch(e){}
const cloudStore=()=>{try{localStorage.setItem(CKEY,JSON.stringify({token:cloud.token,name:cloud.name,ver:cloud.ver,api:cloud.api,last:cloud.last}));}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmtDate=ts=>{try{return new Date(ts).toLocaleString('ko-KR');}catch(e){return '';}};
function cloudUi(msg){if(msg!==undefined)cloud.msg=msg;if(ui.settings)renderSettings();}
async function api(method,path,body){
  try{
    const r=await fetch((cloud.api||'').replace(/\/+$/,'')+path,{method,headers:Object.assign({'Content-Type':'application/json'},cloud.token?{Authorization:'Bearer '+cloud.token}:{}),body:body?JSON.stringify(body):undefined});
    let j=null;try{j=await r.json();}catch(e){}
    return {status:r.status,j:j||{}};
  }catch(e){return {status:0,j:{error:'서버에 연결할 수 없어요'}};}
}
function expired(){cloud.token='';cloud.name='';cloud.pending=null;cloud.conflict=false;cloudStore();cloudUi('로그인이 만료됐어요. 다시 로그인해 주세요');}
async function cloudPush(force,silent){
  if(!cloud.token||cloud.busy)return false;
  if(cloud.conflict&&!force)return false;
  cloud.busy=true;
  const r=await api('PUT','/api/save',force?{data:snapshot(),force:true,playtime:Math.round(S.playtime)}:{data:snapshot(),version:cloud.ver,playtime:Math.round(S.playtime)});
  cloud.busy=false;
  if(r.status===200){cloud.ver=r.j.version;cloud.dirty=false;cloud.conflict=false;cloud.pending=null;cloud.pendingData=null;cloud.last=Date.now();cloudStore();if(!silent)cloudUi('클라우드에 저장했어요');else cloudUi();return true;}
  if(r.status===409){
    cloud.conflict=true;
    const g=await api('GET','/api/save');
    if(g.status===200){cloud.pending={version:g.j.version,playtime:g.j.playtime,updatedAt:g.j.updatedAt};cloud.pendingData=g.j.data;}
    toast('다른 기기에 저장이 있어요. 설정(O)에서 선택해 주세요',3600);
    cloudUi('저장이 충돌했어요. 어느 쪽을 쓸지 골라 주세요');return false;
  }
  if(r.status===401){expired();return false;}
  cloudUi(r.status===0?r.j.error+' (나중에 다시 시도해요)':(r.j.error||'저장 실패'));return false;
}
function applyCloud(data,ver){
  reloading=true;
  try{localStorage.setItem(KEY,JSON.stringify(data));}catch(e){}
  cloud.ver=ver;cloud.dirty=false;cloud.conflict=false;cloud.pending=null;cloud.pendingData=null;cloud.last=Date.now();cloudStore();
  if(typeof location!=='undefined'&&location.reload)location.reload();
}
async function cloudSync(){
  const r=await api('GET','/api/save');
  if(r.status===404){cloud.ver=0;cloud.conflict=false;await cloudPush(false,true);cloudUi('로그인했어요. 현재 진행을 클라우드에 올렸어요');return;}
  if(r.status!==200){cloudUi(r.j.error||'불러오기 실패');return;}
  if(S.total===0&&S.playtime<60){applyCloud(r.j.data,r.j.version);return;}
  cloud.ver=r.j.version;cloud.conflict=true;cloud.pending={version:r.j.version,playtime:r.j.playtime,updatedAt:r.j.updatedAt};cloud.pendingData=r.j.data;cloudStore();
  cloudUi('클라우드에 이미 저장이 있어요. 어느 쪽을 쓸지 골라 주세요');
}
async function cloudAuth(kind,name,pw,apiBase){
  name=(name||'').trim();
  if(!name||!pw){cloudUi('닉네임과 비밀번호를 입력해 주세요');return;}
  cloud.api=(apiBase||'').trim();cloud.fName=name;
  cloudUi('처리 중…');
  const r=await api('POST','/api/'+kind,{name,pw});
  if(r.status!==200){cloudUi(r.j.error||'실패했어요');return;}
  cloud.token=r.j.token;cloud.name=r.j.name;cloud.ver=0;cloudStore();
  await cloudSync();
}
async function cloudPull(){
  const r=await api('GET','/api/save');
  if(r.status===200){
    if(typeof confirm==='function'&&!confirm('이 기기의 진행을 클라우드 저장으로 덮어쓸까요?'))return;
    applyCloud(r.j.data,r.j.version);
  }else if(r.status===404)cloudUi('클라우드에 저장이 아직 없어요');
  else if(r.status===401)expired();else cloudUi(r.j.error||'불러오기 실패');
}
async function cloudLogout(){
  await api('POST','/api/logout');
  cloud.token='';cloud.name='';cloud.ver=0;cloud.pending=null;cloud.pendingData=null;cloud.conflict=false;cloud.dirty=false;cloudStore();
  cloudUi('로그아웃했어요');
}
function cloudTick(){
  if(!cloud.token||!cloud.dirty||cloud.conflict||cloud.busy)return;
  const n=Date.now();if(n-cloud.lastTry<45000)return;
  cloud.lastTry=n;cloudPush(false,true);
}
function renderSettings(){
  const on=S.opt.autoAim;
  let h=`<h2>설정</h2><div class="row"><div><b>총 자동 조준</b><br><small>켜면 총을 든 채로 탭만 해도 공중의 물고기에 자동으로 명중한다. 도둑갈매기는 가까이 탭하면 쏜다.</small></div><button data-aa="1" class="${on?'on':''}">${on?'켜짐':'꺼짐'}</button></div>`;
  h+=`<h2 style="margin-top:.9em">클라우드 세이브</h2>`;
  if(!cloud.token){
    h+=`<small>계정을 만들면 다른 기기에서도 이어서 할 수 있어요. 서버 주소를 비워 두면 이 페이지를 연 서버를 써요.</small>
    <div class="form"><input id="cfName" placeholder="닉네임 (2~16자)" maxlength="16" autocomplete="username" value="${esc(cloud.fName)}"><input id="cfPw" type="password" placeholder="비밀번호 (6자 이상)" maxlength="100" autocomplete="current-password"><input id="cfApi" placeholder="서버 주소 (선택) 예: https://내서버.onrender.com" value="${esc(cloud.api)}"></div>
    <div class="btns" style="justify-content:center"><button data-cl="login">로그인</button><button data-cl="register">가입</button></div>`;
  }else{
    h+=`<div class="row"><div><b>${esc(cloud.name)}</b> <i class="owned">로그인됨</i><br><small>${cloud.last?'마지막 저장 '+fmtDate(cloud.last):'아직 저장 안 됨'}${cloud.dirty?' · 변경 사항 있음 (자동 저장 대기)':''}</small></div><div class="btns"><button data-cl="push" ${cloud.busy?'disabled':''}>지금 저장</button><button data-cl="out" class="sub">로그아웃</button></div></div>`;
    if(cloud.pending){
      const p=cloud.pending;
      h+=`<div class="row"><div><b>저장이 서로 달라요</b><br><small>클라우드: 플레이 ${Math.floor(p.playtime/60)}분 · ${fmtDate(p.updatedAt)}<br>이 기기: 플레이 ${Math.floor(S.playtime/60)}분</small></div><div class="btns"><button data-cl="usecloud">클라우드 쓰기</button><button data-cl="usehere" class="sub">이 기기로 덮어쓰기</button></div></div>`;
    }else h+=`<div class="row"><div><small>다른 기기에서 하던 진행을 가져옵니다. 이 기기의 진행은 덮어써져요.</small></div><button data-cl="pull" class="sub" ${cloud.busy?'disabled':''}>클라우드에서 불러오기</button></div>`;
  }
  if(cloud.msg)h+=`<div class="gamble" style="color:#ffd23f">${esc(cloud.msg)}</div>`;
  h+=`<div class="foot"><button id="setClose">닫기 (O)</button></div>`;
  el.setBox.innerHTML=h;
}
const toggleSettings=()=>openPanel('settings');
RENDER.settings=()=>renderSettings();
RENDER.shop=()=>renderShop();RENDER.maps=()=>renderMaps();RENDER.farm=()=>renderFarm();RENDER.journal=()=>renderJournal();
el.mapBox.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button');if(!b)return;
  if(b.id==='mapClose'){toggleMaps();return;}
  if(b.dataset.m!==undefined)switchMap(parseInt(b.dataset.m,10));
});
$('btnMap').addEventListener('click',toggleMaps);
$('btnFarm').addEventListener('click',toggleFarm);
$('tunnel').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&b.dataset.z!==undefined)startDive(parseInt(b.dataset.z,10));});
$('btnJournal').addEventListener('click',toggleJournal);
el.setBox.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button');if(!b)return;
  if(b.id==='setClose'){toggleSettings();return;}
  if(b.dataset.aa){S.opt.autoAim=!S.opt.autoAim;save();renderSettings();return;}
  const c=b.dataset.cl;if(!c)return;
  if(c==='login'||c==='register')cloudAuth(c,$('cfName').value,$('cfPw').value,$('cfApi').value);
  else if(c==='push'){if(cloud.conflict)cloudUi('저장이 서로 달라요. 아래에서 먼저 고르세요');else cloudPush(false);}
  else if(c==='pull')cloudPull();
  else if(c==='out')cloudLogout();
  else if(c==='usecloud'&&cloud.pendingData)applyCloud(cloud.pendingData,cloud.pending.version);
  else if(c==='usehere'&&cloud.pending){cloud.ver=cloud.pending.version;cloud.conflict=false;cloud.pending=null;cloud.pendingData=null;cloudPush(false);}
});
$('btnSet').addEventListener('click',toggleSettings);
el.farmBox.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button');if(!b)return;
  const d=b.dataset,F=S.farm;
  if(b.id==='farmClose'){toggleFarm();return;}
  if(d.stock!==undefined){ui.pick=parseInt(d.stock,10);renderFarm();return;}
  if(d.cancel){ui.pick=-1;renderFarm();return;}
  if(d.sp!==undefined){
    const t=spInfo(d.sp),i=ui.pick;
    if(t&&S.cx[t.name]&&i>=0&&i<F.pens&&!F.list[i]&&S.gold>=fingerCost(t)){
      S.gold-=fingerCost(t);F.list[i]={sp:t.name,t0:Date.now(),T:growT(t),feeds:0,mut:null};ui.pick=-1;sfx('bp');save();renderFarm();
    }
    return;
  }
  if(d.feed!==undefined){
    const i=parseInt(d.feed,10),p=F.list[i],t=p&&spInfo(p.sp);
    if(p&&t&&p.feeds<3&&penLeft(p)>0&&S.gold>=feedCost(t)){S.gold-=feedCost(t);p.feeds++;p.t0-=p.T*150;sfx('sell');save();renderFarm();}
    return;
  }
  if(d.core!==undefined){if(useCore(parseInt(d.core,10)))save();renderFarm();return;}
  if(d.harv!==undefined){if(harvest(parseInt(d.harv,10)))renderFarm();return;}
  if(d.exp){
    const c=PEN_COST[F.pens-2];
    if(F.pens<6&&S.gold>=c){S.gold-=c;F.pens++;sfx('craft');toast(`가두리 확장! (${F.pens}칸)`,2200);save();renderFarm();}
  }
});
el.jBox.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button');if(!b)return;
  if(b.id==='jClose'){toggleJournal();return;}
  if(b.dataset.jt!==undefined){ui.jtab=parseInt(b.dataset.jt,10)||0;renderJournal();return;}
  if(b.dataset.rm!==undefined){
    const def=BOSSES[parseInt(b.dataset.rm,10)];
    if(def&&def.m===S.map&&S.cx[def.name]&&hk.st==='idle'&&!fishes.some(f=>f.boss)){spawnBoss(def.z,!!def.extra,true);toggleJournal();}
    return;
  }
  if(b.dataset.qre!==undefined){const i=parseInt(b.dataset.qre,10);if(S.quests[i]){S.quests[i]=newQuest(otherKinds(i));save();renderJournal();}}
});

el.shopBox.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('button');if(!b)return;
  if(b.id==='shopClose'){toggleShop();return;}
  if(b.dataset.t!==undefined){ui.tab=parseInt(b.dataset.t,10)||0;renderShop();return;}
  if(b.dataset.eq!==undefined){
    const k=parseInt(b.dataset.eq,10);
    if(S.guns[k]){S.gun=S.gun===k?-1:k;sfx('bp');save();renderShop();}
    return;
  }
  if(b.dataset.tg!==undefined){
    const k=parseInt(b.dataset.tg,10);
    if(k>=0&&k<GUNS.length&&gunOpen(k)&&!S.guns[k]){S.target=k;sfx('bp');save();renderShop();}
    return;
  }
  if(b.dataset.craft!==undefined){
    const k=parseInt(b.dataset.craft,10),g=GUNS[k];
    if(g&&!S.guns[k]&&S.bp[k]>=g.bp&&S.gold>=g.cost){
      S.gold-=g.cost;S.guns[k]=true;S.gun=k;sfx('craft');toast(g.name+' 제작 완료! 장착했다',2600);save();renderShop();
    }
    return;
  }
  if(b.dataset.tunnel!==undefined){
    if(!S.tunnel&&S.gold>=TUNNEL){S.gold-=TUNNEL;S.tunnel=true;sfx('craft');toast('터널 개통! 사슬이 물속 터널을 지난다 (1~3키)',3200);save();renderShop();}
    return;
  }
  if(b.dataset.k){
    const u=UPG.find(x=>x.k===b.dataset.k),lv=S.upg[u.k];
    if(lv<u.max&&S.gold>=u.cost[lv]){S.gold-=u.cost[lv];S.upg[u.k]++;sfx('sell');save();renderShop();}
  }else if(b.dataset.b){
    let bet=b.dataset.b==='all'?S.gold:parseInt(b.dataset.b,10);
    if(!(bet>0)||S.gold<bet){toast('골드가 부족해');return;}
    if(Math.random()<.45){S.gold+=bet;toast(`도박 성공! +${bet} G`);sfx('sell');}
    else{S.gold-=bet;toast(`도박 실패... -${bet} G`);sfx('snap');}
    save();renderShop();
  }
});
$('btnShop').addEventListener('click',toggleShop);
$('btnSound').addEventListener('click',()=>{muted=!muted;$('btnSound').textContent=muted?'소리 OFF':'소리 ON';});
$('btnStart').addEventListener('click',()=>{ui.intro=false;$('intro').classList.remove('on');ac();if(AC&&AC.state==='suspended')AC.resume();});
$('btnReset').addEventListener('click',()=>{try{localStorage.removeItem(KEY);}catch(e){}location.reload();});
$('btnContinue').addEventListener('click',()=>{ui.ending=false;$('ending').classList.remove('on');});

/* ---------- 입력 ---------- */
function setPtr(e){
  const r=cv.getBoundingClientRect();
  inp.sx=clamp((e.clientX-r.left)/r.width*W,0,W);inp.sy=clamp((e.clientY-r.top)/r.height*H,0,H);
}
cv.addEventListener('pointerdown',e=>{
  setPtr(e);inp.down=true;inp.pressed=true;
  try{cv.setPointerCapture(e.pointerId);}catch(_){}
  ac();if(AC&&AC.state==='suspended')AC.resume();
  e.preventDefault();
});
cv.addEventListener('pointermove',setPtr);
window.addEventListener('pointerup',()=>{inp.down=false;});
window.addEventListener('pointercancel',()=>{inp.down=false;});
window.addEventListener('blur',()=>{inp.down=false;});
window.addEventListener('keydown',e=>{
  if(e.target&&e.target.tagName==='INPUT')return;
  if(e.code==='Space'){
    e.preventDefault();
    if(!e.repeat&&!panelOpen()&&!ui.intro&&!ui.ending){inp.pressed=true;}
    inp.down=true;
  }else if(e.key==='n'||e.key==='N')toggleMaps();
  else if(e.key==='s'||e.key==='S')toggleShop();
  else if(e.key==='f'||e.key==='F')toggleFarm();
  else if(e.key==='j'||e.key==='J')toggleJournal();
  else if(e.key==='o'||e.key==='O')toggleSettings();
  else if(e.key>='1'&&e.key<='3'&&!panelOpen()&&!ui.intro&&!ui.ending)startDive(+e.key-1);
  else if(e.key==='m'||e.key==='M')$('btnSound').click();
});
window.addEventListener('keyup',e=>{if(e.code==='Space')inp.down=false;});

/* ---------- 메인 루프 ---------- */
function fit(){
  const st=$('stage');st.style.fontSize=Math.max(9,st.clientWidth/64)+'px';
}
window.addEventListener('resize',fit);
let last=0,lastFR=0;
function frame(ts){
  requestAnimationFrame(frame);
  const dt=Math.min(.033,(ts-last)/1000||0);last=ts;
  const paused=panelOpen()||ui.intro||ui.ending;
  if(!paused)update(dt);
  else{
    S.t+=dt;inp.pressed=false;
    if(ui.intro){updateFish(dt);updateParts(dt);}
    if(ui.farm&&ts-lastFR>1000){lastFR=ts;tickFarm();}
  }
  cloudTick();
  updateHud();draw();
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&cloud.token&&cloud.dirty&&!cloud.conflict){cloud.lastTry=0;cloudTick();}});
load();fillQuests();initFish();fit();
if(document.fonts&&document.fonts.load){try{document.fonts.load('16px Galmuri11');}catch(e){}}
if($('btnStart')&&localStorage&&(()=>{try{return localStorage.getItem(KEY);}catch(e){return null;}})())$('btnStart').textContent='이어하기';
window.__cf={cloud,cloudAuth,cloudPush,cloudSync,cloudPull,cloudLogout,snapshot,applyCloud,renderSettings,update,draw,S,hk,inp,fishes,ui,cam,UPG,GUNS,MUTS,spawnGold,applyMut,makeFish,pickType,switchMap,toggleShop,renderShop,renderMaps,gun,ALLG,TROPHY,CHALL,BOSSES,PITY,addPieces,chEvt,spawnChest,spawnBoss,giveTrophy,targetGun,gunOpen,land,maxWhips,TYPES,obs,ev,newQuest,fillQuests,qEvt,harvest,giveCore,useCore,coreRate,renderFarm,renderJournal,tickFarm,fireAimed,startSchool,killGull,maybeGull,dark,quip,spInfo,penLeft,growT,fingerCost,harvVal,checkObs,hitObs,openPanel,startDive,spawnBoss,TUNNEL,toggleSettings,renderSettings,toggleFarm,toggleJournal,mapOpen};
requestAnimationFrame(frame);
})();
</script>
</body>
</html>
