"use client";
import {useState, useEffect, useRef} from "react";
const projects = [
  {
    "number": "01",
    "title": "Casa da Piedade",
    "category": "A digital home for living heritage",
    "description": "A bilingual editorial and hospitality website for the Casa de Nossa Senhora da Piedade in Ponte de Lima. It brings together five centuries of family history, classified architecture, accommodation, a living archive, and ongoing preservation projects without reducing the place to a booking page.",
    "contribution": "Content architecture, interface design, and development",
    "decision": "Build one bilingual system for history, stays, preservation projects, and editorial publishing.",
    "color": "#C9B58A",
    "href": "https://www.casadapiedade.pt",
    "linkText": "Visit Casa da Piedade",
    "id": "casa",
    "poster": "/work/casa-motion-poster.webp",
    "video": "/work/casa-motion.mp4"
  },
  {
    "number": "02",
    "title": "Petricor",
    "category": "Handcrafted woodwork portfolio",
    "description": "An image-led portfolio for a woodworking practice where material, joinery, and process carry more weight than sales chrome. The site gives custom furniture and functional objects room to breathe, while a structured work catalogue makes projects easy to explore and maintain.",
    "contribution": "Art direction, information architecture, design, and development",
    "decision": "Let the material lead, then structure every object as a maintainable project record.",
    "color": "#D6A45D",
    "href": "https://petricor.pt",
    "linkText": "Visit Petricor",
    "id": "petricor",
    "poster": "/work/petricor-site.webp",
    "video": "/work/petricor-motion.mp4"
  },
  {
    "number": "03",
    "title": "NightShelf",
    "category": "A personal media library",
    "description": "A swipe-first place to discover, save, and track films, series, anime, and books. NightShelf separates the lightness of discovery from the commitment of a personal library, then brings progress, ratings, and meaningful recommendations back around what the person chose.",
    "contribution": "Product strategy, interaction design, full-stack, and mobile development",
    "decision": "A swipe saves to Queue first; moving something into the Library remains a deliberate second step.",
    "align": "right",
    "color": "#D48CFF",
    "href": "https://www.nightshelf.pt",
    "linkText": "Visit NightShelf",
    "id": "nightshelf",
    "poster": "/work/nightshelf-swipe-poster.webp",
    "video": "/work/nightshelf-swipe.mp4"
  },
  {
    "number": "04",
    "title": "Weekline",
    "category": "Focus and work journal",
    "description": "A work journal built around the week rather than an endless task list. Focus sessions become a readable weekly record, with project context, self-review, visual summaries, and a clear view of what actually moved.",
    "contribution": "Product design, interaction design, and full-stack development",
    "decision": "Make every focus session part of a weekly record that can be reviewed, copied, or exported.",
    "align": "right",
    "color": "#9BC4FF",
    "href": "https://www.weekline.app",
    "linkText": "Visit Weekline",
    "id": "weekline",
    "poster": "/work/weekline-830.jpg",
    "video": "/work/weekline-motion.mp4"
  },
  {
    "number": "05",
    "title": "Férias BV",
    "category": "Property operations in one view",
    "description": "A full property-management workspace for the daily reality behind short stays: occupancy, revenue, costs, arrivals, departures, guests, and multiple properties. A lane-packed calendar keeps overlapping bookings legible, while live pricing, status, and notes stay close to each reservation.",
    "contribution": "Product strategy, operational modelling, design, and development",
    "decision": "Put status, season-aware pricing, guests, and costs around one legible booking calendar.",
    "align": "right",
    "color": "#79E0C0",
    "href": "https://feriasbv.com",
    "linkText": "Visit Férias BV",
    "id": "ferias",
    "poster": "/work/ferias-calendar-current.jpg",
    "video": "/work/ferias-motion.mp4"
  },
  {
    "number": "06",
    "title": "Downloads Organizer",
    "category": "Native macOS automation you can trust",
    "description": "A menu-bar utility that watches local folders and applies ordered rules to rename and move finished downloads. It starts in dry-run, ignores incomplete files, records every real action, and makes it undoable — with multi-folder support, reusable presets, rule previews, and local-only processing.",
    "contribution": "Product strategy, native macOS design, and Swift engineering",
    "decision": "Preview first, wait for completed files, and make every real move visible and undoable.",
    "color": "#79B8FF",
    "href": "mailto:zemqueiroz@gmail.com?subject=Downloads%20Organizer%20project",
    "linkText": "Ask about Downloads Organizer",
    "id": "downloads",
    "poster": "/work/downloads-popover.jpg",
    "video": "/work/downloads-motion.mp4"
  },
  {
    "number": "07",
    "title": "My5",
    "category": "Private emotional network",
    "description": "A private emotional network for up to five trusted adults. Share one feeling with your circle or reach one person directly; they can answer with a bounded voice note, image, or short video — no public profiles, feed, followers, popularity metrics, or emotional-data advertising.",
    "contribution": "Product strategy, trust model, mobile design, and engineering",
    "decision": "No chat or feed: one feeling, one bounded response, then the private moment disappears.",
    "color": "#7A4DFF",
    "href": "mailto:zemqueiroz@gmail.com?subject=My5%20project",
    "linkText": "Ask about My5",
    "id": "my5",
    "poster": "/work/my5-live.jpg",
    "video": "/work/my5-motion.mp4"
  }
]

