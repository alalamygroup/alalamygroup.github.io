const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const mb=document.getElementById('mb'),nv=document.getElementById('nv');
if(mb)mb.addEventListener('click',()=>nv.classList.toggle('open'));
const f=document.getElementById('f');
if(f)f.addEventListener('submit',ev=>{ev.preventDefault();const g=i=>document.getElementById(i).value.trim();
const m='السلام عليكم، أنا '+g('n')+'. نوع الطلب: '+g('t')+(g('e')?'. المعدة: '+g('e'):'')+(g('l')?'. المكان والمدة: '+g('l'):'');
window.open('https://wa.me/201009452675?text='+encodeURIComponent(m),'_blank')});
