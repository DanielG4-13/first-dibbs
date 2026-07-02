// ── First Dibbs — Shared Utilities ──────────────────────

function toast(msg, type='info'){
  const el=document.createElement('div');
  el.className='toast t-'+type; el.textContent=msg;
  document.getElementById('toasts').appendChild(el);
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('show')));
  setTimeout(()=>{el.classList.remove('show');setTimeout(()=>el.remove(),250)},3200);
}
function ago(iso){
  const ms=Date.now()-new Date(iso).getTime(),m=Math.floor(ms/60000),h=Math.floor(m/60);
  return m<1?'just now':m<60?m+'m ago':h<24?h+'h ago':Math.floor(h/24)+'d ago';
}
function indIcon(ind,sz){const n=IND_ICONS[ind]||IND_ICONS.default;return sz?`<i data-lucide="${n}" class="ind-ico" style="width:${sz}px;height:${sz}px;opacity:1"></i>`:`<i data-lucide="${n}" class="ind-ico"></i>`;}
function companyNeeds(ind){ return INDUSTRY_NEEDS[ind]||INDUSTRY_NEEDS.default; }

// Lead grade: A/B/C based on how well company industry matches provider industries
function leadGrade(ind){
  if(PROVIDER_INDUSTRIES.includes(ind)) return {g:'A',c:'b-grn'};
  if(['Manufacturing','Professional Services','Financial Advisory'].includes(ind)) return {g:'B',c:'b-blu'};
  return {g:'C',c:'b-gray'};
}

function mapInRadius(lat,lng){
  const C=[41.8828,-87.6233];
  return Math.sqrt(Math.pow((lat-C[0])*69,2)+Math.pow((lng-C[1])*52,2))<=10;
}

// ── TICKER BUILDER ────────────────────────────────────────
function buildTicker(elId){
  const el=document.getElementById(elId); if(!el) return;
  const events=[
    {dot:'o',txt:'New registration: Lakeview Coffee LLC · Chicago · Food & Beverage'},
    {dot:'o',txt:'New registration: North Center Consulting Inc · Chicago · Professional Services'},
    {dot:'b',txt:'Lakefront Structural LLC accepted an introduction from TechForward IT'},
    {dot:'o',txt:'New registration: Pilsen Auto Works · Chicago · Automotive'},
    {dot:'b',txt:'Rivera Legal Group claimed: Meridian Consulting Group'},
    {dot:'o',txt:'New registration: Hyde Park Health & Wellness · Chicago · Healthcare'},
    {dot:'b',txt:'Premier CPA Partners sent an intro to Roscoe Village Roasters LLC'},
    {dot:'o',txt:'New registration: Logan Square Imports LLC · Chicago · Retail'},
    {dot:'o',txt:'New registration: West Loop Events Co. · Chicago · Entertainment'},
    {dot:'b',txt:'8 providers are now interested in Lakefront Structural LLC'},
  ];
  // Duplicate for seamless loop
  const all=[...events,...events];
  el.innerHTML=all.map(e=>`<span class="ticker-item"><span class="t-dot ${e.dot}"></span>${e.txt}</span>`).join('');
}

// ── DARK MODE ─────────────────────────────────────────────
function toggleDark(){
  const on=document.documentElement.hasAttribute('data-dark');
  if(on){
    document.documentElement.removeAttribute('data-dark');
    document.querySelectorAll('.dark-toggle').forEach(b=>b.innerHTML='<i data-lucide="moon"></i>');
  } else {
    document.documentElement.setAttribute('data-dark','');
    document.querySelectorAll('.dark-toggle').forEach(b=>b.innerHTML='<i data-lucide="sun"></i>');
  }
  lucide.createIcons();
}

// ── AUTO-ACTIVITY SIMULATION ─────────────────────────────
function startAutoToasts(){
  const events=[
    ()=>toast('New registration: Bridgeview Tech Partners · Chicago','info'),
    ()=>toast('Roscoe Village Roasters opened your intro!','ok'),
    ()=>toast('New registration: Uptown Pilates Studio LLC','info'),
    ()=>toast('New connection: Rivera Legal connected with Oak Park Wellness','ok'),
    ()=>toast('New registration: South Loop Logistics Inc · Chicago','info'),
    ()=>toast('North Shore Realty Partners replied to your message','ok'),
    ()=>toast('New registration: Wicker Park Photo Co. LLC · Chicago','info'),
    ()=>toast('Tip: Companies in Legal Services respond 2× faster to same-day intros','warn'),
  ];
  let i=0;
  function fire(){
    if(document.getElementById('providerPortal')?.classList.contains('active')||
       document.getElementById('customerPortal')?.classList.contains('active')){
      events[i%events.length](); i++;
    }
    setTimeout(fire, 9000+Math.random()*6000);
  }
  setTimeout(fire, 12000);
}

// ── Portal entry ────────────────────────────────────────
function enterPortal(role){
  const sel=document.getElementById('roleSelector');
  sel.classList.add('out');
  setTimeout(()=>{sel.style.display='none';},360);
  const pp=document.getElementById('providerPortal');
  const cp=document.getElementById('customerPortal');
  pp.classList.remove('active'); cp.classList.remove('active');
  if(role==='provider'){
    pp.classList.add('active');
    if(!pp.dataset.built){buildProviderPortal();pp.dataset.built=1;}
    initProvider();
  } else {
    cp.classList.add('active');
    if(!cp.dataset.built){buildCustomerPortal();cp.dataset.built=1;}
    initCustomer();
  }
}
function switchPortal(role){
  const pp=document.getElementById('providerPortal');
  const cp=document.getElementById('customerPortal');
  pp.classList.remove('active'); cp.classList.remove('active');
  if(role==='provider'){
    pp.classList.add('active');
    if(!pp.dataset.built){buildProviderPortal();pp.dataset.built=1;}
    initProvider();
  } else {
    cp.classList.add('active');
    if(!cp.dataset.built){buildCustomerPortal();cp.dataset.built=1;}
    initCustomer();
  }
}

startAutoToasts();
