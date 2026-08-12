import { useEffect, useState } from "react";
export const useMediaQuery = (query:string) => { const [matches,setMatches]=useState(()=>window.matchMedia(query).matches); useEffect(()=>{const m=window.matchMedia(query);const f=()=>setMatches(m.matches);f();m.addEventListener("change",f);return()=>m.removeEventListener("change",f)},[query]); return matches; };
