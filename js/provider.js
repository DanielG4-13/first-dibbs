// ── First Dibbs — Provider Portal ───────────────────────

// ── PROVIDER STATE & LOGIC ──────────────────────────────
let pCurrentView='p-home';
let pSearchTerm='';
const pClaimedIds=new Set([]);
const pPassedIds=new Set([]);
let pMatchFilter_active='all';
let pMapInstance=null;
let pMapInited=false;
let pMapMarkers={};
let pMapEscapeHandler=null;
let pMapHintShown=false;
const pCompetitorClaimed=new Set([5,13,18]);

// ── BUILD PROVIDER PORTAL ───────────────────────────────
function buildProviderPortal(){
  document.getElementById('providerPortal').innerHTML=`
  <!-- TOPBAR -->
  <div class="topbar">
    <div class="tb-logo">
      <img src="first-dibbs-logo.png" class="tb-logo-img" alt="First Dibbs">
      <div class="tb-brand-text">
        <div class="tb-name">First Dibbs</div>
        <div class="tb-mode">Provider</div>
      </div>
    </div>
    <div class="tb-search">
      <div class="tb-search-box">
        <i data-lucide="search"></i>
        <input placeholder="Search companies, industries…" id="p-search">
      </div>
    </div>
    <div class="tb-right">
      <div class="notif-bell" onclick="pNav('p-notifications')"><i data-lucide="bell"></i><span class="badge-dot"></span></div>
      <div class="user-chip" onclick="pNav('p-profile')">
        <div class="avatar p">MR</div>
        <div><div class="uc-name">Marcus Rivera</div><div class="uc-sub">Rivera Legal · Pro</div></div>
      </div>
      <div class="dark-toggle" onclick="toggleDark()" title="Toggle dark mode"><i data-lucide="moon"></i></div>
      <span class="switch-link to-c" onclick="switchPortal('customer')">Switch → New Biz</span>
    </div>
  </div>
  <!-- LIVE TICKER -->
  <div class="live-ticker"><div class="ticker-inner" id="p-ticker"></div></div>

  <!-- WORKSPACE -->
  <div class="workspace">
    <!-- SIDENAV -->
    <nav class="sidenav">
      <div class="sn-btn p-nav on" id="sb-p-home" onclick="pNav('p-home')"><i data-lucide="home"></i><div class="sn-lbl">Home</div></div>
      <div class="sn-btn p-nav" id="sb-p-matches" onclick="pNav('p-matches')"><i data-lucide="zap"></i><div class="sn-lbl">Matches</div><span class="sn-badge" id="p-matches-badge">3</span></div>
      <div class="sn-btn p-nav" id="sb-p-pipeline" onclick="pNav('p-pipeline')"><i data-lucide="layout-list"></i><div class="sn-lbl">Pipeline</div></div>
      <div class="sn-btn p-nav" id="sb-p-analytics" onclick="pNav('p-analytics')"><i data-lucide="bar-chart-2"></i><div class="sn-lbl">Stats</div></div>
      <div class="sn-btn p-nav" id="sb-p-map" onclick="pNav('p-map')"><i data-lucide="map-pin"></i><div class="sn-lbl">Map</div></div>
      <div class="sn-sep"></div>
      <div class="sn-btn p-nav" id="sb-p-notifications" onclick="pNav('p-notifications')"><i data-lucide="bell"></i><div class="sn-lbl">Alerts</div><span class="sn-dot o"></span></div>
      <div class="sn-btn p-nav" id="sb-p-profile" onclick="pNav('p-profile')"><i data-lucide="settings"></i><div class="sn-lbl">Profile</div></div>
    </nav>

    <!-- VIEWS -->
    <div style="flex:1;overflow:hidden;display:flex;flex-direction:column">

      <!-- HOME / DASHBOARD ─── -->
      <div class="fview on" id="p-home">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Good morning, Marcus</div>
            <div class="fv-sub">Rivera Legal Group · Loop, Chicago · 10 mi radius · <strong>3</strong> new company matches today</div>
          </div>
          <button class="btn btn-ora" onclick="pNav('p-matches')"><i data-lucide="zap" style="width:14px;height:14px;stroke-width:2.5;vertical-align:-2px"></i> View New Matches</button>
        </div>
        <div class="fv-body">
          <!-- KPIs -->
          <div class="kpi-grid">
            <div class="kpi-card" style="--kc:var(--ora);--kc-bg:var(--ora-d)">
              <div class="kpi-ico"><i data-lucide="zap"></i></div>
              <div class="kpi-lbl">New Matches Today</div>
              <div class="kpi-val">3</div>
              <div class="kpi-sub">+2 vs yesterday</div>
            </div>
            <div class="kpi-card" style="--kc:var(--blu);--kc-bg:var(--blu-d)">
              <div class="kpi-ico"><i data-lucide="mail"></i></div>
              <div class="kpi-lbl">Intros Sent (30d)</div>
              <div class="kpi-val">14</div>
              <div class="kpi-sub">6 opened · 4 replied</div>
            </div>
            <div class="kpi-card" style="--kc:var(--grn);--kc-bg:var(--grn-bg)">
              <div class="kpi-ico"><i data-lucide="users"></i></div>
              <div class="kpi-lbl">Active Engagements</div>
              <div class="kpi-val">5</div>
              <div class="kpi-sub">2 proposals pending</div>
            </div>
            <div class="kpi-card" style="--kc:var(--pur);--kc-bg:var(--pur-d)">
              <div class="kpi-ico"><i data-lucide="award"></i></div>
              <div class="kpi-lbl">Clients Won (90d)</div>
              <div class="kpi-val">8</div>
              <div class="kpi-sub">~$3.2k avg. LTV</div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 320px;gap:16px">
            <!-- Recent matches -->
            <div class="card">
              <div class="card-title">Recent Company Registrations
                <button class="btn btn-sm btn-ghost" onclick="pNav('p-matches')">View all →</button>
              </div>
              <div id="p-recent-matches" style="display:flex;flex-direction:column;gap:10px"></div>
            </div>

            <!-- Activity feed -->
            <div style="display:flex;flex-direction:column;gap:14px">
              <div class="card">
                <div class="card-title">Today's Activity</div>
                <div id="p-activity-feed" style="display:flex;flex-direction:column;gap:8px"></div>
              </div>
              <div class="card">
                <div class="card-title">Your Coverage</div>
                <div class="info-row"><span class="info-key">Service Radius</span><span class="info-val">10 mi</span></div>
                <div class="info-row"><span class="info-key">Base Location</span><span class="info-val">Loop, Chicago</span></div>
                <div class="info-row"><span class="info-key">Industries</span><span class="info-val">Legal, Real Estate</span></div>
                <div class="info-row"><span class="info-key">Member Since</span><span class="info-val">Jan 2024</span></div>
                <button class="btn btn-sm btn-ghost" style="margin-top:12px;width:100%" onclick="pNav('p-profile')">Edit Coverage →</button>
              </div>
            </div>
          </div>

          <!-- Pipeline mini-view -->
          <div class="card">
            <div class="card-title">Pipeline Snapshot
              <button class="btn btn-sm btn-ghost" onclick="pNav('p-pipeline')">Full Pipeline →</button>
            </div>
            <div id="p-pipeline-mini" style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px"></div>
          </div>

          <!-- Market Insights -->
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px">
            <div class="card">
              <div class="card-title" style="margin-bottom:10px">Chicago Market Pulse <span class="badge b-grn" style="font-size:9px">June 2025</span></div>
              <div class="info-row"><span class="info-key">New registrations this month</span><span class="info-val" style="color:var(--ora);font-weight:700">847</span></div>
              <div class="info-row"><span class="info-key">Legal Services matches</span><span class="info-val">94</span></div>
              <div class="info-row"><span class="info-key">Comm. Real Estate matches</span><span class="info-val">61</span></div>
              <div class="info-row"><span class="info-key">Avg. providers per company</span><span class="info-val">3.2</span></div>
              <div class="info-row"><span class="info-key">Peak day</span><span class="info-val">Tuesday</span></div>
            </div>
            <div class="card">
              <div class="card-title" style="margin-bottom:10px">Top Registration Zip Codes</div>
              ${['60614 — Lincoln Park','60657 — Lakeview','60612 — West Side','60647 — Logan Square','60622 — Wicker Park','60661 — West Loop'].map((z,i)=>`
              <div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid var(--bdr)">
                <span style="font-family:var(--fm);font-size:9px;background:var(--ora-d);color:var(--ora);padding:2px 6px;border-radius:4px;min-width:22px;text-align:center;font-weight:600">#${i+1}</span>
                <span style="font-size:12px;color:var(--t2)">${z}</span>
              </div>`).join('')}
            </div>
            <div class="card">
              <div class="card-title" style="margin-bottom:10px">Your Standing</div>
              <div class="info-row"><span class="info-key">Provider rank (Chicago)</span><span class="info-val" style="color:var(--ora);font-weight:700">#4 of 38</span></div>
              <div class="info-row"><span class="info-key">Response speed rank</span><span class="info-val">#7</span></div>
              <div class="info-row"><span class="info-key">Claim rate</span><span class="info-val">44.7%</span></div>
              <div class="info-row"><span class="info-key">Avg. time to claim</span><span class="info-val">14 min</span></div>
              <div class="info-row"><span class="info-key">Member since</span><span class="info-val">Jan 2024</span></div>
              <div class="info-row"><span class="info-key">Total clients via FD</span><span class="info-val">31</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- MATCHES ─── -->
      <div class="fview" id="p-matches">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Company Matches</div>
            <div class="fv-sub">Newly registered companies matching your criteria — be the first to reach out</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="badge b-ora">3 New Today</span>
            <button class="btn btn-sm"><i data-lucide="download" style="width:13px;height:13px;stroke-width:2.5;vertical-align:-2px"></i> Export</button>
          </div>
        </div>
        <div class="fv-body">
          <div class="filter-row">
            <button class="fr-btn on" id="mf-all" onclick="pMatchFilter('all',this)">All Matches</button>
            <button class="fr-btn" id="mf-new" onclick="pMatchFilter('new',this)">New (3)</button>
            <button class="fr-btn" id="mf-claimed" onclick="pMatchFilter('claimed',this)">Claimed</button>
            <button class="fr-btn" id="mf-passed" onclick="pMatchFilter('passed',this)">Passed</button>
          </div>
          <div id="p-matches-list" style="display:flex;flex-direction:column;gap:10px"></div>
        </div>
      </div>

      <!-- PIPELINE ─── -->
      <div class="fview" id="p-pipeline">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">My Outreach Pipeline</div>
            <div class="fv-sub">Track every company from first contact to closed client</div>
          </div>
        </div>
        <div class="fv-body">
          <div id="p-kanban" class="kanban-wrap"></div>
        </div>
      </div>

      <!-- MAP ─── -->
      <div class="fview" id="p-map">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Coverage Map</div>
            <div class="fv-sub">New registrations within your 10-mile service radius &mdash; click any pin for details</div>
          </div>
          <div class="filter-row">
            <button class="btn btn-sm" onclick="fitMapBounds()"><i data-lucide="maximize-2" style="width:13px;height:13px;stroke-width:2.5;vertical-align:-2px"></i> Fit All</button>
            <button class="btn btn-sm btn-ghost" onclick="toast('KML export coming soon','info')"><i data-lucide="download" style="width:13px;height:13px;stroke-width:2.5;vertical-align:-2px"></i> Export</button>
          </div>
        </div>
        <!-- Status filter chips -->
        <div class="map-stats-bar">
          <span class="msb-label">Show:</span>
          <button class="msb-chip s-all on" data-mfilter="all" onclick="filterMapPins(this,'all')">
            <span class="msb-dot" style="background:#475569"></span>
            All&nbsp;<span class="msb-count" id="mc-all">18</span>
          </button>
          <button class="msb-chip s-new" data-mfilter="new" onclick="filterMapPins(this,'new')">
            <span class="msb-dot" style="background:#F97316;animation:pulse 2s infinite"></span>
            New&nbsp;<span class="msb-count" id="mc-new">12</span>
          </button>
          <button class="msb-chip s-claimed" data-mfilter="claimed" onclick="filterMapPins(this,'claimed')">
            <span class="msb-dot" style="background:#16A34A"></span>
            Claimed by You&nbsp;<span class="msb-count" id="mc-claimed">0</span>
          </button>
          <button class="msb-chip s-comp" data-mfilter="competitor" onclick="filterMapPins(this,'competitor')">
            <span class="msb-dot" style="background:#DC2626"></span>
            Competitor&nbsp;<span class="msb-count" id="mc-comp">3</span>
          </button>
          <button class="msb-chip s-out" data-mfilter="out" onclick="filterMapPins(this,'out')">
            <span class="msb-dot" style="background:#94A3B8"></span>
            Out of Range&nbsp;<span class="msb-count" id="mc-out">3</span>
          </button>
        </div>
        <!-- Map + slide panel -->
        <div class="map-content-wrap">
          <div id="leafletMap"></div>
          <div class="map-company-panel" id="mapPanel">
            <div class="mcp-help" id="mcpHelp">
              <div class="mcp-help-ico"><i data-lucide="map-pin" style="width:28px;height:28px;stroke:#F97316;stroke-width:1.5"></i></div>
              <div class="mcp-help-title">Select a company</div>
              <div class="mcp-help-desc">Tap any pin to view details and claim the lead before a competitor does</div>
              <ul class="mcp-help-tips">
                <li>Orange pulse = new &amp; available to claim</li>
                <li>Green = already claimed by you</li>
                <li>Red = claimed by a competitor</li>
                <li>Gray = out of your 10-mile radius</li>
              </ul>
              <div class="mcp-help-shortcut">Press <kbd>Esc</kbd> to close this panel</div>
            </div>
            <div id="mcpContent" style="display:none;flex:1;flex-direction:column;overflow-y:auto"></div>
          </div>
        </div>
      </div>

      <!-- NOTIFICATIONS ─── -->
      <div class="fview" id="p-notifications">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Alert History</div>
            <div class="fv-sub">Every time First Dibbs notified you about a new company</div>
          </div>
          <button class="btn btn-sm btn-ghost">Mark all read</button>
        </div>
        <div class="fv-body">
          <div class="tbl-wrap"><table class="tbl">
            <thead><tr>
              <th>Company</th><th>Industry</th><th>Location</th><th>Sent</th><th>Status</th><th>Action</th>
            </tr></thead>
            <tbody id="p-notif-tbody"></tbody>
          </table></div>
        </div>
      </div>

      <!-- PROFILE ─── -->
      <div class="fview" id="p-profile">
        <div class="fv-topbar">
          <div>
            <div class="fv-title">Profile &amp; Settings</div>
            <div class="fv-sub">Your service profile, coverage settings, and matching preferences</div>
          </div>
          <button class="btn btn-ora" onclick="toast('Profile saved!','ok')">Save Changes</button>
        </div>
        <div class="fv-body">
          <div class="profile-grid">
            <div style="display:flex;flex-direction:column;gap:16px">
              <div class="card">
                <div class="card-title">Your Business Profile</div>
                <div class="form-group"><label class="form-label">Business Name</label><input class="form-input" value="Rivera Legal Group"></div>
                <div class="form-group"><label class="form-label">Your Name</label><input class="form-input" value="Marcus Rivera"></div>
                <div class="form-group"><label class="form-label">Primary Service</label>
                  <select class="form-input"><option selected>Legal Services</option><option>Accounting/CPA</option><option>IT Services</option><option>Marketing</option><option>Insurance</option><option>Financial Advisory</option></select>
                </div>
                <div class="form-group"><label class="form-label">Intro Message (sent with each match)</label>
                  <textarea class="form-textarea">Hi there! I'm Marcus Rivera, managing attorney at Rivera Legal Group. We specialize in business formation, commercial contracts, and compliance for Chicago-area companies. Congrats on your new registration — I'd love to offer you a complimentary 30-min consultation. Let me know!</textarea>
                </div>
                <div class="form-group"><label class="form-label">Phone</label><input class="form-input" value="(312) 555-0142"></div>
                <div class="form-group"><label class="form-label">Website</label><input class="form-input" value="www.riveralegalgroup.com"></div>
              </div>
              <div class="card">
                <div class="card-title">Industries You Serve</div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:2px" id="p-ind-tags"></div>
              </div>
            </div>
            <!-- Right col -->
            <div style="display:flex;flex-direction:column;gap:16px">
              <div class="card">
                <div class="card-title">How We Source Leads</div>
                <div class="card-hint">First Dibbs monitors public filing databases daily and surfaces new registrations that match your profile.</div>
                <div class="info-row"><span class="info-key">Primary source</span><span class="info-val">IL Secretary of State</span></div>
                <div class="info-row"><span class="info-key">Update frequency</span><span class="info-val">Daily at 6:00 AM CT</span></div>
                <div class="info-row"><span class="info-key">Exclusive claim window</span><span class="info-val">48 hours per lead</span></div>
                <div class="info-row"><span class="info-key">Coverage area</span><span class="info-val">Chicago Metro (Cook + 5 counties)</span></div>
                <div class="info-row"><span class="info-key">Records processed (June)</span><span class="info-val" style="color:var(--ora);font-weight:700">847</span></div>
              </div>
              <div class="card">
                <div class="card-title">Coverage Radius</div>
                <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                  <span style="font-size:12px;color:var(--t2)">Radius from Loop, Chicago</span>
                  <span style="font-family:var(--fm);font-weight:700;font-size:14px" id="p-radius-lbl">10 mi</span>
                </div>
                <input type="range" class="radius-slider" min="1" max="50" value="10" id="p-radius-slider" oninput="document.getElementById('p-radius-lbl').textContent=this.value+' mi'">
                <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--t4);font-family:var(--fm)"><span>1 mi</span><span>25 mi</span><span>50 mi</span></div>
              </div>
              <div class="card">
                <div class="card-title">Notification Preferences</div>
                <div id="p-notif-prefs" style="display:flex;flex-direction:column;gap:10px"></div>
              </div>
              <!-- Lead Scoring -->
              <div class="card">
                <div class="card-title">Lead Scoring Criteria</div>
                <div class="card-hint">Every new company is graded A–C based on how well it aligns with your stated specialty and location.</div>
                <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px">
                  <div style="display:flex;align-items:flex-start;gap:10px;padding:10px;background:var(--grn-bg);border:1px solid rgba(22,163,74,.2);border-radius:var(--r)">
                    <span class="badge b-grn" style="font-size:13px;font-weight:800;min-width:24px;justify-content:center;flex-shrink:0">A</span>
                    <div><div style="font-size:12px;font-weight:700;color:var(--t1)">Primary match</div><div style="font-size:11px;color:var(--t3);margin-top:2px;line-height:1.5">Industry directly aligns with your specialty — highest conversion likelihood</div></div>
                  </div>
                  <div style="display:flex;align-items:flex-start;gap:10px;padding:10px;background:var(--blu-bg);border:1px solid rgba(37,99,235,.2);border-radius:var(--r)">
                    <span class="badge b-blu" style="font-size:13px;font-weight:800;min-width:24px;justify-content:center;flex-shrink:0">B</span>
                    <div><div style="font-size:12px;font-weight:700;color:var(--t1)">Strong match</div><div style="font-size:11px;color:var(--t3);margin-top:2px;line-height:1.5">Complementary industry that commonly needs your services at startup</div></div>
                  </div>
                  <div style="display:flex;align-items:flex-start;gap:10px;padding:10px;background:var(--bg);border:1px solid var(--bdr);border-radius:var(--r)">
                    <span class="badge b-gray" style="font-size:13px;font-weight:800;min-width:24px;justify-content:center;flex-shrink:0">C</span>
                    <div><div style="font-size:12px;font-weight:700;color:var(--t1)">Possible match</div><div style="font-size:11px;color:var(--t3);margin-top:2px;line-height:1.5">New business in your radius — service need not immediately obvious</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ANALYTICS ─── -->
      <div class="fview" id="p-analytics">
        <div class="fv-topbar">
          <div><div class="fv-title">Performance Analytics</div>
          <div class="fv-sub">Your outreach stats over the last 90 days · Rivera Legal Group</div></div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-sm fr-btn on" onclick="this.parentNode.querySelectorAll('.fr-btn').forEach(b=>b.classList.remove('on'));this.classList.add('on')">30d</button>
            <button class="btn btn-sm fr-btn" onclick="this.parentNode.querySelectorAll('.fr-btn').forEach(b=>b.classList.remove('on'));this.classList.add('on')">90d</button>
            <button class="btn btn-sm fr-btn" onclick="this.parentNode.querySelectorAll('.fr-btn').forEach(b=>b.classList.remove('on'));this.classList.add('on')">All Time</button>
          </div>
        </div>
        <div class="fv-body">
          <div class="stat-grid">
            <div class="stat-tile"><div class="stat-tile-val" style="color:var(--ora)">47</div><div class="stat-tile-lbl">Matches Received</div></div>
            <div class="stat-tile"><div class="stat-tile-val" style="color:var(--blu)">21</div><div class="stat-tile-lbl">Leads Claimed</div></div>
            <div class="stat-tile"><div class="stat-tile-val" style="color:var(--grn)">8</div><div class="stat-tile-lbl">Clients Won</div></div>
            <div class="stat-tile"><div class="stat-tile-val" style="color:var(--pur)">44.7%</div><div class="stat-tile-lbl">Claim Rate</div></div>
            <div class="stat-tile"><div class="stat-tile-val" style="color:var(--amb)">38.1%</div><div class="stat-tile-lbl">Reply Rate</div></div>
            <div class="stat-tile"><div class="stat-tile-val" style="color:var(--tel)">$25.6k</div><div class="stat-tile-lbl">Est. Revenue Added</div></div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 340px;gap:16px">
            <div class="card">
              <div class="card-title">Monthly Match Volume (last 6 months)</div>
              <div id="p-bar-chart" class="bar-chart" style="margin-bottom:8px"></div>
              <div style="display:flex;gap:16px;font-size:11px;color:var(--t3)">
                <span style="display:flex;align-items:center;gap:5px"><span style="width:10px;height:10px;border-radius:2px;background:var(--ora);display:inline-block"></span>Matches</span>
                <span style="display:flex;align-items:center;gap:5px"><span style="width:10px;height:10px;border-radius:2px;background:var(--grn);display:inline-block"></span>Claimed</span>
              </div>
            </div>
            <div class="card">
              <div class="card-title">Outreach Funnel (30d)</div>
              <div id="p-funnel"></div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div class="card">
              <div class="card-title">Top Industries Matched</div>
              <div id="p-ind-breakdown"></div>
            </div>
            <div class="card">
              <div class="card-title">Competitive Context</div>
              <div class="info-row"><span class="info-key">Avg. providers per company</span><span class="info-val">3.2</span></div>
              <div class="info-row"><span class="info-key">You claim first (%)</span><span class="info-val" style="color:var(--grn)">71%</span></div>
              <div class="info-row"><span class="info-key">Avg. time to claim</span><span class="info-val">14 min</span></div>
              <div class="info-row"><span class="info-key">Response within 1h</span><span class="info-val">62%</span></div>
              <div class="info-row"><span class="info-key">Your ranking</span><span class="info-val" style="color:var(--ora)">#4 of 38 providers</span></div>
            </div>
          </div>
        </div>
      </div>

    </div><!-- end views wrapper -->
  </div><!-- end workspace -->
  `;
}

