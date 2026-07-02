// ── First Dibbs — Customer Portal ───────────────────────

// ── CUSTOMER STATE & LOGIC ──────────────────────────────
let cCurrentView='c-home';
let cInboxFilter_active='all';
let cBrowseFilter_active='all';
const cAcceptedIds=new Set([1,3]);
const cDeclinedIds=new Set([6]);

// ── BUILD CUSTOMER PORTAL ───────────────────────────────
function buildCustomerPortal(){
  document.getElementById('customerPortal').innerHTML=`
  <!-- TOPBAR -->
  <div class="topbar">
    <div class="tb-logo">
      <img src="first-dibbs-logo.png" class="tb-logo-img" alt="First Dibbs">
      <div class="tb-brand-text">
        <div class="tb-name">First Dibbs</div>
        <div class="tb-mode">New Business</div>
      </div>
    </div>
    <div class="tb-search">
      <div class="tb-search-box">
        <i data-lucide="search"></i>
        <input placeholder="Search providers by name or category…" id="c-search">
      </div>
    </div>
    <div class="tb-right">
      <span class="pill pill-blu">✓ Verified Business</span>
      <div class="notif-bell" onclick="cNav('c-inbox')"><i data-lucide="bell"></i><span class="badge-dot"></span></div>
      <div class="user-chip" onclick="cNav('c-profile')">
        <div class="avatar c">LS</div>
        <div><div class="uc-name">Lakefront Structural</div><div class="uc-sub">Free · Just Started</div></div>
      </div>
      <div class="dark-toggle" onclick="toggleDark()" title="Toggle dark mode"><i data-lucide="moon"></i></div>
      <span class="switch-link to-p" onclick="switchPortal('provider')">Switch → Provider</span>
    </div>
  </div>
  <!-- LIVE TICKER -->
  <div class="live-ticker"><div class="ticker-inner" id="c-ticker"></div></div>

  <!-- WORKSPACE -->
  <div class="workspace">
    <!-- SIDENAV -->
    <nav class="sidenav">
      <div class="sn-btn c-nav on" id="sb-c-home" onclick="cNav('c-home')"><i data-lucide="home"></i><div class="sn-lbl">Home</div></div>
      <div class="sn-btn c-nav" id="sb-c-inbox" onclick="cNav('c-inbox')"><i data-lucide="inbox"></i><div class="sn-lbl">Inbox</div><span class="sn-badge">5</span></div>
      <div class="sn-btn c-nav" id="sb-c-messages" onclick="cNav('c-messages')"><i data-lucide="message-square"></i><div class="sn-lbl">Messages</div><span class="sn-dot b"></span></div>
      <div class="sn-btn c-nav" id="sb-c-browse" onclick="cNav('c-browse')"><i data-lucide="search"></i><div class="sn-lbl">Browse</div></div>
      <div class="sn-btn c-nav" id="sb-c-accepted" onclick="cNav('c-accepted')"><i data-lucide="users"></i><div class="sn-lbl">Connected</div></div>
      <div class="sn-btn c-nav" id="sb-c-checklist" onclick="cNav('c-checklist')"><i data-lucide="check-square"></i><div class="sn-lbl">Checklist</div></div>
      <div class="sn-sep"></div>
      <div class="sn-btn c-nav" id="sb-c-profile" onclick="cNav('c-profile')"><i data-lucide="settings"></i><div class="sn-lbl">Profile</div></div>
    </nav>

    <!-- VIEWS -->
    <div style="flex:1;overflow:hidden;display:flex;flex-direction:column">

      <!-- HOME / DASHBOARD ─── -->
      <div class="fview on" id="c-home">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Welcome, Lakefront Structural LLC</div>
            <div class="fv-sub">You registered 3 days ago · <strong>8</strong> service providers want to work with you · <strong>5</strong> haven't been reviewed yet</div>
          </div>
          <button class="btn btn-blu" onclick="cNav('c-inbox')"><i data-lucide="inbox" style="width:14px;height:14px;stroke-width:2.5;vertical-align:-2px"></i> Review Incoming Offers</button>
        </div>
        <div class="fv-body">
          <!-- Hero welcome banner -->
          <div style="background:linear-gradient(135deg,#1E3A8A 0%,#2563EB 100%);border-radius:var(--r);padding:24px 28px;color:#fff;display:flex;align-items:center;justify-content:space-between">
            <div>
              <div style="font-family:var(--fm);font-size:10px;letter-spacing:.1em;opacity:.6;text-transform:uppercase;margin-bottom:8px">You're in the network</div>
              <div style="font-size:22px;font-weight:700;margin-bottom:6px">Service providers are reaching out to you</div>
              <div style="font-size:13px;opacity:.75;max-width:420px;line-height:1.7">Because you recently registered Lakefront Structural LLC in Chicago, verified members of First Dibbs have sent you introductions. Review them below — no spam, all vetted professionals.</div>
            </div>
            <div style="text-align:center;flex-shrink:0;padding-left:24px">
              <div style="font-size:52px;font-weight:800;line-height:1;letter-spacing:-.04em">8</div>
              <div style="font-family:var(--fm);font-size:11px;opacity:.6;text-transform:uppercase;letter-spacing:.08em;margin-top:4px">Providers<br>Interested</div>
            </div>
          </div>

          <!-- KPIs -->
          <div class="kpi-grid">
            <div class="kpi-card" style="--kc:var(--blu);--kc-bg:var(--blu-d)">
              <div class="kpi-ico"><i data-lucide="inbox"></i></div>
              <div class="kpi-lbl">New Intros</div>
              <div class="kpi-val">5</div>
              <div class="kpi-sub">Unreviewed messages</div>
            </div>
            <div class="kpi-card" style="--kc:var(--grn);--kc-bg:var(--grn-bg)">
              <div class="kpi-ico"><i data-lucide="user-check"></i></div>
              <div class="kpi-lbl">Accepted</div>
              <div class="kpi-val">2</div>
              <div class="kpi-sub">Providers connected</div>
            </div>
            <div class="kpi-card" style="--kc:var(--pur);--kc-bg:var(--pur-d)">
              <div class="kpi-ico"><i data-lucide="eye"></i></div>
              <div class="kpi-lbl">Total Interested</div>
              <div class="kpi-val">8</div>
              <div class="kpi-sub">Across 4 categories</div>
            </div>
            <div class="kpi-card" style="--kc:var(--amb);--kc-bg:var(--amb-d)">
              <div class="kpi-ico"><i data-lucide="star"></i></div>
              <div class="kpi-lbl">Your Rating</div>
              <div class="kpi-val">Free</div>
              <div class="kpi-sub">Always free for businesses</div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 300px;gap:16px">
            <!-- Newest arrivals preview -->
            <div class="card">
              <div class="card-title">New Introductions
                <button class="btn btn-sm btn-ghost" onclick="cNav('c-inbox')">See all →</button>
              </div>
              <div id="c-inbox-preview" style="display:flex;flex-direction:column;gap:10px"></div>
            </div>
            <!-- Categories breakdown -->
            <div style="display:flex;flex-direction:column;gap:14px">
              <div class="card">
                <div class="card-title">Providers by Category</div>
                <div id="c-category-breakdown" style="display:flex;flex-direction:column;gap:8px"></div>
              </div>
              <div class="card">
                <div class="card-title">Your Business Info</div>
                <div class="info-row"><span class="info-key">Entity</span><span class="info-val">LLC</span></div>
                <div class="info-row"><span class="info-key">Industry</span><span class="info-val">Construction</span></div>
                <div class="info-row"><span class="info-key">City</span><span class="info-val">Chicago, IL</span></div>
                <div class="info-row"><span class="info-key">Registered</span><span class="info-val">Jun 5, 2025</span></div>
                <button class="btn btn-sm btn-ghost" style="margin-top:12px;width:100%" onclick="cNav('c-profile')">Edit Profile →</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- INBOX ─── -->
      <div class="fview" id="c-inbox">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Provider Introductions</div>
            <div class="fv-sub">Service providers who have reached out to you — review, accept, or decline each one</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="badge b-blu">5 unread</span>
          </div>
        </div>
        <div class="fv-body">
          <div class="filter-row">
            <button class="fr-btn on bl" id="cf-all" onclick="cInboxFilter('all',this)">All (8)</button>
            <button class="fr-btn" id="cf-new" onclick="cInboxFilter('new',this)">New (5)</button>
            <button class="fr-btn" id="cf-accepted" onclick="cInboxFilter('accepted',this)">Accepted (2)</button>
            <button class="fr-btn" id="cf-declined" onclick="cInboxFilter('declined',this)">Declined (1)</button>
          </div>
          <div id="c-inbox-list" style="display:flex;flex-direction:column;gap:10px"></div>
        </div>
      </div>

      <!-- BROWSE PROVIDERS ─── -->
      <div class="fview" id="c-browse">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Browse All Providers</div>
            <div class="fv-sub">Explore vetted service providers in Chicago — filter by category or location</div>
          </div>
        </div>
        <div class="fv-body">
          <div class="filter-row">
            <input class="fr-input" placeholder="Search by name, specialty…" id="c-browse-search" oninput="renderBrowse(this.value)">
            <button class="fr-btn on bl" id="bf-all" onclick="cBrowseFilter('all',this)">All Categories</button>
            <button class="fr-btn" id="bf-legal" onclick="cBrowseFilter('Legal Services',this)">Legal</button>
            <button class="fr-btn" id="bf-acct" onclick="cBrowseFilter('Accounting/CPA',this)">Accounting</button>
            <button class="fr-btn" id="bf-it" onclick="cBrowseFilter('IT Services',this)">IT</button>
            <button class="fr-btn" id="bf-ins" onclick="cBrowseFilter('Insurance',this)">Insurance</button>
          </div>
          <div id="c-browse-grid" class="provider-grid"></div>
        </div>
      </div>

      <!-- CONNECTED / ACCEPTED ─── -->
      <div class="fview" id="c-accepted">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">My Connected Providers</div>
            <div class="fv-sub">You've accepted introductions from these providers — reach out any time</div>
          </div>
        </div>
        <div class="fv-body">
          <div id="c-connected-list" style="display:flex;flex-direction:column;gap:10px"></div>
        </div>
      </div>

      <!-- PROFILE ─── -->
      <div class="fview" id="c-profile">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Business Profile</div>
            <div class="fv-sub">This is what service providers see when they reach out to you</div>
          </div>
          <button class="btn btn-blu" onclick="toast('Profile updated!','ok')">Save Changes</button>
        </div>
        <div class="fv-body">
          <div class="profile-grid">
            <div class="card">
              <div class="card-title">Your Business Details</div>
              <div class="form-group"><label class="form-label">Business Name</label><input class="form-input" value="Lakefront Structural LLC"></div>
              <div class="form-group"><label class="form-label">Owner / Contact</label><input class="form-input" value="Jamie Torres"></div>
              <div class="form-group"><label class="form-label">Industry</label>
                <select class="form-input"><option selected>Construction</option><option>Retail</option><option>Food &amp; Beverage</option><option>Healthcare</option><option>Technology</option><option>Professional Services</option><option>Manufacturing</option></select>
              </div>
              <div class="form-group"><label class="form-label">Email</label><input class="form-input" value="jtorres@lakefrontstructural.com"></div>
              <div class="form-group"><label class="form-label">Phone</label><input class="form-input" value="(312) 555-0198"></div>
              <div class="form-group"><label class="form-label">Address</label><input class="form-input" value="2244 N. Clybourn Ave, Chicago, IL 60614"></div>
              <div class="form-group"><label class="form-label">About Your Business (optional — shared with providers)</label>
                <textarea class="form-textarea">Lakefront Structural provides commercial and residential structural engineering services in the greater Chicago area. We specialize in renovations, assessments, and new construction projects.</textarea>
              </div>
            </div>
            <!-- Right col -->
            <div style="display:flex;flex-direction:column;gap:16px">
              <div class="card">
                <div class="card-title">How It Works for You</div>
                <div class="card-hint">New businesses get inbound introductions from pre-vetted local providers — no cold calls, no spam, free forever.</div>
                <div style="display:flex;flex-direction:column;gap:12px;margin-top:8px">
                  <div style="display:flex;gap:12px;align-items:flex-start">
                    <div style="width:30px;height:30px;border-radius:8px;background:var(--ora-d);border:1px solid rgba(249,115,22,.2);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i data-lucide="file-check" style="width:14px;height:14px;stroke:var(--ora)"></i></div>
                    <div><div style="font-size:12px;font-weight:700;color:var(--t1)">You file with IL Secretary of State</div><div style="font-size:11px;color:var(--t3);margin-top:2px;line-height:1.5">First Dibbs detects your new registration within 24 hours</div></div>
                  </div>
                  <div style="display:flex;gap:12px;align-items:flex-start">
                    <div style="width:30px;height:30px;border-radius:8px;background:var(--blu-d);border:1px solid rgba(37,99,235,.2);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i data-lucide="users" style="width:14px;height:14px;stroke:var(--blu)"></i></div>
                    <div><div style="font-size:12px;font-weight:700;color:var(--t1)">Relevant providers are matched to you</div><div style="font-size:11px;color:var(--t3);margin-top:2px;line-height:1.5">Only providers whose specialty aligns with your industry see your profile</div></div>
                  </div>
                  <div style="display:flex;gap:12px;align-items:flex-start">
                    <div style="width:30px;height:30px;border-radius:8px;background:var(--grn-bg);border:1px solid rgba(22,163,74,.2);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i data-lucide="check-circle" style="width:14px;height:14px;stroke:var(--grn)"></i></div>
                    <div><div style="font-size:12px;font-weight:700;color:var(--t1)">You choose who to talk to</div><div style="font-size:11px;color:var(--t3);margin-top:2px;line-height:1.5">Accept intros on your terms — no obligation, always free for new businesses</div></div>
                  </div>
                </div>
              </div>
              <div class="card">
                <div class="card-title">Services You Need</div>
                <div class="card-hint">Select categories you're currently looking for — we'll weight matching providers higher in your inbox.</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px" id="c-need-tags"></div>
              </div>
              <div class="card">
                <div class="card-title">Notification Settings</div>
                <div id="c-notif-prefs" style="display:flex;flex-direction:column;gap:10px"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- MESSAGES ─── -->
      <div class="fview" id="c-messages" style="padding:0">
        <div class="msg-layout" style="flex:1;height:100%">
          <div class="msg-sidebar">
            <div style="padding:12px 16px;border-bottom:1px solid var(--bdr);font-size:12px;font-weight:700;color:var(--t2)">Conversations</div>
            <div id="c-msg-contacts"></div>
          </div>
          <div class="msg-thread" id="c-msg-thread">
            <div style="flex:1;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;color:var(--t3)">
              <i data-lucide="message-circle" style="width:40px;height:40px;stroke:var(--t4);stroke-width:1"></i>
              <div style="font-size:13px">Select a conversation</div>
            </div>
          </div>
        </div>
      </div>

      <!-- CHECKLIST ─── -->
      <div class="fview" id="c-checklist">
        <div class="fv-topbar">
          <div><div class="fv-title">New Business Checklist</div>
          <div class="fv-sub">Everything you need to get your new company set up right — step by step</div></div>
          <span id="c-check-progress-lbl" class="badge b-blu">0 / 12 done</span>
        </div>
        <div class="fv-body">
          <div class="check-progress"><div class="check-progress-fill" id="c-check-bar" style="width:0%"></div></div>
          <div style="display:grid;grid-template-columns:3fr 2fr;gap:16px;align-items:start">
            <div class="card" id="c-checklist-biz">
              <div class="card-title">Business Formation</div>
            </div>
            <div class="card" id="c-checklist-fd">
              <div class="card-title" style="display:flex;align-items:center;gap:8px"><span>First Dibbs</span><span class="badge b-blu">Platform</span></div>
            </div>
          </div>
        </div>
      </div>

    </div><!-- end views wrapper -->
  </div><!-- end workspace -->
  `;
}

