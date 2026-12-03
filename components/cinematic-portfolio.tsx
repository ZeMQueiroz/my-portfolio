"use client";
import {useRef,useState,useEffect,type CSSProperties} from "react";
import {projects as items} from "./projects";
const email="zemqueiroz@gmail.com";
const num=(i:number)=>String(i+1).padStart(2,"0");
const tint=(i:number)=>({"--ink":items[i]?.color||"#f5a524"} as CSSProperties);
const reduce=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const nav=[["Home","/"],["Work","/#work"],["Studio","/studio"],["Contact","/contact"]];
function Mark(){return <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="var(--ink)"/><path stroke="#0b0b0c" strokeWidth="4" strokeLinecap="round" d="M10 12h20M10 20h12M10 28h20"/></svg>}
function Header({page}:{page:number}){
 const modal=useRef<HTMLDialogElement>(null),start=useRef(0);
 const [work,showWork]=useState(false);
 const [q,query]=useState(""),[small,shrink]=useState(false);
 const project=page>=0&&page<7;
 function open(){query("");modal.current?.showModal()}
 useEffect(()=>{
 const scroll=()=>{shrink(scrollY>80);showWork((document.getElementById("work")?.getBoundingClientRect().top??Infinity)<innerHeight*.5)};
 function key(e:KeyboardEvent){
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();open();return}
 if(modal.current?.open||e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|VIDEO/.test((e.target as HTMLElement).tagName))return;
 if(project&&["ArrowLeft","ArrowRight"].includes(e.key))location.assign(items[(page+(e.key==="ArrowRight"?1:6))%7].path);
 if(page===-1&&/^[1-7]$/.test(e.key))location.assign(items[Number(e.key)-1].path)
 }
 scroll();addEventListener("scroll",scroll,{passive:true});addEventListener("keydown",key);
 return ()=>{removeEventListener("scroll",scroll);removeEventListener("keydown",key)}
 },[page,project]);
 return <><header className={small?"compact":""}>
 <a className="brand" href="/" aria-label="Quiet Stack Labs home"><Mark/><span>Quiet Stack Labs</span></a>
 {project&&<small>{num(page)} / 07</small>}
 <nav>{nav.slice(0,3).map(([n,url],i)=><a key={n} href={url} aria-current={(project?1:page<0?(work?1:0):page-5)===i?"page":undefined}>{n}</a>)}</nav>
 <button className="keys" onClick={open} aria-label="Search pages and projects"><span>⌘ K</span><b>Menu</b></button>
 <a className="btn" href="/contact">Contact</a></header>
 <dialog ref={modal} aria-label="Site navigation" onTouchStart={e=>start.current=e.touches[0].clientY} onTouchEnd={e=>{if(e.changedTouches[0].clientY-start.current>90&&!e.currentTarget.scrollTop)modal.current?.close()}} onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
 <div className="search"><input aria-label="Search" placeholder="Find a page or project" value={q} onChange={e=>query(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")modal.current?.querySelector("a")?.click()}}/><button onClick={()=>modal.current?.close()}>Close</button></div>
 {[...nav,...items.map(p=>[p.title,p.path])].filter(([n])=>n.toLowerCase().includes(q.trim().toLowerCase())).map(([n,url])=><a key={url} href={url} onClick={()=>modal.current?.close()}><i style={{background:items.find(p=>p.path===url)?.color||"#f5a524"}}/>{n}</a>)}
 </dialog></>
}
function Hero(){return <section className="hero">
 <small>Quiet Stack Labs</small>
 <h1><span><b>Product design</b></span><span><b>and development.</b></span></h1>
 <p>I’m José Queiroz. I design and build websites, mobile apps and tools for the Mac.</p>
 <div className="actions"><a className="btn" href="/contact">Contact</a><a className="btn ghost" href="#work">See the work</a></div>

 <div className="fan">{[2,0,4].map(i=><a href={items[i].path} key={i} style={tint(i)} aria-label={items[i].title}>
 <div className="bar"><i/>{items[i].title}</div>
 {i===2?<div className="phones">{[items[i].frames[0],items[i].poster,items[i].frames[1]].map(src=><img key={src} src={src} alt=""/>)}</div>:<img src={i===0?"/work/casa-property.jpg":items[i].poster} alt=""/>}
 </a>)}</div></section>}
function Canvas({id,beat=0,active=true}:{id:number;beat?:number;active?:boolean}){
 const p=items[id],ref=useRef<HTMLVideoElement>(null);
 useEffect(()=>{
 const v=ref.current;if(!v||!active)return;
 const mq=matchMedia("(prefers-reduced-motion: reduce)");
 const play=()=>{if(mq.matches)v.pause();else v.play().catch(()=>{})};
 play();mq.addEventListener("change",play);return ()=>{v.pause();mq.removeEventListener("change",play)}
 },[active,beat,id]);
 return <div className="canvas"><div className="bar"><i/>{p.title}<small>{p.category}</small></div>
 <div className="stage" key={beat}>{beat===0?<video muted playsInline controls loop ref={ref} poster={p.poster} src={p.video} preload="none" aria-label={p.title+" walkthrough"}/>:<img src={p.frames[beat-1]} alt={p.title+" — "+p.beats[beat]}/>}</div></div>
}
function Reel(){
 const rows=useRef<HTMLDivElement>(null);
 const [index,set]=useState(0),rail=useRef<HTMLDivElement>(null);
 useEffect(()=>{
 const row=rows.current!,button=row.children[index] as HTMLElement;
 if(row.scrollWidth>row.clientWidth)row.scrollTo({left:button.offsetLeft-row.offsetLeft-(row.clientWidth-button.offsetWidth)/2,behavior:reduce()?"instant":"smooth"});
 },[index]);
 function go(i:number){const el=rail.current!;el.scrollTo({left:i*el.clientWidth,behavior:reduce()?"instant":"smooth"})}
 useEffect(()=>{const i=items.findIndex(p=>"#"+p.id===location.hash);if(i>=0){document.getElementById("work")?.scrollIntoView();go(i)}},[]);
 return <section id="work" className="wrap reel">
 <aside><small>Selected work</small>
 <div className="rows" ref={rows}>{items.map((p,i)=><button style={tint(i)} key={p.id} aria-pressed={i===index} onClick={()=>go(i)}><small>{num(i)}</small>{p.title}<i/></button>)}</div>
 <div className="count"><small>{num(index)} / 07</small><progress max={7} value={index+1}/></div></aside>
 <div ref={rail} className="track" onScroll={e=>{const el=e.currentTarget;set(Math.max(0,Math.min(6,Math.round(el.scrollLeft/el.clientWidth))))}}>
 {items.map((p,i)=><article key={p.id} style={tint(i)} inert={index!==i} aria-hidden={index!==i}>
 <small>{p.tags}</small><h2><b>{p.title}</b></h2><p>{p.overview}</p>
 <a className="btn" href={p.path}>Open the case</a>
 <Canvas id={i} active={i===index}/></article>)}</div></section>
}
function Skills(){
 const services=[
   ["Websites","I organise content, design layouts and build responsive websites for businesses, portfolios and archives.",0,1],
   ["Web and mobile apps","I map out how people use a product, prototype the key screens and build the interface and the systems behind it.",4,2],
   ["Mac utilities","I build native Mac apps that automate repetitive tasks, from renaming downloads to sorting files into folders.",5]
 ] as const;
 return <section className="wrap skills"><h2>What the studio does</h2>
 <div className="services">{services.map(([title,copy,...examples])=><div key={title}>
 <h3>{title}</h3><p>{copy}</p><div>{examples.map(i=><a key={i} href={items[i].path}>{items[i].title}</a>)}</div>
 </div>)}</div></section>
}
function Case({id}:{id:number}){
 const p=items[id],next=(id+1)%7;
 const [beat,set]=useState(0);
 const switcher=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=switcher.current!,a=el.children[id] as HTMLElement;el.scrollLeft=a.offsetLeft-el.offsetLeft-12},[id]);
 return <section className="wrap case"><div ref={switcher} className="switch">{items.map((item,i)=><a style={tint(i)} key={i} aria-current={i===id?"page":undefined} href={item.path}>{item.title}</a>)}</div>
 <small>{num(id)} / 07 · {p.tags}</small><h1>{p.title}</h1><p>{p.overview}</p>
 <div className="spec">{[["Role",p.contribution],["Focus",p.category],["Project",p.tags],["Access",p.linkText]].map(([label,value],i)=><div key={label}><small>{label}</small>{i===3?<a href={p.href}>{value}</a>:value}</div>)}</div>
 <div className="film"><Canvas id={id} beat={beat}/><div>{p.beats.map((name,i)=><button key={i} onClick={()=>set(i)} aria-expanded={beat===i}><small>{num(i)} / 03</small><h3>{name}</h3>{beat===i&&<p>{[p.description,p.decision,p.end][i]}</p>}</button>)}</div></div>
 <a className="next" href={items[next].path} style={tint(next)}><small>Next project · {num(next)} / 07</small><h3>{items[next].title}</h3></a></section>
}
function Studio(){return <section className="wrap studio"><small>José Queiroz · Quiet Stack Labs</small><h1>About the studio</h1><p>I’m José Queiroz, the designer and developer behind Quiet Stack Labs.</p><p>I work directly with you, sometimes on a whole product and sometimes as part of your team. You can bring a rough idea, an early prototype or a product that’s become difficult to use.</p><a className="btn ghost" href="/#work">See the work</a></section>}
function Contact({full=false}:{full?:boolean}){
 return <section className="contact" id="brief">
 {full?<h1>Contact</h1>:<h2>Contact</h2>}
 <a className="mail" href={"mailto:"+email}>{email}</a></section>
}
export function CinematicPortfolio({page=-1}:{page?:number}){
 return <main id="top" style={tint(page)}><Header page={page}/>{page===-1?<><Hero/><Reel/><Skills/></>:page===7?<><Studio/><Skills/></>:page!==8?<Case id={page}/>:null}
 <Contact full={page===8}/><footer><a className="brand" href="/"><Mark/>Quiet Stack Labs</a><span>Set in Schibsted Grotesk and JetBrains Mono.</span><a href="https://github.com/ZeMQueiroz">GitHub</a><a href="https://www.linkedin.com/in/josemqueiroz/">LinkedIn</a><a href="#top">Back to top</a></footer></main>
}
