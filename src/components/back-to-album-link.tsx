'use client';

import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';

export function BackToAlbumLink({slug}:{slug:string}){
  const destination=`/#car-${slug}`;
  const router=useRouter();
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const [leaving,setLeaving]=useState(false);

  useEffect(()=>()=>{
    if(timer.current)clearTimeout(timer.current);
    document.body.classList.remove('car-detail-leaving');
  },[]);

  return <Link href={destination} className="detail-back text-sm text-muted" onNavigate={event=>{
    event.preventDefault();
    if(leaving)return;
    setLeaving(true);
    document.body.classList.add('car-detail-leaving');
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reducedMotion){router.push(destination);return}
    timer.current=setTimeout(()=>router.push(destination),260);
  }}>← Vissza az autókhoz</Link>;
}