function cNav(id){
  if(cCurrentView===id) return;
  const prev=document.getElementById(cCurrentView);
  if(prev){
    prev.style.transition='opacity .14s ease,transform .14s ease';
    prev.style.opacity='0';
    prev.style.transform='translateX(-14px)';
    prev.style.pointerEvents='none';
  }
  document.querySelectorAll('#customerPortal .sn-btn').forEach(b=>b.classList.remove('on'));
  const s=document.getElementById('sb-'+id); if(s) s.classList.add('on');
  cCurrentView=id;
  setTimeout(()=>{
    document.querySelectorAll('#customerPortal .fview').forEach(v=>{
      v.classList.remove('on');v.style.cssText='';
    });
    const next=document.getElementById(id); if(next) next.classList.add('on');
    if(id==='c-messages') initMessages();
    if(id==='c-checklist') renderChecklist();
  },150);
}

function initCustomer(){
  renderCustomerDash();
  renderInbox();
  renderBrowse('');
  renderConnected();
  renderCustomerProfile();
  buildTicker('c-ticker');
  lucide.createIcons();
  cNav('c-home');
}

function renderCustomerDash(){
  // inbox preview (top 4 unread)
  const el=document.getElementById('c-inbox-preview'); if(!el) return;
  const newOnes=FAKE_PROVIDERS.filter(p=>!cAcceptedIds.has(p.id)&&!cDeclinedIds.has(p.id)).slice(0,3);
  el.innerHTML='';
  newOnes.forEach(p=>{
    el.innerHTML+=`
    <div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--bdr)">
      <div style="width:36px;height:36px;border-radius:50%;background:${COLORS[p.id%COLORS.length]}22;display:flex;align-items:center;justify-content:center;flex-shrink:0">${indIcon(p.cat,16)}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;font-weight:600;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name}</div>
        <div style="font-size:11px;color:var(--t3)">${p.cat}</div>
      </div>
      <div style="display:flex;gap:6px;flex-shrink:0">
        <button class="btn btn-xs btn-grn" onclick="acceptProvider(${p.id})">Accept</button>
        <button class="btn btn-xs" onclick="declineProvider(${p.id})">Pass</button>
      </div>
    </div>`;
  });
  if(!newOnes.length) el.innerHTML='<div style="padding:14px;text-align:center;color:var(--t3);font-size:12px">All caught up!</div>';

  // category breakdown
  const cb=document.getElementById('c-category-breakdown'); if(!cb) return;
  const cats={};
  FAKE_PROVIDERS.forEach(p=>{ cats[p.cat]=(cats[p.cat]||0)+1; });
  cb.innerHTML='';
  Object.entries(cats).forEach(([cat,cnt])=>{
    cb.innerHTML+=`
    <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px">
      <span style="color:var(--t2)">${indIcon(cat)} ${cat}</span>
      <span style="font-family:var(--fm);font-weight:600;font-size:11px">${cnt}</span>
    </div>`;
  });
  lucide.createIcons();
}

