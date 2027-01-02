(()=>{const sky=document.createElement('div');sky.className='bl-sky';const c=document.createElement('canvas');c.className='bl-petals';document.body.prepend(sky,c);
if(location.pathname.startsWith('/login'))document.body.classList.add('bl-login');
const x=c.getContext('2d');let W,H;const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();addEventListener('resize',size);
const P=Array.from({length:26},()=>({x:Math.random()*W,y:Math.random()*H,r:3+Math.random()*5,v:.3+Math.random()*.7,a:Math.random()*6}));
(function f(){x.clearRect(0,0,W,H);x.fillStyle='rgba(255,150,200,.5)';for(const p of P){p.y+=p.v;p.a+=.015;p.x+=Math.sin(p.a)*.6;if(p.y>H+10){p.y=-10;p.x=Math.random()*W}x.beginPath();x.ellipse(p.x,p.y,p.r,p.r*.55,p.a,0,7);x.fill()}requestAnimationFrame(f)})()})();