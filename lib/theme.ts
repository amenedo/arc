import { cookiePreferenceKey } from "./cookie-preferences";

export const themeKey = "arc.tema";
export const themeBootstrap = `try{const e=document.documentElement,t=localStorage.getItem(${JSON.stringify(themeKey)});if(t==="light"||t==="dark"){e.dataset.theme=t;document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.content=t==="dark"?"#0a0a0a":"#ffffff")}const c=localStorage.getItem(${JSON.stringify(cookiePreferenceKey)});if(c==="essential"||c==="analytics")e.dataset.cookieChoice=""}catch{}`;