function cInboxFilter(f, btn){
  cInboxFilter_active=f;
  document.querySelectorAll('#c-inbox .fr-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  renderInbox();
}

function renderInbox(){
  const el=document.getElementById('c-inbox-list'); if(!el) return;
  let providers=FAKE_PROVIDERS;
  const f=cInboxFilter_active;
  if(f==='new') providers=providers.filter(p=>!cAcceptedIds.has(p.id)&&!cDeclinedIds.has(p.id));
  else if(f==='accepted') providers=providers.filter(p=>cAcceptedIds.has(p.id));
  else if(f==='declined') providers=providers.filter(p=>cDeclinedIds.has(p.id));
  el.innerHTML='';
  providers.forEach(p=>{
    const accepted=cAcceptedIds.has(p.id);
    const declined=cDeclinedIds.has(p.id);
    el.innerHTML+=`
    <div class="inbox-card ${accepted?'accepted':''} ${declined?'declined':'unread'}" id="ic-${p.id}">
      <div style="display:flex;align-items:flex-start;gap:16px">
        <div style="width:52px;height:52px;border-radius:50%;background:${COLORS[p.id%COLORS.length]};display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0">${indIcon(p.cat,22)}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px">
            <span style="font-size:15px;font-weight:700;color:var(--t1)">${p.name}</span>
            ${p.badge?`<span class="badge b-grn">${p.badge}</span>`:''}
            <span class="badge ${accepted?'b-grn':declined?'b-gray':'b-blu'}">${accepted?'Connected':declined?'Passed':'New'}</span>
          </div>
          <div style="font-size:12px;color:var(--t3);margin-bottom:8px">
            ${p.cat} · ${p.city} · ★ ${p.rating} (${p.reviews} reviews) · ${p.years} yrs in business
          </div>
          <div style="font-size:13px;color:var(--t2);line-height:1.65;background:var(--card2);border:1px solid var(--bdr);border-radius:var(--rs);padding:12px 14px;font-style:italic;margin-bottom:12px">"${p.intro}"</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            ${!accepted&&!declined?`
            <button class="btn btn-sm btn-grn" onclick="acceptProvider(${p.id})">✓ Accept Introduction</button>
            <button class="btn btn-sm btn-ghost" onclick="declineProvider(${p.id})">Decline</button>`
            :accepted?`<a href="tel:${p.phone}" class="btn btn-sm btn-blu"><i data-lucide="phone" style="width:12px;height:12px;stroke-width:2.5;vertical-align:-1px"></i> ${p.phone}</a><span style="font-size:12px;color:var(--t3)">Connected ${p.website?`· ${p.website}`:''}</span>`
            :''}
          </div>
        </div>
      </div>
    </div>`;
  });
  if(!providers.length) el.innerHTML='<div style="text-align:center;padding:48px;color:var(--t3);font-size:13px">Nothing in this filter yet.</div>';
  lucide.createIcons();
}

function acceptProvider(id){
  cAcceptedIds.add(id);
  cDeclinedIds.delete(id);
  const p=FAKE_PROVIDERS.find(x=>x.id===id);
  toast('Connected with '+p.name+'! Their contact info is now unlocked.','ok');
  renderInbox(); renderCustomerDash(); renderConnected();
}

function declineProvider(id){
  cDeclinedIds.add(id);
  cAcceptedIds.delete(id);
  const p=FAKE_PROVIDERS.find(x=>x.id===id);
  toast('Passed on '+p.name,'warn');
  renderInbox(); renderCustomerDash();
}

// connectProvider and passProvider are aliases matching onclick attribute names in the instructions
function connectProvider(id){ acceptProvider(id); cNav('c-inbox'); }
function passProvider(id){ declineProvider(id); }

let cBrowseFilterVal='all';
function cBrowseFilter(f, btn){
  cBrowseFilterVal=f;
  document.querySelectorAll('#c-browse .fr-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  renderBrowse(document.getElementById('c-browse-search')?.value||'');
}

function renderBrowse(q){
  const el=document.getElementById('c-browse-grid'); if(!el) return;
  let ps=FAKE_PROVIDERS;
  if(cBrowseFilterVal&&cBrowseFilterVal!=='all') ps=ps.filter(p=>p.cat===cBrowseFilterVal);
  if(q) ps=ps.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())||p.cat.toLowerCase().includes(q.toLowerCase()));
  el.innerHTML='';
  ps.forEach(p=>{
    const acc=cAcceptedIds.has(p.id);
    el.innerHTML+=`
    <div class="provider-card">
      <div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:12px">
        <div style="width:44px;height:44px;border-radius:50%;background:${COLORS[p.id%COLORS.length]};display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0">${indIcon(p.cat,20)}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:14px;font-weight:700;color:var(--t1)">${p.name}</div>
          <div style="font-size:11px;color:var(--t3);margin-top:1px">${p.owner} · ${p.city}</div>
        </div>
        ${p.badge?`<span class="badge b-grn">${p.badge}</span>`:''}
      </div>
      <div style="font-size:12px;color:var(--t2);margin-bottom:8px">
        ${indIcon(p.cat)} ${p.cat} &nbsp;·&nbsp; ${p.years} yrs in business
      </div>
      <div class="rating-stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</div>
      <div style="font-size:11px;color:var(--t3);margin-bottom:12px">${p.rating} · ${p.reviews} reviews</div>
      <div style="display:flex;gap:8px;align-items:center">
        ${acc?`<button class="btn btn-sm btn-grn" disabled>✓ Connected</button>`:
        `<button class="btn btn-sm btn-blu" onclick="acceptProvider(${p.id});cNav('c-inbox')">Connect →</button>`}
        <button class="btn btn-sm" style="padding:6px 10px" title="${cSaved.has(p.id)?'Saved':'Save'}" onclick="toggleSave(${p.id})"><i data-lucide="${cSaved.has(p.id)?'bookmark-check':'bookmark'}" style="width:15px;height:15px;stroke-width:2;vertical-align:-2px${cSaved.has(p.id)?';stroke:var(--blu)':''}"></i></button>
      </div>
    </div>`;
  });
  if(!ps.length) el.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:48px;color:var(--t3);font-size:13px">No providers match your search.</div>';
  lucide.createIcons();
}

