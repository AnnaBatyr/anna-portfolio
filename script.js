
const io=new IntersectionObserver(es=>es.forEach(e=>{
if(e.isIntersecting){
e.target.style.transition='all .8s';
e.target.style.opacity='1';
e.target.style.transform='translateY(0)';
io.unobserve(e.target);
}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const box=document.getElementById('lightbox');
const big=document.getElementById('lbimg');
document.querySelectorAll('.gallery img').forEach(img=>{
img.onclick=()=>{big.src=img.src;box.style.display='flex';};
});
document.getElementById('close').onclick=()=>box.style.display='none';
box.onclick=e=>{if(e.target===box)box.style.display='none';};
