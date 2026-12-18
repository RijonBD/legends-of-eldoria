import { useRef, useState } from "react";
import {
  Backpack, Bell, ChevronDown, Compass, Gem, Heart, Map, Menu, Plus,
  ScrollText, Search, Settings, Shield, Sparkles, Star, Sword, Swords,
  X, Zap, Check, ArrowUpRight, Lock
} from "lucide-react";

type Tab = "Overview" | "Character" | "Inventory" | "Quests" | "World";
const nav: { label: Tab; icon: typeof Compass }[] = [
  { label: "Overview", icon: Compass },
  { label: "Character", icon: Shield },
  { label: "Inventory", icon: Backpack },
  { label: "Quests", icon: ScrollText },
  { label: "World", icon: Map },
];
const quests = [
  { title: "The Ashen Road", type: "MAIN STORY", detail: "Find the scout who vanished beyond the old watchtower.", reward: "120 XP · 85 Gold", progress: 65 },
  { title: "A Hunter's Due", type: "CONTRACT", detail: "Bring down 5 corrupted wolves in the Whispering Woods.", reward: "75 XP · 40 Gold", progress: 40 },
  { title: "Relics of the First Age", type: "EXPLORATION", detail: "Recover an ancient relic from the ruined sanctuary.", reward: "Ancient charm · 150 XP", progress: 0 },
];
const items = [
  { name: "Iron longsword", kind: "WEAPON", rarity: "Common", icon: "⚔", equipped: true },
  { name: "Wayfarer's cloak", kind: "ARMOR", rarity: "Uncommon", icon: "◈", equipped: true },
  { name: "Minor health potion", kind: "CONSUMABLE", rarity: "Common", icon: "⚗", equipped: false },
  { name: "Moonstone shard", kind: "MATERIAL", rarity: "Rare", icon: "✧", equipped: false },
  { name: "Oakwood buckler", kind: "OFF-HAND", rarity: "Common", icon: "⬡", equipped: false },
  { name: "Sealed letter", kind: "QUEST ITEM", rarity: "Special", icon: "✉", equipped: false },
];

function App() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState("Welcome back, traveler. The frontier awaits.");
  const [accepted, setAccepted] = useState<string[]>([]);
  const [equipped, setEquipped] = useState<string[]>(["Iron longsword", "Wayfarer's cloak"]);
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const notify = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  };
  const go = (next: Tab) => { setTab(next); setMobileNav(false); };
  const toggleEquip = (name: string) => {
    setEquipped(current => current.includes(name) ? current.filter(x => x !== name) : [...current, name]);
    notify(equipped.includes(name) ? name + " unequipped." : name + " equipped.");
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><span>✦</span></div>
          <div><div className="brand-name">ELDORIA</div><div className="brand-sub">LEGENDS UNBOUND</div></div>
          <button className="icon-btn close-nav" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <div className="realm-label">YOUR REALM</div>
        <div className="realm-card">
          <div className="realm-emblem"><Shield size={21}/></div>
          <div className="realm-copy"><b>THE NORTHREACH</b><span>Realm · Season I</span></div>
          <ChevronDown size={15} className="muted"/>
        </div>
        <div className="nav-label">ADVENTURE</div>
        <nav className="main-nav">
          {nav.map(({label, icon: Icon}) => (
            <button key={label} className={`nav-item ${tab === label ? "active" : ""}`} onClick={() => go(label)}>
              <Icon size={18}/><span>{label}</span>{label === "Quests" && <i className="nav-count">3</i>}
            </button>
          ))}
        </nav>
        <div className="sidebar-divider"/>
        <div className="nav-label">COMMUNITY</div>
        <button className="nav-item" onClick={() => notify("Guild halls are coming soon.")}><Swords size={18}/><span>Guild hall</span><Lock size={13} className="nav-lock"/></button>
        <button className="nav-item" onClick={() => notify("The market is not yet open.")}><Gem size={18}/><span>Marketplace</span><Lock size={13} className="nav-lock"/></button>
        <div className="sidebar-bottom">
          <div className="season-card">
            <div className="season-top"><span>SEASON I</span><span className="season-live"><i/> LIVE</span></div>
            <b>The Shattered Crown</b>
            <div className="season-progress"><i/></div>
            <small>Season ends in 18 days</small>
          </div>
          <button className="nav-item settings-link" onClick={() => notify("Settings panel coming soon.")}><Settings size={18}/><span>Settings</span></button>
          <div className="sidebar-user">
            <div className="avatar-small">A</div><div className="user-copy"><b>Arden Vale</b><span>Wanderer · Level 12</span></div><ChevronDown size={15}/>
          </div>
        </div>
      </aside>
      {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb"><span>THE NORTHREACH</span><b>/</b><strong>{tab.toUpperCase()}</strong></div>
          <div className="top-actions">
            <label className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search the realm..." /></label>
            <button className="icon-btn notification-btn" onClick={() => setShowNotifications(!showNotifications)} aria-label="Notifications"><Bell size={18}/><i/></button>
            {showNotifications && <div className="notification-pop"><b>Recent notices</b><p><span className="notice-dot"/> A new contract is available on the notice board.</p><p><span className="notice-dot gold"/> The Northreach market opens soon.</p></div>}
            <div className="top-user"><div className="avatar-small">A</div><span>Arden</span><ChevronDown size={14}/></div>
          </div>
        </header>

        <div className="content-wrap">
          {tab === "Overview" && <Overview go={go} notify={notify} accepted={accepted} setAccepted={setAccepted}/>}
          {tab === "Character" && <Character equipped={equipped} toggleEquip={toggleEquip} go={go}/>}
          {tab === "Inventory" && <Inventory equipped={equipped} toggleEquip={toggleEquip} search={search}/>}
          {tab === "Quests" && <Quests accepted={accepted} setAccepted={setAccepted} notify={notify}/>}
          {tab === "World" && <World notify={notify}/>}
        </div>
        {notice && <div className="toast"><Check size={16}/>{notice}</div>}
        <footer className="footer"><span>© 2026 LEGENDS OF ELDORIA</span><span>AN UNFINISHED WORLD, FULL OF PROMISE</span><span>BUILD 0.1.0 · UI PROTOTYPE</span></footer>
      </main>
    </div>
  );
}

