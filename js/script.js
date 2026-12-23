// Gallery links. Contact links are in index.html. Set live:true once a gallery is online.
const GALLERIES={photography:{url:"/photography",live:false},videography:{url:"/videography",live:false},design:{url:"/design",live:false}};

const toast=document.getElementById('toast');let t;
function say(m){toast.textContent=m;toast.classList.add('show');clearTimeout(t);t=setTimeout(()=>toast.classList.remove('show'),2200)}
function wire(a,url,live,msg){a.href=url||'#contact';a.addEventListener('click',e=>{if(!live){e.preventDefault();say(msg)}})}
document.querySelectorAll('[data-g]').forEach(a=>{const g=GALLERIES[a.dataset.g];wire(a,g.url,g.live,'This gallery is coming soon.')});

document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.08});
document.querySelectorAll('.rv').forEach(s=>io.observe(s));
const bar=document.getElementById('bar'),navs=[...document.querySelectorAll('nav .links a')];
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%';
navs.forEach(a=>{const r=document.querySelector(a.hash).getBoundingClientRect();a.classList.toggle('on',r.top<200&&r.bottom>200)})},{passive:true});
