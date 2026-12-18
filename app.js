'use strict'
const $ = selector => document.querySelector(selector)
const $$ = selector => [...document.querySelectorAll(selector)]
const wrap = (index, length) => (index + length) % length
const asset = name => 'assets/' + name
const text = (selector, value) => { $(selector).textContent = value }
const pressed = (buttons, active) => buttons.forEach((button,i) => button.setAttribute('aria-pressed', i === active))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const burger = $('.hamburger')
const nav = $$('#mast nav a')
const small = matchMedia('(max-width: 860px)')
const home = $('#top')
const bar = $('#mast')
const menuBox = $('#navigation')
const reducedMotion = () => reduced.matches ? 'instant' : 'smooth'

function menu(open){
  document.body.classList.toggle('menu',open)
  burger.setAttribute('aria-expanded',open)
  burger.setAttribute('aria-label',open ? 'Menü schließen' : 'Menü öffnen')
  $('.hamburger use').setAttribute('href',open?'#close':'#bars')
  $('#curtain').hidden=!open
  $('main').inert=open
  $('footer').inert=open
  menuBox.inert=small.matches && !open
}
menu(false)
burger.onclick=()=>{
  const open=!document.body.classList.contains('menu')
  menu(open)
  if(open)nav[0].focus({preventScroll:true})
}
$('#curtain').onclick=()=>menu(false)
small.addEventListener('change',()=>menu(false))
document.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})
$('.skip').onclick=e=>{e.preventDefault();menu(false);$('main').focus()}
if(!reduced.matches){
  const dust=$('.dust')
  for(let i=0;i<88;i++){
    const spark = document.createElement('i')
    spark.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;--speed:'+(6+Math.random()*8)+'s;animation-delay:-'+Math.random()*12+'s;--scale:'+(Math.random()*1.25+.3)
    dust.append(spark)
  }
}
const chapters=$$('main>section[id]')
let ticking=false
function position(){
  let current='klassen'
  const y=innerHeight*.32
  for(const section of chapters.slice(1))if(section.getBoundingClientRect().top<=y)current=section.id
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)current='einstieg'
  bar.classList.toggle('scrolled',scrollY>20)
  for(const link of nav){
    if(link.hash==='#'+current)link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
  ticking=false
}
function schedule(){
  if(!ticking){ticking=true;requestAnimationFrame(position)}
}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
position()

const sound = $('#sound')
const soundBtn = $('.sound')
sound.volume = .16
function setMusicLabel(playing) {
  soundBtn.setAttribute('aria-pressed',playing)
  soundBtn.setAttribute('aria-label',playing ? 'Musik ausschalten' : 'Musik einschalten')
  soundBtn.title=soundBtn.getAttribute('aria-label')
  text('#soundLabel',playing ? 'Musik an' : 'Musik aus')
  $('.sound use').setAttribute('href',playing?'#soundOn':'#soundOff')
}
function playMusic() {
  sound.play().catch(() => { setMusicLabel(false); text('#soundLabel','Musik starten') })
}
sound.onplaying = () => setMusicLabel(true)
sound.onpause = () => setMusicLabel(false)
soundBtn.onclick = () => sound.paused ? playMusic() : sound.pause()

const worlds = $$('.world-buttons button')
let place = 0
function showPlace(index) {
  const part = library.places[index]
  place = index
  pressed(worlds,index)
  $('#worldImage').src=asset(part.photo)
  $('#worldImage').alt=part.alt
  text('#worldHeading',part.name)
  text('#worldText',part.scene)
  text('#worldInfo',part.info)
}
worlds.forEach((btn,i) => btn.onclick=()=>showPlace(i))
$('#worldZoom').onclick = () => openViewer('places',place)
$('#read').onclick = () => openViewer('story',place)
showPlace(0)

