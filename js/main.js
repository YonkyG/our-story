/* main.js */

AOS.init({
duration:1000,
once:true
});

/* ================== 页面切换 ================== */

function goLogin(){
switchPage("login");
initLogin();
}

function switchPage(id){
document.querySelectorAll(".page").forEach(p=>{
p.classList.remove("active");
});

setTimeout(()=>{
document.getElementById(id).classList.add("active");
},50);
}

/* ================== 登录 ================== */

const questions=[
{q:"哪句话说了扣10元？",a:"没什么"},
{q:"携手向前，____？",a:"未来可期"},
{q:"巡逻车，____？",a:"开始巡逻了"}
];

let currentQ;

function initLogin(){
currentQ=questions[Math.floor(Math.random()*questions.length)];
document.getElementById("question").innerText=currentQ.q;
}

function checkLogin(){

const value=document.getElementById("password").value;

if(value===currentQ.a){

switchPage("main");

calcDays();
initTimeline();

showSection("days");

}else{
document.getElementById("login-error").innerText="答案不对哦";
}

}

/* ================== 导航 ================== */

const navOrder=["days","timeline","chat","mapSection","letter"];
let currentSection="days";

function changeMainBg(id){

const main=document.getElementById("main");

const bg={
days:"linear-gradient(180deg,rgba(255,255,255,.85),rgba(253,238,241,.85))",
timeline:"linear-gradient(180deg,rgba(255,250,243,.85),rgba(248,228,198,.85))",
chat:"linear-gradient(180deg,rgba(255,250,245,.85),rgba(232,244,255,.85))",
mapSection:"linear-gradient(180deg,rgba(244,250,255,.85),rgba(225,242,255,.85))",
letter:"linear-gradient(180deg,rgba(43,31,38,.92),rgba(74,47,56,.92))"
};

main.style.background=bg[id];
}

function updateNav(id){
document.querySelectorAll("nav span").forEach(s=>{
s.classList.remove("active");
});
document.querySelector(`nav span[data-section="${id}"]`)?.classList.add("active");
}

let chatLoaded=false;

function showSection(id){

const sections=document.querySelectorAll(".content-section");

sections.forEach(sec=>{
sec.classList.remove("active-section","slide-left","slide-right");
sec.style.display="none";
});

const oldIndex=navOrder.indexOf(currentSection);
const newIndex=navOrder.indexOf(id);

const target=document.getElementById(id);

if(newIndex>oldIndex){
target.classList.add("slide-left");
}else{
target.classList.add("slide-right");
}

target.style.display="block";

setTimeout(()=>{
target.classList.add("active-section");
},10);

currentSection=id;

changeMainBg(id);
updateNav(id);

/* 聊天 */
if(id==="chat" && !chatLoaded){
chatLoaded=true;
setTimeout(loadChatData,100);
}

/* 地图 */
if(id==="mapSection"){
setTimeout(loadStaticMap,100);
}

/* 信 */
if(id==="letter"){
typeWriter();
}

if(id==="timeline"){
setTimeout(()=>AOS.refreshHard(),200);
}

}

/* ================== 天数 ================== */

function calcDays(){

const start=new Date("2023-09-23");
const today=new Date();

const target=Math.floor((today-start)/(1000*60*60*24));

let current=0;

const el=document.getElementById("daysNumber");

const timer=setInterval(()=>{

current+=Math.ceil(target/60);

if(current>=target){
current=target;
clearInterval(timer);
}

el.innerText=current;

},20);

}

/* ================== 时间线 ================== */