function pNav(id){
  if(pCurrentView===id) return;
  const prev=document.getElementById(pCurrentView);
  if(prev){
    prev.style.transition='opacity .14s ease,transform .14s ease';
    prev.style.opacity='0';
    prev.style.transform='translateX(-14px)';
    prev.style.pointerEvents='none';
  }
  document.querySelectorAll('#providerPortal .sn-btn').forEach(b=>b.classList.remove('on'));
  const s=document.getElementById('sb-'+id); if(s) s.classList.add('on');
  pCurrentView=id;
  setTimeout(()=>{
    document.querySelectorAll('#providerPortal .fview').forEach(v=>{
      v.classList.remove('on');v.style.cssText='';
    });
    const next=document.getElementById(id); if(next) next.classList.add('on');
    if(id==='p-map') setTimeout(()=>{initProviderMap();if(pMapInited){refreshAllMapMarkers();updateMapCounts();}},50);
    if(id==='p-analytics') setTimeout(renderAnalytics,50);
  },150);
}

function initProvider(){
  renderProviderDash();
  renderPipelineMini();
  renderMatches();
  renderKanban();
  renderProviderNotifs();
  renderProviderProfile();
  buildTicker('p-ticker');
  lucide.createIcons();
  updateMatchBadge();
  const srch=document.getElementById('p-search');
  if(srch&&!srch.dataset.wired){
    srch.dataset.wired='1';
    srch.addEventListener('input',e=>{
      pSearchTerm=e.target.value.trim();
      if(pSearchTerm&&pCurrentView!=='p-matches') pNav('p-matches');
      renderMatches();
    });
  }
  pNav('p-home');
}

