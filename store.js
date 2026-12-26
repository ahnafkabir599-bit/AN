:root{--bg:#f3f6f5;--card:#fff;--ink:#12302b;--mute:#647a75;--main:#0b6e5f;--hot:#ffb000}
.dark{--bg:#0c1917;--card:#142622;--ink:#e6f2ef;--mute:#93aaa5;--main:#2bb59d}
*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--ink);font:15px/1.5 'Hind Siliguri',system-ui,sans-serif;padding-bottom:70px;transition:background .3s}
header,.bar{background:var(--main);color:#fff;display:flex;align-items:center;gap:12px;padding:10px 14px;position:sticky;top:0;z-index:5}
header b{font-size:22px}
.bar{position:fixed;top:auto;bottom:0;width:100%;justify-content:space-around}
.bar a,header a{color:#fff;text-decoration:none}
main{max-width:1000px;margin:auto;padding:12px}
button,.btn{background:var(--main);color:#fff;border:0;border-radius:8px;padding:8px 14px;cursor:pointer;font:inherit;transition:transform .2s}
button:hover{transform:translateY(-2px)}button:active{transform:scale(.94)}
input,select,textarea{width:100%;padding:10px;margin:5px 0;border:1px solid var(--mute);border-radius:8px;background:var(--card);color:var(--ink);font:inherit}
.menu{position:fixed;inset:0 auto 0 0;width:230px;background:var(--card);z-index:9;padding:16px;transform:translateX(-100%);transition:.35s;display:grid;gap:10px;align-content:start}
.menu.open{transform:none;box-shadow:0 0 0 100vmax #0007}
.notice{position:relative;aspect-ratio:16/7;overflow:hidden;border-radius:14px;margin:10px 0}
.notice a{position:absolute;inset:0;opacity:0;pointer-events:none;transform:rotateY(30deg);transition:.8s}
.notice a.on{opacity:1;pointer-events:auto;transform:none}
.notice img,.notice video{width:100%;height:100%;object-fit:cover}
.run{overflow:hidden}.track{display:flex;width:max-content;animation:run 30s linear infinite}
.run:hover .track{animation-play-state:paused}
.ticker{background:var(--hot);color:#222;border-radius:8px;padding:6px 0;white-space:nowrap}
.ticker span{padding-right:60px}
@keyframes run{to{transform:translateX(-50%)}}
.card{background:var(--card);border-radius:12px;padding:8px;width:160px;flex:none;margin-right:10px;transition:transform .3s;scroll-snap-align:start}
.card:hover{transform:perspective(500px) rotateY(8deg) scale(1.03)}
.card img,.card video{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px}
.card a{color:inherit;text-decoration:none}
s{color:var(--mute);font-size:13px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.grid .card{width:auto;margin:0}
.cat{display:flex;gap:10px;margin:8px 0}
.cat>a{flex:none;width:90px;text-align:center;color:inherit}.cat>a img{width:90px;height:90px;border-radius:50%;object-fit:cover}
.slide{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}
.box{background:var(--card);border-radius:12px;padding:12px;margin:8px 0}
h2{margin:16px 0 8px;font-size:18px}
footer{text-align:center;color:var(--mute);padding:24px}
dialog{margin:auto;width:min(92vw,360px);background:var(--card);color:var(--ink);border:0;border-radius:14px;padding:16px}
dialog::backdrop{background:#0009}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.menu>*{opacity:0;transform:translateX(-30px) rotateY(40deg);transition:.35s}
.menu.open>*{opacity:1;transform:none}
.menu.open>:nth-child(2){transition-delay:.05s}.menu.open>:nth-child(3){transition-delay:.1s}.menu.open>:nth-child(4){transition-delay:.15s}.menu.open>:nth-child(n+5){transition-delay:.2s}
.btn{display:inline-block;text-decoration:none}.btn:hover{transform:translateY(-2px)}.btn:active{transform:scale(.94)}
.cat>a img,.cat>a video{transition:transform .5s}.cat>a:hover img,.cat>a:hover video{transform:rotateY(180deg)}
dialog[open]{animation:pop .35s ease-out}
@keyframes pop{from{opacity:0;transform:perspective(600px) rotateX(-30deg) scale(.85)}}
header{background:linear-gradient(120deg,var(--main),#13a88c,var(--main));background-size:250% 100%;animation:flow 8s ease infinite}
header b{animation:flip 5s ease-in-out infinite;display:inline-block}
@keyframes flow{50%{background-position:100% 0}}
@keyframes flip{0%,75%{transform:none}100%{transform:perspective(300px) rotateY(360deg)}}
.notice a.on img{animation:zoom 4s ease-out both}
@keyframes zoom{from{transform:scale(1.18)}}
h2::after{content:'';display:block;width:48px;height:3px;background:var(--hot);border-radius:3px;animation:grow .9s ease-out}
@keyframes grow{from{width:0}}
@keyframes spin{to{transform:perspective(300px) rotateY(360deg)}}
.bar a{transition:transform .25s}.bar a:active{transform:translateY(-8px) scale(1.2)}
button,.btn{position:relative;overflow:hidden}
.ripple{position:absolute;width:20px;height:20px;margin:-10px;border-radius:50%;background:#fff8;pointer-events:none}
header{justify-content:center;min-height:62px;box-shadow:0 4px 18px #0003}
header>button{position:absolute;left:14px}
header b{animation:none;letter-spacing:1px}
main{text-align:center}input,textarea,select{text-align:left}
.ic{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-4px;margin-right:6px;flex:none}
[aria-label]>.ic,a[href="#edit"]>.ic{margin:0}
button,.btn{margin:3px;border-radius:999px;touch-action:manipulation;transition:transform .15s}
.bar a{display:grid;justify-items:center;font-size:12px}.bar .ic{margin:0;width:22px;height:22px}
.sky{position:fixed;inset:0;pointer-events:none;z-index:8}
.toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 18px;border-radius:999px;z-index:20;animation:pop .25s}
.row{display:flex;align-items:center;gap:10px;text-align:left;padding:8px 10px}
.row>div{flex:1;min-width:0;overflow-wrap:anywhere}.row a{color:inherit}
.thumb{display:block;flex:none;width:40px;height:40px}
.thumb img,.thumb video{width:40px;height:40px;object-fit:cover;border-radius:6px;display:block}
.chips{display:flex;gap:14px;overflow-x:auto;justify-content:safe center;padding:6px 0}
.chips a{flex:none;width:68px;color:inherit;text-decoration:none;font-size:12px}
.chips img,.chips video{width:60px;height:60px;border-radius:50%;object-fit:cover;border:2px solid var(--main);padding:2px}
input[type=search]{border-radius:999px;padding:12px 18px;box-shadow:0 3px 12px #0001;border-color:transparent}
.notice{aspect-ratio:16/9;box-shadow:0 10px 26px #0002}
.card{box-shadow:0 4px 14px #0000001a;text-align:center}.card button{width:100%;margin:6px 0 0;white-space:nowrap;padding:8px 4px}
.card a>div:last-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
h2{text-align:center}h2::after{margin:4px auto 0}
.cat{background:var(--card);border-radius:14px;padding:10px;align-items:center}
footer{background:var(--card);border-radius:18px;margin-top:24px}
/* Animated header and bottom bar */
header.logo{height:clamp(92px,24vw,140px);animation:none;isolation:isolate}
header.logo>button{top:8px;left:8px;background:#0008}
.bar{isolation:isolate}
.scene{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
header.logo b{font-size:clamp(30px,9.5vw,56px);letter-spacing:3px;white-space:pre;line-height:1.2;text-shadow:1px 1px 0 #0007,2px 2px 0 #0005,3px 3px 0 #0003,0 8px 12px #0005;animation:float 6s ease-in-out infinite}
header.logo b i{color:#171717;font-style:normal}header.logo b em{color:#c99b3f;font-style:normal}
body[data-weather=winter] header.logo b{text-shadow:0 -3px 0 #fff,1px 1px 0 #0007,3px 3px 0 #0004,0 8px 12px #0004}
body[data-weather=rainy] header.logo b i,body[data-weather=lightning] header.logo b i{color:#fff}
@keyframes float{0%,100%{transform:perspective(500px) rotateX(14deg)}50%{transform:perspective(500px) rotateX(-6deg) translateY(-4px)}}
.bar a{color:#183a34;font-weight:700}
body[data-weather=rainy] .bar a,body[data-weather=lightning] .bar a{color:#fff}
/* Smaller product cards */
.card{width:136px;font-size:13px}.card button{font-size:12px}
.grid{grid-template-columns:repeat(auto-fill,minmax(132px,1fr))}
.cat>a{width:72px;font-size:12px}.cat>a img,.cat>a video{width:68px;height:68px}
/* Product page */
.detail{text-align:left}
.detail .slide{gap:10px}
.shot{flex:none;width:min(100%,520px);margin:0 auto;scroll-snap-align:center;cursor:zoom-in;background:#fff;border-radius:14px;overflow:hidden}
.shot img,.shot video{display:block;width:100%;aspect-ratio:1;object-fit:contain}
.info h2{text-align:left}.info h2::after{margin-left:0}
@media(min-width:800px){.detail{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:start}.detail .slide{min-width:0}}
dialog.zoom{width:96vw;max-width:900px;padding:0;background:#000;cursor:zoom-out}
.zoom img,.zoom video{display:block;width:100%;max-height:88vh;object-fit:contain}
.bar a{position:relative}
#badge:not(:empty){position:absolute;top:-4px;right:-10px;background:var(--hot);color:#222;border-radius:999px;padding:0 6px;font-size:11px}
/* Loading icon for each weather */
#app:empty::after{content:'';display:block;width:84px;height:84px;margin:28vh auto;background:center/contain no-repeat;animation:bob 1.4s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(-14px) scale(1.12)}}
body[data-weather=normal] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' stroke='%23c99b3f'%3E%3Cpath d='M5 8h14l-1 13H6zM9 10V6a3 3 0 016 0v4'/%3E%3C/svg%3E")}
body[data-weather=winter] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' stroke='%234a90d0'%3E%3Cpath d='M12 2v20M3 7l18 10M21 7L3 17M9 3l3 3 3-3M9 21l3-3 3 3'/%3E%3C/svg%3E")}
body[data-weather=rainy] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' stroke='%235a7f9e'%3E%3Cpath d='M7 15a4 4 0 010-8 6 6 0 0111 1 3.5 3.5 0 010 7zM8 18l-1 3M13 18l-1 3M18 18l-1 3'/%3E%3C/svg%3E")}
body[data-weather=lightning] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' stroke='%237a6ee0'%3E%3Cpath d='M13 2L5 13h6l-1 9 9-12h-6z'/%3E%3C/svg%3E")}
body[data-weather=desert] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' stroke='%23e09a20'%3E%3Cpath d='M12 7a5 5 0 100 10 5 5 0 000-10zM12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2'/%3E%3C/svg%3E")}
/* Slightly smaller product cards */
.card{width:120px;font-size:12px}.card button{font-size:11px;padding:7px 2px}
.grid{grid-template-columns:repeat(auto-fill,140px);justify-content:center}.grid .card{width:auto}
/* Smooth icons */
.ic{shape-rendering:geometricPrecision;transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
button:active .ic,a:active .ic,a:hover .ic,button:hover .ic{transform:scale(1.25) translateY(-2px)}
summary.row button{flex:none}
/* Shorter floating bottom bar */
.bar{left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom,0px));width:min(80%,400px);border-radius:999px;padding:5px 14px;box-shadow:0 6px 20px #0004;overflow:hidden}
body{padding-bottom:84px}
summary.row{list-style:none;cursor:pointer}
body[data-weather=winter] header.logo b{text-shadow:1px 1px 0 #0007,2px 2px 0 #0005,3px 3px 0 #0003,0 8px 12px #0004}

/* Desktop mode: nothing may stretch the page sideways */
html,body{overflow-x:clip}main{width:100%}img[src=""]{visibility:hidden}
.cat>a{font-size:0}.ticker{width:92%;margin:0 auto;padding:3px 0;font-size:14px}
b.total{display:block;font-size:30px;color:var(--main);margin-top:8px}
#app .box.row{cursor:pointer}
.searchbox{position:relative}#sug{background:var(--card);border-radius:14px;box-shadow:0 8px 20px #0002;text-align:left}#sug:not(:empty){padding:6px 12px;margin-bottom:8px}
#sug>div{display:flex;align-items:center}#sug span{flex:1;padding:8px 0;cursor:pointer}#sug button{padding:6px}#sug .ic{margin:0}
/* Night theme */
body.dark header.logo b i,body.dark .bar a{color:#fff}
/* Blurred weather glow behind every page */
body::before{content:'';position:fixed;inset:-20%;z-index:-1;filter:blur(40px);pointer-events:none;background:radial-gradient(circle at 20% 30%,var(--w1,#0000) 0 12%,#0000 30%),radial-gradient(circle at 80% 65%,var(--w2,#0000) 0 14%,#0000 34%);animation:drift 14s ease-in-out infinite alternate}
@keyframes drift{to{transform:translate(6%,8%) scale(1.1)}}
body[data-weather=winter]{--w1:#8cc4f399;--w2:#c9e2ff99}body[data-weather=rainy]{--w1:#5b7b9977;--w2:#7fa8c977}body[data-weather=lightning]{--w1:#6a5ee077;--w2:#2f357a77}body[data-weather=desert]{--w1:#ffb94a88;--w2:#e0883a66}body[data-weather=normal]{--w1:#e8c77a55;--w2:#13a88c33}
/* Weather touches on buttons */
body[data-weather=winter] :is(button,.btn){box-shadow:inset 0 4px 3px -1px #fffc}
body[data-weather=rainy] :is(button,.btn){background-image:linear-gradient(115deg,#0000 35%,#bfe0ff55 50%,#0000 65%);background-size:300% 100%;animation:sheen 3.5s linear infinite}
body[data-weather=desert] :is(button,.btn){background-image:linear-gradient(#0000 55%,#ffb33e66)}
body[data-weather=lightning] :is(button,.btn){animation:zap 6s infinite}
@keyframes sheen{from{background-position:100% 0}to{background-position:0 0}}
@keyframes zap{0%,7%,100%{box-shadow:0 0 0 #0000}3%{box-shadow:0 0 14px 2px #aab4ff}}
/* Loading icons */
#app:empty::after{width:120px;height:120px;animation:float2 2.4s ease-in-out infinite}
@keyframes float2{50%{transform:translateY(-10px)}}
body[data-weather=winter] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%20100%20100%27%3E%3Cg%20stroke%3D%27%234a9be0%27%20stroke-width%3D%274%27%20stroke-linecap%3D%27round%27%20fill%3D%27none%27%3E%3Cg%20transform%3D%27rotate%280%2050%2050%29%27%3E%3Cpath%20d%3D%27M50%2050V8M50%2022l-9-9M50%2022l9-9M50%2036l-7-7M50%2036l7-7%27/%3E%3C/g%3E%3Cg%20transform%3D%27rotate%2860%2050%2050%29%27%3E%3Cpath%20d%3D%27M50%2050V8M50%2022l-9-9M50%2022l9-9M50%2036l-7-7M50%2036l7-7%27/%3E%3C/g%3E%3Cg%20transform%3D%27rotate%28120%2050%2050%29%27%3E%3Cpath%20d%3D%27M50%2050V8M50%2022l-9-9M50%2022l9-9M50%2036l-7-7M50%2036l7-7%27/%3E%3C/g%3E%3Cg%20transform%3D%27rotate%28180%2050%2050%29%27%3E%3Cpath%20d%3D%27M50%2050V8M50%2022l-9-9M50%2022l9-9M50%2036l-7-7M50%2036l7-7%27/%3E%3C/g%3E%3Cg%20transform%3D%27rotate%28240%2050%2050%29%27%3E%3Cpath%20d%3D%27M50%2050V8M50%2022l-9-9M50%2022l9-9M50%2036l-7-7M50%2036l7-7%27/%3E%3C/g%3E%3Cg%20transform%3D%27rotate%28300%2050%2050%29%27%3E%3Cpath%20d%3D%27M50%2050V8M50%2022l-9-9M50%2022l9-9M50%2036l-7-7M50%2036l7-7%27/%3E%3C/g%3E%3C/g%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%2750%27%20r%3D%277%27%20fill%3D%27%23cfe8ff%27/%3E%3C/svg%3E")}
body[data-weather=rainy] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%20100%20100%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27c%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20stop-color%3D%27%23c3d2df%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%235f7a93%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20fill%3D%27url%28%23c%29%27%20d%3D%27M27%2062a17%2017%200%20010-34%2023%2023%200%200143-4%2019%2019%200%20012%2038z%27/%3E%3Cpath%20stroke%3D%27%233f8fd8%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%20d%3D%27M36%2068l-4%2010%27%3E%3CanimateTransform%20attributeName%3D%27transform%27%20type%3D%27translate%27%20values%3D%273%20-4%3B-4%2014%27%20dur%3D%271.1s%27%20begin%3D%270s%27%20repeatCount%3D%27indefinite%27/%3E%3Canimate%20attributeName%3D%27opacity%27%20values%3D%270%3B1%3B0%27%20dur%3D%271.1s%27%20begin%3D%270s%27%20repeatCount%3D%27indefinite%27/%3E%3C/path%3E%3Cpath%20stroke%3D%27%233f8fd8%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%20d%3D%27M52%2068l-4%2010%27%3E%3CanimateTransform%20attributeName%3D%27transform%27%20type%3D%27translate%27%20values%3D%273%20-4%3B-4%2014%27%20dur%3D%271.1s%27%20begin%3D%270.35s%27%20repeatCount%3D%27indefinite%27/%3E%3Canimate%20attributeName%3D%27opacity%27%20values%3D%270%3B1%3B0%27%20dur%3D%271.1s%27%20begin%3D%270.35s%27%20repeatCount%3D%27indefinite%27/%3E%3C/path%3E%3Cpath%20stroke%3D%27%233f8fd8%27%20stroke-width%3D%275%27%20stroke-linecap%3D%27round%27%20d%3D%27M68%2068l-4%2010%27%3E%3CanimateTransform%20attributeName%3D%27transform%27%20type%3D%27translate%27%20values%3D%273%20-4%3B-4%2014%27%20dur%3D%271.1s%27%20begin%3D%270.7s%27%20repeatCount%3D%27indefinite%27/%3E%3Canimate%20attributeName%3D%27opacity%27%20values%3D%270%3B1%3B0%27%20dur%3D%271.1s%27%20begin%3D%270.7s%27%20repeatCount%3D%27indefinite%27/%3E%3C/path%3E%3C/svg%3E")}
body[data-weather=lightning] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%20100%20100%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27c%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20stop-color%3D%27%237c7fa8%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%232b2d52%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20fill%3D%27url%28%23c%29%27%20d%3D%27M27%2062a17%2017%200%20010-34%2023%2023%200%200143-4%2019%2019%200%20012%2038z%27/%3E%3Cpath%20fill%3D%27%23ffd83d%27%20stroke%3D%27%23f29d00%27%20stroke-width%3D%271.5%27%20d%3D%27M52%2048L36%2074h13l-5%2022%2024-32H54l7-16z%27%3E%3Canimate%20attributeName%3D%27opacity%27%20values%3D%271%3B1%3B.25%3B1%3B.4%3B1%27%20dur%3D%271.8s%27%20repeatCount%3D%27indefinite%27/%3E%3C/path%3E%3C/svg%3E")}
body[data-weather=desert] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%20100%20100%27%3E%3Cdefs%3E%3CradialGradient%20id%3D%27s%27%3E%3Cstop%20stop-color%3D%27%23fff7c2%27/%3E%3Cstop%20offset%3D%27.6%27%20stop-color%3D%27%23ffbe2e%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23f08a00%27/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%2750%27%20r%3D%2732%27%20fill%3D%27%23ffb52e%27%20opacity%3D%27.3%27%3E%3Canimate%20attributeName%3D%27r%27%20values%3D%2730%3B46%3B30%27%20dur%3D%272.6s%27%20repeatCount%3D%27indefinite%27/%3E%3C/circle%3E%3Ccircle%20cx%3D%2750%27%20cy%3D%2750%27%20r%3D%2725%27%20fill%3D%27url%28%23s%29%27/%3E%3C/svg%3E")}
body[data-weather=normal] #app:empty::after{background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%20100%20100%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20stop-color%3D%27%23f0d38a%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23a9781f%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20fill%3D%27none%27%20stroke%3D%27%238a6318%27%20stroke-width%3D%275%27%20d%3D%27M36%2036v-7a14%2014%200%200128%200v7%27/%3E%3Cpath%20fill%3D%27url%28%23g%29%27%20d%3D%27M22%2034h56l-5%2056H27z%27/%3E%3C/svg%3E")}