function renderConnected(){
  const el=document.getElementById('c-connected-list'); if(!el) return;
  const ps=FAKE_PROVIDERS.filter(p=>cAcceptedIds.has(p.id));
  el.innerHTML='';
  if(!ps.length){
    el.innerHTML='<div style="text-align:center;padding:64px;color:var(--t3);font-size:13px">No connections yet. Review your inbox to accept introductions.</div>';
    return;
  }
  ps.forEach(p=>{
    el.innerHTML+=`
    <div class="inbox-card accepted" style="cursor:default">
      <div style="display:flex;align-items:flex-start;gap:16px">
        <div style="width:52px;height:52px;border-radius:50%;background:${COLORS[p.id%COLORS.length]};display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0">${indIcon(p.cat,22)}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            <span style="font-size:15px;font-weight:700;color:var(--t1)">${p.name}</span>
            <span class="badge b-grn">Connected</span>
            ${p.badge?`<span class="badge b-pur">${p.badge}</span>`:''}
          </div>
          <div style="font-size:12px;color:var(--t3);margin-bottom:10px">${p.owner} · ${p.cat} · ${p.city} · ★ ${p.rating} (${p.reviews} reviews)</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a href="tel:${p.phone}" class="btn btn-sm btn-blu"><i data-lucide="phone" style="width:12px;height:12px;stroke-width:2.5;vertical-align:-1px"></i> ${p.phone}</a>
            <a href="https://${p.website}" target="_blank" class="btn btn-sm"><i data-lucide="globe" style="width:12px;height:12px;stroke-width:2;vertical-align:-1px"></i> ${p.website}</a>
            <button class="btn btn-sm btn-ghost" onclick="declineProvider(${p.id})">Disconnect</button>
          </div>
        </div>
      </div>
    </div>`;
  });
  lucide.createIcons();
}