function renderProviderDash(){
  // recent matches (top 4)
  const el=document.getElementById('p-recent-matches'); if(!el) return;
  el.innerHTML='';
  FAKE_COMPANIES.slice(0,4).forEach(c=>{
    const isClaimed=pClaimedIds.has(c.id);
    el.innerHTML+=`
    <div class="match-card ${isClaimed?'claimed':''}" style="display:flex;align-items:center;gap:14px">
      <div style="width:38px;height:38px;border-radius:var(--rs);background:var(--ora-d);display:flex;align-items:center;justify-content:center;flex-shrink:0">${indIcon(c.industry,18)}</div>
      <div style="flex:1;min-width:0">
        <div style="font-size:13px;font-weight:600;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.name}</div>
        <div style="font-size:11px;color:var(--t3)">${c.industry} · ${c.city}, ${c.state}</div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
        <span class="badge ${isClaimed?'b-grn':'b-ora'}">${isClaimed?'Claimed':'New'}</span>
        ${!isClaimed?`<button class="btn btn-xs btn-ora" onclick="claimLead(${c.id},this)">Claim</button>`:''}
      </div>
    </div>`;
  });

  lucide.createIcons();
  // activity feed
  const af=document.getElementById('p-activity-feed'); if(!af) return;
  const acts=[
    {ico:'zap',txt:'New match: Lakefront Structural LLC',time:'2m ago',bg:'rgba(249,115,22,.12)',c:'#f97316'},
    {ico:'zap',txt:'New match: Meridian Consulting Group',time:'18m ago',bg:'rgba(249,115,22,.12)',c:'#f97316'},
    {ico:'mail-open',txt:'Roscoe Village Roasters opened your intro',time:'1h ago',bg:'rgba(37,99,235,.12)',c:'#2563eb'},
    {ico:'check-circle',txt:'Claimed: Oak Park Family Wellness',time:'3h ago',bg:'rgba(22,163,74,.12)',c:'#16a34a'},
    {ico:'send',txt:'Intro sent to Bridgeport Fabricators',time:'Yesterday',bg:'rgba(124,58,237,.12)',c:'#7c3aed'},
  ];
  af.innerHTML='';
  acts.forEach(a=>{
    af.innerHTML+=`<div style="display:flex;align-items:flex-start;gap:10px;padding:6px 0;border-bottom:1px solid var(--bdr)"><div style="width:28px;height:28px;border-radius:6px;background:${a.bg};display:flex;align-items:center;justify-content:center;flex-shrink:0;color:${a.c}"><i data-lucide="${a.ico}" style="width:13px;height:13px;stroke-width:2"></i></div><div style="flex:1;min-width:0"><div style="font-size:12px;color:var(--t2);line-height:1.4">${a.txt}</div><div style="font-family:var(--fm);font-size:9px;color:var(--t4);margin-top:2px">${a.time}</div></div></div>`;
  });
}

