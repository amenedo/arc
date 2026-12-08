export const themeKey = "arc.tema";
export const themeBootstrap = `try{const e=document.documentElement,t=localStorage.getItem(${JSON.stringify(themeKey)});if(t==="light"||t==="dark"){e.dataset.theme=t;document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.content=t==="dark"?"#0a0a0a":"#ffffff")}if(localStorage.getItem("arc.cookies.v1"))e.dataset.cookieChoice=""}catch{}`;