function PageHeading({eyebrow, title, text, action}: {eyebrow:string; title:string; text:string; action?:React.ReactNode}) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{text}</p></div>{action}</div>;
}
function Overview({go, notify, accepted, setAccepted}: {go:(t:Tab)=>void; notify:(s:string)=>void; accepted:string[]; setAccepted:React.Dispatch<React.SetStateAction<string[]>>}) {
  return <>
    <section className="hero-banner">
      <div className="hero-vignette"/>
      <div className="hero-content">
        <div className="hero-kicker"><span/> THE FRONTIER CALLS</div>
        <h1>Every legend<br/><em>begins somewhere.</em></h1>
        <p>Beyond the old kingdom, a forgotten power stirs.<br className="desktop-break"/> Your story is waiting to be written.</p>
        <button className="primary-btn" onClick={() => go("Quests")}>CONTINUE JOURNEY <ArrowUpRight size={16}/></button>
      </div>
      <div className="hero-coordinate">NORTHREACH · 04:27 PM</div>
      <div className="hero-ornament">✧</div>
    </section>
    <div className="welcome-row">
      <div><div className="eyebrow">TUESDAY, 18TH DAY OF FROSTFALL</div><h2>Welcome back, Arden.</h2><p>Your camp is quiet. The roads are not.</p></div>
      <div className="quick-resources"><Resource icon={<Gem size={16}/>} label="GOLD" value="2,480"/><Resource icon={<Sparkles size={16}/>} label="SHARDS" value="34"/><Resource icon={<Zap size={16}/>} label="ENERGY" value="86 / 100"/></div>
    </div>
    <div className="dashboard-grid">
      <section className="panel-card quest-panel">
        <div className="section-head"><div><div className="eyebrow">YOUR NEXT CHAPTER</div><h3>Active quests</h3></div><button className="text-btn" onClick={() => go("Quests")}>VIEW ALL <ArrowUpRight size={14}/></button></div>
        {quests.slice(0,2).map((q,i)=><div className="quest-row" key={q.title}><div className={`quest-symbol q-symbol-${i}`}>{i===0?<ScrollText size={20}/>:<Sword size={20}/>}</div><div className="quest-info"><div className="quest-meta">{q.type} <span>·</span> {i===0?"MAIN OBJECTIVE":"OPTIONAL"}</div><b>{q.title}</b><p>{q.detail}</p><div className="progress-line"><i style={{width:q.progress+"%"}}/></div></div><div className="quest-percent">{q.progress}%</div></div>)}
      </section>
      <section className="panel-card character-panel">
        <div className="section-head"><div><div className="eyebrow">YOUR ADVENTURER</div><h3>Character</h3></div><button className="icon-btn" onClick={() => go("Character")}><ArrowUpRight size={17}/></button></div>
        <div className="character-preview"><div className="character-glow"/><div className="character-silhouette">♟</div><div className="character-level">LVL 12</div></div>
        <div className="character-name">ARDEN VALE</div><div className="character-class">WANDERER <span>·</span> HUMAN</div>
        <div className="xp-label"><span>EXPERIENCE</span><span>2,450 / 3,000 XP</span></div><div className="xp-bar"><i/></div>
        <button className="outline-btn full-btn" onClick={() => go("Character")}>VIEW CHARACTER <ArrowUpRight size={14}/></button>
      </section>
      <section className="panel-card activity-panel">
        <div className="section-head"><div><div className="eyebrow">BEYOND YOUR CAMP</div><h3>Realm activity</h3></div><span className="live-tag"><i/> LIVE</span></div>
        <div className="activity-item"><div className="activity-icon"><Shield size={17}/></div><div><b>Outpost of Greywatch</b><p>Caravan spotted near the eastern pass.</p><small>12 MIN AGO</small></div></div>
        <div className="activity-item"><div className="activity-icon purple"><Sparkles size={17}/></div><div><b>Whispering Woods</b><p>Strange lights reported among the trees.</p><small>38 MIN AGO</small></div></div>
        <div className="activity-item"><div className="activity-icon gold"><Gem size={17}/></div><div><b>Old King's Road</b><p>A merchant has arrived in the region.</p><small>1 HOUR AGO</small></div></div>
      </section>
      <section className="panel-card discovery-panel">
        <div className="discovery-art"><span>✧</span><div className="discovery-caption">UNCHARTED TERRITORY</div></div>
        <div className="discovery-copy"><div className="eyebrow">EXPLORE THE UNKNOWN</div><h3>The Whispering Woods</h3><p>Ancient trees. Forgotten shrines. Things that watch from the dark.</p><button className="text-btn" onClick={() => go("World")}>DISCOVER REGION <ArrowUpRight size={14}/></button></div>
      </section>
    </div>
  </>;
}
function Resource({icon,label,value}:{icon:React.ReactNode;label:string;value:string}) { return <div className="resource"><span>{icon}</span><div><small>{label}</small><b>{value}</b></div></div>; }