const timelineData=[

{date:"2023.10",title:"本溪·枫叶红时",text:"第一次拍下你的背影。",image:"images/23-10.jpg"},
{date:"2023.11",title:"沈阳·雪落银杏",text:"带你走过熟悉的校园。",image:"images/23-11.jpg"}, 
{date:"2023.12",title:"♥我们在一起啦",text:"满怀真心只为你而留。",image:"images/23-12.jpg"}, 
{date:"2024.01",title:"哈尔滨·教堂覆雪",text:"第一次两个人的远游。",image:"images/24-1.jpg"},  
{date:"2024.05",title:"♥最真诚的信",text:"要永远好好保存下来。",image:"images/24-5.jpg"},  
{date:"2024.08",title:"大连·星海湾远眺",text:"浪漫的海边只有你我。",image:"images/24-8_1.jpg"},
{date:"2024.08",title:"烟台·养马岛夕照",text:"第一次带你骑小电驴。",image:"images/24-8_2.jpg"},
{date:"2024.08",title:"青岛·五四广场",text:"跟你旅行每天都开心。",image:"images/24-8_3.jpg"},
{date:"2024.08",title:"德州·临盘广场",text:"带你走过我走过的路。",image:"images/24-8_4.jpg"},
{date:"2024.08",title:"济南·大明湖泛舟",text:"湖面微风吹散了暑气。",image:"images/24-8_5.jpg"},
{date:"2024.08",title:"沈阳·棋盘山远足",text:"一起爬山锻炼身体呀。",image:"images/24-8_6.jpg"},
{date:"2025.02",title:"南宁·植物园闲逛",text:"悠闲惬意的城市公园。",image:"images/25-2_1.jpg"},
{date:"2025.02",title:"广州·珠江夜游",text:"陪着你看遍江边繁华。",image:"images/25-2_2.jpg"},
{date:"2025.02",title:"深圳·企鹅打卡",text:"未来要在这里生活咯。",image:"images/25-2_3.jpg"},
{date:"2025.02",title:"香港·海港漫步",text:"那天走了好多地方呀。",image:"images/25-2_4.jpg"},
{date:"2025.04",title:"北京·天坛祈福",text:"白天夜晚都很好拍照。",image:"images/25-4_1.jpg"},
{date:"2025.04",title:"北京·颐和园怀古",text:"赶在闭园前进去转转。",image:"images/25-4_2.jpg"},
{date:"2025.05",title:"北京·奥体遥望",text:"奥森鸟巢水立方打卡。",image:"images/25-5_1.jpg"},
{date:"2025.05",title:"♥最好的纪念",text:"时光相册与心跳情歌。",image:"images/25-5_2.jpg"},
{date:"2025.05",title:"北京·故宫探殿",text:"比沈阳那个好得多呢。",image:"images/25-5_3.jpg"},
{date:"2025.06",title:"北京·国博观宝",text:"历史教科书级别文物。",image:"images/25-6.jpg"},
{date:"2025.10",title:"北京·清华访学",text:"第二次来是深度游了。",image:"images/25-10.jpg"},
{date:"2025.11",title:"延边·长白山登顶",text:"长相守到白头山为证。",image:"images/25-11_1.jpg"},
{date:"2025.11",title:"延边·延吉游园",text:"探访朝鲜族边境城市。",image:"images/25-11_2.jpg"},
{date:"2025.12",title:"沈阳·故宫初雪",text:"白雪红墙恍若百年前。",image:"images/25-12.jpg"},
{date:"2026.01",title:"深圳·大学城串行",text:"小电驴畅骑三大校区。",image:"images/26-1_1.jpg"},
{date:"2026.01",title:"深圳·植物园闲游",text:"治愈放松的假日出行。",image:"images/26-1_2.jpg"},

];

let timelineIndex=0;
const batchSize=2;
let timelineInitialized=false;

function initTimeline(){

if(timelineInitialized) return;

timelineInitialized=true;

loadMoreTimeline();

const mainPage=document.getElementById("main");

mainPage.addEventListener("scroll",()=>{

if(mainPage.scrollTop+mainPage.clientHeight>=mainPage.scrollHeight-120){
loadMoreTimeline();
}

});

}

function loadMoreTimeline(){

const container=document.getElementById("timelineMasonry");

for(let i=0;i<batchSize;i++){

if(timelineIndex>=timelineData.length) return;

const item=timelineData[timelineIndex++];

const card=document.createElement("div");

card.className="timeline-card";

card.innerHTML=`
<img src="${item.image}">
<div class="timeline-content">
<div class="timeline-date">${item.date}</div>
<h3>${item.title}</h3>
<p>${item.text}</p>
</div>
`;

container.appendChild(card);

setTimeout(()=>card.classList.add("show"),100);

}

}

/* ================== 地图 ================== */

const MAP_LNG_MIN=73;
const MAP_LNG_MAX=135;
const MAP_LAT_MIN=3;
const MAP_LAT_MAX=54;

