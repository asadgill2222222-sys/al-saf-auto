const menu=document.querySelector('#menu'), toggle=document.querySelector('.toggle')
const items=[...menu.querySelectorAll('button,a')]
toggle.onclick=()=>{
  menu.showModal()
  toggle.setAttribute('aria-expanded','true')
}
items[0].onclick=()=>menu.close()
menu.onclose=()=>{
  toggle.setAttribute('aria-expanded','false')
  toggle.focus()
}
menu.onkeydown=event=>{
  if(event.key!=='Tab')return
  const first=items[0], last=items.at(-1)
  if((event.shiftKey && document.activeElement===first)||(!event.shiftKey && document.activeElement===last)){
    event.preventDefault()
    ;(event.shiftKey?last:first).focus()
  }
}
const chat=document.querySelector('.float'),hero=document.querySelector('.hero'),closing=document.querySelector('.closing')
function positionChat(){
  chat.hidden=chat.inert=hero.getBoundingClientRect().bottom>0||closing.getBoundingClientRect().top<innerHeight
}
new IntersectionObserver(positionChat).observe(hero)
new IntersectionObserver(positionChat).observe(closing)
positionChat()
