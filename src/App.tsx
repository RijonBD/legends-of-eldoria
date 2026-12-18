import { useState } from "react";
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
  const regions=[{name:"Greywatch Outpost",desc:"A guarded settlement on the edge of the old kingdom.",state:"SAFE ZONE",level:"Recommended level 1–8",x:"18%",y:"40%"},{name:"Whispering Woods",desc:"A tangled forest where old magic lingers.",state:"EXPLORED",level:"Recommended level 8–15",x:"56%",y:"28%"},{name:"The Ashen Highlands",desc:"A harsh stretch of scorched earth and broken keeps.",state:"DANGEROUS",level:"Recommended level 15–22",x:"78%",y:"67%"},{name:"Sunken Sanctuary",desc:"A lost temple swallowed by the marsh.",state:"UNDISCOVERED",level:"Recommended level 20+",x:"36%",y:"76%"}];
  const [selected,setSelected]=useState(1);
  return <>
    <PageHeading eyebrow="BEYOND THE HORIZON" title="The known world" text="The map is incomplete. The stories are not."/>
    <div className="world-layout"><section className="world-map panel-card"><div className="map-topline"><span>THE NORTHREACH · REGIONAL CHART</span><span>✦ CARTOGRAPHER'S COPY</span></div><div className="map-canvas"><div className="map-grid"/><div className="map-mountains">⌁　⌁　⌁<br/>　⌁　⌁　⌁</div><div className="map-river"/><div className="map-forest forest-one">♠ ♠ ♠<br/>♠ ♠ ♠</div><div className="map-forest forest-two">♠ ♠<br/>♠ ♠ ♠</div>{regions.map((r,i)=><button key={r.name} className={`map-pin ${selected===i?"pin-selected":""} ${r.state==="UNDISCOVERED"?"pin-unknown":""}`} style={{left:r.x,top:r.y}} onClick={()=>setSelected(i)}><i/ ><span>{r.name}</span></button>)}<div className="map-compass">N<br/>✦</div><div className="map-scale">0 ───── 50 LEAGUES</div></div><div className="map-legend"><span><i className="legend-safe"/> SAFE</span><span><i className="legend-known"/> KNOWN</span><span><i className="legend-unknown"/> UNCHARTED</span></div></section><section className="panel-card region-info"><div className="eyebrow">REGION DETAILS</div><div className="region-icon">⌖</div><div className="eyebrow">{regions[selected].state}</div><h2>{regions[selected].name}</h2><p>{regions[selected].desc}</p><div className="region-level"><Shield size={15}/>{regions[selected].level}</div><div className="sheet-divider"/><div className="region-facts"><div><span>DISCOVERY</span><b>{selected===3?"Unknown":"Recorded"}</b></div><div><span>TRAVEL TIME</span><b>{selected===0?"Nearby":selected===1?"1h 20m":selected===2?"3h 45m":"Unknown"}</b></div></div><button className="primary-btn full-btn" onClick={()=>notify(selected===3?"This region has not been discovered yet.":"Travel feature coming soon.")}>{selected===3?"UNDISCOVERED":"PLAN JOURNEY"} <ArrowUpRight size={15}/></button></section></div>
  </>;
}

export default App;