function Character({equipped,toggleEquip,go}:{equipped:string[];toggleEquip:(s:string)=>void;go:(t:Tab)=>void}) {
  return <>
    <PageHeading eyebrow="THE ONE WHO WALKS THE ROAD" title="Character" text="Your past shapes you. Your choices define what comes next." action={<button className="outline-btn" onClick={()=>go("Inventory")}>OPEN INVENTORY <Backpack size={15}/></button>}/>
    <div className="character-layout">
      <section className="panel-card character-sheet"><div className="character-large"><div className="large-glow"/><div className="large-silhouette">♟</div><div className="character-level big">LEVEL 12</div></div><div className="character-name">ARDEN VALE</div><div className="character-class">WANDERER <span>·</span> HUMAN</div><p className="bio">A traveler with no banner and no master. The road has taught Arden to survive, but the Northreach may yet teach a greater purpose.</p><div className="sheet-divider"/><div className="stat-grid"><Stat label="MIGHT" value="18"/><Stat label="AGILITY" value="24"/><Stat label="VITALITY" value="16"/><Stat label="WISDOM" value="12"/></div></section>
      <div className="character-details"><section className="panel-card"><div className="section-head"><div><div className="eyebrow">COMBAT READINESS</div><h3>Attributes</h3></div><span className="level-pill">12 POINTS AVAILABLE: 2</span></div><div className="attribute-list"><Attribute label="Health" value="340 / 400" pct={85} icon={<Heart size={16}/>}/><Attribute label="Stamina" value="86 / 100" pct={86} icon={<Zap size={16}/>}/><Attribute label="Attack" value="128" pct={64} icon={<Sword size={16}/>}/><Attribute label="Defense" value="94" pct={47} icon={<Shield size={16}/>}/></div></section>
      <section className="panel-card"><div className="section-head"><div><div className="eyebrow">CURRENT LOADOUT</div><h3>Equipment</h3></div><button className="text-btn" onClick={()=>go("Inventory")}>MANAGE <ArrowUpRight size={14}/></button></div><div className="equipment-list">{["Iron longsword","Wayfarer's cloak","Oakwood buckler"].map((name,i)=><div className="equipment-row" key={name}><div className="equipment-slot">{["⚔","◈","⬡"][i]}</div><div><b>{name}</b><small>{["MAIN HAND","CHEST ARMOR","OFF HAND"][i]}</small></div><span className={equipped.includes(name)?"equipped-tag":"empty-tag"}>{equipped.includes(name)?"EQUIPPED":"EMPTY"}</span></div>)}</div></section></div>
    </div>
  </>;
}
function Stat({label,value}:{label:string;value:string}) {return <div className="stat-box"><span>{label}</span><b>{value}</b><small>BASE ATTRIBUTE</small></div>}
function Attribute({label,value,pct,icon}:{label:string;value:string;pct:number;icon:React.ReactNode}) {return <div className="attribute-row"><div className="attribute-name">{icon}<b>{label}</b></div><div className="attribute-bar"><i style={{width:pct+"%"}}/></div><span>{value}</span></div>}