function renderCustomerProfile(){
  // Need tags
  const el=document.getElementById('c-need-tags'); if(!el) return;
  const CATS=['Construction','Legal Services','Accounting/CPA','IT Services','Insurance','Financial Advisory','HR/Staffing','Marketing','Commercial Real Estate'];
  const active=['Legal Services','Accounting/CPA','Insurance'];
  el.innerHTML='';
  CATS.forEach(c=>{
    const on=active.includes(c);
    el.innerHTML+=`<span class="ind-tag ${on?'on bl':''}" onclick="this.classList.toggle('on');this.classList.toggle('bl')">${indIcon(c)} ${c}</span>`;
  });
  // Notif prefs
  const np=document.getElementById('c-notif-prefs'); if(!np) return;
  const prefs=[
    {label:'Email me when a provider reaches out',on:true},
    {label:'Weekly summary of interested providers',on:true},
    {label:'Tips for new business owners',on:false},
  ];
  np.innerHTML='';
  prefs.forEach(p=>{
    np.innerHTML+=`<label style="display:flex;align-items:center;justify-content:space-between;font-size:12px;cursor:pointer">
      <span style="color:var(--t2)">${p.label}</span>
      <input type="checkbox" ${p.on?'checked':''} style="accent-color:var(--blu);width:15px;height:15px">
    </label>`;
  });
}

