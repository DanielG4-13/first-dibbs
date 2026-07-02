// ── First Dibbs — Static Data ────────────────────────────

const IND_ICONS={'Construction':'hard-hat','Legal Services':'scale','Accounting/CPA':'calculator','IT Services':'monitor','Marketing':'megaphone','Commercial Real Estate':'building-2','Insurance':'shield','Financial Advisory':'trending-up','HR/Staffing':'users','Healthcare':'heart-pulse','default':'briefcase'};
const COLORS=['#3B82F6','#8B5CF6','#10B981','#F59E0B','#EF4444','#06B6D4','#6366F1','#EC4899'];

// Industry color palette for map markers
const IND_MAP_COLORS={
  'Construction':'#F97316','Legal Services':'#2563EB','Professional Services':'#6366F1',
  'Food & Beverage':'#D97706','Healthcare':'#16A34A','Technology':'#7C3AED',
  'Manufacturing':'#64748B','Commercial Real Estate':'#0891B2','Marketing':'#EC4899',
  'HR/Staffing':'#8B5CF6','Insurance':'#DC2626','Financial Advisory':'#BE185D',
  'Arts & Media':'#F59E0B','Automotive':'#78716C','Entertainment':'#14B8A6','default':'#94A3B8'
};

// What services each industry type typically needs when newly registered
const INDUSTRY_NEEDS={
  'Construction':         ['Legal Services','Insurance','Accounting/CPA','IT Services'],
  'Food & Beverage':      ['Legal Services','Accounting/CPA','Insurance','Marketing'],
  'Healthcare':           ['Legal Services','Accounting/CPA','IT Services','HR/Staffing'],
  'Technology':           ['Legal Services','Accounting/CPA','HR/Staffing','IT Services'],
  'Manufacturing':        ['Legal Services','Insurance','Accounting/CPA','HR/Staffing'],
  'Professional Services':['Legal Services','Accounting/CPA','IT Services'],
  'Commercial Real Estate':['Legal Services','Accounting/CPA','Financial Advisory'],
  'Marketing':            ['Legal Services','Accounting/CPA','IT Services'],
  'HR/Staffing':          ['Legal Services','Accounting/CPA'],
  'Arts & Media':         ['Legal Services','Accounting/CPA','Marketing'],
  'Insurance':            ['Legal Services','Accounting/CPA'],
  'Financial Advisory':   ['Legal Services','Accounting/CPA'],
  'Automotive':           ['Legal Services','Insurance','Accounting/CPA'],
  'Entertainment':        ['Legal Services','Insurance','Marketing','Accounting/CPA'],
  'Retail':               ['Legal Services','Accounting/CPA','IT Services','Marketing'],
  'default':              ['Legal Services','Accounting/CPA'],
};

const PROVIDER_INDUSTRIES=['Legal Services','Commercial Real Estate','Healthcare'];

