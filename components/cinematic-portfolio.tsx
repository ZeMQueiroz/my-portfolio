"use client";
import {useState, useEffect, useRef} from "react";
const projects = [
  {
    "number": "01",
    "title": "Casa da Piedade",
    "category": "Heritage & hospitality",
    "description": "Explore five centuries of family history, browse the archive and plan a stay at this historic home in Ponte de Lima.",
    "contribution": "Content architecture, interface design, and development",
    "decision": "Build one bilingual system for history, stays, preservation projects, and editorial publishing.",
    "color": "#C9B58A",
    "href": "https://www.casadapiedade.pt",
    "linkText": "Visit Casa da Piedade",
    "id": "casa",
    "poster": "/work/casa-motion-poster.webp",
    "video": "/work/casa-motion.mp4",
    "ratio": "820 / 486"
  },
  {
    "number": "02",
    "title": "Petricor",
    "category": "Furniture & craft",
    "description": "A furniture portfolio that brings the grain, joinery and making of each piece into close view.",
    "contribution": "Art direction, information architecture, design, and development",
    "decision": "Let the material lead, then structure every object as a maintainable project record.",
    "color": "#D6A45D",
    "href": "https://petricor.pt",
    "linkText": "Visit Petricor",
    "id": "petricor",
    "poster": "/work/petricor-site.webp",
    "video": "/work/petricor-motion.mp4",
    "ratio": "900 / 540"
  },
  {
    "number": "03",
    "title": "NightShelf",
    "category": "Personal media library",
    "description": "Save a book, film or series with a swipe. Move it to your library when you’re ready to start.",
    "contribution": "Product strategy, interaction design, full-stack, and mobile development",
    "decision": "A swipe saves to Queue first; moving something into the Library remains a deliberate second step.",
    "align": "right",
    "color": "#D48CFF",
    "href": "https://www.nightshelf.pt",
    "linkText": "Visit NightShelf",
    "id": "nightshelf",
    "poster": "/work/nightshelf-swipe-poster.webp",
    "video": "/work/nightshelf-swipe.mp4",
    "ratio": "390 / 844"
  },
  {
    "number": "04",
    "title": "Weekline",
    "category": "Focus journal",
    "description": "Turn focus sessions into a weekly journal you can review by project and share with your team.",
    "contribution": "Product design, interaction design, and full-stack development",
    "decision": "Make every focus session part of a weekly record that can be reviewed, copied, or exported.",
    "align": "right",
    "color": "#9BC4FF",
    "href": "https://www.weekline.app",
    "linkText": "Visit Weekline",
    "id": "weekline",
    "poster": "/work/weekline-830.jpg",
    "video": "/work/weekline-motion.mp4",
    "ratio": "390 / 700"
  },
  {
    "number": "05",
    "title": "Férias BV",
    "category": "Property management",
    "description": "See arrivals, bookings and seasonal rates across multiple properties in one calendar.",
    "contribution": "Product strategy, operational modelling, design, and development",
    "decision": "Put status, season-aware pricing, guests, and costs around one legible booking calendar.",
    "align": "right",
    "color": "#79E0C0",
    "href": "https://feriasbv.com",
    "linkText": "Visit Férias BV",
    "id": "ferias",
    "poster": "/work/ferias-calendar-current.jpg",
    "video": "/work/ferias-motion.mp4",
    "ratio": "900 / 540"
  },
  {
    "number": "06",
    "title": "Downloads Organizer",
    "category": "macOS utility",
    "description": "Sort and rename downloads from the Mac menu bar. Preview every move and undo it if needed.",
    "contribution": "Product strategy, native macOS design, and Swift engineering",
    "decision": "Preview first, wait for completed files, and make every real move visible and undoable.",
    "color": "#79B8FF",
    "href": "mailto:zemqueiroz@gmail.com?subject=Downloads%20Organizer%20project",
    "linkText": "Ask about Downloads Organizer",
    "id": "downloads",
    "poster": "/work/downloads-popover.jpg",
    "video": "/work/downloads-motion.mp4",
    "ratio": "900 / 540"
  },
  {
    "number": "07",
    "title": "My5",
    "category": "Private social app",
    "description": "Share how you feel with up to five people you trust. They can reply with a voice note, photo or short video.",
    "contribution": "Product strategy, trust model, mobile design, and engineering",
    "decision": "No chat or feed: one feeling, one bounded response, then the private moment disappears.",
    "color": "#7A4DFF",
    "href": "mailto:zemqueiroz@gmail.com?subject=My5%20project",
    "linkText": "Ask about My5",
    "id": "my5",
    "poster": "/work/my5-live.jpg",
    "video": "/work/my5-motion.mp4",
    "ratio": "390 / 844"
  }
]