const mapData=[
{name:"本溪",lat:41.30,lng:123.77,img:"images/23-10.jpg"},
{name:"哈尔滨",lat:45.80,lng:126.53,img:"images/24-1.jpg"},
{name:"大连",lat:38.92,lng:121.62,img:"images/24-8_1.jpg"},
{name:"烟台",lat:37.46,lng:121.45,img:"images/24-8_2.jpg"},
{name:"青岛",lat:36.07,lng:120.38,img:"images/24-8_3.jpg"},
{name:"德州",lat:37.43,lng:116.36,img:"images/24-8_4.jpg"},
{name:"济南",lat:36.67,lng:117.00,img:"images/24-8_5.jpg"},
{name:"南宁",lat:22.82,lng:108.37,img:"images/25-2_1.jpg"},
{name:"广州",lat:23.13,lng:113.26,img:"images/25-2_2.jpg"},
{name:"深圳",lat:22.55,lng:114.06,img:"images/25-2_3.jpg"},
{name:"香港",lat:22.32,lng:114.17,img:"images/25-2_4.jpg"},
{name:"北京",lat:39.90,lng:116.40,img:"images/25-4_1.jpg"},
{name:"延边",lat:42.89,lng:129.50,img:"images/25-11_1.jpg"},
{name:"沈阳",lat:41.80,lng:123.43,img:"images/25-12.jpg"},
];

function loadStaticMap(){

const img=document.getElementById("chinaMapImg");
const container=document.getElementById("mapPoints");

const w=img.clientWidth;
const h=img.clientHeight;

if(!w||!h){
setTimeout(loadStaticMap,50);
return;
}

container.innerHTML="";

mapData.forEach(item=>{

const x=(item.lng-MAP_LNG_MIN)/(MAP_LNG_MAX-MAP_LNG_MIN)*w;
const y=(MAP_LAT_MAX-item.lat)/(MAP_LAT_MAX-MAP_LAT_MIN)*h;

const point=document.createElement("div");
point.className="map-point";
point.style.left=x+"px";
point.style.top=y+"px";

const popup=document.createElement("div");

popup.className="map-popup";

popup.innerHTML=`
<img src="${item.img}">
<p>${item.name}</p>
`;

popup.style.left=x+"px";
popup.style.top=(y-120)+"px";

point.onclick=()=>{
popup.style.display=
popup.style.display==="block"?"none":"block";
};

container.appendChild(point);
container.appendChild(popup);

});

}

/* ================== 打字机 ================== */

const letterContent=`
我们走过春夏秋冬，东南西北
我们只愿身影不离，心灵相依

珍惜你陪伴在我的生命中
让我日渐成长直到习惯了幸福

无论多久，我唯一的想法，就是和你一起走下去
未来的路还很长，但只要有你在，每一步都值得期待
`;

function typeWriter(){

const el=document.getElementById("letterText");
el.innerHTML="";

let i=0;

function typing(){

if(i<letterContent.length){

el.innerHTML+=letterContent[i]==="\n"?"<br>":letterContent[i];

i++;

setTimeout(typing,50);

}

}

typing();

}

/* ================== 粒子 ================== */

const canvas=document.getElementById("petalCanvas");
const ctx=canvas.getContext("2d");

function resizeCanvas(){
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize",resizeCanvas);

const petals=[];

for(let i=0;i<18;i++){

petals.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:6+Math.random()*6,
speedY:0.3+Math.random()*0.5,
speedX:Math.random()*0.5,
angle:Math.random()*Math.PI
});

}

function drawPetals(){

ctx.clearRect(0,0,canvas.width,canvas.height);

petals.forEach(p=>{

ctx.beginPath();

ctx.fillStyle="rgba(245,138,161,0.6)";

ctx.ellipse(p.x,p.y,p.size,p.size/2,p.angle,0,Math.PI*2);

ctx.fill();

p.y+=p.speedY;
p.x+=Math.sin(p.angle)*0.3;
p.angle+=0.01;

if(p.y>canvas.height){
p.y=-10;
p.x=Math.random()*canvas.width;
}

});

requestAnimationFrame(drawPetals);

}

drawPetals();

/* ================== 聊天数据 ================== */

let hourData;
let monthData;
let sentimentHour;
let sentimentMonth;
let wordcloudData;

/* 补全月份 */