const roster=$('#roster')
const list=$('#chooseClass')
const sigil=$('#sigil')
const themes=library.themes
let selected=4
library.classes.forEach(([slug,name],i)=>{
  const button=document.createElement('button')
  const pic=new Image()
  pic.src=asset(slug+'-symbol.webp')
  pic.alt=''
  button.append(pic)
  button.setAttribute('aria-label',name)
  button.dataset.name=name
  button.onclick=()=>choose(i)
  roster.append(button)
  list.add(new Option(name,slug))
})
const options=$$('#roster button')
const findClass=slug=>library.classes.findIndex(c=>c[0]===slug)
function showClass(index){
  selected=wrap(index,options.length)
  const [slug,name,tag,description]=library.classes[selected]
  const [base,accent,glow,motto]=themes[slug]
  const style=document.documentElement.style
  style.setProperty('--base',base)
  style.setProperty('--accent',accent)
  style.setProperty('--glow',glow)
  document.querySelector('meta[name=theme-color]').content=base
  home.dataset.slug=slug
  pressed(options,selected)
  options.forEach((button,j)=>{
    const delta=wrap(j-selected+5,options.length)-5
    button.style.setProperty('--order',delta)
    button.classList.toggle('far',Math.abs(delta)>2)
    button.tabIndex=j===selected?0:-1
  })
  list.value=slug
  text('#classHeading',tag)
  text('#className',name)
  text('#classText',description)
  text('#motto',motto)
  $('.seal').setAttribute('aria-label',name+' im Klassenbuch ansehen')
  $('#classImage').src=asset(slug+'-paar.webp')
  $('#classImage').alt=name+' in der Welt von Wizard School'
  const film=library.films.findIndex(item=>item[0]===slug)
  $('#classFilm').hidden=film<0
  $('#classFilm').onclick=()=>openViewer('film',film)

  const path=asset(slug+'-siegel.webp')
  if(sigil.getAttribute('src')!==path){
    sigil.src=path
    if(!reduced.matches)sigil.animate([{opacity:.25,transform:'scale(.93)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'ease-out'})
  }
  const scenery=new Image()
  scenery.onload=()=>{
    if(home.dataset.slug!==slug)return
    const bg=$('.bg')
    bg.style.backgroundImage='url("'+scenery.src+'")'
    if(!reduced.matches)bg.animate([{opacity:.15},{opacity:.5}],{duration:650})
  }
  scenery.src=asset(slug+'.webp')
}
function choose(index){
  showClass(index)
  const slug=library.classes[selected][0]
  history.replaceState(null,'','#klassen/'+slug)
  document.title=library.classes[selected][1]+' · Wizard School'
  if(roster.contains(document.activeElement))options[selected].focus({preventScroll:true})
}
$('.picker .prev').onclick=()=>choose(selected-1)
$('.picker .next').onclick=()=>choose(selected+1)
$('#classNext').onclick=()=>choose(selected+1)
list.onchange=()=>choose(list.selectedIndex)
$('#classZoom').onclick=()=>openViewer('classes',selected)
let touch
home.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
home.addEventListener('touchend',e=>{
  if(!touch)return
  const dx=e.changedTouches[0].clientX-touch.clientX
  const dy=e.changedTouches[0].clientY-touch.clientY
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)choose(selected+(dx<0?1:-1))
  touch=null
},{passive:true})
function keySelection(parent, buttons) {
  parent.addEventListener('keydown', e => {
    const index = buttons.indexOf(e.target)
    const keys=['ArrowLeft','ArrowRight']
    if(index<0 || ![...keys,'Home','End'].includes(e.key))return
    e.preventDefault()
    const next = e.key==='Home'?0:e.key==='End'?buttons.length-1:wrap(index+(e.key===keys[1]?1:-1),buttons.length)
    buttons[next].click()
    buttons[next].focus({preventScroll:true})
  })
}
keySelection(roster,options)
keySelection($('.world-buttons'),worlds)

$$('[data-film]').forEach(btn => btn.onclick=()=>openViewer('film',library.films.findIndex(f=>f[0]===btn.dataset.film)))
library.gallery.forEach(([file,name],i) => {
  const button = document.createElement('button')
  const photo = new Image()
  button.setAttribute('aria-label',name+' vergrößern')
  photo.loading = 'lazy'
  photo.src = asset(file)
  photo.alt = name
  button.append(photo)
  button.hidden=i>=4
  button.onclick = ()=>openViewer('gallery',i)
  $('#gallery').append(button)
})
$('#more').onclick = function() {
  const open = this.getAttribute('aria-expanded')!=='true'
  $$('#gallery button').slice(4).forEach(btn => btn.hidden=!open)
  this.setAttribute('aria-expanded',open)
  this.textContent = open?'Weniger Bilder zeigen':'Alle Bilder zeigen'
  if(!open) this.scrollIntoView({block:'center'})
}

const modal = $('#viewer')
const pane = $('.pane')

// Keep the decorative film independent of the music and the skill videos.
const backfilm = $('#backfilm')
const motion = $('.motion')
let wantFilm = !reduced.matches && !navigator.connection?.saveData
backfilm.muted = true
motion.hidden = false
function filmControl(playing) {
  motion.title = playing ? 'Hintergrundvideo pausieren' : 'Hintergrundvideo abspielen'
  motion.setAttribute('aria-label',motion.title)
  $('.motion use').setAttribute('href',playing ? '#pause' : '#play')
}
function syncFilm() {
  if (!wantFilm || document.hidden || modal.open) {
    backfilm.pause()
    return
  }
  // Choose only one file, keeping its playhead on class changes and rotation.
  if (!backfilm.src) {
    const portrait = matchMedia('(max-aspect-ratio: 4/5)').matches
    backfilm.src = portrait ? backfilm.dataset.portrait : backfilm.dataset.wide
  }
  backfilm.play().catch(error => {
    if (error.name === 'AbortError') return
    wantFilm = false
    filmControl(false)
  })
}
backfilm.onplaying = () => {
  document.body.classList.add('has-film')
  filmControl(true)
}
backfilm.onpause = () => filmControl(false)
backfilm.onerror = () => {
  document.body.classList.remove('has-film')
  wantFilm = false
  motion.hidden = true
}
motion.onclick = () => {
  wantFilm = backfilm.paused
  syncFilm()
}
reduced.addEventListener('change',() => {
  wantFilm = !reduced.matches && !navigator.connection?.saveData
  if (!wantFilm) document.body.classList.remove('has-film')
  syncFilm()
})
document.addEventListener('visibilitychange',syncFilm)
window.addEventListener('pageshow',syncFilm)
syncFilm()

const types = {gallery:library.gallery,places:library.places,classes:library.classes,film:library.films,story:library.places,guide:library.guide}
library.guide.forEach(([icon,name],i)=>{
  const btn = document.createElement('button')
  const pic = new Image()
  pic.src=asset(icon+'.webp')
  pic.alt=''
  pic.loading='lazy'
  btn.append(pic,name)
  btn.onclick=()=>openViewer('guide',i)
  $('#guideItems').append(btn)
})
let mode,slide,resume = false
function stopClip() {
  const v=pane.querySelector('video')
  if(v){v.pause();v.removeAttribute('src');v.load()}
  pane.replaceChildren()
}
function renderSlide(index) {
  stopClip()
  const items = types[mode]
  slide = wrap(index,items.length)
  const data = items[slide]
  let heading
  if (mode==='film') {
    heading=data[1]
    const v=document.createElement('video')
    v.controls=true
    v.playsInline=true
    v.src=asset(data[0]+'.mp4')
    v.setAttribute('aria-label','Skill-Video · '+heading)
    v.poster=asset(data[0]+'.webp')
    pane.append(v)
    v.play().catch(()=>{})
  } else if (mode==='story'||mode==='guide') {
    const page=document.createElement('article')
    page.className='page'
    page.tabIndex=0
    const book=new Image()
    book.src=asset(mode==='story'?'buch.png':data[0]+'.webp')
    book.alt=''
    page.append(book)
    const paragraphs=mode==='story'?data.pages:data.slice(3)
    paragraphs.forEach(paragraph=>{
      const p=document.createElement('p')
      p.textContent=paragraph
      page.append(p)
    })
    heading=mode==='story'?data.tale:data[2]
    pane.append(page)
  } else {
    const pic=new Image()
    const [file,name]=mode==='classes'?[data[0]+'-paar.webp',data[1]]:mode==='places'?[data.photo,data.name]:data
    pic.src=asset(file)
    pic.alt=name
    pane.append(pic)
    heading=name
  }
  text('#modalHeading',heading)
}
function openViewer(kind,index) {
  mode=kind
  if(mode==='film'){
    resume = !sound.paused
    sound.pause()
  }
  modal.showModal()
  syncFilm()
  renderSlide(index)
  $('.dismiss').focus({preventScroll:true})
}
modal.onclose=()=>{
  stopClip()
  syncFilm()
  if(resume) playMusic()
  resume=false
}
$('.dismiss').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal) modal.close()}
$('.modal-foot .prev').onclick=()=>renderSlide(slide-1)
$('.modal-foot .next').onclick=()=>renderSlide(slide+1)
document.addEventListener('keydown', e=>{
  if(modal.open) {
    if(e.target.tagName==='VIDEO')return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault()
      renderSlide(slide+(e.key==='ArrowLeft'?-1:1))
    }
  } else if(e.key==='Escape' && document.body.classList.contains('menu')){
    menu(false)
    burger.focus()
  }
})
let swipe
pane.addEventListener('touchstart', e=>{swipe=e.touches.length===1?e.touches[0]:null},{passive:true})
pane.addEventListener('touchend', e=>{
  if(!swipe||mode==='film')return
  const diff=e.changedTouches[0].clientX-swipe.clientX
  if(Math.abs(diff)>60&&Math.abs(diff)>Math.abs(e.changedTouches[0].clientY-swipe.clientY)*1.5)renderSlide(slide+(diff>0?-1:1))
  swipe=null
},{passive:true})

function navigate(initial){
  if(modal.open)modal.close()
  menu(false)
  const [target,slug]=location.hash.slice(1).split('/')
  const index=target==='klassen'?findClass(slug):-1
  if(index>=0){
    showClass(index)
    document.title=library.classes[index][1]+' · Wizard School'
    home.scrollIntoView({behavior:initial?'instant':reducedMotion()})
  }else{
    if(initial)showClass(selected)
    document.title='Wizard School · Magie im Wilden Westen | RedM'
    const el=document.getElementById(target)
    if(el&&chapters.includes(el)) el.scrollIntoView({behavior:initial?'instant':reducedMotion()})
  }
  schedule()
}
addEventListener('hashchange',()=>navigate(false))
navigate(true)