function renderPipelineMini(){
  const el=document.getElementById('p-pipeline-mini'); if(!el) return;
  const stages=[
    {label:'New',ico:'zap',items:['Lakefront Structural','Meridian Consulting','Fulton Market Strategies'],color:'var(--ora)'},
    {label:'Intro Sent',ico:'mail',items:['Roscoe Village Roasters','Oak Park Family Wellness'],color:'var(--blu)'},
    {label:'In Conversation',ico:'message-circle',items:['Bridgeport Fabricators','Logan Square Tech'],color:'var(--pur)'},
    {label:'Proposal',ico:'file-text',items:['North Shore Realty'],color:'var(--amb)'},
    {label:'Won',ico:'award',items:['Pilsen Creative','Wicker Park Talent','3 others'],color:'var(--grn)'},
  ];
  el.innerHTML='';
  stages.forEach(st=>{
    el.innerHTML+=`
    <div style="background:var(--card2);border:1px solid var(--bdr);border-radius:var(--rs);overflow:hidden">
      <div style="padding:8px 12px;border-bottom:1px solid var(--bdr);background:var(--card);display:flex;align-items:center;justify-content:space-between">
        <span style="font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:5px"><i data-lucide="${st.ico}" style="width:12px;height:12px;stroke-width:2.5"></i>${st.label}</span>
        <span style="font-family:var(--fm);font-size:10px;color:var(--t3)">${st.items.length}</span>
      </div>
      <div style="padding:8px 10px;display:flex;flex-direction:column;gap:5px">
        ${st.items.map(n=>`<div style="background:var(--card);border:1px solid var(--bdr);border-radius:4px;padding:6px 8px;font-size:11px;font-weight:500;color:var(--t2)">${n}</div>`).join('')}
      </div>
    </div>`;
  });
  lucide.createIcons();
}

function getFilteredMatches(){
  let cs=FAKE_COMPANIES.slice();
  const f=pMatchFilter_active;
  if(f==='new') cs=cs.filter(c=>!pClaimedIds.has(c.id)&&!pPassedIds.has(c.id));
  else if(f==='claimed') cs=cs.filter(c=>pClaimedIds.has(c.id));
  else if(f==='passed') cs=cs.filter(c=>pPassedIds.has(c.id));
  if(pSearchTerm){
    const q=pSearchTerm.toLowerCase();
    cs=cs.filter(c=>c.name.toLowerCase().includes(q)||c.industry.toLowerCase().includes(q)||c.city.toLowerCase().includes(q));
  }
  return cs;
}

