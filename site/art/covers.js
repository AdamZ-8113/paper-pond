import {sheet, cut, oval, rect, line, place, getStock} from './paper.js';
import {pondAnimator} from './pond.js';
import {duckIcon} from './duck.js';
import {object} from './objects.js';
import {focusedIcon} from './focused.js';
import {drawWord} from './words.js';

function reeds(c, x,y, scale,flip=false) {
  c.save();
  c.translate(x,y);
  c.scale(flip?-scale:scale,scale);
  cut(c,'M-5 0 Q-28 -230 -119 -307 Q-36 -267 5 0Z','#8c975e',.85);
  cut(c,'M0 0 Q28 -249 126 -342 Q27 -280 -8 0Z','#9ba669',.94);
  cut(c,'M-2 1 Q4 -268 -11 -309 Q25 -239 8 1Z','#b4ab6a',.8);
  cut(c,'M-5 1 Q-25 -165 -115 -226 Q-31 -141 -18 1Z','#adb375',.8);
  cut(c,'M30 0 Q33 -122 130 -210 Q62 -181 11 1Z','#778957',1);
  cut(c,'M65 0 Q51 -154 36 -288 L43 -295 Q62 -159 72 0Z','#858652',.7);
  rect(c,29,-391,23,108,11,'#9b6948',1.65);
  line(c,'M40 -390 L39 -410','#837043',4);
  c.restore();
}

function coverStory(c) {
  const stock=getStock();
  c.drawImage(stock.pond,168,82,1412,800,0,0,1080,612);
  const {bird}=pondAnimator(stock);
  c.save();
  c.translate(153,371);
  c.scale(1.06,1.06);
  bird(c,0,0,0,0,-2,1,-3,0,0);
  c.restore();
  c.save();
  c.translate(626,417);
  c.scale(.83,.83);
  bird(c,1,0,0,0,1,-11,1,0,0);
  c.restore();
  reeds(c,69,645,.81);
  reeds(c,1073,626,.64,true);
  cut(c,'M755 528 C828 531 856 502 785 490 C698 480 631 515 719 526 L747 509Z','#819963',.9);
  cut(c,'M913 115 C975 96 919 71 824 87 C767 98 814 119 887 116 L874 102Z','#96a873',.85);
  for(const [x,y,r] of [[735,487,-.65],[759,483,.6],[747,477,0]]) {
    oval(c,x,y,11,28,'#f4e7d1',1.2,r);
  }
  oval(c,748,500,11,6,'#e8b856',1);
}

function block(c,letter,front,edge,ink) {
  rect(c,6,8,90,91,7,edge,2.2);
  rect(c,3,3,90,89,7,front,1.4);
  rect(c,10,10,76,75,4,'#f5e7c8',.75);
  c.fillStyle=ink;
  c.font='bold 69px Georgia, serif';
  c.textAlign='center';
  c.fillText(letter,48,71);
}

function coverTyping(c) {
  sheet(c,'#ebe1ca',1080,612);
  cut(c,'M0 452 C316 425 641 465 1080 418 L1080 612H0Z','#d6be96',.85);
  cut(c,'M0 523 Q553 537 1080 491 V621 H0Z','#ceb28a',.55);
  c.save();
  c.translate(736,476);
  c.rotate(.44);
  cut(c,'M0 0Q102 -236 60 -408 Q113 -267 10 3Z','#697c50',.9);
  for (let i=0;i<4;i++) {
    const h=-108-72*i;
    const x=[44,65,76,72][i];
    c.save();
    c.translate(x,h);
    cut(c,'M0 0 Q-85 -32 -92 -125 Q-17 -105 0 0Z',i%2?'#909d64':'#778e5f',1);
    cut(c,'M0 0 Q8 -93 107 -97 Q89 -23 0 0Z',i%2?'#8c9b65':'#acb17e',1.1);
    c.restore();
  }
  c.restore();
  place(c,427,365,265,x=>block(x,'B','#88abb5','#577c8a','#446e79'));
  place(c,670,360,263,x=>block(x,'C','#a4ad77','#707849','#596e49'),.07);
  place(c,530,155,222,x=>block(x,'A','#d38364','#ac5842','#a94d39'),-.047);
  place(c,208,362,301,x=>object(x,'apple'),-.15);
  place(c,826,476,132,x=>focusedIcon(x,'leaf'),.4);
}

export function cover(c,id) {
  if(id==='counting') coverStory(c);
  else coverTyping(c);
}

const themePainters={
  food:['#e6d9c1',c=>object(c,'apple')],
  nature:['#b8d0cb',duckIcon],
  toys:['#e0dbcd',c=>object(c,'boat')],
  dinosaurs:['#d3dbba',c=>focusedIcon(c,'dinosaur')],
  treasure:['#d0e0df',c=>focusedIcon(c,'coin')],
  adventures:['#ebd7bc',c=>focusedIcon(c,'pup')]
};
const wordPainters={
  animals:['#d9dec6','owl'],
  food:['#ebd8be','strawberry'],
  colors:['#dce6e3','rainbow'],
  action_words:['#e1dfcb','jump'],
  basic_sight_words:['#ddd9d3','on'],
  family_people:['#e5d2be','grandma'],
  transportation:['#c4d7d4','train'],
  weather_nature:['#d6dfc7','tree'],
  shapes:['#efe0c7','star'],
  numbers_counting:['#e1dbd2','3']
};

export function category(c,mode,id) {
  const [color,illustration]=mode==='counting'?themePainters[id]:wordPainters[id];
  const w=c.canvas.width,h=c.canvas.height;
  sheet(c,color,w,h);
  const draw=mode==='counting'?illustration:ctx=>drawWord(ctx,id,illustration);
  place(c,w/2,h/2,h*.87,draw);
}

export function wordPicture(c,group,raw) {
  const [color]=wordPainters[group];
  sheet(c,color,640,640);
  place(c,320,320,520,ctx=>drawWord(ctx,group,raw));
}
