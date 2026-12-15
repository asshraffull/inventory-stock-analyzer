// Dashboard data — computed from data/*.csv by analysis/analyze.py (same numbers).
const DATA = {
  "categories": [
    "Clothing",
    "Electronics",
    "Home & Kitchen",
    "Groceries",
    "Personal Care"
  ],
  "stockValue": [
    23619.1,
    21169.45,
    17978.69,
    9128.01,
    4219.67
  ],
  "lowByCat": [
    8,
    14,
    5,
    6,
    11
  ]
};

// Small offline chart helpers (canvas, no external libraries).
const css = getComputedStyle(document.documentElement);
const ACCENT = css.getPropertyValue('--accent').trim();
const ACCENT2 = css.getPropertyValue('--accent2').trim();
const MUTED = '#93a4bb', GRID = '#24314a';
function setup(id){const c=document.getElementById(id);if(!c)return null;
  const r=c.getBoundingClientRect(),d=window.devicePixelRatio||1;
  c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d');x.scale(d,d);
  return {x,w:r.width,h:r.height};}
function fmt(v){return v>=1000?'€'+(v/1000).toFixed(1)+'k':(Number.isInteger(v)?v:v.toFixed(1));}
function barChart(id,labels,values,opts={}){const s=setup(id);if(!s)return;const{x,w,h}=s;
  const pad={l:52,r:12,t:14,b:34},cw=w-pad.l-pad.r,ch=h-pad.t-pad.b,max=Math.max(...values)*1.15||1;
  x.font='11px Segoe UI';x.strokeStyle=GRID;x.fillStyle=MUTED;
  for(let i=0;i<=4;i++){const y=pad.t+ch-(ch*i/4);x.beginPath();x.moveTo(pad.l,y);x.lineTo(w-pad.r,y);x.stroke();
    x.textAlign='right';x.fillText(opts.money?fmt(max*i/4):Math.round(max*i/4),pad.l-6,y+4);}
  const bw=cw/labels.length;
  values.forEach((v,i)=>{const bh=ch*v/max,bx=pad.l+bw*i+bw*0.18,by=pad.t+ch-bh;
    const g=x.createLinearGradient(0,by,0,pad.t+ch);g.addColorStop(0,ACCENT);g.addColorStop(1,ACCENT2);
    x.fillStyle=g;x.beginPath();x.roundRect(bx,by,bw*0.64,bh,5);x.fill();
    x.fillStyle=MUTED;x.textAlign='center';
    const lab=labels[i].length>11?labels[i].slice(0,10)+'…':labels[i];
    x.fillText(lab,bx+bw*0.32,h-12);});}
function lineChart(id,labels,values,opts={}){const s=setup(id);if(!s)return;const{x,w,h}=s;
  const pad={l:52,r:14,t:16,b:34},cw=w-pad.l-pad.r,ch=h-pad.t-pad.b;
  const max=Math.max(...values)*1.15,min=Math.min(0,Math.min(...values)*0.85);
  const X=i=>pad.l+cw*i/(labels.length-1),Y=v=>pad.t+ch-(v-min)/(max-min)*ch;
  x.font='11px Segoe UI';x.strokeStyle=GRID;x.fillStyle=MUTED;
  for(let i=0;i<=4;i++){const v=min+(max-min)*i/4,y=Y(v);x.beginPath();x.moveTo(pad.l,y);x.lineTo(w-pad.r,y);x.stroke();
    x.textAlign='right';x.fillText(opts.money?fmt(v):Math.round(v),pad.l-6,y+4);}
  x.beginPath();values.forEach((v,i)=>i?x.lineTo(X(i),Y(v)):x.moveTo(X(i),Y(v)));
  x.strokeStyle=ACCENT;x.lineWidth=2.5;x.stroke();
  x.lineTo(X(values.length-1),pad.t+ch);x.lineTo(X(0),pad.t+ch);x.closePath();
  x.fillStyle=ACCENT+'33';x.fill();
  values.forEach((v,i)=>{x.beginPath();x.arc(X(i),Y(v),3.5,0,7);x.fillStyle=ACCENT;x.fill();
    x.fillStyle=MUTED;x.textAlign='center';x.fillText(labels[i],X(i),h-12);});}
function hbarChart(id,labels,values,opts={}){const s=setup(id);if(!s)return;const{x,w,h}=s;
  const pad={l:118,r:56,t:8,b:8},cw=w-pad.l-pad.r,ch=h-pad.t-pad.b,max=Math.max(...values)*1.12||1;
  const bh=ch/labels.length;x.font='11.5px Segoe UI';
  values.forEach((v,i)=>{const y=pad.t+bh*i+bh*0.2,bwid=cw*v/max;
    x.fillStyle=MUTED;x.textAlign='right';
    const lab=labels[i].length>17?labels[i].slice(0,16)+'…':labels[i];
    x.fillText(lab,pad.l-8,y+bh*0.42);
    const g=x.createLinearGradient(pad.l,0,pad.l+bwid,0);g.addColorStop(0,ACCENT2);g.addColorStop(1,ACCENT);
    x.fillStyle=g;x.beginPath();x.roundRect(pad.l,y,bwid,bh*0.58,5);x.fill();
    x.fillStyle='#e6edf7';x.textAlign='left';
    x.fillText(opts.money?fmt(v):v,pad.l+bwid+7,y+bh*0.42);});}

function draw(){
  hbarChart('val', DATA.categories, DATA.stockValue, {money:true});
  barChart('low', DATA.categories, DATA.lowByCat);
}
draw();
window.addEventListener('resize', draw);
