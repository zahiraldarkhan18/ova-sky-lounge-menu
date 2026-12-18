import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, ChevronDown, ArrowUpRight, Coffee, Utensils, Leaf, Menu as MenuIcon, X } from 'lucide-react';
import './styles.css';

const groups = [
  { id:'nusantara', name:'Nusantara', type:'food', items:[['Nasi Goreng Jawa',25],['Nasi Goreng Hongkong',25],['Mie Goreng',25]] },
  { id:'western', name:'Western', type:'food', items:[['Beef Steak',115],['Chicken Steak',50],['Bolognese Pasta',30],['Neapolitan Pasta',27]] },
  { id:'chicken-rice', name:'Chicken Rice', type:'food', items:[['Korean Chicken Spicy',28],['Honey Chicken Lime',28]] },
  { id:'snack', name:'Snack', type:'food', items:[['Tahu Cabai Garam',22],['Ova Platter',35],['Mendoan',22],['Tahu Bakso',23],['French Fries',20],['Chicken Strips',23],['Chicken Wings',23]] },
  { id:'kopi-susu', name:'Kopi Susu', type:'coffee', items:[['Kopi Susu Ova',23],['Kopi Susu Sky',23],['Kopi Susu Pandan',28],['Kopi Susu Butterscotch',28]] },
  { id:'americano', name:'Americano Series', type:'coffee', items:[['Blueberry Americano',25],['Osmanthus Americano',25],['Peach Americano',25]] },
  { id:'filter', name:'Filter Coffee', type:'coffee', items:[['Tier 1',25],['Tier 2',30],['Tier 3',35]] },
  { id:'matcha', name:'Matcha', type:'coffee', items:[['Matcha Strawberry Cloud',25],['Matcha Latte',23],['Matcha Oat Latte',25],['Matcha Ube',27]] },
  { id:'chocolate', name:'Chocolate Series', type:'coffee', items:[['Choco Latte',23],['Choco Oat Latte',25],['Choco Mint',27]] },
  { id:'tea', name:'Tea Series', type:'coffee', items:[['Lemon Tea',22],['Lychee Tea',22],['Peach Tea',22]] },
];
const espresso = [
  { name:'WHITE', subtitle:'Cappuccino / Latte', options:[['Cappuccino','Latte']], prices:{'Classic':[25,25],'Fruity':[28,28],'Co-Ferment':[30,30]} },
  { name:'BLACK', subtitle:'Espresso / Americano', options:[['Espresso','Americano']], prices:{'Classic':[20,23],'Fruity':[23,25],'Co-Ferment':[25,28]} },
  { name:'OAT WHITE', subtitle:'Cappuccino / Latte', options:[['Cappuccino','Latte']], prices:{'Classic':[28,28],'Fruity':[30,30],'Co-Ferment':[32,32]} },
];
const categories = [{id:'all',label:'All Menu'},{id:'food',label:'Food'},{id:'coffee',label:'Coffee & Drinks'},{id:'espresso',label:'Espresso Based'}];
const formatPrice = (value) => `Rp${new Intl.NumberFormat('id-ID').format(value * 1000)}`;
function App(){
  const [active,setActive]=useState('all'); const [query,setQuery]=useState(''); const [mobileOpen,setMobileOpen]=useState(false); const [roast,setRoast]=useState('Classic');
  const visibleGroups=useMemo(()=>groups.map(g=>({...g,items:g.items.filter(i=>i[0].toLowerCase().includes(query.toLowerCase()))})).filter(g=>(active==='all'||active===g.type)&&g.items.length),[active,query]);
  const showEspresso=(active==='all'||active==='espresso')&&(!query||'espresso based cappuccino latte espresso americano white black oat white classic fruity co-ferment'.includes(query.toLowerCase()));
  const total=groups.reduce((n,g)=>n+g.items.length,0);
  return <div className="app">
    <header className="topbar"><a className="brand" href="#top" aria-label="Ova Sky Lounge home"><span>OVA</span><small>SKY LOUNGE</small></a><div className="top-right"><span className="eyebrow">DIGITAL MENU</span><button className="menu-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<MenuIcon/>}</button></div></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><p className="kicker">FOOD · COFFEE · GOOD TIMES</p><h1>A taste above<br/><em>the ordinary.</em></h1><p className="intro">Explore the menu and find your next favourite.</p><a className="scroll-link" href="#menu">EXPLORE MENU <ArrowUpRight size={15}/></a></div><div className="hero-art"><div className="sun"></div><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="art-label">OVA<br/>SKY LOUNGE</div></div></section>
      <section className="menu-section" id="menu"><div className="section-heading"><div><p className="kicker">MADE FOR YOUR MOMENT</p><h2>Our Menu<span>.</span></h2></div><span className="count">{total + 10} ITEMS & SELECTIONS</span></div>
        <div className={'controls '+(mobileOpen?'open':'')}><div className="tabs">{categories.map(c=><button key={c.id} className={active===c.id?'active':''} onClick={()=>{setActive(c.id);setMobileOpen(false)}}>{c.label}</button>)}</div><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search menu..."/><kbd>⌕</kbd></label></div>
        {visibleGroups.length===0&&!showEspresso?<div className="empty">No menu items match your search.</div>:null}
        <div className="menu-grid">{visibleGroups.map((g,idx)=><article className="category" key={g.id}><div className="category-title"><span className="category-index">{String(idx+1).padStart(2,'0')}</span><h3>{g.name}</h3><span className="line"/></div><div className="items">{g.items.map(([name,price])=><div className="item" key={name}><span>{name}</span><b>{formatPrice(price)}</b></div>)}</div></article>)}</div>
        {showEspresso&&<section className="espresso"><div className="espresso-head"><div><p className="kicker">BREWED YOUR WAY</p><h3>Espresso Based</h3></div><div className="roast-select"><label htmlFor="roast">Bean profile</label><div><select id="roast" value={roast} onChange={e=>setRoast(e.target.value)}>{['Classic','Fruity','Co-Ferment'].map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={15}/></div></div></div><div className="espresso-rows">{espresso.map(row=><div className="espresso-row" key={row.name}><div className="espresso-type"><b>{row.name}</b><small>{row.subtitle}</small></div><div className="espresso-prices"><span className="profile-label">{roast}</span><div className="choice-prices">{row.subtitle.split(' / ').map((name,i)=><div key={name}><small>{name}</small><b>{formatPrice(row.prices[roast][i])}</b></div>)}</div></div></div>)}</div><p className="espresso-note">Choose your drink and preferred bean profile.</p></section>}
      </section>
      <section className="closing"><span className="closing-mark">OVA</span><p>GOOD FOOD. GOOD COFFEE. GREAT VIEWS.</p><h2>See you <em>upstairs.</em></h2><span className="closing-rule"></span><small>OVA SKY LOUNGE · DIGITAL MENU</small></section>
    </main><footer><span>© OVA SKY LOUNGE</span><span>MADE FOR THE MOMENT</span></footer>
  </div>
}

createRoot(document.getElementById('root')).render(<App/>);