function Inventory({equipped,toggleEquip,search}:{equipped:string[];toggleEquip:(s:string)=>void;search:string}) {
  const [filter,setFilter]=useState("ALL");
  const shown=items.filter(item=>(filter==="ALL"||item.kind===filter)&&item.name.toLowerCase().includes(search.toLowerCase()));
  return <>
    <PageHeading eyebrow="WHAT YOU CARRY" title="Inventory" text="Tools, treasures and keepsakes gathered along the road." action={<div className="capacity-pill"><Backpack size={16}/> 6 / 30 SLOTS</div>}/>
    <div className="inventory-summary"><Resource icon={<Gem size={16}/>} label="GOLD" value="2,480"/><Resource icon={<Sparkles size={16}/>} label="SHARDS" value="34"/><Resource icon={<Backpack size={16}/>} label="CARRY WEIGHT" value="18.4 / 60"/></div>
    <section className="panel-card inventory-card"><div className="inventory-toolbar"><div className="filter-tabs">{["ALL","WEAPON","ARMOR","CONSUMABLE","MATERIAL"].map(f=><button key={f} className={filter===f?"selected":""} onClick={()=>setFilter(f)}>{f}</button>)}</div><span className="muted small-text">SORT: RARITY <ChevronDown size={13}/></span></div>
      <div className="item-grid">{shown.map(item=><div className={`item-card rarity-${item.rarity.toLowerCase()}`} key={item.name}><div className="item-visual"><span>{item.icon}</span><i>{item.rarity.toUpperCase()}</i></div><div className="item-kind">{item.kind}</div><b>{item.name}</b><button className={equipped.includes(item.name)?"item-action equipped":"item-action"} onClick={()=>toggleEquip(item.name)}>{equipped.includes(item.name)?"UNEQUIP":"EQUIP"} {equipped.includes(item.name)&&<Check size={13}/>}</button></div>)}</div>
      {shown.length===0&&<div className="empty-state">No items match your search.</div>}
    </section>
  </>;
}

