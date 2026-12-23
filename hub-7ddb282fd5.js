(()=>{
const q=s=>document.querySelector(s),menu=q('.menu'),nav=q('.bar nav')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
if(q('.cinema')){
const photos=[['facility/facility-002','창가 유산소 존'],['facility/facility-001','웨이트 존'],['community/group-lunge-class','함께하는 운동']]
let idx=0,start=null
function next(dir){
idx=(idx+dir+3)%3
const img=q('.cinema img')
img.src='assets/'+photos[idx][0]+'.jpeg';img.alt=photos[idx][1]
q('.strip output').textContent='0'+(idx+1)+'　/　03　'+img.alt
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.5},{opacity:1}],350)
}
document.querySelectorAll('.strip button').forEach((b,i)=>b.onclick=()=>next(i?1:-1))
q('.cinema').ontouchstart=e=>start=e.touches[0].clientX
q('.cinema').ontouchend=e=>{let diff=e.changedTouches[0].clientX-start;if(Math.abs(diff)>70)next(diff<0?1:-1)}
const player=q('#player'),video=q('#player video')
q('#film').onclick=()=>{player.showModal();video.play().catch(()=>{})}
q('#player button').onclick=()=>player.close()
player.onclose=()=>video.pause()
}else{
const guides=[...document.querySelectorAll('.guides a')]
function show(hash){
 const current=guides.find(a=>a.hash===hash)||guides[0]
 guides.forEach(a=>{document.querySelector(a.hash).hidden=a!==current;a.setAttribute('aria-current',a===current)})
}
show(location.hash)
function navigate(hash){
 show(hash)
 q('#services').scrollIntoView({block:'start'})
}
guides.forEach(a=>a.onclick=e=>{e.preventDefault();history.replaceState(null,'',a.hash);navigate(a.hash)})
window.addEventListener('hashchange',()=>{if(guides.some(a=>a.hash===location.hash))navigate(location.hash)})
if(guides.some(a=>a.hash===location.hash))requestAnimationFrame(()=>navigate(location.hash))


}
})()
;document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('.chapters')
 if(!root)return
 for(const id of ['why','space','training','training-proof','coaches','reviews','experience','member-care','continuity-title']){
 const section=document.getElementById(id)?.closest('.section')
 if(section)root.append(section)
 }
})
;document.addEventListener('DOMContentLoaded',()=>{
 const labels={all:'전체',weight:'웨이트',care:'개인 관리',shower:'샤워실'}
 for(const button of document.querySelectorAll('.space-filters button'))button.textContent=labels[button.dataset.filter]||button.textContent
})