function renderMatches(){
  const el=document.getElementById('p-matches-list'); if(!el) return;
  el.innerHTML='';
  const cs=getFilteredMatches();
  if(!cs.length){
    el.innerHTML='<div style="text-align:center;padding:48px;color:var(--t3);font-size:13px">No matches in this filter.</div>';
    return;
  }
  cs.forEach(c=>{
    const claimed=pClaimedIds.has(c.id);
    const passed=pPassedIds.has(c.id);
    el.innerHTML+=`
    <div class="match-card ${claimed?'claimed':''} ${passed?'passed':''}">
      <div style="display:flex;align-items:flex-start;gap:16px">
        <div style="width:48px;height:48px;border-radius:var(--r);background:var(--ora-d);display:flex;align-items:center;justify-content:center;flex-shrink:0;cursor:pointer" onclick="showCompanyModal(${c.id})">${indIcon(c.industry,22)}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span style="font-size:15px;font-weight:700;color:var(--t1);cursor:pointer;text-decoration:underline;text-underline-offset:3px" onclick="showCompanyModal(${c.id})">${c.name}</span>
            <span class="badge ${leadGrade(c.industry).c}" title="Lead grade based on industry fit">Grade ${leadGrade(c.industry).g}</span>
            <span class="badge ${claimed?'b-grn':passed?'b-gray':'b-ora'}">${claimed?'Claimed':passed?'Passed':'New'}</span>
          </div>
          <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--t3);margin-bottom:8px">
            <span>${indIcon(c.industry)} ${c.industry}</span>
            <span><i data-lucide="map-pin" style="width:11px;height:11px;stroke-width:2;vertical-align:-1px;opacity:.6"></i> ${c.address}, ${c.city}, ${c.state}</span>
            <span>Reg. ${c.registered_date}</span>
            <span>${c.employees||'?'} employees</span>
            <span>Source: ${c.source}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">
            <span style="font-family:var(--fm);font-size:9px;color:var(--t3);padding:2px 0;align-self:center">Likely needs:</span>
            ${companyNeeds(c.industry).map(n=>`<span style="font-family:var(--fm);font-size:9px;padding:2px 8px;border-radius:99px;background:${n===PROVIDER_INDUSTRIES[0]||PROVIDER_INDUSTRIES.includes(n)?'var(--ora-d)':'var(--blu-bg)'};color:${n===PROVIDER_INDUSTRIES[0]||PROVIDER_INDUSTRIES.includes(n)?'var(--ora)':'var(--blu)'};border:1px solid ${PROVIDER_INDUSTRIES.includes(n)?'rgba(249,115,22,.25)':'rgba(37,99,235,.2)'}">${n}</span>`).join('')}
          </div>
          ${!claimed&&!passed?`
          <div style="display:flex;gap:8px">
            <button class="btn btn-sm btn-ora" onclick="claimLead(${c.id},this)"><i data-lucide="zap" style="width:13px;height:13px;stroke-width:2.5;vertical-align:-2px"></i> Claim — Send Intro</button>
            <button class="btn btn-sm btn-ghost" onclick="passLead(${c.id})">Pass</button>
          </div>`:''}
          ${claimed?`<div style="font-size:12px;color:var(--grn)">&#10003; Intro sent &middot; awaiting response</div>`:''}
        </div>
      </div>
    </div>`;
  });
  lucide.createIcons();
}

function renderKanban(){
  const el=document.getElementById('p-kanban'); if(!el) return;
  const STAGES=[
    {id:'new',label:'New Match',ico:'zap',items:FAKE_COMPANIES.filter(c=>!pClaimedIds.has(c.id)&&!pPassedIds.has(c.id)).slice(0,3)},
    {id:'sent',label:'Intro Sent',ico:'mail',items:FAKE_COMPANIES.slice(2,4)},
    {id:'talking',label:'In Conversation',ico:'message-circle',items:FAKE_COMPANIES.slice(4,6)},
    {id:'proposal',label:'Proposal Out',ico:'file-text',items:FAKE_COMPANIES.slice(7,8)},
    {id:'won',label:'Won',ico:'award',items:FAKE_COMPANIES.slice(8,10)},
  ];
  el.innerHTML='';
  STAGES.forEach(st=>{
    el.innerHTML+=`
    <div class="kanban-col">
      <div class="kanban-head">
        <span class="kanban-head-title" style="display:inline-flex;align-items:center;gap:5px"><i data-lucide="${st.ico}" style="width:13px;height:13px;stroke-width:2.5"></i>${st.label}</span>
        <span class="kanban-cnt">${st.items.length}</span>
      </div>
      <div class="kanban-cards">
        ${st.items.map(c=>`
        <div class="k-item" onclick="toast('${c.name} — no detail view in demo','info')">
          <div class="k-name">${c.name}</div>
          <div class="k-meta">${indIcon(c.industry)} ${c.industry}</div>
          <div class="k-date">${c.city}, ${c.state}</div>
        </div>`).join('')}
      </div>
    </div>`;
  });
  lucide.createIcons();
}

function renderProviderNotifs(){
  const el=document.getElementById('p-notif-tbody'); if(!el) return;
  el.innerHTML='';
  FAKE_COMPANIES.forEach((c,i)=>{
    const statuses=['Opened','Claimed','Sent','Sent','Replied','Sent','Passed','Claimed','Sent','Sent'];
    const st=statuses[i]||'Sent';
    const sc={'Opened':'b-blu','Claimed':'b-grn','Sent':'b-gray','Replied':'b-pur','Passed':'b-amb'}[st]||'b-gray';
    el.innerHTML+=`<tr class="r" onclick="toast('${c.name}','info')">
      <td class="bold">${c.name}</td>
      <td>${indIcon(c.industry)} ${c.industry}</td>
      <td class="dim">${c.city}, ${c.state}</td>
      <td class="mono">${c.registered_date}</td>
      <td><span class="badge ${sc}">${st}</span></td>
      <td>${pClaimedIds.has(c.id)?'<span class="badge b-grn">Claimed</span>':pPassedIds.has(c.id)?'<span class="badge b-gray">Passed</span>':`<button class="btn btn-xs btn-ora" onclick="event.stopPropagation();claimLead(${c.id},this)">Claim</button>`}</td>
    </tr>`;
  });
  lucide.createIcons();
}

function renderProviderProfile(){
  // Industries
  const el=document.getElementById('p-ind-tags'); if(!el) return;
  const INDS=['Construction','Legal Services','Commercial Real Estate','Financial Advisory','Healthcare','Manufacturing','Food & Beverage','Technology','HR/Staffing'];
  const active=['Legal Services','Commercial Real Estate'];
  el.innerHTML='';
  INDS.forEach(ind=>{
    const on=active.includes(ind);
    el.innerHTML+=`<span class="ind-tag ${on?'on':''}" onclick="this.classList.toggle('on')">${indIcon(ind)} ${ind}</span>`;
  });
  // Notif prefs
  const np=document.getElementById('p-notif-prefs'); if(!np) return;
  const prefs=[
    {label:'Email alerts for new matches',on:true},
    {label:'SMS for high-priority matches',on:true},
    {label:'Daily digest email',on:false},
    {label:'Weekly performance report',on:true},
  ];
  np.innerHTML='';
  prefs.forEach(p=>{
    np.innerHTML+=`<label style="display:flex;align-items:center;justify-content:space-between;font-size:12px;cursor:pointer">
      <span style="color:var(--t2)">${p.label}</span>
      <input type="checkbox" ${p.on?'checked':''} style="accent-color:var(--ora);width:15px;height:15px">
    </label>`;
  });
  lucide.createIcons();
}

// Company detail modal
function showCompanyModal(id){
  const c=FAKE_COMPANIES.find(x=>x.id===id); if(!c) return;
  const grade=leadGrade(c.industry);
  const claimed=pClaimedIds.has(c.id);
  const el=document.createElement('div');
  el.className='modal-overlay'; el.id='comp-modal';
  el.innerHTML=`
  <div class="modal-box">
    <div class="modal-head">
      <div class="modal-title">${indIcon(c.industry)} ${c.name}</div>
      <button class="modal-close" onclick="document.getElementById('comp-modal').remove()">✕</button>
    </div>
    <div class="modal-body">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">
        <span class="badge ${grade.c}">Grade ${grade.g}</span>
        <span class="badge b-ora">${c.industry}</span>
        <span class="badge b-gray">Source: ${c.source}</span>
        <span class="badge ${claimed?'b-grn':'b-amb'}">${claimed?'Claimed':'Unclaimed'}</span>
      </div>
      <div class="info-row"><span class="info-key">Legal Name</span><span class="info-val">${c.name}</span></div>
      <div class="info-row"><span class="info-key">Address</span><span class="info-val">${c.address}</span></div>
      <div class="info-row"><span class="info-key">City / State</span><span class="info-val">${c.city}, ${c.state}</span></div>
      <div class="info-row"><span class="info-key">Registration Date</span><span class="info-val">${c.registered_date}</span></div>
      <div class="info-row"><span class="info-key">Est. Employees</span><span class="info-val">${c.employees||'Unknown'}</span></div>
      <div class="info-row"><span class="info-key">Website</span><span class="info-val">${c.website?`<a href="https://${c.website}" target="_blank" style="color:var(--blu)">${c.website}</a>`:'—'}</span></div>
      <div class="info-row"><span class="info-key">Data Source</span><span class="info-val">${c.source}</span></div>
      <div class="info-row"><span class="info-key">Coordinates</span><span class="info-val">${c.lat.toFixed(4)}, ${c.lng.toFixed(4)}</span></div>
      <div style="margin-top:14px;margin-bottom:4px">
        <div style="font-size:11px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">Likely Service Needs</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${companyNeeds(c.industry).map(n=>`<span style="font-family:var(--fm);font-size:10px;padding:4px 10px;border-radius:99px;background:${PROVIDER_INDUSTRIES.includes(n)?'var(--ora-d)':'var(--blu-bg)'};color:${PROVIDER_INDUSTRIES.includes(n)?'var(--ora)':'var(--blu)'};border:1px solid ${PROVIDER_INDUSTRIES.includes(n)?'rgba(249,115,22,.25)':'rgba(37,99,235,.2)'}">${n}${PROVIDER_INDUSTRIES.includes(n)?' ✓':''}</span>`).join('')}
        </div>
        <div style="font-size:11px;color:var(--t3);margin-top:6px">Services marked ✓ match your specialties.</div>
      </div>
      <div style="margin-top:16px;padding:12px;background:var(--bg);border-radius:var(--r);border:1px solid var(--bdr)">
        <div style="font-size:11px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:8px">Match Analysis</div>
        <div style="font-size:12px;color:var(--t2);line-height:1.7">
          ${grade.g==='A'?`<span style="color:var(--grn)">Strong match</span> — this industry (${c.industry}) directly overlaps with your listed services. High priority claim.`
          :grade.g==='B'?`<span style="color:var(--blu)">Moderate match</span> — adjacent industry with potential need for ${PROVIDER_INDUSTRIES[0]}. Worth reaching out.`
          :`<span style="color:var(--t3)">Weak match</span> — outside your core industries. You may still be able to provide value but competition is lower priority.`}
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:18px">
        ${!claimed?`<button class="btn btn-ora" onclick="claimLead(${c.id},this);document.getElementById('comp-modal').remove()"><i data-lucide="zap" style="width:14px;height:14px;stroke-width:2.5;vertical-align:-2px"></i> Claim — Send Intro</button>`:`<button class="btn btn-grn" disabled>&#10003; Already Claimed</button>`}
        <button class="btn" onclick="document.getElementById('comp-modal').remove()">Close</button>
      </div>
    </div>
  </div>`;
  el.addEventListener('click',e=>{ if(e.target===el) el.remove(); });
  document.body.appendChild(el);
  lucide.createIcons();
}

function renderAnalytics(){
  // Bar chart
  const bc=document.getElementById('p-bar-chart'); if(!bc) return;
  const months=[
    {lbl:'Jan',m:6,c:2},{lbl:'Feb',m:8,c:4},{lbl:'Mar',m:7,c:3},{lbl:'Apr',m:11,c:5},{lbl:'May',m:9,c:4},{lbl:'Jun',m:6,c:3},
  ];
  const maxM=Math.max(...months.map(x=>x.m));
  bc.innerHTML='';
  months.forEach((mo,idx)=>{
    const mh=Math.round((mo.m/maxM)*100), ch=Math.round((mo.c/maxM)*100);
    bc.innerHTML+=`
    <div class="bar-wrap">
      <div style="position:relative;width:100%;display:flex;gap:4px;align-items:flex-end;height:100%">
        <div class="bar" data-h="${mh}" style="background:var(--ora);opacity:.75;height:0%;transition:height .55s ${idx*.09}s cubic-bezier(.16,1,.3,1)">
          <span class="bar-val">${mo.m}</span>
        </div>
        <div class="bar" data-h="${ch}" style="background:var(--grn);height:0%;transition:height .55s ${idx*.09+.04}s cubic-bezier(.16,1,.3,1)"></div>
      </div>
      <div class="bar-lbl">${mo.lbl}</div>
    </div>`;
  });
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    bc.querySelectorAll('[data-h]').forEach(b=>{b.style.height=b.dataset.h+'%'});
  }));
  // Funnel
  const fn=document.getElementById('p-funnel'); if(!fn) return;
  const steps=[
    {lbl:'Matches received',v:47,pct:100,c:'var(--ora)'},
    {lbl:'Leads claimed',v:21,pct:44,c:'var(--blu)'},
    {lbl:'Intros opened',v:14,pct:30,c:'var(--pur)'},
    {lbl:'Replied',v:8,pct:17,c:'var(--amb)'},
    {lbl:'Met / demo',v:5,pct:11,c:'var(--tel)'},
    {lbl:'Won',v:3,pct:6,c:'var(--grn)'},
  ];
  fn.innerHTML='';
  steps.forEach((s,idx)=>{
    fn.innerHTML+=`<div class="funnel-row">
      <span class="funnel-lbl">${s.lbl}</span>
      <div class="funnel-bar-wrap"><div class="funnel-bar" data-w="${s.pct}" style="width:0%;background:${s.c};opacity:.75;transition:width .5s ${idx*.06}s cubic-bezier(.16,1,.3,1)"></div></div>
      <span class="funnel-val">${s.v}</span>
      <span class="funnel-pct">${s.pct}%</span>
    </div>`;
  });
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    fn.querySelectorAll('[data-w]').forEach(b=>{b.style.width=b.dataset.w+'%'});
  }));
  // Industry breakdown
  const ib=document.getElementById('p-ind-breakdown'); if(!ib) return;
  const inds=[
    {ind:'Construction',n:12},{ind:'Legal Services',n:9},{ind:'Commercial Real Estate',n:8},
    {ind:'Healthcare',n:6},{ind:'Manufacturing',n:5},{ind:'Other',n:7},
  ];
  ib.innerHTML='';
  const maxN=Math.max(...inds.map(x=>x.n));
  inds.forEach((i,idx)=>{
    const w=Math.round((i.n/maxN)*100);
    ib.innerHTML+=`<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--bdr)">
      <span style="font-size:11px;color:var(--t2);width:150px;flex-shrink:0">${indIcon(i.ind)} ${i.ind}</span>
      <div style="flex:1;height:8px;background:var(--bg);border-radius:99px;overflow:hidden">
        <div data-w="${w}" style="height:100%;border-radius:99px;background:var(--ora);opacity:.75;width:0%;transition:width .5s ${idx*.06}s ease"></div>
      </div>
      <span style="font-family:var(--fm);font-size:11px;font-weight:600;width:20px;text-align:right">${i.n}</span>
    </div>`;
  });
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    ib.querySelectorAll('[data-w]').forEach(b=>{b.style.width=b.dataset.w+'%'});
  }));
  lucide.createIcons();
}

function claimLead(id, btn){
  if(btn){
    btn.disabled=true;
    btn.style.cssText='transition:transform .13s ease,opacity .13s ease,background .13s ease;background:#16a34a;transform:scale(.8);opacity:0;pointer-events:none';
  }
  setTimeout(()=>{
    pClaimedIds.add(id);
    const c=FAKE_COMPANIES.find(x=>x.id===id);
    toast('Claimed '+c.name+' — intro sent!','ok');
    renderProviderDash();
    renderMatches();
    renderKanban();
    updateMatchBadge();
  },140);
}

function passLead(id){
  pPassedIds.add(id);
  const c=FAKE_COMPANIES.find(x=>x.id===id);
  toast('Passed on '+c.name,'warn');
  renderMatches();
  updateMatchBadge();
}

function updateMatchBadge(){
  const n=FAKE_COMPANIES.filter(c=>!pClaimedIds.has(c.id)&&!pPassedIds.has(c.id)).length;
  const b=document.getElementById('p-matches-badge');
  if(b){b.textContent=n;b.style.display=n?'':'none';}
}

function pMatchFilter(f, btn){
  pMatchFilter_active=f;
  document.querySelectorAll('#p-matches .fr-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  renderMatches();
}

function makeMarkerIcon(co){
  const grade=leadGrade(co.industry);
  const claimed=pClaimedIds.has(co.id);
  const passed=pPassedIds.has(co.id);
  const competitor=pCompetitorClaimed.has(co.id);
  const within=mapInRadius(co.lat,co.lng);
  const indColor=IND_MAP_COLORS[co.industry]||'#64748B';

  let color,size;
  if(competitor){color='#DC2626';size=15;}
  else if(claimed){color='#16A34A';size=grade.g==='A'?20:grade.g==='B'?15:12;}
  else if(passed||!within){color='#94A3B8';size=9;}
  else{color=indColor;size=grade.g==='A'?22:grade.g==='B'?17:13;}

  const isNew=!competitor&&!claimed&&within&&!passed;
  const dim=(passed||!within)&&!competitor&&!claimed;
  const showGrade=size>=14&&!dim;

  // All elements fill their container exactly via inset:0
  // Ring expands outward from center via CSS animation (no translate math needed)
  const ring=isNew?`<span class="mp-ring" style="background:${color}"></span>`:'';
  const dot=`<span class="mp-dot" style="background:${color};border-width:${size>10?2.5:1.5}px;box-shadow:0 2px 10px ${color}55${dim?';opacity:.32':''}"></span>`;
  const grd=showGrade?`<span class="mp-grade" style="font-size:${Math.max(7,Math.round(size*.46))}px">${grade.g}</span>`:'';

  return L.divIcon({
    className:'map-pin-wrap',
    html:ring+dot+grd,
    iconSize:[size,size],
    iconAnchor:[size/2,size/2],
    popupAnchor:[0,-size/2]
  });
}

function initProviderMap(){
  if(pMapInited) return; pMapInited=true;
  const CENTER=[41.8828,-87.6233];

  const map=L.map('leafletMap',{zoomControl:false}).setView([41.915,-87.665],11);
  L.control.zoom({position:'topright'}).addTo(map);

  // CartoDB Voyager — much more readable tile layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains:'abcd',maxZoom:20
  }).addTo(map);

  // Your coverage circle
  L.circle(CENTER,{radius:16093,color:'#F97316',fillColor:'#F97316',fillOpacity:.07,weight:2.5,dashArray:'8,5'}).addTo(map);

  // Competitor territory circles
  L.circle([41.889,-87.632],{radius:12875,color:'#2563EB',fillColor:'#2563EB',fillOpacity:.05,weight:1.5,dashArray:'5,7'})
    .addTo(map).bindTooltip('<b>Chen &amp; Associates Law</b><br>8-mile service radius',{sticky:true});
  L.circle([41.921,-87.648],{radius:11265,color:'#0891B2',fillColor:'#0891B2',fillOpacity:.05,weight:1.5,dashArray:'5,7'})
    .addTo(map).bindTooltip('<b>Great Lakes Accounting</b><br>7-mile service radius',{sticky:true});

  // Your location label pin
  L.marker(CENTER,{icon:L.divIcon({className:'',
    html:'<div style="background:#F97316;color:#fff;padding:5px 12px;border-radius:99px;font-size:11px;font-weight:700;white-space:nowrap;box-shadow:0 3px 12px rgba(249,115,22,.55);border:2px solid rgba(255,255,255,.7);font-family:Inter,sans-serif">&#9878; Rivera Legal &mdash; You</div>',
    iconAnchor:[80,14]})}).addTo(map);

  // Competitor label pins
  [{name:'Chen &amp; Assoc. Law',lat:41.889,lng:-87.632,color:'#2563EB'},
   {name:'Great Lakes Acctg.',lat:41.921,lng:-87.648,color:'#0891B2'}].forEach(cp=>{
    L.marker([cp.lat,cp.lng],{icon:L.divIcon({className:'',
      html:`<div style="background:${cp.color};color:#fff;padding:4px 10px;border-radius:99px;font-size:10px;font-weight:700;white-space:nowrap;box-shadow:0 2px 8px ${cp.color}66;border:2px solid rgba(255,255,255,.6);font-family:Inter,sans-serif">&otimes; ${cp.name}</div>`,
      iconAnchor:[58,14]})}).addTo(map);
  });

  // Build all company markers
  pMapMarkers={};
  FAKE_COMPANIES.forEach(co=>{
    const marker=L.marker([co.lat,co.lng],{icon:makeMarkerIcon(co)}).addTo(map);

    const grade=leadGrade(co.industry);
    const cat=pCompetitorClaimed.has(co.id)?'competitor':pClaimedIds.has(co.id)?'claimed':(pPassedIds.has(co.id)||!mapInRadius(co.lat,co.lng))?'out':'new';
    const statusLabels={new:'Available to claim',claimed:'Claimed by you',competitor:'Competitor claimed',out:'Out of range'};

    marker.bindTooltip(`<div style="font-family:Inter,sans-serif"><b style="font-size:12px">${co.name}</b><br><span style="color:#64748B;font-size:11px">${co.industry}</span><br><span style="font-size:10px;font-weight:600;color:${cat==='new'?'#F97316':cat==='claimed'?'#16A34A':cat==='competitor'?'#DC2626':'#94A3B8'}">${statusLabels[cat]}</span> &bull; Grade ${grade.g}</div>`,{sticky:true,offset:[10,0]});
    marker.on('click',()=>showMapPanel(co));
    pMapMarkers[co.id]=marker;
  });

  // Update filter chip counts
  updateMapCounts();

  // Bottom-right legend (collapsible)
  const legend=L.control({position:'bottomright'});
  legend.onAdd=function(){
    const d=L.DomUtil.create('div','map-legend-ctrl');
    const dot=(c,op)=>`<span style="width:10px;height:10px;border-radius:50%;background:${c};${op?'opacity:'+op+';':''}border:2px solid #fff;box-shadow:0 0 0 1px ${c}44;display:inline-block;flex-shrink:0"></span>`;
    const newPin=`<span style="position:relative;display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;flex-shrink:0"><span style="position:absolute;inset:0;border-radius:50%;background:#F97316;animation:map-ping 2s ease-out infinite"></span><span style="position:absolute;inset:1px;border-radius:50%;background:#F97316;border:1.5px solid #fff;z-index:2"></span></span>`;
    const dash=(c)=>`<span style="width:18px;height:0;border-top:2.5px dashed ${c};display:inline-block;flex-shrink:0;margin-top:5px"></span>`;
    const row=(ico,lbl)=>`<div class="mlc-row"><div class="mlc-ico">${ico}</div><span class="mlc-lbl">${lbl}</span></div>`;
    const sec=(t)=>`<div class="mlc-sec">${t}</div>`;
    const grade=(s,lbl)=>`<div class="mlc-row"><div class="mlc-ico"><span style="width:${s}px;height:${s}px;border-radius:50%;background:#334155;border:2px solid #fff;display:inline-block;flex-shrink:0"></span></div><span class="mlc-lbl">${lbl}</span></div>`;
    const industries=[...new Set(FAKE_COMPANIES.map(c=>c.industry))];
    d.innerHTML=`
      <div class="mlc-header">
        <span class="mlc-title">Map Legend</span>
        <button class="mlc-toggle" onclick="this.closest('.map-legend-ctrl').classList.toggle('mlc-collapsed')" title="Collapse legend">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
        </button>
      </div>
      <div class="mlc-body">
        <p class="mlc-sub">Click any pin for details</p>
        ${sec('Company Status')}
        ${row(newPin,'<b>New</b> &mdash; available to claim')}
        ${row(dot('#16A34A'),'<b>Claimed</b> by you')}
        ${row(dot('#DC2626'),'<b>Competitor</b> claimed')}
        ${row(dot('#94A3B8',.38),'Out of range / passed')}
        ${sec('Pin Size = Lead Grade')}
        ${grade(18,'<b>A</b> &mdash; Best match')}
        ${grade(14,'<b>B</b> &mdash; Good match')}
        ${grade(10,'<b>C</b> &mdash; Possible match')}
        ${sec('Service Territories')}
        ${row(dash('#F97316'),'Rivera Legal <b>(you)</b>')}
        ${row(dash('#2563EB'),'Chen &amp; Assoc. Law')}
        ${row(dash('#0891B2'),'Great Lakes Acctg.')}
        ${sec('Pin Color = Industry')}
        ${industries.map(ind=>`<div class="mlc-row"><div class="mlc-ico"><span style="width:10px;height:10px;border-radius:50%;background:${IND_MAP_COLORS[ind]||'#94A3B8'};display:inline-block;border:1.5px solid #fff;flex-shrink:0"></span></div><span style="font-size:10px;color:#475569">${ind}</span></div>`).join('')}
      </div>`;
    L.DomEvent.disableClickPropagation(d);
    L.DomEvent.disableScrollPropagation(d);
    return d;
  };
  legend.addTo(map);

  // Escape key closes side panel
  if(pMapEscapeHandler) document.removeEventListener('keydown',pMapEscapeHandler);
  pMapEscapeHandler=e=>{if(e.key==='Escape')closeMapPanel();};
  document.addEventListener('keydown',pMapEscapeHandler);

  // First-time usage hint
  if(!pMapHintShown){pMapHintShown=true;setTimeout(()=>toast('Click any orange pulsing pin to see company details &amp; claim the lead','info'),900);}

  pMapInstance=map;
}

function updateMapCounts(){
  let n=0,cl=0,co=0,ou=0;
  FAKE_COMPANIES.forEach(c=>{
    if(pCompetitorClaimed.has(c.id)) co++;
    else if(pClaimedIds.has(c.id)) cl++;
    else if(pPassedIds.has(c.id)||!mapInRadius(c.lat,c.lng)) ou++;
    else n++;
  });
  const e=id=>document.getElementById(id);
  if(e('mc-new')) e('mc-new').textContent=n;
  if(e('mc-claimed')) e('mc-claimed').textContent=cl;
  if(e('mc-comp')) e('mc-comp').textContent=co;
  if(e('mc-out')) e('mc-out').textContent=ou;
}

function filterMapPins(btn,filter){
  if(!pMapInstance) return;
  document.querySelectorAll('.msb-chip').forEach(c=>c.classList.remove('on'));
  btn.classList.add('on');
  FAKE_COMPANIES.forEach(co=>{
    const m=pMapMarkers[co.id]; if(!m) return;
    const cat=pCompetitorClaimed.has(co.id)?'competitor':pClaimedIds.has(co.id)?'claimed':(pPassedIds.has(co.id)||!mapInRadius(co.lat,co.lng))?'out':'new';
    const show=filter==='all'||cat===filter;
    if(show){if(!pMapInstance.hasLayer(m)) pMapInstance.addLayer(m);}
    else{if(pMapInstance.hasLayer(m)) pMapInstance.removeLayer(m);}
  });
  if(filter!=='all') closeMapPanel();
}

function fitMapBounds(){
  if(!pMapInstance) return;
  const bounds=L.latLngBounds(FAKE_COMPANIES.map(c=>[c.lat,c.lng]));
  pMapInstance.fitBounds(bounds,{padding:[60,60]});
  toast('Map fitted to all 18 companies','info');
}

function showMapPanel(co){
  const needs=companyNeeds(co.industry);
  const grade=leadGrade(co.industry);
  const claimed=pClaimedIds.has(co.id);
  const passed=pPassedIds.has(co.id);
  const competitor=pCompetitorClaimed.has(co.id);
  const within=mapInRadius(co.lat,co.lng);
  const BASE=[41.8828,-87.6233];
  const distMi=Math.sqrt(Math.pow((co.lat-BASE[0])*69,2)+Math.pow((co.lng-BASE[1])*52,2)).toFixed(1);

  let cat,statusBadge,ctaHtml;
  if(competitor){
    cat='competitor';
    statusBadge='<span class="badge b-red">&otimes; Competitor Claimed</span>';
    ctaHtml='<button class="mcp-cta comp-btn" disabled>Claimed by Competitor</button>';
  } else if(claimed){
    cat='claimed';
    statusBadge='<span class="badge b-grn">&#10003; Claimed by You</span>';
    ctaHtml='<button class="mcp-cta claimed-btn" disabled>&#10003; Already Claimed</button>';
  } else if(passed||!within){
    cat='out';
    statusBadge=passed?'<span class="badge b-gray">Passed</span>':'<span class="badge b-gray">Out of Range</span>';
    ctaHtml=`<button class="mcp-cta out-btn" disabled>${passed?'Lead was passed':'Outside 10-mile area'}</button>`;
  } else {
    cat='new';
    statusBadge='<span class="badge b-ora">&#9889; New &mdash; Available</span>';
    ctaHtml=`<button class="mcp-cta claim" onclick="claimFromMap(${co.id})">&#9889; Claim This Lead</button>`;
  }

  const gc={A:{bg:'#F0FDF4',c:'#16A34A'},B:{bg:'#EFF6FF',c:'#2563EB'},C:{bg:'#F8FAFC',c:'#64748B'}};
  const gStyle=gc[grade.g];

  const html=`
    <div class="mcp-head">
      <div style="flex:1;min-width:0">
        <div class="mcp-name">${co.name}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px;align-items:center">
          ${statusBadge}
          <div style="width:26px;height:26px;border-radius:6px;background:${gStyle.bg};display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:800;color:${gStyle.c};border:1px solid ${gStyle.c}33;flex-shrink:0" title="Lead Grade">${grade.g}</div>
        </div>
      </div>
      <button class="mcp-close" onclick="closeMapPanel()">&times;</button>
    </div>
    <div class="mcp-body">
      <div>
        <div class="mcp-sec-lbl">Company Details</div>
        <div class="mcp-detail-card">
          <div class="mcp-row"><span class="mcp-key">Industry</span><span class="mcp-val">${co.industry}</span></div>
          <div class="mcp-row"><span class="mcp-key">Distance</span><span class="mcp-val" style="color:${within?'var(--grn)':'var(--t3)'}">${distMi} mi from base${within?'':' (out of range)'}</span></div>
          <div class="mcp-row"><span class="mcp-key">Address</span><span class="mcp-val">${co.address}</span></div>
          <div class="mcp-row"><span class="mcp-key">City/State</span><span class="mcp-val">${co.city}, ${co.state}</span></div>
          <div class="mcp-row"><span class="mcp-key">Employees</span><span class="mcp-val">${co.employees}</span></div>
          <div class="mcp-row"><span class="mcp-key">Registered</span><span class="mcp-val">${co.registered_date}</span></div>
          <div class="mcp-row"><span class="mcp-key">Source</span><span class="mcp-val">${co.source}</span></div>
          <div class="mcp-row"><span class="mcp-key">Website</span><span class="mcp-val">${co.website}</span></div>
        </div>
      </div>
      <div>
        <div class="mcp-sec-lbl">Likely Service Needs &mdash; <span style="color:var(--ora);font-weight:700">orange = your specialty</span></div>
        <div class="mcp-needs">
          ${needs.map(n=>`<span class="mcp-need${PROVIDER_INDUSTRIES.includes(n)?' match':''}">${n}${PROVIDER_INDUSTRIES.includes(n)?' &#10003;':''}</span>`).join('')}
        </div>
      </div>
      <div class="mcp-actions">
        ${ctaHtml}
        <button class="mcp-dismiss" onclick="closeMapPanel()">Close Panel</button>
      </div>
    </div>`;

  const content=document.getElementById('mcpContent');
  const help=document.getElementById('mcpHelp');
  content.innerHTML=html;
  content.style.display='flex';
  content.style.flexDirection='column';
  help.style.display='none';
  document.getElementById('mapPanel').classList.add('open');
  if(pMapMarkers[co.id]) pMapMarkers[co.id].setZIndexOffset(1000);
}

function closeMapPanel(){
  document.getElementById('mapPanel').classList.remove('open');
  const c=document.getElementById('mcpContent'); if(c){c.innerHTML='';c.style.display='none';}
  const h=document.getElementById('mcpHelp'); if(h) h.style.display='flex';
}

function claimFromMap(id){
  claimLead(id,null);
  refreshAllMapMarkers();
  updateMapCounts();
  const co=FAKE_COMPANIES.find(c=>c.id===id);
  if(co) showMapPanel(co);
}

function refreshAllMapMarkers(){
  if(!pMapInstance) return;
  FAKE_COMPANIES.forEach(co=>{
    const m=pMapMarkers[co.id]; if(!m) return;
    m.setIcon(makeMarkerIcon(co));
  });
}