function normalizeMonthData(data){

const map={};

data.months.forEach((m,i)=>{
map[m]={
me:data.me[i],
other:data.other[i]
};
});

const start=data.months[0];
const end=data.months[data.months.length-1];

let s=new Date(start+"-01");
let e=new Date(end+"-01");

const months=[];
const me=[];
const other=[];

while(s<=e){

const key=s.toISOString().slice(0,7);

months.push(key);

if(map[key]){
me.push(map[key].me);
other.push(map[key].other);
}else{
me.push(0);
other.push(0);
}

s.setMonth(s.getMonth()+1);

}

return{
months,
me,
other
};

}

/* 读取 */

async function loadChatData(){

const[
chatStats,
hourStats,
monthStats,
sentHour,
sentMonth,
wordcloud
]=await Promise.all([

fetch("data/chat_stats.json").then(r=>r.json()),
fetch("data/hour_stats.json").then(r=>r.json()),
fetch("data/month_stats.json").then(r=>r.json()),
fetch("data/sentiment_hour.json").then(r=>r.json()),
fetch("data/sentiment_month.json").then(r=>r.json()),
fetch("data/wordcloud.json").then(r=>r.json())

]);

hourData=hourStats;
monthData=normalizeMonthData(monthStats);

sentimentHour=sentHour;
sentimentMonth=sentMonth;

wordcloudData=wordcloud;

/* 卡片 */

document.getElementById("statTotal").innerText=
chatStats.total_messages.toLocaleString();

document.getElementById("statChars").innerText=
chatStats.total_characters.toLocaleString()+" 字";

document.getElementById("statWord").innerText=
chatStats.top_word;

document.getElementById("statWordCount").innerText=
chatStats.top_word_count+" 次";

document.getElementById("statMonth").innerText=
chatStats.top_month;

document.getElementById("statMonthCount").innerText=
chatStats.top_month_messages+" 条";

/* 图 */

drawHourChart();
drawEmotionChart();
drawWordCloud();

}

/* ================== 时段图 ================== */

let hourChart;

function drawHourChart(){

hourChart=echarts.init(
document.getElementById("chatHourChart")
);

hourChart.setOption({

tooltip:{trigger:"axis"},

legend:{data:["祺","暖"]},

xAxis:{
type:"category",
data:hourData.hours
},

yAxis:{type:"value"},

series:[
{name:"祺",type:"line",smooth:true,data:hourData.me},
{name:"暖",type:"line",smooth:true,data:hourData.other}
]

});

}

function switchHour(type,btn){

const group=btn.parentNode;

group.querySelectorAll(".switch-btn")
.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

const data=type==="24h"?hourData:monthData;

hourChart.setOption({

xAxis:{
data:type==="24h"?data.hours:data.months
},

series:[
{data:data.me},
{data:data.other}
]

});

}

/* ================== 情绪图 ================== */

let emotionChart;

function drawEmotionChart(){

emotionChart=echarts.init(
document.getElementById("emotionChart")
);

emotionChart.setOption({

tooltip:{trigger:"axis"},

legend:{data:["祺","暖"]},

xAxis:{
type:"category",
data:sentimentHour.hours
},

yAxis:{
type:"value",
min:0.3,
max:0.7,
interval:0.1
},

series:[
{name:"祺",type:"line",smooth:true,data:sentimentHour.me},
{name:"暖",type:"line",smooth:true,data:sentimentHour.other}
]

});

}

function switchEmotion(type,btn){

const group=btn.parentNode;

group.querySelectorAll(".switch-btn")
.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

const data=type==="24h"?sentimentHour:sentimentMonth;

emotionChart.setOption({

xAxis:{
data:type==="24h"?data.hours:data.months
},

series:[
{data:data.me},
{data:data.other}
]

});

}

/* ================== 词云 ================== */

function drawWordCloud(){

const chart=echarts.init(
document.getElementById("wordcloud")
);

chart.setOption({

series:[{

type:"wordCloud",

shape:"circle",

gridSize:6,

sizeRange:[18,90],

rotationRange:[-30,30],

layoutAnimation:true,

textStyle:{
color:()=>{

const colors=[
"#5e2b97",
"#8a2be2",
"#c71585",
"#ff1493",
"#ff4d6d",
"#ff6fa3",
"#ff8fab"
];

return colors[Math.floor(Math.random()*colors.length)];

}
},

data:wordcloudData

}]

});

}

window.addEventListener("resize",()=>{
hourChart?.resize();
emotionChart?.resize();
});