export function CinematicPortfolio() {
  return <main id="hero">
    <header>
      <a href="#hero" aria-label="Quiet Stack Labs home"><img width="42" height="43" src="/qsl-icon.png" alt="" /></a>
      <nav><a href="#work">Work</a><a href="#studio">Studio</a><a href="#contact">Contact</a></nav>
    </header>
    <section className="intro">
      <svg aria-hidden="true" className="waves" viewBox="0 0 1440 360" preserveAspectRatio="none">
        <defs><linearGradient id="silk"><stop stopColor="#30d6ed"/><stop offset=".45" stopColor="#5884da"/><stop offset="1" stopColor="#a398ff"/></linearGradient></defs>
        {Array.from({length:36},(_,i)=><path key={i} stroke="url(#silk)" fill="none" opacity={.5-i*.011} d={`M-20 ${80+i*6} C330 ${50+i*9} 390 ${360-i*3} 760 ${245+i*2} S1220 ${15+i*10} 1460 ${95+i*4}`}/>)}
      </svg>
      <small>Product design & engineering by José Queiroz</small>
      <h1>Quiet Stack <span>Labs</span></h1>
      <p>Useful software for quieter, more intentional lives.</p>
    </section>
    <section id="work">
      <h2 className="label">Selected work</h2>
      <ProjectTabs />
    </section>
    <section id="studio" aria-labelledby="studio-name">
      <svg className="stack-art" aria-hidden="true" viewBox="0 0 480 340" fill="none">
        <defs>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2=".3"><stop stopColor="#ac94ff"/><stop offset=".5" stopColor="#729fff"/><stop offset="1" stopColor="#63edff"/></linearGradient>
          <linearGradient id="glass" x2="0" y2="1"><stop stopColor="#101e37"/><stop offset="1" stopColor="#285995" stopOpacity=".48"/></linearGradient>
          <pattern id="dots" width="14" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="#acdaff" opacity=".43"/></pattern>
          <path id="plate" d="M220 28 Q240 18 260 28 L397 97 Q416 107 397 117 L260 186 Q240 196 220 186 L83 117 Q64 107 83 97Z"/>
        </defs>
        { [2,1,0].map(i=><g key={i} transform={`translate(0 ${i*56})`}>
          {Array.from({length:9},(_,j)=><use key={j} href="#plate" y={12-j*1.35} stroke="url(#edge)" opacity={.14+j*.035}/>)}
          <use href="#plate" fill="url(#glass)" stroke="url(#edge)" strokeWidth="1.6"/>
          <use href="#plate" fill="url(#dots)"/>
        </g>)}
        <path d="M220 87L182 107L220 127M260 87L298 107L260 127" stroke="#9feaff" strokeWidth="7" strokeLinejoin="round"/>
      </svg>
      <div className="bio">
        <small>The studio</small>
        <h2 id="studio-name">José Queiroz</h2>
        <p className="role">Independent designer &amp; engineer</p>
        <p>Quiet Stack Labs is my studio. I design and build websites, mobile apps and Mac utilities. When we work together, the person sketching the first screen is also the one writing the code.</p>
      </div>
    </section>
    <footer id="contact">
      <div className="invitation">
        <h2>Have a project in mind?</h2>
        <a className="mail" href="mailto:zemqueiroz@gmail.com">zemqueiroz@gmail.com</a>
      </div>
      <div className="signature">
        <a href="#hero"><img src="/qsl-icon.png" width="29" height="30" alt=""/>Quiet Stack Labs</a>
        <nav aria-label="Footer"><a href="https://github.com/ZeMQueiroz">GitHub</a><a href="https://www.linkedin.com/in/josemqueiroz/">LinkedIn</a><a href="#hero">Back to top</a></nav>
      </div>
    </footer>
  </main>
}