// ── MESSAGES DATA ────────────────────────────────────────
const MSG_THREADS={
  1:[
    {from:'them',text:"Hi Jamie! Marcus Rivera here from Rivera Legal Group. Congratulations on registering Lakefront Structural — exciting news! I'd love to offer you a free 30-min consultation to discuss your legal needs.",time:'Jun 5, 9:14am'},
    {from:'me',text:"Hi Marcus! Thanks so much. We definitely need to get our operating agreement sorted out. When are you available this week?",time:'Jun 5, 11:02am'},
    {from:'them',text:"I have openings Thursday at 10am or Friday at 2pm — whichever works better for you. I'll send a calendar invite once confirmed.",time:'Jun 5, 11:28am'},
    {from:'me',text:"Thursday at 10am works perfectly. Looking forward to it!",time:'Jun 5, 11:45am'},
    {from:'them',text:"Wonderful! Sending the invite now. Talk Thursday!",time:'Jun 5, 11:47am'},
  ],
  3:[
    {from:'them',text:"Hey Jamie! Kevin Park at TechForward IT. Saw you just launched Lakefront Structural — we'd love to help get your tech infrastructure set up right from day one.",time:'Jun 5, 10:22am'},
    {from:'me',text:"Hey Kevin! Definitely interested. We're small right now (just me and two engineers) but we want to set up proper file sharing, email, and maybe a project management tool.",time:'Jun 6, 8:55am'},
    {from:'them',text:"Perfect — for a team your size I'd recommend Microsoft 365 + Teams + a simple SharePoint setup. We can get you onboarded in a day. Want me to send a quick proposal?",time:'Jun 6, 9:10am'},
    {from:'me',text:"Yes please! Send it over.",time:'Jun 6, 9:14am'},
  ],
};

let activeMsgProviderId=null;
function initMessages(){
  const el=document.getElementById('c-msg-contacts'); if(!el) return;
  const connected=FAKE_PROVIDERS.filter(p=>cAcceptedIds.has(p.id));
  el.innerHTML='';
  connected.forEach(p=>{
    const thread=MSG_THREADS[p.id]||[];
    const last=thread.length?thread[thread.length-1].text:'Say hello!';
    el.innerHTML+=`
    <div class="msg-contact ${activeMsgProviderId===p.id?'on':''}" id="mc-${p.id}" onclick="openThread(${p.id})">
      <div class="mc-ava" style="background:${COLORS[p.id%COLORS.length]}">${indIcon(p.cat)}</div>
      <div style="flex:1;min-width:0">
        <div class="mc-name">${p.name}</div>
        <div class="mc-last">${last.substring(0,44)}…</div>
      </div>
      <div class="mc-time">${thread.length?thread[thread.length-1].time.split(',')[0]:''}</div>
      ${activeMsgProviderId!==p.id&&thread.length?'<div class="mc-dot"></div>':''}
    </div>`;
  });
  if(!connected.length){
    el.innerHTML='<div style="padding:24px;text-align:center;font-size:12px;color:var(--t3)">Accept providers in your Inbox to start messaging</div>';
  }
  lucide.createIcons();
}

