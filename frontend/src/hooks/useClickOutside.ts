import { useEffect } from "react";
export const useClickOutside = (ref:React.RefObject<HTMLElement|null>, onOutside:()=>void) => { useEffect(()=>{const h=(e:MouseEvent)=>{if(ref.current && !ref.current.contains(e.target as Node)) onOutside()};document.addEventListener("mousedown",h);return()=>document.removeEventListener("mousedown",h)},[ref,onOutside]); };