const artwork = [
  ["casa-property.jpg","casa-heritage.jpg"],
  ["petricor-chair.jpg","petricor-joinery.jpg"],
  ["ns-2.png","ns-5.png"],
  ["weekline-832.jpg","weekline-833.jpg"],
  ["ferias-dashboard.webp","ferias-year.webp"],
  ["downloads-general.jpg","downloads-rules.jpg"],
  ["my5-2.png","my5-3.png"]
];

function ProjectTabs(){
  const [slide,setSlide]=useState({current:0,previous:-1,direction:1});
  const {current,previous,direction}=slide;
  const tabs=useRef<HTMLDivElement>(null);
  const video=useRef<HTMLVideoElement>(null);
  const pick=(index:number)=>{
    setSlide(old=>index===old.current?old:{
      current:index,previous:matchMedia("(prefers-reduced-motion: reduce)").matches?-1:old.current,
      direction:index>old.current?1:-1
    });
  };
  useEffect(()=>{
    function sync(){
      const index=projects.findIndex(p=>location.hash==="#"+p.id);
      if(index>=0) pick(index);
    }
    sync();
    window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[]);
  useEffect(()=>{
    const bar=tabs.current!;
    const mark=()=>{
      const item=bar.querySelector<HTMLElement>('[aria-selected="true"]')!;
      bar.style.setProperty("--x",item.offsetLeft+"px");
      bar.style.setProperty("--width",item.offsetWidth+"px");
    };
    mark();
    const observer=new ResizeObserver(mark);
    for(const child of bar.children)observer.observe(child);
    return ()=>observer.disconnect();
  },[current]);
  useEffect(()=>{
    const player=video.current;
    if(!player)return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>{if(reduced.matches)player.pause();else player.play().catch(()=>{});};
    update();
    reduced.addEventListener("change",update);
    return ()=>{player.pause(); reduced.removeEventListener("change",update);};
  },[current]);
  return <>
    <div ref={tabs} role="tablist" aria-label="Projects" className="tabs">
      {projects.map((p,i)=><button key={p.id} role="tab" id={p.id} aria-controls={"panel-"+p.id}
        aria-selected={current===i} tabIndex={current===i?0:-1}
        onClick={()=>{pick(i);history.replaceState(null,"","#"+p.id)}}
        onKeyDown={e=>{
          const n=projects.length;
          const target=({ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1} as Record<string,number>)[e.key];
          if(typeof target!=="number")return;
          e.preventDefault();
          const tab=document.getElementById(projects[target].id);
          tab?.focus({preventScroll:true});tab?.click();
        }}>{p.title}</button>)}
    </div>
    <div className="gallery" style={{"--dir":direction} as React.CSSProperties}>
      {projects.map((p,i)=>{
        const leaving=i===previous;
        const active=i===current;
        return <article role="tabpanel" id={"panel-"+p.id} aria-labelledby={p.id} key={p.id}
          hidden={!active&&!leaving} inert={!active} 
          data-project={p.id} className={leaving?"leaving":active?"entering":""}
          onAnimationEnd={e=>{if(leaving&&e.target===e.currentTarget)setSlide(old=>old.previous===i?{...old,previous:-1}:old)}}
          style={{"--accent":p.color} as React.CSSProperties}>
          {(active||leaving)&&<>
        <div>
          <small>{p.category}</small>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <details><summary>My role and approach</summary><p>{p.contribution}</p><p>{p.decision}</p></details>
          <a className="visit" href={p.href}>{p.linkText}</a>
        </div>

          <figure className={[2,3,6].includes(i)?"portrait":""}>
            {artwork[i].map(src=><img key={src} alt="" src={"/work/"+src} />)}
            <video style={{aspectRatio:p.ratio}} ref={active?video:null} muted loop controls playsInline preload="none" poster={p.poster} src={p.video} aria-label={p.title+" product walkthrough"} />
          </figure>
          </>}
        </article>
      })}
    </div>
  </>
}