function openThread(pid){
  activeMsgProviderId=pid;
  initMessages();
  const p=FAKE_PROVIDERS.find(x=>x.id===pid);
  const thread=MSG_THREADS[pid]||[];
  const el=document.getElementById('c-msg-thread'); if(!el) return;
  el.innerHTML=`
  <div class="thread-head">
    <div class="mc-ava" style="background:${COLORS[pid%COLORS.length]}">${indIcon(p.cat)}</div>
    <div>
      <div style="font-size:13px;font-weight:700">${p.name}</div>
      <div style="font-size:11px;color:var(--t3)">${p.cat} · ${p.city}</div>
    </div>
    <div style="margin-left:auto;display:flex;gap:8px">
      <a href="tel:${p.phone}" class="btn btn-xs btn-blu"><i data-lucide="phone" style="width:11px;height:11px;stroke-width:2.5;vertical-align:-1px"></i> Call</a>
      <span class="badge b-grn" style="align-self:center">Connected</span>
    </div>
  </div>
  <div class="thread-msgs" id="thread-scroll">
    ${thread.map(m=>`
    <div style="display:flex;flex-direction:column;align-items:${m.from==='me'?'flex-end':'flex-start'}">
      <div class="msg-bubble ${m.from==='me'?'mine':'theirs'}">${m.text}</div>
      <div class="msg-time">${m.time}</div>
    </div>`).join('')}
  </div>
  <div class="thread-input">
    <input id="msg-input-${pid}" placeholder="Type a message…" onkeydown="if(event.key==='Enter')sendMsg(${pid})">
    <button class="btn btn-blu btn-sm" onclick="sendMsg(${pid})">Send →</button>
  </div>`;
  const sc=document.getElementById('thread-scroll');
  if(sc) setTimeout(()=>sc.scrollTop=sc.scrollHeight,50);
  lucide.createIcons();
}

function sendMsg(pid){
  const inp=document.getElementById('msg-input-'+pid); if(!inp||!inp.value.trim()) return;
  const text=inp.value.trim(); inp.value='';
  if(!MSG_THREADS[pid]) MSG_THREADS[pid]=[];
  MSG_THREADS[pid].push({from:'me',text,time:'Just now'});
  openThread(pid);
  const newInp=document.getElementById('msg-input-'+pid);
  if(newInp) newInp.focus();
  setTimeout(()=>{
    const autoReplies=[
      "Got it! I'll put that together for you.",
      "Sounds great, talk soon!",
      "Perfect — I'll follow up with details.",
      "Absolutely, let me check and get back to you.",
    ];
    MSG_THREADS[pid].push({from:'them',text:autoReplies[Math.floor(Math.random()*autoReplies.length)],time:'Just now'});
    openThread(pid);
    const replyInp=document.getElementById('msg-input-'+pid);
    if(replyInp) replyInp.focus();
  },1400);
}

// ── CHECKLIST ────────────────────────────────────────────
const CHECK_ITEMS_BIZ=[
  {id:'ein',     title:'Apply for an EIN (Tax ID)',         desc:'Free at IRS.gov — takes 5 minutes online. Required before opening a business bank account.',        done:true, badge:'cb-ext'},
  {id:'bank',    title:'Open a business bank account',      desc:'Keep business and personal finances separate from day one — most banks offer free business accounts.', done:true, badge:'cb-ext'},
  {id:'license', title:'Obtain required business licenses', desc:'Illinois and Chicago may require specific licenses for your industry — a local attorney can help.',   done:false,badge:'cb-ext',provCat:'Legal Services'},
  {id:'insurance',title:'Get general liability insurance',  desc:'Especially critical for construction — protects against property damage and injury claims.',         done:false,badge:'cb-ext',provCat:'Insurance'},
  {id:'logo',    title:'Create a business logo & brand',    desc:'A strong brand builds credibility fast — hire a local marketing firm or use Canva/Looka as a DIY option.', done:false,badge:'cb-ext',provCat:'Marketing'},
  {id:'website', title:'Set up a business website',         desc:'Even a simple 1-page site makes your business discoverable and professional to new clients.',         done:false,badge:'cb-ext',provCat:'IT Services'},
  {id:'accounting',title:'Set up accounting & bookkeeping', desc:'Start tracking income and expenses now — a CPA can save you thousands at tax time.',                 done:false,badge:'cb-ext',provCat:'Accounting/CPA'},
];
const CHECK_ITEMS_FD=[
  {id:'profile',title:'Complete your First Dibbs profile',desc:'Help providers understand what your business does.',done:true,badge:'cb-fd'},
  {id:'review',title:'Review all provider introductions',desc:'You have 8 providers waiting — check your inbox.',done:false,badge:'cb-fd'},
  {id:'accept1',title:'Accept your first service provider',desc:'Connect with at least one vetted provider.',done:true,badge:'cb-fd'},
  {id:'msg',title:'Send your first message',desc:'Say hello to a connected provider.',done:false,badge:'cb-fd'},
  {id:'services',title:'Tag your needed services',desc:'Tell us which categories you are looking for.',done:false,badge:'cb-fd'},
];
let checkState={...Object.fromEntries(CHECK_ITEMS_BIZ.map(i=>[i.id,i.done])),...Object.fromEntries(CHECK_ITEMS_FD.map(i=>[i.id,i.done]))};

