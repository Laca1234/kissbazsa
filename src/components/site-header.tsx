'use client';
import Link from 'next/link';import {usePathname,useRouter} from 'next/navigation';import {useEffect,useRef,useState} from 'react';import {Instagram,Menu,X,ArrowUpRight,House} from 'lucide-react';
type NavCar={slug:string;name:string};
const instagramUrl='https://www.instagram.com/kiss_bazsa?evlk=eDJmeHdrMzZldGFr';
export function SiteHeader({cars}:{cars:NavCar[]}){
  const [open,setOpen]=useState(false);
  const [leaving,setLeaving]=useState(false);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const pathname=usePathname();
  const router=useRouter();
  useEffect(()=>{
    const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false)};
    window.addEventListener('keydown',onKey);
    return()=>window.removeEventListener('keydown',onKey);
  },[]);
  useEffect(()=>()=>{
    if(timer.current)clearTimeout(timer.current);
    document.body.classList.remove('car-detail-leaving');
  },[]);
  function goHome(event:{preventDefault:()=>void}){
    setOpen(false);
    if(pathname==='/'){
      event.preventDefault();
      window.history.replaceState(window.history.state,'','/#top');
      window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      return;
    }
    if(!pathname.startsWith('/cars/'))return;
    event.preventDefault();
    if(leaving)return;
    setLeaving(true);
    document.body.classList.add('car-detail-leaving');
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reducedMotion){router.push('/#top');return}
    timer.current=setTimeout(()=>router.push('/#top'),260);
  }
  return <header className="site-nav"><a className="instagram-header-link" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram-profil: @kiss_bazsa"><span className="instagram-header-icon"><Instagram size={18}/></span><span>@kiss_bazsa</span></a><button type="button" aria-label={open?'Autóalbum menü bezárása':'Autóalbum menü megnyitása'} aria-expanded={open} aria-controls="car-quick-menu" className={`icon-button menu-toggle${open?' is-open':''}`} onClick={()=>setOpen(!open)}><Menu className="menu-icon-open" size={21}/><X className="menu-icon-close" size={21}/></button><nav id="car-quick-menu" className={`car-quick-menu${open?' is-open':''}`} aria-label="Gyors navigáció" aria-hidden={!open} inert={!open}><p>Gyors navigáció</p><Link className="quick-home-link" onNavigate={goHome} onClick={event=>{setOpen(false);if(pathname==='/')goHome(event)}} href="/#top"><span>Ugrás a főoldalra</span><House size={16}/></Link>{cars.map(car=><Link key={car.slug} onClick={()=>setOpen(false)} href={`/#car-${car.slug}`}><span>{car.name}</span><ArrowUpRight size={16}/></Link>)}</nav></header>
}
