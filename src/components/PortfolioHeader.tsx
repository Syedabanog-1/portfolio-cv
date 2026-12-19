"use client";
import { useState, useEffect } from "react";


export default function Header(){
  const [open,setOpen]=useState(false);
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".portfolio");
    if (!page || !matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
    const move = (event: PointerEvent) => {
      page.style.setProperty("--x", event.clientX + "px");
      page.style.setProperty("--y", event.clientY + "px");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <header><div className="wrap">
    <a href="#home" className="brand" onClick={()=>setOpen(false)}><b>g.</b> Gulzar Bano</a>
    <nav id="navigation" data-open={open} onClick={()=>setOpen(false)}>
      <a href="#about">About</a><a href="#skill">Expertise</a><a href="#project">Projects</a>
      <a href="#github">GitHub</a><a href="#experience">Experience</a><a href="/Syeda_Gulzar_Bano_Resume.pdf" target="_blank" rel="noopener noreferrer">View CV ↗</a>
    </nav>
    <a href="#Contact" className="pill" onClick={()=>setOpen(false)}>Let’s talk ↗</a>
    <button className="menu" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"✕":"☰"}</button>
  </div></header>;
}