const FAKE_COMPANIES=[
  {id:1, name:'Lakefront Structural LLC',         industry:'Construction',          city:'Chicago',   state:'IL', registered_date:'2025-06-05', address:'2244 N. Clybourn Ave',      lat:41.921, lng:-87.641, source:'SOS',      employees:'2–5',   website:'lakefrontstructural.com',    status:'new'},
  {id:2, name:'Meridian Consulting Group',         industry:'Professional Services', city:'Evanston',  state:'IL', registered_date:'2025-06-05', address:'800 Davis St',              lat:42.045, lng:-87.686, source:'SOS',      employees:'1–2',   website:'meridianconsulting.co',      status:'new'},
  {id:3, name:'Roscoe Village Roasters LLC',       industry:'Food & Beverage',       city:'Chicago',   state:'IL', registered_date:'2025-06-04', address:'2148 W. Roscoe St',         lat:41.943, lng:-87.675, source:'Cook Co',  employees:'6–10',  website:'roscoevillageroasters.com',  status:'claimed'},
  {id:4, name:'Oak Park Family Wellness PC',       industry:'Healthcare',            city:'Oak Park',  state:'IL', registered_date:'2025-06-04', address:'717 Lake St',               lat:41.886, lng:-87.796, source:'SOS',      employees:'3–5',   website:'',                          status:'new'},
  {id:5, name:'Bridgeport Fabricators Inc',        industry:'Manufacturing',         city:'Chicago',   state:'IL', registered_date:'2025-06-03', address:'3100 S. Halsted St',        lat:41.837, lng:-87.646, source:'Cook Co',  employees:'11–25', website:'bridgeportfab.com',          status:'claimed'},
  {id:6, name:'Wicker Park Talent LLC',            industry:'HR/Staffing',           city:'Chicago',   state:'IL', registered_date:'2025-06-02', address:'1520 N. Damen Ave',         lat:41.909, lng:-87.677, source:'SOS',      employees:'1–2',   website:'',                          status:'passed'},
  {id:7, name:'Fulton Market Strategies',          industry:'Marketing',             city:'Chicago',   state:'IL', registered_date:'2025-06-01', address:'955 W. Fulton Market',      lat:41.886, lng:-87.651, source:'SOS',      employees:'2–5',   website:'fultonmktstrategies.com',    status:'new'},
  {id:8, name:'North Shore Realty Partners',       industry:'Commercial Real Estate',city:'Wilmette',  state:'IL', registered_date:'2025-05-31', address:'1203 Wilmette Ave',         lat:42.073, lng:-87.728, source:'SOS',      employees:'3–8',   website:'northshorerealty.partners',  status:'claimed'},
  {id:9, name:'Logan Square Tech Co.',             industry:'Technology',            city:'Chicago',   state:'IL', registered_date:'2025-05-30', address:'2756 N. Milwaukee Ave',     lat:41.932, lng:-87.705, source:'SOS',      employees:'2–4',   website:'logantech.io',               status:'new'},
  {id:10,name:'Pilsen Creative Studios LLC',       industry:'Arts & Media',          city:'Chicago',   state:'IL', registered_date:'2025-05-29', address:'1800 S. Halsted St',        lat:41.856, lng:-87.647, source:'Cook Co',  employees:'1–3',   website:'',                          status:'passed'},
  {id:11,name:'River North PR Agency Inc',         industry:'Marketing',             city:'Chicago',   state:'IL', registered_date:'2025-05-28', address:'444 N. Michigan Ave',       lat:41.889, lng:-87.624, source:'SOS',      employees:'4–8',   website:'rivernorthpr.com',           status:'new'},
  {id:12,name:'Andersonville Bistro LLC',          industry:'Food & Beverage',       city:'Chicago',   state:'IL', registered_date:'2025-05-27', address:'5225 N. Clark St',          lat:41.978, lng:-87.666, source:'Cook Co',  employees:'6–15',  website:'',                          status:'new'},
  {id:13,name:'South Loop Dental Group PC',        industry:'Healthcare',            city:'Chicago',   state:'IL', registered_date:'2025-05-26', address:'1234 S. Michigan Ave',      lat:41.866, lng:-87.623, source:'SOS',      employees:'5–10',  website:'southloopdental.com',        status:'claimed'},
  {id:14,name:'Evanston Creative Studios',         industry:'Arts & Media',          city:'Evanston',  state:'IL', registered_date:'2025-05-25', address:'620 Davis St',              lat:42.045, lng:-87.688, source:'SOS',      employees:'2–5',   website:'',                          status:'new'},
  {id:15,name:'Oak Park Insurance Brokers LLC',    industry:'Insurance',             city:'Oak Park',  state:'IL', registered_date:'2025-05-24', address:'228 Harrison St',           lat:41.882, lng:-87.795, source:'SOS',      employees:'3–6',   website:'opinsbrokers.com',           status:'new'},
  {id:16,name:'Humboldt Park Auto Service LLC',    industry:'Automotive',            city:'Chicago',   state:'IL', registered_date:'2025-05-23', address:'3601 W. North Ave',         lat:41.909, lng:-87.719, source:'Cook Co',  employees:'4–8',   website:'',                          status:'passed'},
  {id:17,name:'Lincoln Park Fitness Studio LLC',   industry:'Healthcare',            city:'Chicago',   state:'IL', registered_date:'2025-05-22', address:'900 W. Armitage Ave',       lat:41.918, lng:-87.648, source:'SOS',      employees:'3–7',   website:'lpfitstudio.com',            status:'new'},
  {id:18,name:'Skokie Solutions Group Inc',        industry:'Technology',            city:'Skokie',    state:'IL', registered_date:'2025-05-21', address:'5215 Old Orchard Rd',       lat:42.016, lng:-87.741, source:'SOS',      employees:'5–12',  website:'skokiesolutions.com',        status:'claimed'},
];

