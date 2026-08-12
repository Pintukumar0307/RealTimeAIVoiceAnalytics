import { useEffect, useState } from "react";
export const useDebounce = <T,>(value:T,delay=300) => { const [v,setV]=useState(value); useEffect(()=>{const t=window.setTimeout(()=>setV(value),delay);return()=>window.clearTimeout(t)},[value,delay]); return v; };