function Quests({accepted,setAccepted,notify}:{accepted:string[];setAccepted:React.Dispatch<React.SetStateAction<string[]>>;notify:(s:string)=>void}) {
  return <>
    <PageHeading eyebrow="THE ROAD AHEAD" title="Quest journal" text="Every promise is a thread. Every choice, a new path." action={<div className="quest-count"><ScrollText size={16}/> 3 DISCOVERED</div>}/>
    <div className="quest-tabs"><span className="active">ALL QUESTS <b>3</b></span><span>MAIN STORY <b>1</b></span><span>CONTRACTS <b>1</b></span><span>EXPLORATION <b>1</b></span></div>
    <div className="quest-list">{quests.map((q,i)=><section className="panel-card quest-detail-card" key={q.title}><div className="quest-detail-symbol">{i===0?<ScrollText/>:i===1?<Sword/>:<Gem/>}</div><div className="quest-detail-main"><div className="quest-meta">{q.type} <span>·</span> {i===0?"NORTHREACH":"FRONTIER"}</div><h3>{q.title}</h3><p>{q.detail}</p><div className="quest-reward"><Gem size={14}/>{q.reward}</div>{q.progress>0&&<div className="quest-progress-wrap"><div className="progress-line"><i style={{width:q.progress+"%"}}/></div><small>{q.progress}% COMPLETE</small></div>}</div><div className="quest-detail-action">{q.progress>0?<span className="in-progress">IN PROGRESS</span>:accepted.includes(q.title)?<span className="in-progress">ACCEPTED</span>:<button className="primary-btn small" onClick={()=>{setAccepted(v=>[...v,q.title]);notify("Quest added to your journal.");}}>ACCEPT QUEST <Plus size={14}/></button>}</div></section>)}</div>
  </>;
}
function World({notify}:{notify:(s:string)=>void}) {
  const regions = [
    {id:"greywatch",name:"Greywatch March",owner:"The Crown",status:"SETTLED",level:"1–8",desc:"A fertile borderland of watchtowers, farms and old stone roads.",x:245,y:280,fill:"#78865a",path:"M90 175 L220 110 L345 155 L375 260 L315 350 L190 365 L105 300 Z"},
    {id:"whisper",name:"Whispering Woods",owner:"Unclaimed",status:"WILDERNESS",level:"8–15",desc:"An ancient forest where the trees are older than the kingdoms and strange lights drift after dusk.",x:475,y:210,fill:"#526d4b",path:"M345 155 L495 105 L620 155 L600 275 L505 335 L375 260 Z"},
    {id:"ashen",name:"Ashen Highlands",owner:"The Ashen Clans",status:"CONTESTED",level:"15–22",desc:"A rugged highland of broken keeps, black stone ridges and dangerous passes.",x:755,y:250,fill:"#88745a",path:"M620 155 L800 115 L920 205 L875 330 L735 365 L600 275 Z"},
    {id:"sunken",name:"Sunken Reach",owner:"Uncharted",status:"UNDISCOVERED",level:"20+",desc:"A drowned lowland concealing a forgotten sanctuary beneath the marsh.",x:490,y:475,fill:"#557b79",path:"M190 365 L315 350 L505 335 L735 365 L690 500 L535 565 L335 540 L210 475 Z"},
    {id:"crown",name:"Crownlands",owner:"The Crown",status:"CAPITAL REGION",level:"1–12",desc:"The old kingdom's heartland, guarded by its citadel and the King's Road.",x:235,y:440,fill:"#9a885c",path:"M105 300 L190 365 L210 475 L120 520 L55 430 Z"}
  ];
  const [selected,setSelected]=useState("whisper");
  const [zoom,setZoom]=useState(1);
  const [pan,setPan]=useState({x:0,y:0});
  const drag=useRef<{pointerId:number;startX:number;startY:number;originX:number;originY:number;moved:boolean}|null>(null);
  const suppressClick=useRef(false);
  const [discovered,setDiscovered]=useState<string[]>(["greywatch","whisper","ashen","crown"]);
  const [showSettlements,setShowSettlements]=useState(true);
  const active=regions.find(r=>r.id===selected) || regions[1];
  const activeDiscovered=discovered.includes(active.id);
  const beginPan=(e:React.PointerEvent<HTMLDivElement>)=>{if(e.button!==0)return;drag.current={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,originX:pan.x,originY:pan.y,moved:false};};
  const movePan=(e:React.PointerEvent<HTMLDivElement>)=>{const d=drag.current;if(!d||d.pointerId!==e.pointerId)return;const dx=e.clientX-d.startX,dy=e.clientY-d.startY;if(Math.abs(dx)+Math.abs(dy)>4)d.moved=true;if(d.moved)setPan({x:d.originX+dx,y:d.originY+dy});};
  const endPan=(e:React.PointerEvent<HTMLDivElement>)=>{if(drag.current?.pointerId===e.pointerId){suppressClick.current=drag.current.moved;drag.current=null;}};
  const resetCamera=()=>{setZoom(1);setPan({x:0,y:0});};
  const chartRegion=()=>{if(!discovered.includes(active.id)){setDiscovered(v=>[...v,active.id]);notify(active.name+" added to your atlas.");}else notify("Region dossier opened.");};
  const [showBorders,setShowBorders]=useState(true);
  const [showLabels,setShowLabels]=useState(true);
  return <>
    <PageHeading eyebrow="THE NORTHREACH · WORLD ATLAS" title="Explore the realm" text="A living map of kingdoms, wildlands and forgotten places." action={<div className="capacity-pill"><Compass size={15}/> CARTOGRAPHER'S VIEW</div>}/>
    <div className="atlas-toolbar">
      <div className="atlas-legend"><span><i className="atlas-dot crown"/> Crownlands</span><span><i className="atlas-dot wild"/> Wilderness</span><span><i className="atlas-dot danger"/> Contested</span><span><i className="atlas-dot unknown"/> Uncharted</span></div>
      <div className="atlas-tools"><button className={showBorders?"tool-active":""} onClick={()=>setShowBorders(v=>!v)}>BORDERS</button><button className={showLabels?"tool-active":""} onClick={()=>setShowLabels(v=>!v)}>LABELS</button><button className={showSettlements?"tool-active":""} onClick={()=>setShowSettlements(v=>!v)}>PLACES</button><button onClick={()=>setZoom(v=>Math.max(.8,v-.15))}>−</button><span>{Math.round(zoom*100)}%</span><button onClick={()=>setZoom(v=>Math.min(1.8,v+.15))}>+</button><button onClick={resetCamera}>RESET VIEW</button></div>
    </div>
    <div className="atlas-layout">
      <section className="atlas-frame panel-card">
        <div className="atlas-map-stage" onPointerDown={beginPan} onPointerMove={movePan} onPointerUp={endPan} onPointerCancel={endPan}>
          <svg className="atlas-svg" viewBox="0 0 1000 650" role="img" aria-label="Illustrated interactive fantasy map of the Northreach">
            <defs>
              <linearGradient id="atlasLand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b7a477"/><stop offset="1" stopColor="#6e7651"/></linearGradient>
              <pattern id="atlasPaper" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M0 8 Q12 2 24 9 T48 8 M4 28 Q16 22 30 29" fill="none" stroke="#e0d1a0" strokeOpacity=".08" strokeWidth="1"/></pattern>
              <filter id="atlasGlow"><feGaussianBlur stdDeviation="5"/></filter>
            </defs>
            <rect width="1000" height="650" fill="#243c3b"/>
            <rect width="1000" height="650" fill="url(#atlasPaper)"/>
            <g opacity=".22" fill="none" stroke="#9bb8a2" strokeWidth="2"><path d="M0 100 Q150 60 300 115 T620 95 T1000 125"/><path d="M0 570 Q170 520 350 570 T700 560 T1000 590"/><path d="M30 0 Q90 160 35 330 T60 650"/><path d="M940 0 Q880 170 950 330 T920 650"/></g>
            <g transform={`translate(${500+pan.x} ${325+pan.y}) scale(${zoom}) translate(-500 -325)`}>
              <path d="M90 175 L220 110 L345 155 L495 105 L620 155 L800 115 L920 205 L875 330 L735 365 L690 500 L535 565 L335 540 L210 475 L120 520 L55 430 L105 300 Z" fill="url(#atlasLand)" stroke="#d1bd89" strokeWidth="8" strokeLinejoin="round"/>
              <g fill="none" stroke="#d9c89d" strokeOpacity=".18" strokeWidth="2"><path d="M120 220 Q250 170 365 210 T590 200 T850 235"/><path d="M100 390 Q280 335 430 395 T770 420"/><path d="M250 500 Q420 440 620 500"/></g>
              {regions.map(r=><g key={r.id} data-region-id={r.id} onClick={()=>{if(!suppressClick.current)setSelected(r.id);else suppressClick.current=false;}} className="atlas-region" role="button" aria-label={r.name} tabIndex={0} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelected(r.id);}}}>
                <path d={r.path} fill={r.fill} fillOpacity={selected===r.id?".88":".66"} stroke={showBorders?(selected===r.id?"#f1d99b":"#d5c493"):"transparent"} strokeWidth={selected===r.id?5:2} strokeLinejoin="round"/>
                {selected===r.id&&<path d={r.path} fill="none" stroke="#f2d99a" strokeWidth="12" opacity=".3" filter="url(#atlasGlow)"/>}
                {showLabels&&<text x={r.x} y={r.y} textAnchor="middle" className="atlas-region-label">{discovered.includes(r.id)?r.name:"Uncharted"}</text>}{!discovered.includes(r.id)&&<text x={r.x} y={r.y+20} textAnchor="middle" className="atlas-secret-mark">?</text>}
              </g>)}
              <g className="atlas-terrain" fill="#394b35" opacity=".9"><text x="120" y="240">♠ ♠ ♠</text><text x="390" y="185">♠ ♠ ♠ ♠</text><text x="445" y="245">♠ ♠ ♠</text><text x="760" y="185">▲ ▲ ▲</text><text x="805" y="245">▲ ▲</text><text x="340" y="470">♠ ♠</text></g>
              <g fill="none" stroke="#d0c08e" strokeWidth="5" strokeLinecap="round" opacity=".85"><path d="M230 425 Q290 355 430 280 T770 250"/><path d="M230 425 Q350 455 470 480"/></g>
              {showSettlements&&<g fill="#e5d5a7" stroke="#564a31" strokeWidth="3"><circle cx="230" cy="425" r="10"/><circle cx="470" cy="280" r="8"/><circle cx="770" cy="250" r="8"/><circle cx="490" cy="475" r="7"/></g>}
              {showSettlements&&<g className="atlas-place-label"><text x="245" y="414">KING'S HOLD</text><text x="486" y="268">ELDERWATCH</text><text x="785" y="238">STONEFALL</text></g>}
              <g transform="translate(500 325)" fill="none" stroke="#e7d7ad" strokeOpacity=".5"><circle r="245"/><circle r="205"/><path d="M-270 0H270 M0 -270V270"/></g>
            </g>
            <g className="atlas-compass" transform="translate(925 75)"><path d="M0 -25 L9 0 L0 25 L-9 0 Z" fill="#d8c28f"/><text x="0" y="-34" textAnchor="middle">N</text></g>
            <text x="28" y="620" className="atlas-map-caption">NORTHREACH · WESTERN FRONTIER</text>
            <text x="972" y="620" textAnchor="end" className="atlas-map-caption">ILLUSTRATIVE WORLD MAP · PROTOTYPE</text>
          </svg>
        </div>
        <div className="atlas-map-footer"><span>✦ SELECT A TERRITORY TO INSPECT IT</span><span>{discovered.length} / {regions.length} REGIONS DISCOVERED</span></div>
      </section>
      <aside className="panel-card atlas-details">
        <div className="eyebrow">REGION DOSSIER</div>
        <div className="atlas-region-emblem">⌖</div>
        <span className={`atlas-status status-${activeDiscovered?active.status.toLowerCase().replace(/ /g,"-"):"undiscovered"}`}>{activeDiscovered?active.status:"UNDISCOVERED"}</span>
        <h2>{active.name}</h2>
        <p>{active.desc}</p>
        <div className="atlas-detail-line"><span>CONTROL</span><b>{activeDiscovered?active.owner:"Unknown"}</b></div>
        <div className="atlas-detail-line"><span>THREAT RATING</span><b>Level {active.level}</b></div>
        <div className="atlas-detail-line"><span>SETTLEMENTS</span><b>{activeDiscovered?(active.id==="crown"?"3":active.id==="greywatch"?"2":active.id==="whisper"?"1":"Unknown"):"Hidden"}</b></div>
        <button className="primary-btn full-btn" onClick={chartRegion}>{activeDiscovered?"INSPECT REGION":"CHART REGION"} <ArrowUpRight size={15}/></button>
        <div className="atlas-note"><Shield size={14}/> Drag to pan · use zoom controls · chart undiscovered regions. Demo data only.</div>
      </aside>
    </div>
  </>;
}

export default App;