const FAKE_PROVIDERS=[
  {id:1,name:'Rivera Legal Group',owner:'Marcus Rivera',cat:'Legal Services',city:'Loop, Chicago',rating:4.9,reviews:84,badge:'Top Rated',intro:"Hi there! I'm Marcus Rivera, managing attorney at Rivera Legal Group. We specialize in business formation, commercial contracts, and compliance for Chicago businesses. Congrats on your registration — let me offer you a free 30-min consultation!",phone:'(312) 555-0142',website:'riveralegalgroup.com',years:12,status:'accepted'},
  {id:2,name:'Premier CPA Partners',owner:'Diana Chen',cat:'Accounting/CPA',city:'River North, Chicago',rating:4.8,reviews:61,badge:'Verified',intro:"Congratulations on starting Lakefront Structural! I'm Diana Chen at Premier CPA Partners. We help new businesses set up their books, handle payroll, and file taxes correctly from day one — saving you headaches down the road. Happy to chat any time.",phone:'(312) 555-0271',website:'premiercpa.com',years:9,status:'new'},
  {id:3,name:'TechForward IT Solutions',owner:'Kevin Park',cat:'IT Services',city:'West Loop, Chicago',rating:4.7,reviews:43,badge:'Verified',intro:"Hey! Kevin Park here from TechForward. We set up networks, cloud systems, and cybersecurity for small businesses in Chicago. A solid IT foundation from day one will save you a lot of trouble. I'd love to show you what we've done for other construction firms.",phone:'(312) 555-0389',website:'techforwardit.com',years:6,status:'accepted'},
  {id:4,name:'Northshore Insurance Agency',owner:'Beth Kowalski',cat:'Insurance',city:'Evanston, IL',rating:4.6,reviews:38,badge:'',intro:"Hi! Beth here from Northshore Insurance. New construction companies have unique liability needs — I've helped dozens of Chicago-area contractors get the right coverage at a fair price. I'd love to do a free risk assessment for Lakefront Structural.",phone:'(847) 555-0114',website:'northshoreinsurance.com',years:14,status:'new'},
  {id:5,name:'Fulton Financial Advisors',owner:'James Okafor',cat:'Financial Advisory',city:'Fulton Market, Chicago',rating:4.5,reviews:29,badge:'',intro:"James Okafor at Fulton Financial. Getting your business banking, credit lines, and financial planning right early can make a huge difference. I work specifically with new businesses — let's set up a call.",phone:'(312) 555-0456',website:'fultonfinancial.com',years:7,status:'new'},
  {id:6,name:'BlastMail Marketing',owner:'Tanya Ross',cat:'Marketing',city:'Wicker Park, Chicago',rating:3.9,reviews:12,badge:'',intro:"Hey, Tanya here! We do email blasts, social media, and SEO for small businesses. Check out our website and let us know if you want a free marketing audit!",phone:'(773) 555-0201',website:'blastmail.co',years:2,status:'declined'},
  {id:7,name:'Midwest HR Consulting',owner:'Priya Sharma',cat:'HR/Staffing',city:'Naperville, IL',rating:4.4,reviews:22,badge:'',intro:"Hi! Priya from Midwest HR. As you grow and hire, having solid HR processes in place is key. From offer letters to employee handbooks, we handle it all. Let me know if you'd like to connect.",phone:'(630) 555-0177',website:'midwesthr.com',years:5,status:'new'},
  {id:8, name:'Loop Commercial Realty',     owner:'Dennis Waugh',    cat:'Commercial Real Estate', city:'Loop, Chicago',       rating:4.7,reviews:55, badge:'Top Rated', intro:"Dennis Waugh from Loop Commercial Realty. If you are still looking for your permanent office or workshop space, I specialize in finding spots for construction and trades businesses. Happy to help you find the right home for Lakefront Structural.",phone:'(312) 555-0533',website:'loopcommercial.com',   years:18,status:'new'},
  {id:9, name:'Atlas Payroll Services',     owner:'Nadia Williams',  cat:'Accounting/CPA',         city:'Evanston, IL',        rating:4.6,reviews:31, badge:'',           intro:"Hi Jamie! Nadia from Atlas Payroll. Getting payroll set up correctly from the start prevents a lot of headaches down the road. I specialize in new businesses and can have you running in under a day. Quick call?",phone:'(847) 555-0233',website:'atlaspayroll.com',     years:8, status:'new'},
  {id:10,name:'Breakthrough Marketing Co.', owner:'Carlos Mendez',   cat:'Marketing',              city:'Bucktown, Chicago',   rating:4.3,reviews:19, badge:'',           intro:"Hey! Carlos at Breakthrough Marketing. We do logo design, branding, and social media for new Chicago businesses. Would love to help you build a strong brand for Lakefront Structural from day one.",phone:'(773) 555-0344',website:'breakthroughmktg.com', years:4, status:'new'},
  {id:11,name:'Skyline Business Law',       owner:'Fatima Al-Hassan',cat:'Legal Services',         city:'River North, Chicago',rating:4.8,reviews:67, badge:'Top Rated',  intro:"Hi! Fatima here from Skyline Business Law. We focus exclusively on small business legal needs — formation, contracts, employment agreements, and IP protection. Happy to offer a free initial consult for Lakefront Structural.",phone:'(312) 555-0677',website:'skylinebizlaw.com',   years:11,status:'new'},
  {id:12,name:'Midwest Cloud IT',           owner:'Tom Radcliffe',   cat:'IT Services',            city:'Naperville, IL',      rating:4.5,reviews:28, badge:'',           intro:"Tom from Midwest Cloud IT here. We specialize in cloud systems and cybersecurity for construction and trades companies. Secure file sharing, field-to-office connectivity, device management — happy to put together a custom proposal.",phone:'(630) 555-0188',website:'midwestcloudit.com',   years:6, status:'new'},
];