export function CinematicPortfolio() {
  return <main id="hero">
    <header>
      <a href="#hero" aria-label="Quiet Stack Labs home"><img width="42" height="43" src="/qsl-icon.png" alt="" /></a>
      <nav><a href="#work">Work</a><a href="#studio">Studio</a><a href="#contact">Contact</a></nav>
    </header>
    <section className="intro">
      <div className="frames" aria-hidden="true">{Array.from({length:9},(_,i)=><i key={i} style={{inset:i*4+'%'}} />)}</div>
      <small>Independent product practice by José Queiroz</small>
      <h1>Quiet Stack <span>Labs</span></h1>
      <p>Useful software for quieter, more intentional lives.</p>
    </section>
    <section id="work">
      <h2 className="label">Selected work</h2>
      <ProjectTabs />
    </section>
    <section id="studio">
      <small>The studio</small>
      <h2>A studio name for one person.</h2>
      <p>I’m José Queiroz, an independent product designer and engineer. Quiet Stack Labs is where I turn stubborn problems into thoughtful, useful software.</p>
      <p>I work across product strategy, interface design, engineering and launch.</p>
    </section>
    <footer id="contact">
      <small>Contact</small>
      <h2>Start a conversation</h2>
      <p>Tell me what you’re building, where it feels stuck, and what a good outcome would look like.</p>
      <nav><a href="mailto:zemqueiroz@gmail.com">zemqueiroz@gmail.com</a><a href="https://github.com/ZeMQueiroz">GitHub</a><a href="https://www.linkedin.com/in/josemqueiroz/">LinkedIn</a><a href="#hero">Back to top</a></nav>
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
    const player=video.current;
    if(!player)return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const update=()=>{if(reduced.matches)player.pause();else player.play().catch(()=>{});};
    update();
    reduced.addEventListener("change",update);
    return ()=>{player.pause(); reduced.removeEventListener("change",update);};
  },[current]);
  return <>
    <div role="tablist" aria-label="Projects" className="tabs">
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
          hidden={!active&&!leaving} inert={!active} tabIndex={active?0:-1}
          className={leaving?"leaving":active?"entering":""}
          onAnimationEnd={e=>{if(leaving&&e.target===e.currentTarget)setSlide(old=>old.previous===i?{...old,previous:-1}:old)}}
          style={{"--accent":p.color} as React.CSSProperties}>
          {(active||leaving)&&<>
        <div>
          <small>{p.category}</small>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <details><summary>Role and design decisions</summary><p>{p.contribution}</p><p>{p.decision}</p></details>
          <a className="visit" href={p.href}>{p.linkText}</a>
        </div>

          <figure className={[2,3,6].includes(i)?"portrait":""}>
            {artwork[i].map(src=><img key={src} alt="" src={"/work/"+src} />)}
            <video ref={active?video:null} muted loop controls playsInline preload="none" poster={p.poster} src={p.video} aria-label={p.title+" product walkthrough"} />
          </figure>
          </>}
        </article>
      })}
    </div>
  </>
}