function renderChecklist(){
  const biz=document.getElementById('c-checklist-biz'); if(!biz) return;
  const fd=document.getElementById('c-checklist-fd'); if(!fd) return;

  // BIZ column — rich task cards with provider recommendations
  biz.innerHTML=biz.querySelector('.card-title').outerHTML;
  CHECK_ITEMS_BIZ.forEach(it=>{
    const done=checkState[it.id];
    const provs=it.provCat?FAKE_PROVIDERS.filter(p=>p.cat===it.provCat).sort((a,b)=>b.rating-a.rating):[];
    const rec=provs[0];
    const others=provs.slice(1);

    let bottomHTML='';
    if(rec&&!done){
      const recConn=cAcceptedIds.has(rec.id);
      const recBtn=recConn
        ?'<span class="badge b-grn">✓ Connected</span>'
        :'<button class="btn btn-xs btn-grn" onclick="event.stopPropagation();acceptProvider('+rec.id+')">Connect →</button>';
      const recBadge=rec.badge?'<span class="badge b-grn">'+rec.badge+'</span>':'';

      let optRows='';
      others.forEach(o=>{
        const conn=cAcceptedIds.has(o.id);
        optRows+='<div class="check-opt">'
          +'<div style="width:28px;height:28px;border-radius:50%;background:'+COLORS[o.id%COLORS.length]+';display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0">'+indIcon(o.cat,13)+'</div>'
          +'<div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:600;color:var(--t1)">'+o.name+'</div>'
          +'<div style="font-size:10px;color:var(--t3)">★ '+o.rating+' &nbsp;·&nbsp; '+o.years+' yrs in business</div></div>'
          +(conn?'<span class="badge b-grn" style="flex-shrink:0">✓ Connected</span>':'<button class="btn btn-xs" onclick="event.stopPropagation();acceptProvider('+o.id+')" style="flex-shrink:0">Connect</button>')
          +'</div>';
      });
      const optsSection=others.length
        ?'<div class="check-opts-lbl">Other options</div><div class="check-opts">'+optRows+'</div>':'';

      bottomHTML='<div class="check-rec-wrap">'
        +'<div class="check-rec-label"><i data-lucide="star" style="width:10px;height:10px;vertical-align:-1px"></i> Best Match &nbsp;·&nbsp; '+it.provCat+'</div>'
        +'<div class="check-rec'+(recConn?' connected':'')+'">'
          +'<div style="width:38px;height:38px;border-radius:50%;background:'+COLORS[rec.id%COLORS.length]+';display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0">'+indIcon(rec.cat,17)+'</div>'
          +'<div style="flex:1;min-width:0">'
            +'<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:2px">'
              +'<span style="font-size:13px;font-weight:700;color:var(--t1)">'+rec.name+'</span>'+recBadge
            +'</div>'
            +'<div style="font-size:11px;color:var(--t3)">'+rec.owner+' · '+rec.city+' · ★ '+rec.rating+' ('+rec.reviews+' reviews) · '+rec.years+' yrs</div>'
          +'</div>'
          +recBtn
        +'</div>'
        +optsSection
        +'</div>';
    }

    biz.innerHTML+='<div class="check-task '+(done?'done':'')+'"> '
      +'<div class="check-task-head" onclick="toggleCheck(\''+it.id+'\')">'
        +'<div class="check-box">'+(done?'✓':'')+'</div>'
        +'<div style="flex:1"><div class="check-title">'+it.title+'</div><div class="check-desc">'+it.desc+'</div></div>'
        +'<span class="check-badge '+it.badge+'">External</span>'
      +'</div>'
      +bottomHTML
      +'</div>';
  });

  // FD column — simple checkboxes
  fd.innerHTML=fd.querySelector('.card-title').outerHTML;
  CHECK_ITEMS_FD.forEach(it=>{
    const done=checkState[it.id];
    fd.innerHTML+='<div class="check-item '+(done?'done':'')+'" onclick="toggleCheck(\''+it.id+'\')">'
      +'<div class="check-box">'+(done?'✓':'')+'</div>'
      +'<div style="flex:1"><div class="check-title">'+it.title+'</div><div class="check-desc">'+it.desc+'</div></div>'
      +'<span class="check-badge cb-fd">First Dibbs</span>'
      +'</div>';
  });

  const all=[...CHECK_ITEMS_BIZ,...CHECK_ITEMS_FD];
  const doneCount=all.filter(i=>checkState[i.id]).length;
  const pct=Math.round(doneCount/all.length*100);
  const bar=document.getElementById('c-check-bar'); if(bar) bar.style.width=pct+'%';
  const lbl=document.getElementById('c-check-progress-lbl'); if(lbl) lbl.textContent=doneCount+' / '+all.length+' done';
  lucide.createIcons();
}

function toggleCheck(id){
  checkState[id]=!checkState[id];
  const val=checkState[id];
  const item=[...CHECK_ITEMS_BIZ,...CHECK_ITEMS_FD].find(x=>x.id===id);
  if(val) toast('✓ '+item.title,'ok');
  renderChecklist();
}

// ── BOOKMARK (Browse) ─────────────────────────────────────
const cSaved=new Set();
function toggleSave(id){
  if(cSaved.has(id)){cSaved.delete(id);toast('Removed from saved','warn');}
  else{cSaved.add(id);toast('Provider saved!','ok');}
  renderBrowse(document.getElementById('c-browse-search')?.value||'');
}
