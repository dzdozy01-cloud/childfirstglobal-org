/* ChildFirst Global - application logic. Registration in progress: no invented charity numbers, partners, testimonials or impact figures. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const IMG={
hero:"https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1800&auto=format&fit=crop",
edu:"https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1400&auto=format&fit=crop",
edu2:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1400&auto=format&fit=crop",
health:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1400&auto=format&fit=crop",
food:"https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1400&auto=format&fit=crop",
play:"https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1400&auto=format&fit=crop",
community:"https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1400&auto=format&fit=crop",
books:"https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1400&auto=format&fit=crop",
classroom:"https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=1400&auto=format&fit=crop",
meal:"https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?q=80&w=1400&auto=format&fit=crop"};
const ic={
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/></svg>',
shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z"/><path d="m9 11.5 2 2 4-4.5"/></svg>',
bowl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11h18a9 9 0 0 1-18 0z"/><path d="M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4M17 8c0-1.5 1.5-1.5 1.5-3"/></svg>',
users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><circle cx="17.5" cy="9" r="2.8"/><path d="M16 15.2c2.6.3 4.7 1.9 5.5 4.8"/></svg>',
globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg>'};
const PROGRAMMES=[
{id:"education",icon:"book",title:"Education & Learning",img:IMG.edu,short:"School fees and materials, literacy, scholarships and digital learning so children can stay in school and thrive.",problem:"Cost, distance and lack of materials keep many vulnerable children out of school or cause them to fall behind - with lifelong consequences for literacy, income and health.",objectives:["Remove practical barriers to enrolment and attendance","Equip learners and teachers with essential materials","Strengthen foundational literacy and numeracy"],activities:["School fees and educational support (where locally appropriate)","Learning materials and school supplies","Scholarships for disadvantaged learners","Literacy programmes and reading support","Digital learning opportunities where infrastructure allows"],beneficiaries:"Children of primary and secondary school age in underserved communities, prioritised by need and verified through local partners.",outcomes:["Enrolment and attendance","Foundational literacy and numeracy progress","Completion and transition rates"],fund:"Education & Learning"},
{id:"healthcare",icon:"heart",title:"Healthcare & Nutrition",img:IMG.health,short:"Medical assistance, nutrition programmes, clean water, hygiene and preventive healthcare.",problem:"Preventable illness, malnutrition and poor water and hygiene undermine children's health, attendance and development.",objectives:["Improve access to essential healthcare","Tackle undernutrition through practical support","Promote clean water, hygiene and prevention"],activities:["Medical assistance and referral pathways","Nutrition programmes and supplementation via partners","Clean water and hygiene initiatives","Preventive healthcare and health education"],beneficiaries:"Children and their families in communities with limited healthcare access, identified through partner assessments.",outcomes:["Healthcare visits completed","Nutrition and growth indicators (partner-measured)","Hygiene practices adopted"],fund:"Healthcare & Nutrition"},
{id:"protection",icon:"shield",title:"Child Protection & Welfare",img:IMG.play,short:"Safeguarding, psychosocial and family support, and safe environments - protection is never optional.",problem:"Vulnerable children face heightened risks of abuse, exploitation, neglect and family breakdown without protection systems around them.",objectives:["Strengthen safeguarding in every activity we fund","Support families to care safely for their children","Connect children at risk to specialist services"],activities:["Child safeguarding standards across all partners","Support for vulnerable children and families","Psychosocial and family support via qualified providers","Access to safe community environments"],beneficiaries:"Children identified as vulnerable by verified local protection partners. No public child profiles are ever published.",outcomes:["Safeguarding standards met by partners","Cases referred to specialist services","Family support plans completed"],fund:"Child Protection & Welfare"},
{id:"food",icon:"bowl",title:"Food & Basic Needs",img:IMG.food,short:"Food assistance, clothing, essential supplies and emergency relief for children and families in crisis.",problem:"Hunger and lack of basics prevent children from learning, staying healthy and feeling safe.",objectives:["Provide reliable food assistance where need is greatest","Cover essential clothing and household basics","Respond quickly and responsibly to emergencies"],activities:["Food assistance programmes","Clothing and essential supplies","Emergency relief in partnership with established responders"],beneficiaries:"Children and families facing food insecurity or emergency hardship, referred through verified channels.",outcomes:["Meals and food parcels delivered","Households reached","Emergency distributions completed"],fund:"Food & Basic Needs"},
{id:"community",icon:"users",title:"Community Development",img:IMG.community,short:"Educational infrastructure, community partnerships and sustainable child-welfare initiatives.",problem:"Lasting change for children requires stronger schools, services and communities - not one-off handouts.",objectives:["Invest in community infrastructure for children","Build local partnerships that last beyond a single grant","Support locally led, sustainable solutions"],activities:["Educational infrastructure support","Community partnerships and capacity building","Sustainable child welfare initiatives"],beneficiaries:"Whole communities in underserved areas, with children as the primary focus of every investment.",outcomes:["Infrastructure projects completed","Local partners strengthened","Community-led initiatives sustained"],fund:"Community Development"}];
const CAMPAIGNS=[
{id:"school-supplies",title:"School Supplies for a New Term",prog:"Education & Learning",img:IMG.books,target:7500,raised:0,deadline:"31 March 2027",status:"Planned",blurb:"Learning materials and school supplies for children starting a new term without the basics they need to participate fully.",problem:"Many children begin the school year without books, stationery or uniforms, and quickly fall behind their peers.",intervention:"Working through verified local education partners, this campaign will provide complete learning kits matched to each child's curriculum needs.",use:[["Learning materials & textbooks","65%"],["Stationery & school kits","20%"],["Delivery via verified partners","10%"],["Administration capped","5%"]],note:"Planning target. This campaign opens once registration and payment processing are complete; progress will then show verified donations only."},
{id:"healthy-start",title:"Healthy Start: Nutrition Kits",prog:"Healthcare & Nutrition",img:IMG.meal,target:6000,raised:0,deadline:"30 June 2027",status:"Planned",blurb:"Nutritional support for young children and mothers in underserved communities, delivered with healthcare partners.",problem:"Early malnutrition affects brain development, immunity and school readiness - often invisibly.",intervention:"Nutrition kits and regular health-check referrals through qualified local providers, with growth monitoring by partners.",use:[["Nutrition supplies","70%"],["Health screening referrals","15%"],["Partner delivery","10%"],["Administration capped","5%"]],note:"Planning target. Opens after registration and payment activation; verified figures only will be shown."},
{id:"safe-spaces",title:"Safe Spaces for Every Child",prog:"Child Protection & Welfare",img:IMG.play,target:9000,raised:0,deadline:"30 September 2027",status:"Planned",blurb:"Safe community spaces with trained, vetted facilitators where children can learn, play and be protected.",problem:"Children without safe spaces are more exposed to risk and have fewer opportunities to recover, learn and play.",intervention:"Fund safe-space provision run by verified protection partners, with safeguarding audits before any funding is released.",use:[["Safe-space delivery by partners","68%"],["Safeguarding training & audits","14%"],["Materials & equipment","12%"],["Administration capped","6%"]],note:"Planning target. Opens after registration and payment activation; safeguarding review precedes launch."}];
const PROJECTS=[
{id:"classroom-pilot",title:"Classroom Learning Support Pilot",country:"Pilot location to be confirmed",region:"Partner verification underway",cat:"Education & Learning",status:"Planned",img:IMG.classroom,target:18000,raised:0,start:"To be confirmed",end:"To be confirmed",desc:"A pilot providing learning materials, literacy support and teacher resources in a small number of underserved classrooms.",objectives:["Supply complete learning materials to participating classrooms","Run community literacy sessions","Measure attendance and literacy progress honestly"],partners:"No partner is named until agreements are signed and safeguarding checks complete."},
{id:"nutrition-pilot",title:"School Meals & Nutrition Pilot",country:"Pilot location to be confirmed",region:"Partner verification underway",cat:"Healthcare & Nutrition",status:"Planned",img:IMG.food,target:15000,raised:0,start:"To be confirmed",end:"To be confirmed",desc:"Nutritious school meals and hygiene education designed to improve attendance, concentration and health.",objectives:["Provide daily nutritious meals on school days","Combine meals with hygiene education","Track attendance and nutrition indicators via partners"],partners:"No partner is named until agreements are signed and safeguarding checks complete."},
{id:"safe-spaces-pilot",title:"Safe Spaces & Family Support Pilot",country:"Pilot location to be confirmed",region:"Partner verification underway",cat:"Child Protection & Welfare",status:"Planned",img:IMG.play,target:20000,raised:0,start:"To be confirmed",end:"To be confirmed",desc:"Safe spaces and family support delivered by qualified local protection organisations, with independent safeguarding oversight.",objectives:["Establish safe, supervised child spaces","Support families with psychosocial referrals","Apply strict safeguarding and consent standards"],partners:"No partner is named until agreements are signed and safeguarding checks complete."}];
const STORIES=[
{id:"founding-vision",cat:"Organisation News",title:"Why ChildFirst Global exists: our founding vision",date:"12 November 2026",author:"ChildFirst Global Team",img:IMG.community,excerpt:"Every child deserves a better tomorrow - but belief alone doesn't change a childhood. This is how we intend to turn conviction into accountable action.",body:["ChildFirst Global was founded on a simple conviction: every child deserves a better tomorrow, whatever their circumstances. That belief shapes everything we build - from the programmes we plan to the standards we will hold ourselves to.","We are establishing the foundation properly before we ask for public support at scale: registration in England & Wales, safeguarding-first policies, verified local partners, and payment processing that meets international standards. This takes patience, and we would rather build trust slowly than promise quickly.","As our first programmes launch, we will publish what we spend, what partners deliver, and what children and communities actually gain - verified numbers, openly reported."]},
{id:"registration-progress",cat:"Organisation Updates",title:"Registration progress: building ChildFirst Global the right way",date:"28 November 2026",author:"ChildFirst Global Team",img:IMG.edu2,excerpt:"An honest update on where we are: registration in progress, governance being established, and fundraising opening only when payment systems are properly approved.",body:["We are often asked when donations will open. The honest answer: when our registration and payment processing are complete and tested. Until then, we will not claim charitable or tax-exempt status anywhere, and we will not present a test checkout as a live one.","This page, our transparency commitments and our safeguarding standards are published now so supporters can scrutinise how we intend to operate before a single pound is raised.","We will announce our charity number and live donation channels openly once they are granted. Thank you for growing with us - carefully, and in the open."]},
{id:"safeguarding-commitment",cat:"Programme Announcements",title:"Our safeguarding commitment: children first, always",date:"5 December 2026",author:"Safeguarding Lead (designate)",img:IMG.shield||IMG.play,excerpt:"No programme is worth a child's safety. Our safeguarding standards govern photography, partnerships, data and every interaction with children.",body:["Child protection sits at the centre of ChildFirst Global - not as a policy document filed away, but as the operating standard for every programme, partner and photograph.","We never publish identifiable images of children without appropriate consent, never facilitate personal donor-to-child contact, and never expose a child's location or private details. Programme-level impact is reported instead of individual child profiles.","Our full Child Safeguarding Policy is available on this website and will be reviewed by qualified professionals before our first programme launches."]},
{id:"measuring-impact",cat:"Organisation News",title:"How we will measure impact - and publish only what's verified",date:"15 December 2026",author:"ChildFirst Global Team",img:IMG.edu,excerpt:"We will not headline invented statistics. Here is the measurement framework every ChildFirst programme will be judged against.",body:["It is easy to publish large numbers. It is harder - and more honest - to publish verified ones. As a new foundation, we have no legacy impact figures to report, and we will not invent any.","Each programme will define its outcomes before launch: attendance, literacy, nutrition indicators, safeguarding standards met. Partners report against those measures; we verify, aggregate and publish.","When our first verified results exist, they will appear here with methodology attached. Until then, this framework is our commitment."] }];
const FAQS=[
["What does ChildFirst Global do?","ChildFirst Global is an international children's welfare foundation in formation. Our mission is to improve the lives of vulnerable children worldwide through education, healthcare, nutrition, child protection, food and basic-needs support, and community development - delivered with verified local partners."],
["Who benefits from its programmes?","Vulnerable, disadvantaged, orphaned, neglected and underserved children, and the families and communities around them. Beneficiaries are identified through verified local partners; we never publish a public database of individual children."],
["Where does it work?","We are establishing our base in England & Wales and developing pilot programmes with partners whose safeguarding and delivery capacity is being verified. We only list locations once activities there are formally approved - we do not imply operations anywhere we are not established."],
["How can I donate?","Through the Donate page using crypto only: connect your wallet (WalletConnect), send manually to a published charity wallet address. Donations are recorded as pending until the charity verifies the transaction on-chain. Until charity wallet addresses are published in Admin → Crypto Wallets, wallet sending stays disabled and no payment is taken."],
["Can I make monthly donations?","Crypto donations are one-time, because blockchain payments cannot charge automatically each month. You are welcome to donate manually whenever you like, or set a reminder in your own wallet or exchange."],
["How are donations used?","Funds are allocated to the programme or campaign you choose (see Financial Transparency for our allocation policy). We publish income and expenditure once audited reporting begins, and campaign progress shows verified donations only."],
["Can I support a specific programme?","Yes. Use Sponsor a Programme to direct support to education, healthcare, nutrition, child protection, food & basic needs, community development or emergency relief. Contributions are pooled at programme level so every child is treated fairly."],
["Can I sponsor an individual child?","We do not offer one-to-one child sponsorship or personal access/communication with children. This protects children's privacy and safety. Programme-level sponsorship delivers fair, sustainable support."],
["How can I volunteer?","Complete the volunteer application on the Become a Volunteer page. Roles open as programmes launch; all child-facing roles require safeguarding expectations to be met."],
["How can my company partner with the organisation?","See Corporate Partnerships. We welcome corporate donations, project sponsorship, employee fundraising, in-kind contributions and institutional grants, subject to due diligence and our partnership policy."],
["How can I obtain a donation receipt?","Once live payments are active, the payment provider issues a confirmation and receipt by email for every successful donation, with a reference you can quote to us anytime."],
["Are donations tax-deductible / Gift Aid eligible?","Not yet, and we won't claim otherwise. UK Gift Aid and any US tax treatment will only be offered once the relevant registrations and recognitions are actually in place."],
["How does the organisation protect children?","Through a dedicated Child Safeguarding Policy, partner safeguarding audits, strict photography and consent rules, secure data handling, and a reporting route for concerns. See the Safeguarding page."],
["How can I contact the team?","Email hello@childfirstglobal.org or use the Contact page. We publish contact details only once they are established - no fabricated office addresses or phone numbers."]];
const money=(n,c="GBP")=>new Intl.NumberFormat("en-GB",{style:"currency",currency:c,maximumFractionDigits:n%1?2:0}).format(n);
const store={get(k,d=[]){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))},add(k,item){const a=this.get(k);a.push(item);this.set(k,a);return a}};
const allCampaigns=()=>[...store.get("cf_custom_campaigns"),...CAMPAIGNS];
const allProjects=()=>[...store.get("cf_custom_projects"),...PROJECTS];
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3600)}
window.toast=toast;window.demoLink=n=>{toast(n+" channel opens at launch - follow updates via our newsletter.");return false};
const ctaBand=()=>`<section style="padding-top:0"><div class="wrap"><div class="cta-band reveal"><h2>Every child deserves a better tomorrow.</h2><p>Join us as we build ChildFirst Global properly - registered, accountable, safeguarding-first, and ready to deliver real help to the children who need it most.</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn btn-gold" href="#/donate">Support ChildFirst Global</a><a class="btn btn-ghost" href="#/volunteer">Volunteer with us</a></div></div></div></section>`;
const pageHero=(crumb,title,sub)=>`<div class="page-hero"><div class="wrap"><div class="crumbs"><a href="#/">Home</a> · ${crumb}</div><h1>${title}</h1><p>${sub}</p></div></div>`;
const shareRow=(title)=>{const u=encodeURIComponent(location.href),t=encodeURIComponent(title);return `<div class="share-row" aria-label="Share"><span style="font-weight:800;color:var(--navy);align-self:center">Share:</span><a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a><a target="_blank" rel="noopener" href="https://wa.me/?text=${t}%20${u}">WhatsApp</a><a target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${u}">LinkedIn</a><a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${t}&url=${u}">X</a><a href="mailto:?subject=${t}&body=${u}">Email</a></div>`};
const newsForm=(id="")=>`<form class="newsletter news-form"><input type="email" required placeholder="Your email address" aria-label="Email for newsletter"><button class="btn btn-teal" type="submit">Subscribe</button></form><p class="hint">We email only about ChildFirst Global updates. Unsubscribe anytime; we never sell your data.</p>`;

/* ---------- PAGES ---------- */
function HomePage(){return `
<div class="hero"><div class="hero-bg"><img src="${IMG.hero}" alt="Smiling children together outdoors" onerror="this.remove()"></div>
<div class="hero-in"><div class="eyebrow" style="color:var(--gold)">International Children's Welfare Foundation · In Formation</div>
<h1>Every child deserves a <em>better tomorrow.</em></h1>
<p>ChildFirst Global supports vulnerable and underserved children worldwide with education, healthcare, nutrition, protection and the essentials every child needs to thrive.</p>
<div class="hero-cta"><a class="btn btn-donate" href="#/donate">Donate - help build what's next ♥</a><a class="btn btn-ghost" href="#/programmes">Explore our programmes</a></div>
<div class="hero-card"><div><b>Registration in progress</b><span>England &amp; Wales - number published once granted</span></div><div><b>Safeguarding first</b><span>Strict child-protection standards, always</span></div><div><b>Verified reporting only</b><span>No invented figures. Ever.</span></div></div></div></div>

<section><div class="wrap split"><div class="reveal"><div class="eyebrow">Who we are</div><h2>Building a children's foundation the right way</h2>
<p class="lead">ChildFirst Global is being established as an international humanitarian foundation for children who are orphaned, neglected, disadvantaged or simply underserved.</p>
<p>We are deliberately building registration, governance, safeguarding and payment systems before we scale fundraising - because children deserve organisations that are accountable, not just enthusiastic.</p>
<p><a class="btn btn-outline" href="#/about">Our story &amp; status</a></p></div>
<div class="reveal"><img class="round" src="${IMG.edu}" alt="Children learning with a teacher" loading="lazy" onerror="this.style.background='#cfe0ea'"></div></div></section>

<section class="section-soft"><div class="wrap"><div class="eyebrow">Our mission &amp; vision</div><h2>Why we exist</h2>
<div class="grid g2" style="margin-top:26px">
<div class="card reveal"><div class="card-body"><span class="tag">Our Mission</span><p class="quote" style="margin-top:14px">“To improve the lives of vulnerable children worldwide by supporting access to education, healthcare, nutritious food, safe environments, child protection, and opportunities for a better future.”</p><a href="#/mission" style="font-weight:800">Mission &amp; vision →</a></div></div>
<div class="card reveal"><div class="card-body"><span class="tag gold">Our Vision</span><p class="quote" style="margin-top:14px">“A world where every child - regardless of background or geography - can learn, be healthy, be safe, and look forward to tomorrow.”</p><a href="#/mission" style="font-weight:800">Our strategic objectives →</a></div></div></div></div></section>

<section><div class="wrap"><div class="center"><div class="eyebrow">What we will deliver</div><h2>Core programme areas</h2><p class="lead" style="max-width:700px;margin:0 auto 34px">Five programme pillars, each designed with verified local partners and measured against outcomes we publish.</p></div>
<div class="grid g3">${PROGRAMMES.slice(0,3).map(p=>progCard(p)).join("")}</div>
<div class="grid g2" style="margin-top:24px">${PROGRAMMES.slice(3).map(p=>progCard(p)).join("")}</div></div></section>

<section class="section-soft"><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:end;flex-wrap:wrap;gap:14px"><div><div class="eyebrow">Campaigns</div><h2>Featured campaigns</h2></div><a class="btn btn-outline btn-sm" href="#/campaigns">View all campaigns →</a></div>
<p class="muted">Campaigns open once registration and payment processing are complete. Targets below are planning figures; live progress will show verified donations only.</p>
<div class="grid g3" style="margin-top:24px">${allCampaigns().slice(0,3).map(c=>campCard(c)).join("")}</div></div></section>

<section><div class="wrap"><div class="eyebrow">Projects</div><h2>Current projects &amp; pilot locations</h2><p class="muted" style="max-width:760px">Our first pilot projects are in development. Locations are named publicly only once partner agreements and safeguarding reviews are complete - this protects children and partners alike.</p>
<div class="grid g3" style="margin-top:24px">${allProjects().map(p=>projCard(p)).join("")}</div>
<p style="margin-top:20px"><a class="btn btn-outline" href="#/where">Where we work →</a></p></div></section>

<section class="section-navy"><div class="wrap"><div class="eyebrow" style="color:var(--gold)">Impact - honestly</div><h2 style="color:#fff">Impact highlights: verified only</h2>
<p style="max-width:780px;color:#c8ddef">As a foundation in formation, we have no verified beneficiary totals to headline - and we will not invent any. What we can show is the measurement framework every programme will be judged by, and the commitment to publish real results with methodology.</p>
<div class="grid g4" style="margin-top:28px">
${[["Outcomes defined pre-launch","Every programme sets measurable outcomes before funding opens."],["Partner-reported, centrally verified","Local partners report; we verify against source records."],["Published with methodology","Figures appear with definitions, periods and caveats."],["Audited reporting","Annual reports follow our first financial year."]].map(x=>`<div class="kpi reveal" style="text-align:left"><b style="font-size:1.15rem;font-family:Manrope">${x[0]}</b><p class="muted" style="margin:8px 0 0">${x[1]}</p></div>`).join("")}
</div><p style="margin-top:24px"><a class="btn btn-gold" href="#/impact">Our measurement framework →</a></p></div></section>

<section><div class="wrap"><div class="eyebrow">How donations help</div><h2>Where your generosity goes</h2>
<div class="steps" style="margin-top:30px">
${[["You choose","One-time or regular giving to a programme or campaign you care about."],["We allocate transparently","Funds follow our published allocation policy, pooled fairly at programme level."],["Verified partners deliver","Vetted local organisations implement with safeguarding oversight."],["You see verified results","Progress, expenditure and outcomes reported openly - no inflated claims."]].map((s,i)=>`<div class="card reveal"><div class="card-body"><div class="step-num">${i+1}</div><h3>${s[0]}</h3><p class="muted">${s[1]}</p></div></div>`).join("")}
</div><div class="banner teal" style="margin-top:26px"><strong>Live giving status:</strong> payment processing activates after provider approval and testing. The donation form on this site currently runs in clearly labelled test mode - try the full flow, no real payment is taken. <a href="#/donate">Preview the donation experience →</a></div></div></section>

<section class="section-soft"><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:end;flex-wrap:wrap;gap:14px"><div><div class="eyebrow">Stories &amp; updates</div><h2>From the foundation</h2></div><a class="btn btn-outline btn-sm" href="#/stories">All stories →</a></div>
<div class="grid g3" style="margin-top:24px">${STORIES.slice(0,3).map(storyCard).join("")}</div></div></section>

<section><div class="wrap"><div class="grid g2">
<div class="card reveal"><div class="card-body"><div class="prog-icon">${ic.users}</div><h3>Volunteer with us</h3><p class="muted">Lend your skills - education, healthcare, fundraising, communications, operations. Roles open as programmes launch, all safeguarding-first.</p><a class="btn btn-teal btn-sm" href="#/volunteer">Become a volunteer</a></div></div>
<div class="card reveal"><div class="card-body"><div class="prog-icon">${ic.globe}</div><h3>Partner with us</h3><p class="muted">Companies, foundations, schools and healthcare organisations: sponsor projects, fundraise with your community, or give in-kind.</p><a class="btn btn-outline btn-sm" href="#/corporate">Corporate partnerships</a></div></div>
</div>
<div class="card reveal" style="margin-top:24px"><div class="card-body" style="display:grid;grid-template-columns:1fr 1fr;gap:24px" id="homeNews"><div><h3>Stay close to the mission</h3><p class="muted">Registration milestones, campaign launches and first-programme announcements. Join the founding supporter list.</p></div><div>${newsForm()}</div></div></div>
</div></section>
${ctaBand()}`}
function progCard(p){return `<article class="card reveal"><img class="ph" src="${p.img}" alt="${p.title}" loading="lazy"><div class="card-body"><div class="prog-icon">${ic[p.icon]}</div><h3>${p.title}</h3><p class="muted">${p.short}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><a class="btn btn-teal btn-sm" href="#/programme/${p.id}">Learn more</a><a class="btn btn-outline btn-sm" href="#/donate?fund=${encodeURIComponent(p.fund)}">Donate</a></div></div></article>`}
function campCard(c){const pct=c.target?Math.round((c.raised||0)/c.target*100):0;return `<article class="card reveal"><img class="ph" src="${c.img||IMG.books}" alt="${c.title}" loading="lazy"><div class="card-body"><span class="tag gold">${c.status||"Planned"}</span> <span class="tag">${c.prog}</span><h3 style="margin-top:10px">${c.title}</h3><p class="muted">${c.blurb}</p><div class="progress" aria-label="Progress ${pct}%"><i style="width:${pct}%"></i></div><div class="meta"><span>${money(c.raised||0)} raised (verified)</span><span>Target ${money(c.target)}</span></div><p class="hint">${c.note||""}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><a class="btn btn-donate btn-sm" href="#/campaign/${c.id}">Donate to this campaign</a><a class="btn btn-outline btn-sm" href="#/campaign/${c.id}">Details</a></div></div></article>`}
function projCard(p){return `<article class="card reveal"><img class="ph" src="${p.img||IMG.classroom}" alt="${p.title}" loading="lazy"><div class="card-body"><span class="tag navy">${p.status}</span> <span class="tag">${p.cat}</span><h3 style="margin-top:10px">${p.title}</h3><p class="muted">${p.desc}</p><div class="meta"><span>${p.country}</span><span>${money(p.target)} target</span></div><a class="btn btn-outline btn-sm" style="margin-top:12px" href="#/project/${p.id}">View project</a></div></article>`}
function storyCard(s){return `<article class="card reveal"><img class="ph" src="${s.img||IMG.community}" alt="" loading="lazy"><div class="card-body"><span class="tag">${s.cat}</span><h3 style="margin-top:10px"><a style="color:var(--navy)" href="#/story/${s.id}">${s.title}</a></h3><p class="muted">${s.excerpt}</p><p class="hint">${s.date} · ${s.author}</p></div></article>`}

function AboutPage(){return `${pageHero("About Us","About ChildFirst Global","Who we are, why we exist, and - honestly - where we are in becoming a registered international foundation.")}
<section><div class="wrap split"><div><h2>Our story</h2><p class="lead">ChildFirst Global began with a conviction shared by its founders: that a child's future should not be decided by their postcode, family income, or luck.</p><p>Too many children worldwide still miss school for want of fees or materials, miss meals, miss healthcare, and miss safety. We founded ChildFirst Global to help close those gaps - carefully, accountably, and in partnership with the communities closest to the need.</p><p>We are building the organisation in the open: governance first, safeguarding always, fundraising systems when properly approved, and verified results published as they are earned.</p></div>
<div><img class="round" src="${IMG.community}" alt="Community of people together" loading="lazy"></div></div></section>
<section class="section-soft"><div class="wrap"><h2>Our mission, vision &amp; values</h2><div class="grid g3" style="margin-top:24px">
<div class="card"><div class="card-body"><span class="tag">Mission</span><p style="margin-top:12px">To improve the lives of vulnerable children worldwide by supporting access to education, healthcare, nutritious food, safe environments, child protection, and opportunities for a better future.</p></div></div>
<div class="card"><div class="card-body"><span class="tag gold">Vision</span><p style="margin-top:12px">A world where every child can learn, be healthy, be safe, and look forward to tomorrow - regardless of where they are born.</p></div></div>
<div class="card"><div class="card-body"><span class="tag coral">Tagline</span><p class="quote" style="margin-top:12px;font-size:1.25rem">Every Child Deserves a Better Tomorrow.</p><p class="muted">It is also our operating test: does this decision make tomorrow better for a child?</p></div></div></div>
<h3 style="margin-top:40px">Core values</h3><div class="grid g4" style="margin-top:16px">${[["Children first","The child's best interests outweigh convenience, publicity and speed - always."],["Safeguarding non-negotiable","Protection standards govern every programme, partner and photograph."],["Honesty in reporting","Verified figures only. We publish gaps and failures as openly as successes."],["Dignity & partnership","Communities are partners, not props. Children are people, never marketing material."]].map(v=>`<div class="kpi reveal" style="text-align:left"><b style="font-family:Manrope;font-size:1.05rem">${v[0]}</b><p class="muted" style="margin-top:8px">${v[1]}</p></div>`).join("")}</div></div></section>
<section><div class="wrap"><div class="grid g2">
<div><h2>Why we exist - the challenges we address</h2><ul class="check"><li>Children out of school because of cost, distance or missing materials</li><li>Preventable illness and malnutrition in underserved communities</li><li>Children exposed to neglect, abuse and exploitation without protection systems</li><li>Families unable to meet basic needs for food, clothing and essentials</li><li>Communities lacking the infrastructure children need to thrive</li></ul></div>
<div><h2>Our approach</h2><ul class="check"><li>Work through verified local partners who know their communities</li><li>Fund programmes, not photo opportunities; report outcomes, not anecdotes</li><li>Apply safeguarding and financial controls before money moves</li><li>Pool support fairly at programme level - no hierarchies among children</li><li>Publish verified results and audited accounts as they become available</li></ul></div></div></div></section>
<section class="section-soft"><div class="wrap"><h2>Leadership &amp; governance</h2><p class="muted" style="max-width:800px">Formal trustee/director appointments will be published here with biographies once appointments are confirmed and registered. We do not publish fictional leadership structures. Governance will follow charity law in our registration jurisdiction, with a safeguarding lead, finance oversight and conflict-of-interest controls from day one.</p>
<div class="banner" style="margin-top:22px"><strong>Organisational status - stated plainly:</strong><br>• Jurisdiction of incorporation: <strong>United Kingdom (England &amp; Wales) - registration in progress</strong><br>• Charity/comany number: <strong>to be published once granted</strong> (placeholder: [REGISTRATION NUMBER - PENDING])<br>• US operations: planned only, subject to establishment and tax advice - <strong>no US tax-exempt claim is made</strong><br>• Until registration completes, we do not describe ourselves as a registered charity or licensed provider anywhere.</div>
<div style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-teal" href="#/transparency">Transparency commitments</a><a class="btn btn-outline" href="#/safeguarding">Safeguarding policy</a></div></div></section>${ctaBand()}`}

function MissionPage(){return `${pageHero("Mission & Vision","Our Mission & Vision","The long-term objectives that guide every programme, partnership and pound.")}
<section><div class="wrap"><div class="grid g2"><div class="card"><div class="card-body"><span class="tag">Mission Statement</span><p class="quote" style="margin-top:14px">To improve the lives of vulnerable children worldwide by supporting access to education, healthcare, nutritious food, safe environments, child protection, essential resources and opportunities for a better future.</p></div></div>
<div class="card"><div class="card-body"><span class="tag gold">Vision Statement</span><p class="quote" style="margin-top:14px">A world where every child's potential is protected and nurtured - where no child's tomorrow is limited by poverty, circumstance or geography.</p></div></div></div>
<h2 style="margin-top:48px">Strategic objectives</h2><div class="grid g3" style="margin-top:20px">${[["1 · Access","Education support, healthcare access, food and basics for children currently without them."],["2 · Protection","Safeguarding standards and family support that keep children safe in families and communities."],["3 · Sustainability","Local partnerships and community infrastructure that outlast individual grants."],["4 · Accountability","Verified measurement, open reporting and audited finances as standard."],["5 · Partnership","Working with communities, NGOs, companies and philanthropists who share our standards."],["6 · Global reach, local roots","International fundraising discipline; local delivery by trusted partners."]].map(x=>`<div class="card reveal"><div class="card-body"><h3>${x[0]}</h3><p class="muted">${x[1]}</p></div></div>`).join("")}</div>
<div class="split" style="margin-top:48px"><div><h2>How we measure success</h2><p>Success is not money raised - it is children learning, eating, healing and feeling safe. Each programme defines outcomes before launch, partners report against them, and we publish verified results with methodology. Where programmes fall short, we will say so and improve.</p><a class="btn btn-outline" href="#/impact">Impact framework →</a></div>
<div><h2>Our approach to child welfare</h2><ul class="check"><li>Family and community first - support children in their own environments</li><li>Locally led delivery through verified partners</li><li>Safeguarding embedded in every activity and partnership</li><li>Sustainable development over dependency</li><li>Children's dignity protected in every image, story and dataset</li></ul></div></div></div></section>${ctaBand()}`}

function ProgrammesPage(){return `${pageHero("Our Programmes","Our Programmes","Five pillars of support for vulnerable children - designed with local partners, measured by outcomes.")}
<section><div class="wrap"><div class="banner teal" style="margin-bottom:28px"><strong>Programme status:</strong> all programmes are currently in development. Activities begin only with verified partners, completed safeguarding reviews and confirmed funding. Nothing below is presented as already delivered.</div>
<div class="grid g3">${PROGRAMMES.map(progCard).join("")}</div></div></section>${ctaBand()}`}
function ProgrammeDetail(id){const p=PROGRAMMES.find(x=>x.id===id)||PROGRAMMES[0];return `${pageHero("Programmes",p.title,p.short)}
<section><div class="wrap"><div class="split"><div><span class="tag gold">In development</span><h2 style="margin-top:12px">The problem we're addressing</h2><p class="lead">${p.problem}</p><h3>Objectives</h3><ul class="check">${p.objectives.map(o=>`<li>${o}</li>`).join("")}</ul><h3>Who will benefit</h3><p>${p.beneficiaries}</p></div>
<div><img class="round" src="${p.img}" alt="${p.title}" loading="lazy"><p class="img-note">Photography: licensed illustrative imagery. ChildFirst photography will follow strict consent and dignity standards once programmes launch.</p></div></div>
<div class="grid g2" style="margin-top:48px"><div><h2>Activities</h2><ul class="check">${p.activities.map(a=>`<li>${a}</li>`).join("")}</ul></div>
<div><h2>Expected outcomes - what we'll measure</h2><ul class="check">${p.outcomes.map(o=>`<li>${o}</li>`).join("")}</ul><h3>Target locations</h3><p class="muted">Pilot locations are confirmed with verified partners and published here once agreements complete. We do not claim presence anywhere else.</p><a class="btn btn-donate" href="#/donate?fund=${encodeURIComponent(p.fund)}">Donate to ${p.title}</a> <a class="btn btn-outline" href="#/sponsor">Sponsor this programme</a></div></div>
<h2 style="margin-top:44px">Related campaigns</h2><div class="grid g3" style="margin-top:18px">${allCampaigns().filter(c=>c.prog===p.fund).map(campCard).join("")||'<p class="muted">No campaigns yet - coming at launch.</p>'}</div></div></section>${ctaBand()}`}

function ProjectsPage(q={}){const cat=q.cat||"All";const list=allProjects().filter(p=>cat==="All"||p.cat===cat);return `${pageHero("Our Projects","Our Projects","Individual projects across countries - each with its own objectives, budget, updates and results.")}
<section><div class="wrap"><div class="filters" role="search"><select id="projFilter" aria-label="Filter by programme">${["All",...new Set(allProjects().map(p=>p.cat))].map(c=>`<option ${c===cat?"selected":""}>${c}</option>`).join("")}</select><input id="projSearch" type="search" placeholder="Search projects…" value="${q.q||""}"></div>
<div class="grid g3" id="projGrid">${list.map(projCard).join("")||'<p class="muted">No projects match.</p>'}</div>
<p class="hint" style="margin-top:18px">Statuses used site-wide: Planned · Fundraising · Active · Completed · Temporarily paused. Funding figures show verified amounts only.</p></div></section>${ctaBand()}`}
function ProjectDetail(id){const p=allProjects().find(x=>x.id===id)||allProjects()[0];const pct=p.target?Math.round((p.raised||0)/p.target*100):0;return `${pageHero("Projects",p.title,p.desc)}
<section><div class="wrap"><div class="split"><div><img style="border-radius:18px;height:360px;width:100%;object-fit:cover" src="${p.img||IMG.classroom}" alt="${p.title}"><p class="img-note">Illustrative photography until project photography with consent is available.</p></div>
<div><span class="tag navy">${p.status}</span> <span class="tag">${p.cat}</span><h2 style="margin-top:12px">Project facts</h2>
<div class="table-wrap"><table><tbody>
<tr><th>Country / community</th><td>${p.country}</td></tr><tr><th>Region</th><td>${p.region}</td></tr><tr><th>Start</th><td>${p.start}</td></tr><tr><th>Expected completion</th><td>${p.end}</td></tr><tr><th>Funding target</th><td>${money(p.target)}</td></tr><tr><th>Funds raised (verified)</th><td>${money(p.raised||0)}</td></tr><tr><th>Funding gap</th><td>${money(Math.max(0,p.target-(p.raised||0)))}</td></tr><tr><th>Implementation partners</th><td>${p.partners}</td></tr></tbody></table></div>
<div class="progress"><i style="width:${pct}%"></i></div><div class="meta"><span>${pct}% funded (verified)</span><span>Updates published as verified</span></div>
<p style="margin-top:16px"><a class="btn btn-donate" href="#/donate?fund=${encodeURIComponent(p.cat)}">Support this project area</a></p></div></div>
<div class="grid g2" style="margin-top:44px"><div><h2>Objectives</h2><ul class="check">${p.objectives.map(o=>`<li>${o}</li>`).join("")}</ul></div>
<div><h2>Progress updates &amp; results</h2><p class="muted">No delivery updates yet - this project is in planning. Updates, photographs (with consent), completion reports and verified results will be published here as they occur. We will never backdate or embellish progress.</p><div class="banner"><strong>Status:</strong> ${p.status} - partner verification and safeguarding review in progress.</div></div></div></div></section>${ctaBand()}`}

function WherePage(){return `${pageHero("Where We Work","Where We Work","An international mission, built country by country - locations listed only when formally approved.")}
<section><div class="wrap"><div class="map-wrap reveal"><h3>Our footprint - stated honestly</h3><p style="color:#bfe6e3;max-width:820px">ChildFirst Global is being established in the <strong>United Kingdom (England &amp; Wales)</strong>. Pilot programme locations in Africa and Asia are in partner-verification and will be named publicly only when agreements and safeguarding reviews complete. The markers below represent <em>planned pilot regions</em>, not current operations.</p>
<svg viewBox="0 0 900 360" style="width:100%;background:rgba(255,255,255,.06);border-radius:16px;margin:18px 0" role="img" aria-label="Stylised world map with planned pilot regions marked">
<g fill="#7dd3d8" opacity=".65">${Array.from({length:60},(_,i)=>`<circle cx="${40+(i*97)%820}" cy="${45+(i*61)%270}" r="2.2"/>`).join("")}</g>
<g font-family="Manrope" font-size="14" fill="#fff" font-weight="700">
<circle cx="392" cy="105" r="9" fill="#f2a900"/><text x="408" y="100">United Kingdom</text><text x="408" y="118" font-size="11" fill="#9fd8d4" font-weight="600">Registration in progress</text>
<circle cx="452" cy="205" r="8" fill="none" stroke="#fff" stroke-dasharray="3 3"/><text x="468" y="200">East Africa</text><text x="468" y="218" font-size="11" fill="#9fd8d4" font-weight="600">Planned pilot - partner verification</text>
<circle cx="415" cy="215" r="8" fill="none" stroke="#fff" stroke-dasharray="3 3"/><text x="330" y="245">West Africa</text><text x="330" y="263" font-size="11" fill="#9fd8d4" font-weight="600">Planned pilot - partner verification</text>
<circle cx="635" cy="175" r="8" fill="none" stroke="#fff" stroke-dasharray="3 3"/><text x="651" y="170">South Asia</text><text x="651" y="188" font-size="11" fill="#9fd8d4" font-weight="600">Planned pilot - partner verification</text>
<circle cx="170" cy="150" r="7" fill="none" stroke="#fff" stroke-dasharray="3 3"/><text x="186" y="145">United States</text><text x="186" y="163" font-size="11" fill="#9fd8d4" font-weight="600">Future - subject to establishment</text>
</g></svg>
<div id="regionDetail">
${[["United Kingdom","Registration hub in progress","Foundation establishment, governance, safeguarding systems and fundraising readiness. No charitable status claimed until granted."],["East & West Africa","Planned pilot regions","Education, nutrition and protection pilots in development with local partners. Exact countries/communities published once agreements complete."],["South Asia","Planned pilot region","Partnership exploration for education and healthcare programmes."],["United States & Canada","Future supporter bases","Donor markets we will serve once establishment and tax advice allow appropriate structures (e.g. fiscal sponsorship) - nothing claimed before then."]].map(r=>`<div class="region"><div><strong>${r[0]}</strong><div style="font-size:.88rem;color:#9fd8d4">${r[2]}</div></div><span class="tag gold">${r[1]}</span></div>`).join("")}
</div></div>
<div class="grid g3" style="margin-top:28px">${allProjects().map(projCard).join("")}</div></div></section>${ctaBand()}`}

function CampaignsPage(q={}){return `${pageHero("Campaigns","Campaigns & Fundraising","Browse campaigns by category, country and status. Every figure shown is verified - and right now, campaigns are in planning.")}
<section><div class="wrap"><div class="filters"><input id="campSearch" type="search" placeholder="Search campaigns…" value="${q.q||""}"><select id="campCat" aria-label="Category"><option>All categories</option>${[...new Set(allCampaigns().map(c=>c.prog))].map(c=>`<option>${c}</option>`).join("")}</select><select id="campStatus" aria-label="Status"><option>Any status</option><option>Planned</option><option>Fundraising</option><option>Active</option><option>Completed</option></select></div>
<div class="grid g3" id="campGrid">${allCampaigns().map(campCard).join("")}</div>
<div class="banner" style="margin-top:26px"><strong>Why is progress 0%?</strong> Because no public fundraising has opened yet. Registration and payment-provider approval come first. When campaigns launch, progress bars will reflect verified donations only - never fabricated momentum.</div></div></section>${ctaBand()}`}
function CampaignDetail(id){const c=allCampaigns().find(x=>x.id===id)||allCampaigns()[0];const pct=c.target?Math.round((c.raised||0)/c.target*100):0;return `${pageHero("Campaigns",c.title,c.blurb)}
<section><div class="wrap"><div class="split"><div><img style="border-radius:18px;height:350px;width:100%;object-fit:cover" src="${c.img||IMG.books}" alt="${c.title}"><div style="margin-top:16px">${shareRow(c.title)}</div></div>
<div><span class="tag gold">${c.status}</span> <span class="tag">${c.prog}</span><h2 style="margin-top:12px">${money(c.target)} target</h2>
<div class="progress"><i style="width:${pct}%"></i></div><div class="meta"><span>${money(c.raised||0)} raised (verified)</span><span>${pct}% · Deadline ${c.deadline||"To be confirmed"} · 0 donations recorded</span></div>
<p class="hint">${c.note}</p><a class="btn btn-donate btn-block" href="#/donate?fund=${encodeURIComponent(c.prog)}&campaign=${encodeURIComponent(c.title)}">Donate - test-mode preview</a>
<p class="hint">Registered donors will be able to give here without creating an account, via secure provider-hosted checkout, once activated.</p></div></div>
<div class="grid g2" style="margin-top:44px"><div><h2>Why this campaign matters</h2><p>${c.problem}</p><h3>Who will benefit</h3><p>Children identified through verified local partners under our safeguarding standards. Individual children are never profiled publicly for fundraising.</p></div>
<div><h2>How the money will be used</h2><p>${c.intervention}</p><div class="table-wrap"><table><thead><tr><th>Allocation (planning)</th><th>Share</th></tr></thead><tbody>${(c.use||[]).map(u=>`<tr><td>${u[0]}</td><td>${u[1]}</td></tr>`).join("")}</tbody></table></div></div></div>
<h2 style="margin-top:40px">Campaign updates</h2><p class="muted">Updates will be published here as the campaign opens and delivery proceeds - with verified totals and partner reports.</p>
<h3 style="margin-top:26px">Frequently asked questions</h3>${FAQS.slice(3,7).map(faqItem).join("")}</div></section>${ctaBand()}`}

let DON={amt:50,freq:"Once",cur:"GBP",fund:"Where most needed",method:"crypto",wcProvider:null,wcKind:"",wcAddress:"",wcChain:"",wallets:[],prices:{},wcProjectId:""};
const ASSET_NETWORKS={USDT:[["tron","Tron (TRC-20)"],["56","BNB Chain (BEP-20)"],["1","Ethereum (ERC-20)"],["sol","Solana"]],USDC:[["1","Ethereum (ERC-20)"],["8453","Base"],["sol","Solana"]],BTC:[["btc","Bitcoin"]],ETH:[["1","Ethereum (ERC-20)"],["8453","Base"],["42161","Arbitrum"]],TRX:[["tron","Tron (TRC-20)"]],BNB:[["56","BNB Chain (BEP-20)"]],SOL:[["sol","Solana"]],LTC:[["ltc","Litecoin"]]};
const RATES={GBP:1,USD:1.27,EUR:1.17,CAD:1.74};

/* ---- On-chain auto-verification (top-level so Donate + Admin can use it) ---- */
const CHAIN_META={1:{name:"Ethereum",symbol:"ETH",rpc:"https://cloudflare-eth.com",explorer:"https://etherscan.io"},137:{name:"Polygon",symbol:"POL",rpc:"https://polygon-rpc.com",explorer:"https://polygonscan.com"},8453:{name:"Base",symbol:"ETH",rpc:"https://mainnet.base.org",explorer:"https://basescan.org"},42161:{name:"Arbitrum",symbol:"ETH",rpc:"https://arb1.arbitrum.io/rpc",explorer:"https://arbiscan.io"},56:{name:"BNB Smart Chain",symbol:"BNB",rpc:"https://bsc-dataseed.binance.org",explorer:"https://bscscan.com"}};
const TOKEN_CONTRACTS={"1:USDC":"0xA0b86991c6218b36c1d19D1e9e9Eb0CE1c9e0a0C","1:USDT":"0xdAC17F958D2ee523a2206206994597C13D831ec7","8453:USDC":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","56:USDT":"0x55d398326f99059fF775485246999027B3197955"};
const CONF_REQ={1:12,8453:6,42161:12,56:15,137:64};
const SOL_MINTS={USDC:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",USDT:"Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"};
const PRICE_IDS={ETH:"ethereum",BTC:"bitcoin",SOL:"solana",BNB:"binancecoin",TRX:"tron",LTC:"litecoin",USDC:"usd-coin",USDT:"tether"};
function toUnits(amount,decimals){const t=Number(amount).toFixed(decimals+2);const neg=t.startsWith("-");const clean=neg?t.slice(1):t;const parts=clean.split(".");const intp=parts[0]||"0";const frac=((parts[1]||"")+"0".repeat(decimals)).slice(0,decimals);const v=BigInt(intp+frac||"0");return neg?-v:v}
function amtSufficient(rec,exp){return rec*100n>=exp*99n}
function hashLooksValid(w,hash){if(w.chainId)return /^0x[a-fA-F0-9]{64}$/.test(hash);const a=String(w.asset||"").toUpperCase();if(a==="SOL")return /^[1-9A-HJ-NP-Za-km-z]{64,88}$/.test(hash);return /^0x[a-fA-F0-9]{64}$|^[a-fA-F0-9]{64}$/.test(hash)}
async function rpcPost(url,method,params){const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:method,params:params})});if(!r.ok)throw new Error("RPC HTTP "+r.status);const j=await r.json();if(j&&j.error)throw new Error(j.error.message||"RPC error");return j&&j.result}
async function getJson(url){const r=await fetch(url);if(!r.ok)throw Object.assign(new Error("HTTP "+r.status),{httpStatus:r.status});return r.json()}
async function postJson(url,body){const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});if(!r.ok)throw Object.assign(new Error("HTTP "+r.status),{httpStatus:r.status});return r.json()}
async function livePriceGbp(asset){const A=String(asset||"").toUpperCase();const id=PRICE_IDS[A];if(!id)return null;try{const r=await fetch("https://api.coingecko.com/api/v3/simple/price?ids="+id+"&vs_currencies=gbp");if(r.ok){const d=await r.json();if(d&&d[id]&&d[id].gbp)return d[id].gbp}}catch(e){}const PAIR={BTC:"BTCGBP",ETH:"ETHGBP",BNB:"BNBBGBP",SOL:"SOLGBP",LTC:"LTCGBP",TRX:"TRXGBP",USDT:"USDTGBP",USDC:"USDCGBP"};if(PAIR[A]){try{const r=await fetch("https://api.binance.com/api/v3/ticker/price?symbol="+PAIR[A]);if(r.ok){const d=await r.json();if(d&&d.price)return parseFloat(d.price)}}catch(e){}}return null}
function b58ToHex(addr){const ALPH="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";const map={};[...ALPH].forEach((c,i)=>{map[c]=i});let zeros=0;while(zeros<addr.length&&addr[zeros]==="1")zeros++;const bytes=[];for(const ch of addr){if(map[ch]===undefined)throw new Error("bad base58 address");let carry=map[ch];for(let i=bytes.length-1;i>=0;i--){carry+=bytes[i]*58;bytes[i]=carry%256;carry=Math.floor(carry/256)}while(carry>0){bytes.unshift(carry%256);carry=Math.floor(carry/256)}}const full=new Array(zeros).fill(0).concat(bytes);const payload=full.slice(0,full.length-4);return payload.map(b=>b.toString(16).padStart(2,"0")).join("")}
async function verifyEvm(w,hash,expected){
 const meta=CHAIN_META[w.chainId];if(!meta)return{state:"unsupported",detail:"unknown chain"};
 const url=meta.rpc;const receipt=await rpcPost(url,"eth_getTransactionReceipt",[hash]);
 if(!receipt)return{state:"notfound",detail:"transaction not mined yet"};
 if(receipt.status==="0x0")return{state:"failed",detail:"transaction reverted on-chain"};
 const tx=await rpcPost(url,"eth_getTransactionByHash",[hash]);
 const curHex=await rpcPost(url,"eth_blockNumber",[]);
 const conf=parseInt(curHex,16)-parseInt(receipt.blockNumber,16)+1;const req=CONF_REQ[w.chainId]||12;
 const asset=String(w.asset||"").toUpperCase();const addr=String(w.address||"").toLowerCase();
 const sufficient=conf>=req;
 if(asset==="ETH"||asset==="BNB"){
  if(!tx||!tx.to||String(tx.to).toLowerCase()!==addr)return{state:"mismatch",detail:"transaction was not sent to the charity wallet address",confirmations:conf,required:req};
  const rec=BigInt(tx.value||"0x0");
  if(!amtSufficient(rec,toUnits(expected,18)))return{state:"underpaid",detail:"amount received is less than the donation amount",confirmations:conf,required:req,received:Number(rec)/1e18};
  return{state:sufficient?"verified":"confirming",detail:sufficient?"":"waiting for confirmations",confirmations:conf,required:req,received:Number(rec)/1e18};
 }
 const contract=TOKEN_CONTRACTS[w.chainId+":"+asset];
 if(!contract)return{state:"unsupported",detail:"token auto-check not available for this asset and network",confirmations:conf,required:req};
 let rec=null;
 for(const log of(receipt.logs||[])){if(String(log.address||"").toLowerCase()!==contract.toLowerCase())continue;const t2=log.topics&&log.topics[2];if(!t2)continue;if(String(t2).slice(-40).toLowerCase()!==addr.slice(2))continue;rec=BigInt(log.data||"0x0");break}
 if(rec===null)return{state:"mismatch",detail:"no transfer to the charity wallet was found in this transaction - check the network and address",confirmations:conf,required:req};
 if(!amtSufficient(rec,toUnits(expected,6)))return{state:"underpaid",detail:"amount received is less than the donation amount",confirmations:conf,required:req,received:Number(rec)/1e6};
 return{state:sufficient?"verified":"confirming",detail:sufficient?"":"waiting for confirmations",confirmations:conf,required:req,received:Number(rec)/1e6};
}
async function verifyUtxo(w,hash,expected){
 const a=String(w.asset||"").toUpperCase();const base=a==="BTC"?"https://blockstream.info/api":"https://litecoinspace.org/api";
 let tx;try{tx=await getJson(base+"/tx/"+hash)}catch(e){if(e.httpStatus===404)return{state:"notfound",detail:"transaction not found"};throw e}
 let sum=0;for(const v of(tx.vout||[])){if(v.scriptpubkey_address===w.address)sum+=Number(v.value||0)}
 if(!sum)return{state:"mismatch",detail:"no coins were sent to the charity address in this transaction",received:0};
 const expSats=Math.round(expected*1e8);
 if(sum*100<expSats*99)return{state:"underpaid",detail:"amount received is less than the donation amount",received:sum/1e8};
 if(!tx.status||!tx.status.confirmed)return{state:"confirming",detail:"seen on the network, waiting for confirmations",confirmations:0,received:sum/1e8};
 const tip=await getJson(base+"/blocks/tip/height");
 const conf=Number(tip)-Number(tx.status.block_height)+1;const req=a==="BTC"?3:6;
 return{state:conf>=req?"verified":"confirming",detail:conf>=req?"":"waiting for confirmations",confirmations:conf,required:req,received:sum/1e8};
}
async function verifyTron(w,hash,expected){
 const h=String(hash).replace(/^0x/i,"");
 let tx;try{tx=await postJson("https://api.trongrid.io/wallets/gettransactionbyid",{value:h})}catch(e){if(e.httpStatus===404)return{state:"notfound",detail:"transaction not found on Tron"};throw e}
 if(!tx||!tx.txID)return{state:"notfound",detail:"transaction not found on Tron"};
 const ret=tx.ret&&tx.ret[0]&&tx.ret[0].contractRet;if(ret&&ret!=="SUCCESS")return{state:"failed",detail:"transaction failed on Tron ("+ret+")"};
 const c=tx.raw_data&&tx.raw_data.contract&&tx.raw_data.contract[0];if(!c)return{state:"mismatch",detail:"could not read the transfer details"};
 const val=(c.parameter&&c.parameter.value)||{};const charityHex=b58ToHex(w.address).toLowerCase();
 let received=null;
 if(c.type==="TransferContract"){
  if(String(val.to_address||"").toLowerCase()!==charityHex)return{state:"mismatch",detail:"TRX was not sent to the charity wallet address"};
  received=Number(val.amount||0)/1e6;
 }else if(c.type==="TriggerSmartContract"){
  const usdtHex=b58ToHex("TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t");
  if(String(val.contract_address||"").toLowerCase()!==usdtHex)return{state:"mismatch",detail:"this is not the USDT contract on Tron"};
  const data=String(val.data||"").toLowerCase();
  if(data.indexOf("a9059cbb")!==0)return{state:"mismatch",detail:"this contract call is not a token transfer"};
  if(data.slice(10,74).slice(-40)!==charityHex.slice(-40))return{state:"mismatch",detail:"USDT was not sent to the charity wallet address"};
  received=Number(BigInt("0x"+(data.slice(74,138)||"0")))/1e6;
 }else return{state:"mismatch",detail:"this transaction is not a transfer"};
 if(!amtSufficient(toUnits(received,6),toUnits(expected,6)))return{state:"underpaid",detail:"amount received is less than the donation amount",received:received};
 let conf=null;
 try{const info=await postJson("https://api.trongrid.io/wallets/gettransactioninfobyid",{value:h});const now=await postJson("https://api.trongrid.io/wallet/getnowblock",{});const nowNum=now&&now.block_header&&now.block_header.raw_data&&now.block_header.raw_data.number;if(info&&info.blockNumber&&nowNum)conf=Number(nowNum)-Number(info.blockNumber)+1}catch(e){}
 if(conf===null)return{state:"confirming",detail:"transfer found on Tron, confirmation count unavailable yet",received:received};
 const req=20;
 return{state:conf>=req?"verified":"confirming",detail:conf>=req?"":"waiting for confirmations",confirmations:conf,required:req,received:received};
}
async function verifySolana(w,hash,expected){
 const url="https://api.mainnet-beta.solana.com";
 const res=await rpcPost(url,"getTransaction",[hash,{encoding:"jsonParsed",maxSupportedTransactionVersion:0}]);
 if(!res)return{state:"notfound",detail:"transaction not found on Solana"};
 if(res.meta&&res.meta.err)return{state:"failed",detail:"transaction failed on Solana"};
 const asset=String(w.asset||"").toUpperCase();let received=null;
 if(asset==="SOL"){
  const keys=((res.transaction||{}).message||{}).accountKeys||[];
  const idx=keys.findIndex(k=>((k&&k.pubkey)||k)===w.address);
  if(idx<0)return{state:"mismatch",detail:"charity wallet not involved in this transaction"};
  const delta=Number((res.meta.postBalances||[])[idx]||0)-Number((res.meta.preBalances||[])[idx]||0);
  if(delta<=0)return{state:"mismatch",detail:"no SOL was received by the charity wallet",received:0};
  received=delta/1e9;
 }else{
  const mint=SOL_MINTS[asset];if(!mint)return{state:"unsupported",detail:"token auto-check not available for this asset"};
  const post=(res.meta&&res.meta.postTokenBalances)||[];const pre=(res.meta&&res.meta.preTokenBalances)||[];
  const p=post.find(t=>t.owner===w.address&&t.mint===mint);
  if(!p)return{state:"mismatch",detail:"no "+asset+" was received by the charity wallet"};
  const q=pre.find(t=>t.accountIndex===p.accountIndex);
  const du=x=>(x&&x.uiTokenAmount)?Number(x.uiTokenAmount.uiAmount||0):0;
  const delta=du(p)-du(q);
  if(delta<=0)return{state:"mismatch",detail:"no "+asset+" was received by the charity wallet",received:0};
  received=delta;
 }
 if(!amtSufficient(toUnits(received,6),toUnits(expected,6)))return{state:"underpaid",detail:"amount received is less than the donation amount",received:received};
 try{const st=await rpcPost(url,"getSignatureStatuses",[[hash],{searchTransactionHistory:true}]);const v=st&&st.value&&st.value[0];if(v){if(v.confirmationStatus==="finalized")return{state:"verified",detail:"",received:received};return{state:"confirming",detail:"waiting for finality on Solana ("+(v.confirmationStatus||"processing")+")",confirmations:(v.confirmations===null||v.confirmations===undefined)?null:v.confirmations,received:received}}}catch(e){}
 return{state:"confirming",detail:"transfer found, waiting to confirm finality",received:received};
}
async function verifyOnChain(w,hash,expected){
 try{
  if(w.chainId)return await verifyEvm(w,hash,expected);
  const a=String(w.asset||"").toUpperCase();const net=String(w.network||"").toLowerCase();
  if(net.indexOf("tron")>=0||a==="TRX")return await verifyTron(w,hash,expected);
  if(net.indexOf("solana")>=0||a==="SOL")return await verifySolana(w,hash,expected);
  if(a==="BTC"||a==="LTC")return await verifyUtxo(w,hash,expected);
  return{state:"unsupported",detail:"auto-check not available for this wallet"};
 }catch(e){return{state:"unavailable",detail:(e&&e.message)||"network check failed"}}
}
async function verifyWithRetry(w,hash,expected,attempts,delayMs){
 let last={state:"notfound",detail:"transaction not found yet"};
 const n=attempts||1;
 for(let i=0;i<n;i++){
  last=await verifyOnChain(w,hash,expected);
  if(["verified","failed","mismatch","underpaid","unsupported"].indexOf(last.state)>=0)break;
  if(i<n-1)await new Promise(r=>setTimeout(r,delayMs||3000));
 }
 return last;
}
function verifiedStatusText(w,hash,res){
 const coin=w.asset+" on "+w.network;res=res||{};
 if(res.state==="verified")return"VERIFIED ON-CHAIN - "+coin+" tx "+hash+(res.confirmations?" ("+res.confirmations+" confirmations)":"");
 if(res.state==="confirming")return"PENDING VERIFICATION - detected on-chain, waiting confirmations"+(res.confirmations?" ("+res.confirmations+")":"")+" tx "+hash;
 if(res.state==="underpaid")return"PENDING REVIEW - amount received is less than the donation amount (received approx "+res.received+" "+w.asset+") tx "+hash;
 if(res.state==="failed")return"PENDING VERIFICATION - transaction failed on-chain tx "+hash;
 if(res.state==="mismatch")return"PENDING VERIFICATION - could not verify ("+(res.detail||"mismatch")+") tx "+hash;
 if(res.state==="notfound")return"PENDING VERIFICATION - transaction not found yet tx "+hash;
 if(res.state==="unsupported")return"PENDING VERIFICATION - manual wallet payment tx "+hash+" (auto-check unavailable for this network)";
 return"PENDING VERIFICATION - manual wallet payment tx "+hash+" (auto-check temporarily unavailable)";
}

function DonatePage(q={}){DON.fund=q.fund||"Where most needed";if(q.campaign)DON.fund=q.campaign;
return `${pageHero("Donate","Donate to ChildFirst Global","Thank you for considering support. Donations are sent in crypto directly to the charity's published wallets - connect your wallet or send manually below, then record your details with the donate button.")}
<section><div class="wrap"><div class="grid" style="grid-template-columns:1.15fr .85fr;gap:36px" id="donateGrid">
<div class="form-card"><form id="donateForm">
<div id="cryptoWrap" style="margin-top:0">
<button type="button" class="btn btn-outline btn-block" id="wcConnectBtn" style="margin-top:12px">Connect Wallet - WalletConnect</button>
<button type="button" class="btn btn-outline btn-block" id="wcDisconnectBtn" style="margin-top:12px;display:none">Disconnect Wallet</button>
<p class="hint" id="wcStatus">Connect MetaMask or any WalletConnect wallet to send directly from your wallet to the charity wallet.</p>
<div id="wcSendBox" style="display:none;margin-top:10px"><label class="f">Send to the selected charity wallet</label><select id="wcWalletSel" style="display:none" aria-hidden="true"></select><p class="hint" id="wcEstimate"></p><button type="button" class="btn btn-teal btn-block" id="wcSendBtn">Send with connected wallet</button><p class="hint" id="wcTx"></p></div>
<button type="button" class="btn btn-outline btn-block" id="manualToggleBtn" style="margin-top:12px">No WalletConnect? Send manually instead</button>
<div id="manualSendBox" style="display:none;margin-top:12px">
<div class="f2" style="margin-top:8px"><div class="field"><label class="f" for="walletAssetSel">Asset</label><select id="walletAssetSel"><option value="">Loading…</option></select></div><div class="field"><label class="f" for="walletChainSel">Chain</label><select id="walletChainSel"><option value="">Loading…</option></select></div></div><div id="walletList"><p class="hint" style="margin:6px 0 0">Loading wallet addresses…</p></div>
<div class="field" style="margin-top:10px"><label class="f" id="manualWalletLabel">Charity wallet</label><select id="manualWalletSel" style="display:none" aria-hidden="true"></select></div>
<label class="f">Charity wallet address - check the network matches!</label>
<div style="display:flex;gap:8px"><input id="manualAddr" readonly><button type="button" class="btn btn-outline btn-sm" id="copyAddrBtn">Copy</button></div>
<p class="hint" id="manualWarn" style="font-weight:700;color:#b42318;margin-top:8px"></p>
<img id="manualQr" alt="QR code for the charity wallet address" style="width:170px;height:170px;margin-top:12px;border:1px solid var(--line);border-radius:12px;background:#fff">
<p class="hint" id="manualEstimate"></p>
<div class="field"><label class="f" for="txHash">Transaction hash after sending (optional)</label><input id="txHash" placeholder="0x…"></div>
<button type="button" class="btn btn-outline btn-block" id="manualSentBtn">I have sent this payment</button>
<p class="hint">Manual wallet payments are recorded as pending until the charity verifies the transaction on-chain. Crypto payments are irreversible.</p></div>

</div>
<label class="f" style="margin-top:20px">Choose an amount (<span id="curSym">£</span>)</label>
<div class="amt-grid" id="amtGrid">${[10,25,50,100,250].map(a=>`<button type="button" class="amt ${a===DON.amt?"sel":""}" data-amt="${a}">${money(a)}</button>`).join("")}<button type="button" class="amt" data-amt="custom" id="amtCustom">Custom</button></div>
<div class="field" id="customWrap" style="display:none;margin-top:12px"><label class="f" for="customAmt">Custom amount</label><input id="customAmt" type="number" min="1" step="1" placeholder="Enter amount"></div>
<p class="hint" id="amtHint"></p>
<div class="f2" style="margin-top:8px"><div class="field"><label class="f" for="dCur">Currency</label><select id="dCur">${Object.keys(RATES).map(c=>`<option ${c===DON.cur?"selected":""}>${c}</option>`).join("")}</select><p class="hint">Display conversion is indicative; your wallet converts at the live rate when you send.</p></div>
<div class="field"><label class="f" for="dFund">Designate to</label><select id="dFund">${["Where most needed",...PROGRAMMES.map(p=>p.fund),"Emergency relief"].map(x=>`<option ${x===DON.fund?"selected":""}>${x}</option>`).join("")}${q.campaign?`<option selected>${q.campaign}</option>`:""}</select></div></div>
<h3 style="margin-top:22px">Personal Info</h3><label style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><input type="checkbox" id="dAnon" style="width:auto;margin-top:4px"><span><strong>Make donation anonymous</strong> <span class="muted">- skip your name below. Email is still needed for your receipt. Your name will not appear in any public donor listing (we publish none by default).</span></span></label><div class="f2"><div class="field"><label class="f" for="dFirst">First name *</label><input id="dFirst" required autocomplete="given-name"></div><div class="field"><label class="f" for="dLast">Last name *</label><input id="dLast" required autocomplete="family-name"></div></div>
<div class="f2"><div class="field"><label class="f" for="dEmail">Email *</label><input id="dEmail" type="email" required autocomplete="email"></div><div class="field"><label class="f" for="dCountry">Country (optional)</label><select id="dCountry"><option value="" selected>Select country (optional)</option><option value="skip">Skip</option></select><p class="hint">Your country, for our records. Optional - choose Skip if you prefer not to say.</p></div></div>
<div class="field"><label style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" id="dNotesToggle" style="width:auto;margin-top:4px"><span><strong>Add donation notes (optional)</strong> <span class="muted">- tick to add a note, for example support a specific country or emergency response</span></span></label><div id="dNotesWrap" style="display:none;margin-top:8px"><textarea id="dMsg" rows="3" aria-label="Donation notes" placeholder="Your donation notes (never addressed to an individual child, for safeguarding)"></textarea></div></div>
<label style="display:flex;gap:10px;align-items:flex-start;margin-bottom:12px"><input type="checkbox" id="dMailing" style="width:auto;margin-top:4px"><span><strong>Join our mailing list for news and updates</strong> <span class="muted">- we will email you about ChildFirst Global news and updates. Unsubscribe anytime.</span></span></label>
<label style="display:flex;gap:10px;align-items:flex-start;margin-bottom:20px"><input type="checkbox" id="dConsent" required style="width:auto;margin-top:4px"><span>I agree to the <a href="#/privacy">Privacy Policy</a> and understand <span id="consentNote">my donation is completed by sending crypto to the charity wallet (WalletConnect or manual send above), and this form records my details so the charity can verify it on-chain and email my receipt.</span> *</span></label>
<button class="btn btn-donate btn-block" type="submit" id="donateBtn">Give ${money(DON.amt)} ${DON.freq==="Once"?"once":"· "+DON.freq} ♥</button>
<p class="hint" style="text-align:center;margin-top:12px">Secure provider-hosted checkout at launch · Receipts by email · Manage recurring gifts via provider portal · <a href="#/refund">Refund policy</a></p>
</form></div>
<aside><div class="card"><div class="card-body"><h3>How your gift helps</h3><ul class="check"><li>Learning materials, fees and literacy support</li><li>Nutrition, healthcare access and hygiene</li><li>Safe spaces and family support</li><li>Basics: food, clothing and essentials in crisis</li></ul><p class="muted">Exact programme allocations follow our published policy - see <a href="#/transparency">Financial Transparency</a>.</p></div></div>
<div class="card" style="margin-top:20px"><div class="card-body"><h3>A note on tax</h3><p class="muted">We do not yet offer UK Gift Aid or US tax-deductible giving, because the relevant registrations are pending. We will only ever advertise tax benefits that legally exist.</p><h3 style="margin-top:18px">Prefer to fundraise?</h3><p class="muted">Start a birthday, school or community fundraiser.</p><a class="btn btn-outline btn-sm" href="#/fundraising">Fundraise for us</a></div></div></aside>
</div>
<div class="card" style="margin-top:36px"><div class="card-body"><h2>How to Donate Cryptocurrency to Charity</h2><p>Make your cryptocurrency donation with four easy steps:</p><ol style="margin:16px 0 0 20px;line-height:1.7"><li>Click the Donate button.</li><li>Select any coin that ChildFirst Global accepts for donations and enter a donation amount. If you would like to support a specific programme or emergency response, choose it in the "Designate to" field or include it in the "Donation notes" field, and we will do our best to honor your wishes.</li><li>Provide your information, including your name and email (country is optional). You can also choose to donate anonymously and skip your name (email is still needed for your receipt).</li><li>Donate from your wallet using the address that is provided to you. Connect your wallet above to send directly, or open "No WalletConnect? Send manually instead", select the asset and chain, and send to the charity address shown - please send only the selected asset on its selected blockchain. After sending, paste your transaction hash and click "I have sent this payment" so we can verify your donation automatically on-chain.</li></ol></div></div>
</div></div></section>`}
function ThanksPage(q={}){const d=store.get("cf_donations").find(x=>x.ref===q.ref);const isTest=!q.ref||String(q.ref).startsWith("CF-TEST")||!!(d&&String(d.status||"").startsWith("TEST MODE"));const isPending=!!(d&&String(d.status||"").startsWith("PENDING VERIFICATION"));return `<section style="padding-top:80px"><div class="wrap" style="max-width:760px"><div class="card"><div class="card-body" style="text-align:center;padding:44px 32px">
<div style="width:72px;height:72px;border-radius:50%;background:#e6f4ec;color:#157347;display:grid;place-items:center;margin:0 auto 20px;font-size:2rem;font-weight:900">✓</div>
<h2>Thank you${d&&!d.anonymous&&d.first?" , "+d.first:""} - you're a founding supporter.</h2>
<p>${isTest?'<span class="tag gold">Test-mode confirmation</span>':isPending?'<span class="tag gold">Pending on-chain verification</span>':'<span class="tag">Live payment confirmation</span>'}</p>
<p class="muted">${isTest?"This reflects a completed test-mode submission. No payment was taken and no tax benefit is claimed. When live checkout is connected, this page will confirm real donations instead.":isPending?"Thank you - your donation has been recorded as pending. Once your crypto is sent to the charity wallet, we verify it on-chain before confirming, and your receipt will follow by email after verification. No tax benefit is claimed.":"Thank you - your payment has been submitted successfully. Confirmation is verified on-chain, and your receipt will follow by email. No tax benefit is claimed unless stated at checkout."}</p>
${d?`<div class="table-wrap" style="text-align:left;margin:22px 0"><table><tbody><tr><th>Reference</th><td><strong>${d.ref}</strong></td></tr><tr><th>Amount</th><td>${money(d.amount,d.currency)} (${d.freq})</td></tr><tr><th>Designated to</th><td>${d.fund}</td></tr><tr><th>Receipt</th><td>Will be emailed to ${d.email} after on-chain verification</td></tr><tr><th>Status</th><td>${d.status}</td></tr></tbody></table></div>`:`<p class="muted">Reference: ${q.ref||"-"}</p>`}
<p>Every child deserves a better tomorrow - and tomorrow is being built by people like you.</p>
<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">${shareRow("Support ChildFirst Global")}</div>
<p style="margin-top:22px"><a class="btn btn-teal" href="#/campaigns">Explore campaigns</a> <a class="btn btn-outline" href="#/">Back home</a></p>
</div></div></div></section>`}
function SponsorPage(){return `${pageHero("Sponsor a Programme","Sponsor a Programme","Fund the programme areas you care about most - pooled fairly, reported openly.")}
<section><div class="wrap"><p class="lead" style="max-width:820px">Programme sponsorship directs your support to education, healthcare, nutrition, protection, food &amp; basic needs, community development or emergency relief. Contributions are pooled at programme level so support reaches children by need - we do not offer personal access to, or communication with, individual children.</p>
<div class="grid g3" style="margin-top:28px">${PROGRAMMES.map(p=>`<div class="card reveal"><div class="card-body"><div class="prog-icon">${ic[p.icon]}</div><h3>${p.title}</h3><p class="muted">${p.short}</p><a class="btn btn-donate btn-sm" href="#/donate?fund=${encodeURIComponent(p.fund)}">Sponsor ${p.title.split(" ")[0]}</a></div></div>`).join("")}
<div class="card"><div class="card-body"><div class="prog-icon">${ic.heart}</div><h3>Emergency Relief</h3><p class="muted">Rapid-response support delivered with established humanitarian partners when crisis strikes.</p><a class="btn btn-donate btn-sm" href="#/donate?fund=Emergency%20relief">Sponsor Emergency Relief</a></div></div></div>
<h2 style="margin-top:44px">How allocation &amp; reporting work</h2><div class="grid g3" style="margin-top:16px">${[["Pooled fairly","Gifts combine at programme level and reach children by assessed need."],["Tracked continuously","Each programme's income and spend are recorded against its budget."],["Reported openly","Verified outputs and expenditure appear on Impact & Transparency as programmes deliver."]].map(x=>`<div class="card"><div class="card-body"><h3>${x[0]}</h3><p class="muted">${x[1]}</p></div></div>`).join("")}</div></div></section>${ctaBand()}`}

function VolunteerPage(){return `${pageHero("Volunteer","Become a Volunteer","Lend your time and skills to help build a foundation children can rely on - safeguarding-first, in every role.")}
<section><div class="wrap"><div class="grid" style="grid-template-columns:1.1fr .9fr;gap:38px"><div>
<h2>Why volunteer?</h2><p>Whether you teach, nurse, design, fundraise, translate or organise - your skills can become school materials, healthier children, safer communities and honest reporting.</p>
<h3>Opportunities</h3><ul class="check"><li>Education &amp; literacy support</li><li>Healthcare &amp; nutrition programme support</li><li>Fundraising &amp; community events</li><li>Communications, design &amp; photography (consent-based)</li><li>Operations, finance &amp; admin</li><li>Translation &amp; regional partnerships</li></ul>
<h3 style="margin-top:22px">Safeguarding expectations</h3><p class="muted">All volunteers complete safeguarding induction before any child-related activity. Child-facing roles require identity checks and references appropriate to local law. Volunteers never meet children unsupervised, never exchange personal contact details, and follow our photography and communication rules at all times.</p>
<div class="banner teal"><strong>Note:</strong> most roles open as pilot programmes launch. Early applicants join our founding volunteer pool and are contacted first.</div></div>
<div class="form-card"><h3>Volunteer application</h3><form id="volunteerForm">
<div class="field"><label class="f" for="vName">Full name *</label><input id="vName" required></div>
<div class="f2"><div class="field"><label class="f" for="vEmail">Email *</label><input id="vEmail" type="email" required></div><div class="field"><label class="f" for="vCountry">Country</label><input id="vCountry"></div></div>
<div class="field"><label class="f">Area of interest</label><select id="vArea">${["Education & Learning","Healthcare & Nutrition","Child Protection","Food & Basic Needs","Fundraising","Communications & Media","Finance & Operations","Where needed most"].map(x=>`<option>${x}</option>`).join("")}</select></div>
<div class="field"><label class="f" for="vExp">Relevant experience</label><textarea id="vExp" rows="3"></textarea></div>
<div class="field"><label class="f" for="vSkills">Skills</label><input id="vSkills" placeholder="e.g. literacy teaching, first aid, social media"></div>
<div class="field"><label class="f" for="vAvail">Availability</label><input id="vAvail" placeholder="e.g. Weekends, 4 hrs/week (remote)"></div>
<div class="field"><label class="f" for="vMot">Why would you like to volunteer? *</label><textarea id="vMot" rows="3" required></textarea></div>
<label style="display:flex;gap:10px"><input type="checkbox" required style="width:auto;margin-top:4px"><span class="small">I agree to the <a href="#/privacy">Privacy Policy</a> and the safeguarding expectations above. *</span></label>
<button class="btn btn-teal btn-block" style="margin-top:16px" type="submit">Submit application</button></form></div></div></div></section>${ctaBand()}`}

function CorporatePage(){return `${pageHero("Corporate Partnerships","Corporate & Institutional Partnerships","For companies, foundations, schools, healthcare organisations and philanthropists who want measurable, accountable impact for children.")}
<section><div class="wrap"><div class="grid g3">${[["Corporate donations","One-off or regular giving aligned to a programme or project, with verified reporting."],["Project sponsorship","Fund a defined project end-to-end - with updates, budgets and completion reports."],["Employee fundraising","Matched giving, sponsored challenges and payroll partnerships your team will love."],["In-kind contributions","Goods and services - learning materials, equipment, professional expertise."],["Educational partnerships","School partnerships, curriculum resources and student fundraising."],["Healthcare partnerships","Clinical expertise, supplies and referral pathways via qualified providers."],["Institutional grants","Foundation and institutional funding with full due-diligence documentation."]].map(x=>`<div class="card reveal"><div class="card-body"><h3>${x[0]}</h3><p class="muted">${x[1]}</p></div></div>`).join("")}</div>
<div class="grid" style="grid-template-columns:1.1fr .9fr;gap:38px;margin-top:48px"><div><h2>Partnership principles</h2><ul class="check"><li>Due diligence on every partnership, including safeguarding capacity</li><li>Written agreements with budgets, timelines and reporting</li><li>No partnership will ever compromise children's dignity or safety</li><li>Recognition agreed transparently - never implied endorsement</li></ul><p class="muted">Partnership enquiries are reviewed by our partnerships lead. We respond to every serious enquiry.</p></div>
<div class="form-card"><h3>Partnership enquiry</h3><form id="partnerForm">
<div class="field"><label class="f" for="pOrg">Organisation *</label><input id="pOrg" required></div>
<div class="f2"><div class="field"><label class="f" for="pName">Contact name *</label><input id="pName" required></div><div class="field"><label class="f" for="pEmail">Work email *</label><input id="pEmail" type="email" required></div></div>
<div class="field"><label class="f">Partnership type</label><select id="pType">${["Corporate donation","Project sponsorship","Employee fundraising","In-kind contribution","Educational partnership","Healthcare partnership","Institutional grant","Philanthropy","Other"].map(x=>`<option>${x}</option>`).join("")}</select></div>
<div class="field"><label class="f" for="pMsg">Tell us about your goals *</label><textarea id="pMsg" rows="4" required placeholder="What would you like to achieve, and by when?"></textarea></div>
<label style="display:flex;gap:10px"><input type="checkbox" required style="width:auto;margin-top:4px"><span class="small">I agree to the <a href="#/privacy">Privacy Policy</a>. *</span></label>
<button class="btn btn-teal btn-block" style="margin-top:16px" type="submit">Send enquiry</button></form></div></div></div></section>${ctaBand()}`}

function FundraisingPage(){return `${pageHero("Fundraising","Fundraising & Community Support","Individuals, schools, churches, businesses and communities - here's how to raise money that changes childhoods.")}
<section><div class="wrap"><div class="grid g3">${[["Start a fundraiser","Set up a personal or team fundraiser for a campaign you choose - we'll support you with resources."],["Community & faith events","Coffee mornings, sponsored walks, bake sales, charity dinners - gatherings that do good."],["School fundraising","Assemblies, non-uniform days and student-led challenges with safeguarding built in."],["Birthday & celebration giving","Ask friends and family to give in your honour instead of gifts."],["Corporate fundraising","Employee challenges, matched giving and office events with company backing."],["Share a campaign","Amplify a live campaign to your network - sharing is fundraising too."]].map(x=>`<div class="card reveal"><div class="card-body"><h3>${x[0]}</h3><p class="muted">${x[1]}</p></div></div>`).join("")}</div>
<div class="grid g2" style="margin-top:44px"><div><h2>Fundraising guidelines</h2><ul class="check"><li>Use only approved campaign wording and imagery</li><li>Never photograph identifiable children for fundraising without written consent handled by our team</li><li>Handle cash securely and remit promptly with records</li><li>Say clearly that ChildFirst Global is in formation until registration completes - honesty builds trust</li><li>All school activity involving children follows safeguarding rules</li></ul></div>
<div class="form-card"><h3>Plan a fundraiser</h3><form id="fundraiseForm">
<div class="field"><label class="f" for="frName">Your name *</label><input id="frName" required></div>
<div class="field"><label class="f" for="frEmail">Email *</label><input id="frEmail" type="email" required></div>
<div class="field"><label class="f">Type of fundraiser</label><select id="frType">${["Personal fundraiser","Community event","School fundraising","Church / faith group","Corporate event","Birthday giving","Other"].map(x=>`<option>${x}</option>`).join("")}</select></div>
<div class="field"><label class="f" for="frMsg">Your idea *</label><textarea id="frMsg" rows="4" required placeholder="What are you planning, when, and for which programme?"></textarea></div>
<label style="display:flex;gap:10px"><input type="checkbox" required style="width:auto;margin-top:4px"><span class="small">I agree to the <a href="#/privacy">Privacy Policy</a> and fundraising guidelines. *</span></label>
<button class="btn btn-teal btn-block" style="margin-top:16px" type="submit">Send my idea</button></form></div></div></div></section>${ctaBand()}`}

function ImpactPage(){return `${pageHero("Impact & Results","Impact & Results","Verified results only. As a new foundation, our commitment is a framework - then real numbers, published with methodology.")}
<section><div class="wrap"><div class="banner teal"><strong>An honest starting point:</strong> ChildFirst Global has not yet delivered programmes, so we publish <strong>no beneficiary totals, completion rates or outcome statistics</strong>. Anything else would be invention. Below is exactly how impact will be measured and reported once programmes launch.</div>
<h2 style="margin-top:40px">Our measurement framework</h2><div class="steps" style="margin-top:20px">${[["1 · Baseline","Measure need and starting conditions with partners before work begins."],["2 · Outputs","Track delivery: kits given, meals served, sessions held, spaces opened."],["3 · Outcomes","Measure change: attendance, literacy, nutrition, safety indicators."],["4 · Verify & publish","Aggregate verified partner data; publish with definitions and caveats."]].map(x=>`<div class="card"><div class="card-body"><h3>${x[0]}</h3><p class="muted">${x[1]}</p></div></div>`).join("")}</div>
<h2 style="margin-top:44px">What we'll measure, by programme</h2><div class="table-wrap"><table><thead><tr><th>Programme</th><th>Key indicators (partner-reported, centrally verified)</th><th>Reporting</th></tr></thead><tbody>
${PROGRAMMES.map(p=>`<tr><td><strong>${p.title}</strong></td><td>${p.outcomes.join(" · ")}</td><td>Quarterly programme updates; annual impact report</td></tr>`).join("")}
</tbody></table></div>
<h2 style="margin-top:44px">Annual impact reports</h2><div class="grid g3">${["2026 - Foundation formation report","2027 - First programme year (in preparation)","Report archive & methodology notes"].map((r,i)=>`<div class="card"><div class="card-body"><span class="tag ${i===0?"":"gold"}">${i===0?"Available":"Coming"}</span><h3 style="margin-top:10px">${r}</h3><p class="muted">${i===0?"Our formation-year account: governance, safeguarding setup and readiness.":"Published once verified programme data exists."}</p><a class="btn btn-outline btn-sm" href="#/transparency" ${i===0?"":"aria-disabled='true'"}>${i===0?"View transparency page":"Notify me at launch"}</a></div></div>`).join("")}</div>
<p class="hint" style="margin-top:16px">Before/after project documentation will be published only where photography consent and programme reality allow. Dignity always outranks visuals.</p></div></section>${ctaBand()}`}

function TransparencyPage(){return `${pageHero("Financial Transparency","Financial Transparency","How donations are used, how we account for every pound, and what will be published as reporting matures.")}
<section><div class="wrap"><div class="donut-wrap"><div>
<svg width="260" height="260" viewBox="0 0 42 42" role="img" aria-label="Planning allocation: Programmes 78 percent, Safeguarding and quality 8 percent, Fundraising 8 percent, Administration 6 percent">
<circle cx="21" cy="21" r="15.9" fill="none" stroke="#e6edf2" stroke-width="6"/>
<circle cx="21" cy="21" r="15.9" fill="none" stroke="#0e7c7b" stroke-width="6" stroke-dasharray="78 22" stroke-dashoffset="25"/>
<circle cx="21" cy="21" r="15.9" fill="none" stroke="#f2a900" stroke-width="6" stroke-dasharray="8 92" stroke-dashoffset="-53"/>
<circle cx="21" cy="21" r="15.9" fill="none" stroke="#e8553d" stroke-width="6" stroke-dasharray="8 92" stroke-dashoffset="-61"/>
<circle cx="21" cy="21" r="15.9" fill="none" stroke="#0f2a44" stroke-width="6" stroke-dasharray="6 94" stroke-dashoffset="-69"/>
<text x="21" y="20" text-anchor="middle" font-size="6" font-weight="800" fill="#0f2a44">PLANNING</text><text x="21" y="25" text-anchor="middle" font-size="3.4" fill="#5c6b7c">allocation policy</text></svg></div>
<div style="flex:1;min-width:260px"><h2>How donations are used</h2><ul class="legend">
<li><span class="sw" style="background:#0e7c7b"></span><strong>Programmes - target 78%</strong><br><span class="muted">Direct programme delivery via verified partners</span></li>
<li><span class="sw" style="background:#f2a900"></span><strong>Safeguarding &amp; quality - target 8%</strong><br><span class="muted">Vetting, training, audits and programme quality</span></li>
<li><span class="sw" style="background:#e8553d"></span><strong>Fundraising - target 8%</strong><br><span class="muted">Raising the next pound responsibly</span></li>
<li><span class="sw" style="background:#0f2a44"></span><strong>Administration - target 6%</strong><br><span class="muted">Governance, finance and compliance</span></li></ul>
<p class="hint" style="margin-top:12px">This chart shows our <strong>planning allocation policy</strong> for the first operating period - not actual expenditure. Actuals against these targets will be published with our first annual accounts.</p></div></div>
<h2 style="margin-top:48px">Download centre</h2><div class="grid g3" style="margin-top:16px">
${[["Annual Report 2026","Formation-year report - governance & readiness.","Available at launch"],["Financial Statements","First audited accounts after first financial year.","Not yet available"],["Impact Report","Verified programme outcomes with methodology.","Not yet available"],["Safeguarding Policy","Our child-protection standards (full text).","View policy"],["Refund Policy","How refunds and recurring-gift cancellations work.","View policy"],["Fundraising Policy","Principles governing all appeals and events.","View policy"]].map(r=>`<div class="card"><div class="card-body"><span class="tag">${r[2]}</span><h3 style="margin-top:10px">${r[0]}</h3><p class="muted">${r[1]}</p>${r[2]==="View policy"?`<a class="btn btn-outline btn-sm" href="#/${r[0].includes("Safeguarding")?"safeguarding":r[0].includes("Refund")?"refund":"fundraising-policy"}">Read policy</a>`:`<button class="btn btn-outline btn-sm" onclick="toast('This document will be published here once available - no placeholder PDFs are served.')">Download (coming)</button>`}</div></div>`).join("")}</div>
<div class="grid g2" style="margin-top:44px"><div><h2>Fundraising principles</h2><ul class="check"><li>Honest appeals: problem, people affected, intervention, use of funds, reporting</li><li>No fabricated progress, deadlines or donor pressure</li><li>Respectful imagery and language - children's dignity first</li><li>Complaints route published and answered</li></ul></div>
<div><h2>Grantmaking policy</h2><p>Grants to delivery partners require written agreements, safeguarding due diligence, defined budgets and outcome reporting. Payments are released against verified milestones. Partner expenditure is reconciled before further funding.</p><h2>Governance</h2><p>Trustee/director details, registers of interests and audited accounts will be published here and with our regulator once appointments and registration complete.</p></div></div></div></section>${ctaBand()}`}

function StoriesPage(q={}){return `${pageHero("Stories & News","Stories & News","Organisation news, project updates and the thinking behind ChildFirst Global. Children's privacy is protected in every story we tell.")}
<section><div class="wrap"><div class="filters"><input id="storySearch" type="search" placeholder="Search stories…" value="${q.q||""}"><select id="storyCat"><option>All categories</option>${[...new Set(STORIES.map(s=>s.cat))].map(c=>`<option>${c}</option>`).join("")}</select></div>
<div class="grid g3" id="storyGrid">${STORIES.map(storyCard).join("")}</div></div></section>${ctaBand()}`}
function StoryDetail(id){const s=STORIES.find(x=>x.id===id)||STORIES[0];return `${pageHero("Stories",s.cat,s.title)}
<section><div class="wrap" style="max-width:840px"><img src="${s.img||IMG.community}" alt="" style="border-radius:18px;height:340px;width:100%;object-fit:cover"><p class="hint">${s.date} · By ${s.author} · ${s.cat}</p>
${s.body.map(p=>`<p class="lead" style="font-size:1.08rem">${p}</p>`).join("")}
<div style="margin:26px 0">${shareRow(s.title)}</div>
<h3>Related articles</h3><div class="grid g2" style="margin-top:14px">${STORIES.filter(x=>x.id!==s.id).slice(0,2).map(storyCard).join("")}</div></div></section>${ctaBand()}`}

function faqItem(f){return `<div class="faq"><button aria-expanded="false">${f[0]}<span aria-hidden="true">+</span></button><div class="a"><p>${f[1]}</p></div></div>`}
function FaqPage(){return `${pageHero("FAQs","Frequently Asked Questions","Honest answers about what we do, how giving works, and where we're up to.")}
<section><div class="wrap" style="max-width:860px">${FAQS.map(faqItem).join("")}
<div class="banner teal" style="margin-top:26px"><strong>Still have a question?</strong> Email hello@childfirstglobal.org or use the <a href="#/contact">contact form</a>.</div></div></section>${ctaBand()}`}

function ContactPage(){return `${pageHero("Contact Us","Contact Us","General, partnership, media and volunteer enquiries - we read everything and reply to serious messages.")}
<section><div class="wrap"><div class="grid" style="grid-template-columns:.9fr 1.1fr;gap:38px"><div>
<h2>Get in touch</h2>
<div class="card"><div class="card-body"><h3>General enquiries</h3><p class="muted">hello@childfirstglobal.org</p><h3>Partnerships</h3><p class="muted">partners@childfirstglobal.org · <a href="#/corporate">Partnership page</a></p><h3>Media</h3><p class="muted">media@childfirstglobal.org</p><h3>Volunteering</h3><p class="muted"><a href="#/volunteer">Volunteer page</a> · volunteers@childfirstglobal.org</p>
<p class="hint">Registered office address and telephone will be published here once established. We do not publish details we don't yet have - please use email.</p></div></div>
<div class="card" style="margin-top:20px"><div class="card-body"><h3>Safeguarding concerns</h3><p class="muted">If you have a concern about a child's safety anywhere, contact your local child-protection authorities or emergency services first. You can also reach our safeguarding designate via hello@childfirstglobal.org marked “Safeguarding - private”.</p><a class="btn btn-outline btn-sm" href="#/safeguarding">Safeguarding policy</a></div></div></div>
<div class="form-card"><h3>Send an enquiry</h3><form id="contactForm">
<div class="f2"><div class="field"><label class="f" for="cName">Name *</label><input id="cName" required></div><div class="field"><label class="f" for="cEmail">Email *</label><input id="cEmail" type="email" required></div></div>
<div class="f2"><div class="field"><label class="f" for="cSubject">Subject</label><input id="cSubject"></div><div class="field"><label class="f">Enquiry category</label><select id="cCat">${["General","Partnership","Media","Volunteer","Donation support","Safeguarding (private)","Complaint","Other"].map(x=>`<option>${x}</option>`).join("")}</select></div></div>
<div class="field"><label class="f" for="cMsg">Message *</label><textarea id="cMsg" rows="6" required></textarea></div>
<div class="field"><label class="f" for="cHp">Leave this field blank</label><input id="cHp" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"></div>
<label style="display:flex;gap:10px"><input type="checkbox" required style="width:auto;margin-top:4px"><span class="small">I agree to the <a href="#/privacy">Privacy Policy</a>. *</span></label>
<button class="btn btn-teal btn-block" style="margin-top:16px" type="submit">Send message</button><p class="hint">Protected by validation and spam filtering. We reply within a few working days.</p></form></div></div></div></section>`}

const LEGAL={
privacy:{t:"Privacy Policy",intro:"How ChildFirst Global collects, uses and protects personal information. Template for professional legal review against UK GDPR and applicable laws before launch.",secs:[["Information we collect","Contact details (name, email, country), donation records (wallet private keys/seed phrases are never requested or stored), volunteer applications, partnership enquiries, contact-form messages and newsletter subscriptions. We collect only what we need."],["Why we collect it","To process donations and issue receipts, administer volunteer and partnership enquiries, respond to messages, send consented updates, and meet legal/accounting obligations."],["Payment processing","Crypto donations are sent from the donor's own wallet (via WalletConnect or manual transfer) directly to published charity wallet addresses. No hosted payment provider processes these transactions, and wallet private keys are never entered on this website."],["Cookies & analytics","We use essential cookies for site function and, with consent, privacy-respecting analytics. See our Cookie Policy. No advertising trackers are used by default."],["Retention & security","Donation records are retained per accounting law; enquiry data is retained only as long as needed. Access is role-restricted, systems are encrypted in transit (HTTPS), and administrator access is logged."],["Your rights","Subject to applicable law (including UK GDPR): access, rectification, erasure, restriction, portability and objection rights. Contact hello@childfirstglobal.org. You may complain to the ICO (UK) or your local regulator."],["Children's data","We do not knowingly collect personal data directly from children via this website and never publish children's private information."]]},
terms:{t:"Terms & Conditions",intro:"Terms governing use of this website. Subject to professional legal review before launch.",secs:[["Use of this site","Content is provided for information about ChildFirst Global's formation and programmes. Donation and fundraising features operate as described, including test-mode labelling where applicable."],["Accuracy","Programme, campaign and impact information is published in good faith and updated as facts change. Planning figures are labelled as such."],["External links","We link to third-party services (payment providers, social platforms) whose terms govern their services."]]},
cookies:{t:"Cookie Policy",intro:"Placeholder template - finalise with your analytics tooling before launch and obtain consent where required.",secs:[["Essential cookies","Required for security, session and form protection."],["Analytics (consent)","Anonymous usage analytics help us improve the site. We ask before enabling non-essential cookies where law requires."],["Managing cookies","Control cookies via your browser settings at any time."]]},
safeguarding:{t:"Child Safeguarding Policy",intro:"Child protection is central to everything ChildFirst Global does. This summary states our standards; the full operational policy is reviewed by qualified safeguarding professionals before programmes launch.",secs:[["Our commitment","Every child has the right to be safe. No programme, partnership or fundraising goal outweighs a child's safety and dignity."],["Safe photography & consent","No identifiable images of children without appropriate, documented consent. Images must never be distressing, exploitative or humiliating. Children's full names, addresses, schools and contact details are never published."],["No direct donor access","There is no public child database, no individual child profiles, and no unmoderated donor-to-child communication. Reporting is at programme level."],["Partner standards","Delivery partners complete safeguarding due diligence and audits before funding. Non-compliance suspends funding."],["Reporting concerns","Concerns about a child's safety: contact local authorities/emergency services immediately, and notify our safeguarding designate via hello@childfirstglobal.org (marked private). Reports are handled confidentially and escalated appropriately."],["Volunteers & staff","Safeguarding induction is mandatory; child-facing roles require checks proportionate to local law."]]},
refund:{t:"Refund Policy",intro:"How donation refunds and cancellations work once live payments activate. Test-mode submissions involve no payment and need no refund.",secs:[["Donation refunds","If a donation was made in error, contact us promptly with your reference. Verified refunds are returned to the original payment method by the payment provider, normally within 10 working days of approval."],["Recurring gifts","Cancel anytime via the payment provider's customer portal or by contacting us; future payments stop and confirmation is emailed."],["Fundraiser proceeds","Funds raised by third-party fundraisers and already granted to partners may not be fully recoverable; we will always act fairly and explain outcomes."]]},
complaints:{t:"Complaints Policy",intro:"We welcome complaints - they make us better. Template for legal review.",secs:[["How to complain","Email hello@childfirstglobal.org with “Complaint” in the subject, or use the contact form. Include your reference if relevant."],["Process","We acknowledge within 3 working days, investigate within 20 working days where possible, and respond with findings and remedies. Unresolved complaints may be escalated to our board and, once registered, our regulator."]]},
"anti-fraud":{t:"Anti-Fraud Policy",intro:"Protecting donors, beneficiaries and the foundation from fraud.",secs:[["Commitments","Segregated financial duties, verified partner payments against milestones, reconciled donation records, and audit trails for administrator actions."],["Reporting","Suspected fraud: hello@childfirstglobal.org (private). Reports are investigated confidentially."]]},
financial:{t:"Financial Accountability Policy",intro:"See also our Financial Transparency page for live commitments and documents.",secs:[["Principles","Donations are recorded against designation, allocated per published policy, reconciled to provider reports, and reported in annual accounts once audited. Administrative expenditure is disclosed with context.","Reports","Annual reports and audited accounts are published in the Download Centre as they become available."]]},
"volunteer-policy":{t:"Volunteer Policy",intro:"How volunteers are welcomed, supported and safeguarded.",secs:[["Expectations","Volunteers follow safeguarding rules, confidentiality and honesty standards. Out-of-pocket expenses are reimbursed per agreement.","Safety","No unsupervised one-to-one contact with children; no personal contact details exchanged with beneficiaries."]]},
"fundraising-policy":{t:"Fundraising Policy",intro:"The principles behind every appeal we publish.",secs:[["Honest appeals","Every appeal explains the problem, who benefits, the intervention, use of funds and how progress is reported. No fabricated urgency or progress."]]},
conflict:{t:"Conflict of Interest Policy",intro:"Managing conflicts transparently.",secs:[["Commitments","Trustees, directors and staff declare interests in a register; conflicted persons do not decide affected matters. The register is maintained and available to our regulator."]]}};
function LegalPage(slug){const d=LEGAL[slug]||LEGAL.privacy;return `${pageHero("Legal & Policies",d.t,d.intro)}
<section><div class="wrap" style="max-width:860px"><div class="banner" style="margin-bottom:28px"><strong>Template notice:</strong> this policy is an editable template and requires professional legal review against applicable law before launch. Do not rely on it as final legal advice.</div>
${d.secs.map(s=>`<h2 style="font-size:1.5rem;margin-top:28px">${s[0]}</h2><p>${s[1]}</p>`).join("")}
<p class="hint" style="margin-top:30px">Questions about this policy: hello@childfirstglobal.org · Last reviewed: December 2026 (template)</p>
<div class="grid g3" style="margin-top:26px">${[["privacy","Privacy Policy"],["cookies","Cookie Policy"],["terms","Terms & Conditions"],["safeguarding","Safeguarding"],["refund","Refund Policy"],["complaints","Complaints"],["financial","Financial Accountability"],["volunteer-policy","Volunteer Policy"],["fundraising-policy","Fundraising Policy"],["anti-fraud","Anti-Fraud"],["conflict","Conflicts of Interest"]].map(l=>`<div class="card"><div class="card-body"><a href="#/${l[0]}" style="font-weight:800;color:var(--navy)">${l[1]} →</a></div></div>`).join("")}</div></div></section>`}

/* ---------- ADMIN ---------- */
const ADMIN_EMAIL="admin@childfirstglobal.org",ADMIN_PASS="ChildFirst2026!";
function AdminLoginPage(){if(sessionStorage.getItem("cf_admin")){location.hash="#/admin/dashboard";return""}
return `<section style="padding:70px 0"><div class="wrap" style="max-width:480px"><div class="form-card"><div class="brand" style="margin-bottom:18px"><span class="brand-mark">CF</span><span><strong>ChildFirst Global</strong><small>ADMINISTRATOR ACCESS</small></span></div>
<h2 style="font-size:1.7rem">Sign in to the dashboard</h2><p class="muted">Manage campaigns, projects, donations, volunteers, partners and content - no developer needed for routine updates.</p>
<form id="adminLogin"><div class="field"><label class="f" for="aEmail">Email</label><input id="aEmail" type="email" required autocomplete="username"></div>
<div class="field"><label class="f" for="aPass">Password</label><input id="aPass" type="password" required autocomplete="current-password"></div>
<button class="btn btn-teal btn-block" type="submit">Sign in securely</button></form>
<div class="banner" style="margin-top:20px"><strong>Demo credentials (change immediately in production):</strong><br>Email: admin@childfirstglobal.org<br>Password: ChildFirst2026!<br><span class="small">Production must use hashed passwords, MFA, HTTPS, rate-limiting and audit logs - see README security checklist.</span></div>
<p class="hint" style="margin-top:14px">Roles available in production design: Super Administrator · Administrator · Content Editor · Fundraising Manager · Finance Manager - with financial/donor data restricted by role.</p></div></div></section>`}
function adminShell(section,inner){const links=[["dashboard","Overview"],["donations","Donations"],["wallets","Crypto Wallets"],["campaigns","Campaigns"],["projects","Projects"],["volunteers","Volunteers"],["partners","Partnerships"],["messages","Messages"],["create","Create Content"],["settings","Settings & Roles"]];
return `<div class="admin-layout"><aside class="admin-side"><div style="padding:4px 14px 14px"><strong style="color:#fff;font-size:1.1rem">ChildFirst Admin</strong><div style="font-size:.78rem">admin@childfirstglobal.org · Super Admin (demo)</div></div>
${links.map(l=>`<a href="#/admin/${l[0]}" class="${section===l[0]?"sel":""}">${l[1]}</a>`).join("")}
<a href="#/" >← View website</a><a href="#" id="adminLogout">Sign out</a></aside><div class="admin-main">${inner}</div></div>`}
function AdminPage(section="dashboard"){
if(!sessionStorage.getItem("cf_admin"))return AdminLoginPage();
const D=store.get("cf_donations"),V=store.get("cf_volunteers"),P=store.get("cf_partners"),C=store.get("cf_contacts"),N=store.get("cf_newsletter"),FR=store.get("cf_fundraisers");
let inner="";
if(section==="dashboard"){inner=`<h2>Dashboard overview</h2><p class="muted">Only real records from this system are shown. Test-mode donations are labelled as such.</p>
<div class="grid g4" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">${[["Recorded donations",D.length],["Test donation total",money(D.reduce((s,d)=>s+(+d.amount||0),0))],["Active campaigns (planned)",allCampaigns().length],["Active projects (planned)",allProjects().length],["Volunteer applications",V.length],["Partnership enquiries",P.length],["Contact messages",C.length],["Newsletter subscribers",N.length]].map(s=>`<div class="stat"><span class="muted" style="font-size:.82rem;font-weight:700">${s[0]}</span><b>${s[1]}</b></div>`).join("")}</div>
<div class="grid g2" style="margin-top:24px"><div class="card"><div class="card-body"><h3>Recent submissions</h3>${[...D.slice(-3).map(d=>`Donation · ${d.ref} · ${money(d.amount,d.currency)} · ${d.status}`),...V.slice(-2).map(v=>`Volunteer · ${v.name} · ${v.area}`)].join("<br>")||'<p class="muted">No submissions yet. Submit the public forms to see them here instantly.</p>'}</div></div>
<div class="card"><div class="card-body"><h3>Launch checklist</h3><ul class="check"><li>Complete charity registration (England &amp; Wales)</li><li>Publish charity wallet addresses &amp; test WalletConnect sending</li><li>Legal review of all policy templates</li><li>Confirm pilot partners &amp; safeguarding audits</li><li>Publish first real impact data</li></ul></div></div></div>`}
else if(section==="donations"){inner=`<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px"><h2>Donations</h2><button class="btn btn-teal btn-sm" id="exportDon">Export CSV</button></div><p class="muted">Test-mode records from the donation form. Live records will carry provider transaction IDs, webhook verification status and receipt status.</p>
<div class="table-wrap"><table><thead><tr><th>Reference</th><th>Date</th><th>Donor</th><th>Amount</th><th>Frequency</th><th>Designation</th><th>Status</th><th></th></tr></thead><tbody>${D.length?D.map((d,i)=>`<tr><td>${d.ref}</td><td>${d.date}</td><td>${d.anonymous?"Anonymous":d.first+" "+d.last}<br><small>${d.email}</small></td><td>${money(d.amount,d.currency)}</td><td>${d.freq}</td><td>${d.fund}</td><td>${d.status}</td><td>${d.txHash&&String(d.txHash).length>=64?'<button class="btn btn-outline btn-sm" data-reverify="'+i+'">Re-verify</button> ':''}<button class="btn btn-outline btn-sm" data-del="cf_donations:${i}">Delete</button></td></tr>`).join(""):'<tr><td colspan="8">No donations recorded yet.</td></tr>'}</tbody></table></div>`}
else if(section==="campaigns"){inner=`<h2>Campaigns</h2><p class="muted">Create campaigns from the Create Content tab. Targets and progress must reflect verified records once live.</p><div class="table-wrap"><table><thead><tr><th>Title</th><th>Programme</th><th>Target</th><th>Raised (verified)</th><th>Status</th><th>Deadline</th></tr></thead><tbody>${allCampaigns().map(c=>`<tr><td><a href="#/campaign/${c.id}">${c.title}</a></td><td>${c.prog}</td><td>${money(c.target)}</td><td>${money(c.raised||0)}</td><td>${c.status}</td><td>${c.deadline||"-"}</td></tr>`).join("")}</tbody></table></div>`}
else if(section==="projects"){inner=`<h2>Projects</h2><div class="table-wrap"><table><thead><tr><th>Title</th><th>Category</th><th>Country</th><th>Target</th><th>Status</th></tr></thead><tbody>${allProjects().map(p=>`<tr><td><a href="#/project/${p.id}">${p.title}</a></td><td>${p.cat}</td><td>${p.country}</td><td>${money(p.target)}</td><td>${p.status}</td></tr>`).join("")}</tbody></table></div>`}
else if(section==="volunteers"){inner=`<h2>Volunteer applications</h2><button class="btn btn-teal btn-sm" id="exportVol" style="margin-bottom:14px">Export CSV</button><div class="table-wrap"><table><thead><tr><th>Name</th><th>Contact</th><th>Area</th><th>Availability</th><th>Motivation</th><th>Status</th><th></th></tr></thead><tbody>${V.length?V.map((v,i)=>`<tr><td>${v.name}</td><td>${v.email}<br>${v.country||""}</td><td>${v.area}</td><td>${v.avail||"-"}</td><td>${v.motivation}</td><td><span class="tag gold">New</span></td><td><button class="btn btn-outline btn-sm" data-del="cf_volunteers:${i}">Delete</button></td></tr>`).join(""):'<tr><td colspan="7">No applications yet.</td></tr>'}</tbody></table></div>`}
else if(section==="partners"){inner=`<h2>Partnership &amp; fundraising enquiries</h2><div class="table-wrap"><table><thead><tr><th>Organisation / Name</th><th>Contact</th><th>Type</th><th>Message</th><th></th></tr></thead><tbody>${[...P.map((p,i)=>({...p,k:"cf_partners",src:"Partner",i})),...FR.map((p,i)=>({...p,k:"cf_fundraisers",src:"Fundraiser",i}))].map(r=>`<tr><td>${r.org||r.name}</td><td>${r.email}</td><td>${r.src} · ${r.type||""}</td><td>${r.msg||r.message}</td><td><button class="btn btn-outline btn-sm" data-del="${r.k}:${r.i}">Delete</button></td></tr>`).join("")||'<tr><td colspan="5">No enquiries yet.</td></tr>'}</tbody></table></div>`}
else if(section==="messages"){inner=`<h2>Contact messages &amp; subscribers</h2><h3>Messages</h3><div class="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Category</th><th>Message</th><th></th></tr></thead><tbody>${C.length?C.map((c,i)=>`<tr><td>${c.name}</td><td>${c.email}</td><td>${c.category}</td><td>${c.message}</td><td><button class="btn btn-outline btn-sm" data-del="cf_contacts:${i}">Delete</button></td></tr>`).join(""):'<tr><td colspan="5">No messages yet.</td></tr>'}</tbody></table></div>
<h3 style="margin-top:24px">Newsletter subscribers (${N.length})</h3><div class="table-wrap"><table><thead><tr><th>Email</th><th>Subscribed</th><th></th></tr></thead><tbody>${N.map((n,i)=>`<tr><td>${n.email}</td><td>${n.date}</td><td><button class="btn btn-outline btn-sm" data-del="cf_newsletter:${i}">Remove</button></td></tr>`).join("")||'<tr><td colspan="3">No subscribers yet.</td></tr>'}</tbody></table></div>`}
else if(section==="create"){inner=`<h2>Create content</h2><p class="muted">New campaigns/projects appear on the public site immediately (stored in this browser's database layer for the demo; plug into your CMS/database in production - see README).</p>
<div class="grid g2"><div class="form-card"><h3>New campaign</h3><form id="createCampaign">
<div class="field"><label class="f">Title *</label><input id="ccTitle" required></div><div class="field"><label class="f">Programme</label><select id="ccProg">${PROGRAMMES.map(p=>`<option>${p.fund}</option>`).join("")}</select></div>
<div class="f2"><div class="field"><label class="f">Target (£) *</label><input id="ccTarget" type="number" min="1" required></div><div class="field"><label class="f">Deadline</label><input id="ccDeadline" placeholder="e.g. 30 June 2027"></div></div>
<div class="field"><label class="f">Short description *</label><textarea id="ccBlurb" rows="3" required></textarea></div>
<button class="btn btn-donate btn-block" type="submit">Publish campaign</button></form></div>
<div class="form-card"><h3>New project</h3><form id="createProject">
<div class="field"><label class="f">Title *</label><input id="cpTitle" required></div><div class="field"><label class="f">Category</label><select id="cpCat">${PROGRAMMES.map(p=>`<option>${p.fund}</option>`).join("")}</select></div>
<div class="f2"><div class="field"><label class="f">Country / community *</label><input id="cpCountry" required></div><div class="field"><label class="f">Target (£) *</label><input id="cpTarget" type="number" min="1" required></div></div>
<div class="field"><label class="f">Description *</label><textarea id="cpDesc" rows="3" required></textarea></div>
<button class="btn btn-teal btn-block" type="submit">Publish project</button></form></div></div>`}
else if(section==="wallets"){const W=store.get("cf_wallets");inner=`<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;align-items:center"><h2 style="margin:0">Crypto Wallets</h2><button class="btn btn-teal btn-sm" id="exportWallets">Export config JSON</button></div>
<p class="muted">Addresses donors see on Donate → Crypto (Connect Wallet / manual send). Nothing is shown to donors until you add and enable a real address here.</p>
<div class="banner teal" style="margin-bottom:20px"><strong>How publishing works:</strong> wallets saved here preview instantly on this device/browser. For all visitors, export the JSON above, replace <code>config/crypto-wallets.json</code> in the repo with it, commit &amp; deploy. (Production upgrade path: a database/KV store behind <code>/api/wallets</code> - see PAYMENTS.md.)</div>
<div class="table-wrap"><table><thead><tr><th>Label</th><th>Asset · Network</th><th>Address</th><th>Status</th><th>Actions</th></tr></thead><tbody>${W.length?W.map((w,i)=>`<tr><td>${w.label||"Charity wallet"}</td><td>${w.asset} · ${w.network}${w.chainId?" (chain "+w.chainId+")":""}</td><td class="wallet-addr" title="${w.address}">${w.address}</td><td>${w.enabled===false?'<span class="tag coral">Disabled</span>':'<span class="tag">Enabled</span>'}</td><td><button class="btn btn-outline btn-sm" data-wallet-toggle="${i}">${w.enabled===false?"Enable":"Disable"}</button> <button class="btn btn-outline btn-sm" data-del="cf_wallets:${i}">Delete</button></td></tr>`).join(""):'<tr><td colspan="5">No wallet addresses yet - wallet donations are safely disabled for donors.</td></tr>'}</tbody></table></div>
<div class="grid g2" style="margin-top:24px">
<div class="form-card"><h3>Add wallet address</h3><form id="walletForm">
<div class="field"><label class="f">Label</label><input id="wLabel" placeholder="e.g. Charity main wallet"></div>
<div class="f2"><div class="field"><label class="f">Asset</label><select id="wAsset"><option>USDT</option><option>USDC</option><option>BTC</option><option>ETH</option><option>TRX</option><option>BNB</option><option>SOL</option><option>LTC</option></select></div>
<div class="field"><label class="f">Network</label><select id="wNetwork"><option value="tron">Tron (TRC-20)</option><option value="56">BNB Chain (BEP-20)</option><option value="1">Ethereum (ERC-20)</option><option value="sol">Solana</option></select></div></div>
<div class="field"><label class="f">Wallet address *</label><input id="wAddress" required placeholder="0x… (EVM) / T… (Tron) / bc1… (Bitcoin) / ltc1… (Litecoin) / Solana address"><p class="hint">Double-check network + address. Crypto sent to a wrong address/network cannot be recovered.</p></div>
<label style="display:flex;gap:10px"><input type="checkbox" id="wEnabled" checked style="width:auto;margin-top:4px"><span class="small">Enabled for donors</span></label>
<button class="btn btn-teal btn-block" style="margin-top:14px" type="submit">Add wallet address</button></form></div>
<div class="form-card"><h3>WalletConnect</h3><p class="muted">Donors can connect MetaMask/injected wallets without any setup. Phone/QR wallets need a free Project ID from <strong>walletconnect.com</strong>.</p>
<div class="field"><label class="f">WalletConnect Project ID (this device preview)</label><input id="wcPidInput" value="${localStorage.getItem("cf_wc_project_id")||""}" placeholder="Sign up at walletconnect.com → New Project"></div>
<button class="btn btn-outline btn-block" id="saveWcPid" type="button">Save Project ID</button>
<p class="hint" style="margin-top:10px">For all visitors, set it instead as Vercel env var <code>WALLET_CONNECT_PROJECT_ID</code> (Project IDs are public identifiers, safe to expose). Networks are matched to each asset automatically - pick the asset first. One-click sending supports ETH native (Ethereum/Base/Arbitrum), BNB native (BNB Chain), USDC/USDT on Ethereum, USDC on Base and USDT on BNB Chain; Tron, Solana, Bitcoin and Litecoin wallets use manual send.</p></div>
</div>`}
else if(section==="settings"){inner=`<h2>Settings, roles &amp; security</h2><div class="grid g2"><div class="card"><div class="card-body"><h3>Roles designed</h3><ul class="check"><li>Super Administrator - full access incl. settings</li><li>Administrator - content, campaigns, projects</li><li>Content Editor - pages, stories, FAQs, SEO</li><li>Fundraising Manager - campaigns &amp; enquiries</li><li>Finance Manager - donations, exports, refunds*</li></ul><p class="hint">* Refunds executed only through the payment provider. Financial/donor exports restricted to Finance roles in production.</p></div></div>
<div class="card"><div class="card-body"><h3>Production security checklist</h3><ul class="check"><li>Hashed passwords (Argon2/bcrypt) + MFA</li><li>HTTPS everywhere, secure cookies, CSRF tokens</li><li>Rate-limited login, lockout &amp; audit logs</li><li>Secrets in environment variables only</li><li>Daily encrypted backups with tested restore</li><li>Role checks enforced server-side</li></ul><button class="btn btn-outline btn-sm" onclick="sessionStorage.removeItem('cf_admin');location.hash='#/admin';location.reload()">Sign out</button></div></div></div>`}
else inner=`<h2>Overview</h2>`;
return adminShell(section,inner)}

/* ---------- ROUTER ---------- */
const TITLES={ "":"ChildFirst Global - Every Child Deserves a Better Tomorrow","about":"About Us","mission":"Our Mission & Vision","programmes":"Our Programmes","projects":"Our Projects","where":"Where We Work","campaigns":"Campaigns & Fundraising","donate":"Donate","sponsor":"Sponsor a Programme","volunteer":"Become a Volunteer","corporate":"Corporate Partnerships","fundraising":"Fundraising & Community Support","impact":"Impact & Results","transparency":"Financial Transparency","stories":"Stories & News","faq":"FAQs","contact":"Contact Us","privacy":"Privacy Policy","thanks":"Thank You","admin":"Admin Dashboard"};
function parseHash(){const h=location.hash.replace(/^#/,"")||"/";const [path,qs]=h.split("?");const parts=path.split("/").filter(Boolean);const q=Object.fromEntries(new URLSearchParams(qs||""));return {parts,q,path}}
function render(){const {parts,q}=parseHash();const app=$("#app");let html="",title=TITLES[parts[0]||""]||"ChildFirst Global";
const r=parts[0]||"",arg=parts[1]||"";
if(r==="")html=HomePage();
else if(r==="about")html=AboutPage();
else if(r==="mission")html=MissionPage();
else if(r==="programmes")html=ProgrammesPage();
else if(r==="programme")html=ProgrammeDetail(arg);
else if(r==="projects")html=ProjectsPage(q);
else if(r==="project")html=ProjectDetail(arg);
else if(r==="where")html=WherePage();
else if(r==="campaigns")html=CampaignsPage(q);
else if(r==="campaign")html=CampaignDetail(arg);
else if(r==="donate")html=DonatePage(q);
else if(r==="thanks")html=ThanksPage(q);
else if(r==="sponsor")html=SponsorPage();
else if(r==="volunteer")html=VolunteerPage();
else if(r==="corporate")html=CorporatePage();
else if(r==="fundraising")html=FundraisingPage();
else if(r==="impact")html=ImpactPage();
else if(r==="transparency")html=TransparencyPage();
else if(r==="stories")html=StoriesPage(q);
else if(r==="story")html=StoryDetail(arg);
else if(r==="faq")html=FaqPage();
else if(r==="contact")html=ContactPage();
else if(r==="admin")html=AdminPage(arg||"dashboard");
else if(LEGAL[r])html=LegalPage(r);
else html=`<section style="padding:90px 0"><div class="wrap center"><h1>Page not found</h1><p class="muted">That page may have moved. Try search, or head home.</p><a class="btn btn-teal" href="#/">Go home</a></div></section>`;
if(r==="programme")title=(PROGRAMMES.find(x=>x.id===arg)||{}).title||title;
else if(r==="campaign")title=(allCampaigns().find(x=>x.id===arg)||{}).title||title;
else if(r==="project")title=(allProjects().find(x=>x.id===arg)||{}).title||title;
else if(r==="story")title=(STORIES.find(x=>x.id===arg)||{}).title||title;
else if(LEGAL[r])title=LEGAL[r].t;
app.innerHTML=html;document.title=(title&&title!=="ChildFirst Global - Every Child Deserves a Better Tomorrow"?title+" | ChildFirst Global":"ChildFirst Global - Every Child Deserves a Better Tomorrow | International Children's Charity");
let md=document.querySelector('meta[name="description"]');if(md)md.setAttribute("content",(TITLES[r]||"ChildFirst Global")+" - ChildFirst Global, international children's welfare foundation in formation. Every child deserves a better tomorrow.");
$$(".main-nav a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#/"+r));
closeDrawer();window.scrollTo({top:0});
observeReveal();afterRender(r,q)}
function observeReveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});$$(".reveal").forEach(el=>io.observe(el))}
function afterRender(r,q){
if(r==="donate")initDonate();
if(r==="projects"){const f=$("#projFilter"),s=$("#projSearch");const apply=()=>{const cat=f.value,term=(s.value||"").toLowerCase();const list=allProjects().filter(p=>(cat==="All"||p.cat===cat)&&(p.title+p.desc).toLowerCase().includes(term));$("#projGrid").innerHTML=list.map(projCard).join("")||'<p class="muted">No projects match.</p>';observeReveal()};f?.addEventListener("change",apply);s?.addEventListener("input",apply)}
if(r==="campaigns"){const s=$("#campSearch"),c=$("#campCat"),st=$("#campStatus");const apply=()=>{const list=allCampaigns().filter(x=>((c.value==="All categories"||x.prog===c.value))&&(st.value==="Any status"||x.status===st.value)&&(x.title+x.blurb).toLowerCase().includes((s.value||"").toLowerCase()));$("#campGrid").innerHTML=list.map(campCard).join("")||'<p class="muted">No campaigns match.</p>';observeReveal()};[s,c,st].forEach(el=>el?.addEventListener("input",apply));[c,st].forEach(el=>el?.addEventListener("change",apply))}
if(r==="stories"){const s=$("#storySearch"),c=$("#storyCat");const apply=()=>{const list=STORIES.filter(x=>(c.value==="All categories"||x.cat===c.value)&&(x.title+x.excerpt).toLowerCase().includes((s.value||"").toLowerCase()));$("#storyGrid").innerHTML=list.map(storyCard).join("")||'<p class="muted">No stories match.</p>';observeReveal()};s?.addEventListener("input",apply);c?.addEventListener("change",apply)}
if(r==="admin"){const lo=$("#adminLogout");lo?.addEventListener("click",e=>{e.preventDefault();sessionStorage.removeItem("cf_admin");toast("Signed out.");location.hash="#/admin";render()});
$("#exportDon")?.addEventListener("click",()=>exportCSV(store.get("cf_donations"),"donations.csv"));
$("#exportVol")?.addEventListener("click",()=>exportCSV(store.get("cf_volunteers"),"volunteers.csv"));const wA=$("#wAsset"),wN=$("#wNetwork");if(wA&&wN){const fillNets=()=>{wN.innerHTML=(ASSET_NETWORKS[wA.value]||[]).map(n=>'<option value="'+n[0]+'">'+n[1]+'</option>').join("")};wA.addEventListener("change",fillNets);fillNets()}}
}
function exportCSV(rows,name){if(!rows.length)return toast("Nothing to export yet.");const keys=Object.keys(rows[0]);const csv=[keys.join(","),...rows.map(r=>keys.map(k=>`"${String(r[k]??"").replace(/"/g,'""')}"`).join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download=name;a.click();toast("Exported "+name)}
function initDonate(){try{const selC=$("#dCountry");if(selC&&selC.options.length<=2){let names=null;try{const codes=Intl.supportedValuesOf("country");const dn=new Intl.DisplayNames(["en-GB"],{type:"region"});names=codes.map(c=>{try{return dn.of(c)}catch(e){return c}}).filter(Boolean)}catch(e){}if(!names||!names.length)names=["Nigeria","United Kingdom","United States","Canada","Ghana","Kenya","South Africa","India","Pakistan","Bangladesh","Philippines","Uganda","Tanzania","Ethiopia","Egypt","Morocco","Algeria","France","Germany","Spain","Italy","Netherlands","Ireland","Australia","New Zealand","Japan","China","Brazil","Mexico","Argentina","Chile","Colombia"];names=[...new Set(names)].sort((a,b)=>a.localeCompare(b));selC.innerHTML='<option value="" selected>Select country (optional)</option><option value="skip">Skip</option>'+names.map(n=>'<option value="'+String(n).replace(/&/g,"&amp;").replace(/"/g,"&quot;")+'">'+n+'</option>').join("")}}catch(e){}
const upd=()=>{const sym={GBP:"£",USD:"$",EUR:"€",CAD:"$"}[DON.cur];$("#curSym").textContent=sym;const b=$("#donateBtn");if(b)b.innerHTML=`Record my donation · ${money(DON.amt,DON.cur)} ♥`;const hint=$("#amtHint");if(hint&&DON.method==="crypto")hint.textContent="Crypto is one-time only. Connect your wallet above and send in one click, or send manually to the charity address - then press the donate button to record your details. USDC/USDT keep the value predictable.";else if(hint&&DON.cur!=="GBP")hint.textContent=`≈ ${money(DON.amt*1)} GBP at indicative rate 1 GBP = ${RATES[DON.cur]} ${DON.cur} (your wallet converts at the live rate when you send).`;else if(hint)hint.textContent=DON.freq==="Once"?"One-time gift. You can make it regular anytime from the provider portal.":"Regular gift - cancel anytime via the provider portal. Thank you for steady support."};
$("#freqSeg")?.addEventListener("click",e=>{const btn=e.target.closest("[data-freq]");if(!btn)return;if(DON.method==="crypto"&&btn.dataset.freq!=="Once"){toast("Crypto donations are one-time - choose Card for regular giving.");return}DON.freq=btn.dataset.freq;$$("#freqSeg button").forEach(b=>b.classList.toggle("sel",b===btn));upd()});
$("#amtGrid")?.addEventListener("click",e=>{const btn=e.target.closest(".amt");if(!btn)return;$$("#amtGrid .amt").forEach(b=>b.classList.remove("sel"));btn.classList.add("sel");if(btn.dataset.amt==="custom"){$("#customWrap").style.display="block";$("#customAmt").focus()}else{$("#customWrap").style.display="none";DON.amt=+btn.dataset.amt}upd()});
$("#customAmt")?.addEventListener("input",e=>{DON.amt=Math.max(0,+e.target.value||0);upd()});
$("#dCur")?.addEventListener("change",e=>{DON.cur=e.target.value;upd()});
$("#dFund")?.addEventListener("change",e=>{DON.fund=e.target.value});const _anonEl=$("#dAnon");const _applyAnon=()=>{const _on=!!(_anonEl&&_anonEl.checked);["#dFirst","#dLast","#dCountry"].forEach(sel=>{const el=$(sel);if(el){el.required=!_on;el.disabled=_on;if(_on)el.value="";const fld=el.closest(".field");if(fld)fld.style.opacity=_on?"0.45":""}})};if(_anonEl)_anonEl.addEventListener("change",_applyAnon);_applyAnon();const _notesT=$("#dNotesToggle");const _applyNotes=()=>{const _wrap=$("#dNotesWrap");const _on=!!(_notesT&&_notesT.checked);if(_wrap)_wrap.style.display=_on?"block":"none";const _ta=$("#dMsg");if(_ta){if(!_on)_ta.value="";else _ta.focus()}};if(_notesT)_notesT.addEventListener("change",_applyNotes);_applyNotes();
$("#paySeg")?.addEventListener("click",e=>{const btn=e.target.closest("[data-pay]");if(!btn)return;DON.method=btn.dataset.pay;$$("#paySeg button").forEach(b=>b.classList.toggle("sel",b===btn));const cw=$("#cryptoWrap");if(cw)cw.style.display=DON.method==="crypto"?"block":"none";if(DON.method==="crypto"&&DON.freq!=="Once"){DON.freq="Once";$$("#freqSeg button").forEach(b=>b.classList.toggle("sel",b.dataset.freq==="Once"))}upd()});

const fmtAddr=a=>a&&a.length>14?a.slice(0,6)+"…"+a.slice(-4):(a||"");
const ASSET_ID={ETH:"ethereum",BTC:"bitcoin",SOL:"solana",BNB:"binancecoin",TRX:"tron",LTC:"litecoin",USDC:"usd-coin",USDT:"tether"};
const assetId=a=>ASSET_ID[String(a||"").toUpperCase()]||"";
const estFmt=(asset,n)=>{const dec=["USDC","USDT"].includes(asset)?2:asset==="BTC"?8:asset==="ETH"?6:4;return n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:dec})};
const estimateFor=w=>{const id=assetId(w.asset);const price=id&&DON.prices&&DON.prices[id]&&DON.prices[id].gbp;if(!price)return null;return DON.amt/price};
const walletUri=w=>{const a=(w.asset||"").toUpperCase();if(a==="BTC")return "bitcoin:"+w.address;if(a==="LTC")return "litecoin:"+w.address;if(a==="SOL")return "solana:"+w.address;if(w.chainId)return "ethereum:"+w.address+"@"+w.chainId;return w.address};
function buildChainOpts(asset){const ws=DON.wallets||[];const csel=$("#walletChainSel");if(!csel)return;csel.innerHTML=ws.map((w,i)=>w.asset===asset?`<option value="${i}">${w.network}</option>`:"").join("")}
function syncWalletUI(){const ws=DON.wallets||[];const csel=$("#walletChainSel"),asel=$("#walletAssetSel");const idx=csel&&csel.value!==""?+csel.value:0;const w=ws[idx];if(asel&&w&&asel.value!==w.asset){asel.value=w.asset;buildChainOpts(w.asset);if(csel)csel.value=String(idx)}const wsel=$("#wcWalletSel"),msel=$("#manualWalletSel");if(wsel)wsel.value=String(idx);if(msel)msel.value=String(idx);const list=$("#walletList");if(list)list.innerHTML=w?`<p class="hint" style="margin:6px 0 0"><strong>${w.asset} \u00b7 ${w.network}</strong> <span class="wallet-addr" title="${w.address}">${fmtAddr(w.address)}</span></p>`:"";const ml=$("#manualWalletLabel");if(ml&&w)ml.textContent=w.asset+" \u00b7 "+w.network;updateManual();updateEstimates();const sbtn=$("#wcSendBtn");if(sbtn)sbtn.disabled=!w||!w.chainId}
function renderWallets(){const list=$("#walletList");if(!list)return;const ws=DON.wallets||[];
 const opts=ws.map((w,i)=>`<option value="${i}">${w.asset} \u00b7 ${w.network}</option>`).join("");
 const wsel=$("#wcWalletSel"),msel=$("#manualWalletSel"),asel=$("#walletAssetSel"),csel=$("#walletChainSel");
 [wsel,msel].forEach(s=>{if(s)s.innerHTML=opts||'<option value="">No wallets configured</option>'});
 const assets=[...new Set(ws.map(w=>w.asset))];
 if(asel)asel.innerHTML=assets.map(a=>`<option value="${a}">${a}</option>`).join("")||'<option value="">No wallets configured</option>';
 if(!ws.length){list.innerHTML='<p class="hint" style="margin:6px 0 0">Crypto wallet donations open once the charity adds wallet addresses in Admin \u2192 Crypto Wallets. The asset and chain dropdowns will appear here as soon as addresses are published.</p>';if(asel)asel.disabled=true;if(csel){csel.disabled=true;csel.innerHTML='<option value="">No wallets configured</option>'}updateEstimates();return}
 if(asel)asel.disabled=false;if(csel)csel.disabled=false;
 buildChainOpts(assets[0]);
 syncWalletUI();}
function updateEstimates(){const ws=DON.wallets||[];const we=$("#wcEstimate"),me=$("#manualEstimate");const getW=sel=>{const el=$(sel);return el&&ws[+el.value]};const txt=w=>{if(!w)return"Add a wallet address in Admin → Crypto Wallets first.";const pre=w.chainId?"":w.asset+" \u00b7 "+w.network+" is manual-send only (MetaMask/WalletConnect cannot send on "+w.network+") \u2014 send from your own "+w.network+" wallet or exchange to the charity address. ";const n=estimateFor(w);return pre+(n?`Estimated: send ≈ ${estFmt(w.asset,n)} ${w.asset} on ${w.network} for your ${money(DON.amt,DON.cur)} donation (live rate; your wallet conversion may differ).`:`Send ${w.asset} on ${w.network} to the address shown. Live GBP rate unavailable right now - your wallet will show the conversion.`);};if(we)we.textContent=txt(getW("#wcWalletSel"));if(me)me.textContent=txt(getW("#manualWalletSel"));}
function updateManual(){const ws=DON.wallets||[];const sel=$("#manualWalletSel");const w=ws[sel?+sel.value:0];const addr=$("#manualAddr"),qr=$("#manualQr"),warn=$("#manualWarn");if(addr)addr.value=w?w.address:"";if(warn)warn.textContent=w?("Send only "+w.asset+" to this address using the "+w.network+" blockchain. Sending other unsupported tokens or NFTs to this address may result in the loss of your donation."):"";if(qr){if(w){qr.style.display="block";qr.src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data="+encodeURIComponent(walletUri(w))}else qr.style.display="none"}updateEstimates();}
async function refreshPrices(){try{const cp=JSON.parse(localStorage.getItem("cf_prices")||"null");if(cp&&cp.rates&&Date.now()-cp.ts<600000&&!Object.keys(DON.prices||{}).length)DON.prices=cp.rates}catch(e){}
 const ids=[...new Set((DON.wallets||[]).map(w=>assetId(w.asset)).filter(Boolean))];if(!ids.length)return DON.prices;
 try{const pr=await fetch("https://api.coingecko.com/api/v3/simple/price?ids="+encodeURIComponent(ids.join(","))+"&vs_currencies=gbp");if(pr.ok){const dd=await pr.json();DON.prices=dd;try{localStorage.setItem("cf_prices",JSON.stringify({rates:dd,ts:Date.now()}))}catch(e){}updateEstimates();return DON.prices}}catch(e){}
 const PAIR={BTC:"BTCGBP",ETH:"ETHGBP",BNB:"BNBBGBP",SOL:"SOLGBP",LTC:"LTCGBP",TRX:"TRXGBP",USDT:"USDTGBP",USDC:"USDCGBP"};
 const need=[...new Set((DON.wallets||[]).map(w=>(w.asset||"").toUpperCase()))].filter(a=>PAIR[a]&&!(DON.prices[assetId(a)]||{}).gbp);
 for(const a of need){try{const r=await fetch("https://api.binance.com/api/v3/ticker/price?symbol="+PAIR[a]);if(r.ok){const dd2=await r.json();const id=assetId(a);if(id&&dd2.price)DON.prices[id]={gbp:parseFloat(dd2.price)}}}catch(e){}}
 if(need.length){try{localStorage.setItem("cf_prices",JSON.stringify({rates:DON.prices,ts:Date.now()}))}catch(e){}updateEstimates()}
 return DON.prices}
async function loadWallets(){try{const local=(store.get("cf_wallets")||[]).filter(w=>w.enabled!==false);if(local.length){DON.wallets=local;renderWallets();refreshPrices();return}}catch(e){}
 if(typeof fetch!=="function"){renderWallets();return}
 try{const r=await fetch("config/crypto-wallets.json");if(r.ok){const d=await r.json();DON.wallets=(d.wallets||[]).filter(w=>w.enabled!==false)}}catch(e){}
 renderWallets();
 refreshPrices();}
const wcStatus=t=>{const el=$("#wcStatus");if(el)el.textContent=t};
function showConnectedUI(chain){DON.wcChain=chain||DON.wcChain||"?";wcStatus("Connected: "+fmtAddr(DON.wcAddress)+" (chain "+DON.wcChain+")");const sb=$("#wcSendBox");if(sb)sb.style.display="block";const cb=$("#wcConnectBtn");if(cb)cb.style.display="none";const db=$("#wcDisconnectBtn");if(db)db.style.display="block";syncWalletUI()}
async function restoreWalletConnection(){
 if(DON.wcProvider&&DON.wcAddress){showConnectedUI(DON.wcChain||"?");return}
 let kind="";try{kind=localStorage.getItem("cf_wc_kind")||""}catch(e){}
 if(!kind)return;
 try{
  if(kind==="injected"){
   if(!window.ethereum)return;
   const acc=await window.ethereum.request({method:"eth_accounts"}).catch(()=>[]);
   if(!acc||!acc[0])return;
   DON.wcProvider=window.ethereum;DON.wcKind="injected";DON.wcAddress=acc[0];
   const chain=await DON.wcProvider.request({method:"eth_chainId"}).catch(()=>" ?");
   showConnectedUI(chain);return;
  }
  if(kind==="walletconnect"){
   let pid=(localStorage.getItem("cf_wc_project_id")||DON.wcProjectId||"").trim();
   if(!pid&&typeof fetch==="function"){try{const r=await fetch("/api/status");if(r.ok){const d=await r.json();DON.wcProjectId=(d&&d.walletConnectProjectId)||"";pid=(DON.wcProjectId||"").trim()}}catch(e){}}
   if(!pid)return;
   const mod=await import("https://esm.sh/@walletconnect/ethereum-provider@2.17.0?bundle-deps");
   const provider=await mod.EthereumProvider.init({projectId:pid,chains:[1,137,8453,42161,56],showQrModal:true,methods:["eth_sendTransaction","personal_sign"],events:["accountsChanged","chainChanged"]});
   let accs=[];
   try{if(Array.isArray(provider.accounts)&&provider.accounts.length)accs=provider.accounts}catch(e){}
   if(!accs.length){try{const ns=provider.session&&provider.session.namespaces&&provider.session.namespaces.eip155;if(ns&&ns.accounts)accs=ns.accounts.map(a=>String(a).split(":").pop())}catch(e){}}
   if(!accs||!accs[0])return;
   DON.wcProvider=provider;DON.wcKind="walletconnect";DON.wcAddress=accs[0];
   const chain=await provider.request({method:"eth_chainId"}).catch(()=>(provider.chainId||"?"));
   showConnectedUI(chain);
  }
 }catch(e){}
}
async function wcConnect(){wcStatus("Connecting wallet…");
 try{
  let provider=null;
  if(window.ethereum){provider=window.ethereum;try{await provider.request({method:"wallet_requestPermissions",params:[{eth_accounts:{}}]})}catch(pe){if(pe&&pe.code===4001)throw pe}const acc=await provider.request({method:"eth_requestAccounts"});DON.wcProvider=provider;DON.wcKind="injected";DON.wcAddress=acc&&acc[0];}
  else{
   const pid=(localStorage.getItem("cf_wc_project_id")||DON.wcProjectId||"").trim();
   if(!pid){wcStatus("WalletConnect needs a free Project ID (walletconnect.com). Owner: add WALLET_CONNECT_PROJECT_ID in Vercel, or save one in Admin → Crypto Wallets on this device. MetaMask/injected wallets and manual QR/address sending work without it.");showManual(true);return}
   const mod=await import("https://esm.sh/@walletconnect/ethereum-provider@2.17.0?bundle-deps");
   provider=DON.wcProvider||await mod.EthereumProvider.init({projectId:pid,chains:[1,137,8453,42161,56],showQrModal:true,methods:["eth_sendTransaction","personal_sign"],events:["accountsChanged","chainChanged"]});
   if(provider.session){try{await provider.disconnect()}catch(_){}}const acc=await provider.connect();DON.wcProvider=provider;DON.wcKind="walletconnect";DON.wcAddress=acc&&acc[0];
  }
  if(!DON.wcAddress)throw new Error("No wallet account returned.");
  try{localStorage.setItem("cf_wc_kind",DON.wcKind);localStorage.setItem("cf_wc_address",DON.wcAddress||"")}catch(e){}
  const chain=await DON.wcProvider.request({method:"eth_chainId"}).catch(()=>" ?");
  showConnectedUI(chain);
 }catch(e){wcStatus("Wallet connection failed or was cancelled: "+(e&&e.message?e.message:e)+". You can still send manually below.");showManual(true);}}
async function wcSend(){const ws=DON.wallets||[];const sel=$("#wcWalletSel");const w=ws[sel?+sel.value:0];const txEl=$("#wcTx");
 if(!w)return toast("Add a charity wallet address in Admin → Crypto Wallets first.");
 if(!w.chainId)return toast("This wallet is manual-send only ("+w.asset+" · "+w.network+"). Use the manual section below.");
 if(!DON.wcProvider){await wcConnect();if(!DON.wcProvider)return}
 let amt=estimateFor(w);if(!amt){try{await refreshPrices()}catch(e){}amt=estimateFor(w)}if(!amt)return toast("Could not get a live GBP rate for "+w.asset+" - please send manually below.");
 const asset=(w.asset||"").toUpperCase();const isNative=asset==="ETH"||asset==="BNB";const contract=TOKEN_CONTRACTS[w.chainId+":"+asset];
 if(!isNative&&!contract)return toast("One-click sending supports ETH native, BNB native, USDC/USDT on Ethereum, USDC on Base and USDT on BNB Chain. For this wallet please use manual sending below.");
 try{
  const hexChain="0x"+Number(w.chainId).toString(16);
  try{await DON.wcProvider.request({method:"wallet_switchEthereumChain",params:[{chainId:hexChain}]})}catch(sw){if(sw&&sw.code===4902){const m=CHAIN_META[w.chainId];await DON.wcProvider.request({method:"wallet_addEthereumChain",params:[{chainId:hexChain,chainName:m.name,rpcUrls:[m.rpc],nativeCurrency:{name:m.name,symbol:m.symbol,decimals:18},blockExplorerUrls:[m.explorer]}]});await DON.wcProvider.request({method:"wallet_switchEthereumChain",params:[{chainId:hexChain}]})}else if(sw&&sw.code===4001)throw sw}
  let tx;
  if(isNative){tx={from:DON.wcAddress,to:w.address,value:"0x"+toUnits(amt,18).toString(16)}}
  else{const units=toUnits(amt,6);const data="0xa9059cbb"+w.address.slice(2).toLowerCase().padStart(64,"0")+units.toString(16).padStart(64,"0");tx={from:DON.wcAddress,to:contract,value:"0x0",data}}
  if(txEl)txEl.textContent="Confirm the transaction in your wallet…";
  const hash=await DON.wcProvider.request({method:"eth_sendTransaction",params:[tx]});
  const ref="CF-CRYPTO-"+Math.random().toString(36).slice(2,8).toUpperCase();
  store.add("cf_donations",{ref,date:new Date().toLocaleDateString("en-GB"),first:(document.querySelector("#dFirst")||{}).value||"",last:"",email:(document.querySelector("#dEmail")||{}).value||"",country:"",message:"WalletConnect "+asset+" on "+w.network+(((document.querySelector("#dMsg")||{}).value||"").trim()?" - Donation notes: "+((document.querySelector("#dMsg")||{}).value||"").trim():""),amount:DON.amt,currency:DON.cur,freq:"Once",method:"crypto_walletconnect",coin:asset,network:w.network,chainId:w.chainId||null,charityAddress:w.address,txHash:hash,fund:(document.querySelector("#dFund")||{}).value||DON.fund,anonymous:false,status:"PENDING VERIFICATION - wallet tx "+hash});
  if(txEl)txEl.textContent="Transaction sent: "+hash+" - checking on-chain confirmation...";
  toast("Crypto sent \u2713 Checking on-chain confirmation...");
  verifyWithRetry(w,hash,amt,6,2500).then(res=>{
   if(["verified","confirming","failed","mismatch","underpaid"].indexOf(res.state)>=0){
    const all=store.get("cf_donations");const rec=all.find(d=>d.ref===ref);
    if(rec){rec.status=verifiedStatusText(w,hash,res);rec.verifiedAt=new Date().toISOString();if(res.received!==undefined)rec.receivedAmount=res.received;store.set("cf_donations",all);
     if(txEl&&document.contains(txEl))txEl.textContent=res.state==="verified"?"Transaction verified on-chain \u2713 "+hash+" - thank you!":"Transaction sent: "+hash+" - "+rec.status;
     if(res.state==="verified")toast("Verified on-chain \u2713 Thank you for your donation!");}
   }
  }).catch(()=>{});
 }catch(e){if(txEl)txEl.textContent="";toast("Send failed/cancelled: "+(e&&e.message?e.message:e))}}
async function recordManual(){const ws=DON.wallets||[];const sel=$("#manualWalletSel");const w=ws[sel?+sel.value:0];if(!w)return toast("Add a charity wallet address in Admin -> Crypto Wallets first.");
 const hash=(($("#txHash")||{}).value||"").trim();const ref="CF-CRYPTO-"+Math.random().toString(36).slice(2,8).toUpperCase();
 let status="PENDING VERIFICATION - manual wallet payment"+(hash?" tx "+hash:"");
 let finalToast="Thank you - recorded as pending verification. We will confirm on-chain.";
 let verifyState="",verifyReceived=undefined;
 const btn=$("#manualSentBtn");
 if(hash){
  if(!hashLooksValid(w,hash)){finalToast="That does not look like a valid transaction hash for "+w.asset+" on "+w.network+" - recorded as pending, we will check manually."}
  else{
   const dup=(store.get("cf_donations")||[]).some(d=>d.txHash&&String(d.txHash).toLowerCase()===hash.toLowerCase());
   const expAmt=estimateFor(w);
   if(dup){status="PENDING REVIEW - duplicate transaction hash already recorded tx "+hash;finalToast="This transaction hash is already recorded - flagged for review so it is not counted twice."}
   else if(!expAmt){finalToast="Recorded as pending - live rate unavailable right now, we will verify it manually."}
   else{
    if(btn){btn.disabled=true;btn.textContent="Verifying on-chain..."}
    try{
     const res=await verifyWithRetry(w,hash,expAmt,5,2000);
     verifyState=res.state;verifyReceived=res.received;
     status=verifiedStatusText(w,hash,res);
     if(res.state==="verified")finalToast="Verified on-chain \u2713 Thank you - your donation is confirmed.";
     else if(res.state==="confirming")finalToast="Found on-chain - waiting for confirmations, then it will show verified. Thank you!";
     else if(res.state==="underpaid")finalToast="We found this transaction but the amount received is less than your donation amount - recorded for review. Thank you!";
     else if(res.state==="mismatch"||res.state==="failed")finalToast="We could not verify this transaction ("+(res.detail||"see record")+") - recorded as pending. Please check the network and address; if correct we will confirm manually.";
     else if(res.state==="notfound")finalToast="Recorded as pending - transaction not found yet. If you just sent it, it may take a few minutes to appear on-chain.";
     else finalToast="Recorded as pending - auto-check was unavailable, we will verify it manually.";
    }catch(e){finalToast="Recorded as pending - auto-check hit a network problem, we will verify it manually."}
    finally{if(btn){btn.disabled=false;btn.textContent="I have sent this payment"}}
   }
  }
 }
 store.add("cf_donations",{ref,date:new Date().toLocaleDateString("en-GB"),first:(document.querySelector("#dFirst")||{}).value||"",last:"",email:(document.querySelector("#dEmail")||{}).value||"",country:"",message:"Manual "+w.asset+" on "+w.network+(((document.querySelector("#dMsg")||{}).value||"").trim()?" - Donation notes: "+((document.querySelector("#dMsg")||{}).value||"").trim():""),amount:DON.amt,currency:DON.cur,freq:"Once",method:"crypto_manual",coin:w.asset,network:w.network,chainId:w.chainId||null,charityAddress:w.address,txHash:hash||"(not provided)",fund:(document.querySelector("#dFund")||{}).value||DON.fund,anonymous:false,status:status,verifiedState:verifyState||undefined,receivedAmount:verifyReceived});
 toast(finalToast);}
async function wcDisconnect(){try{if(DON.wcProvider&&typeof DON.wcProvider.disconnect==="function")await DON.wcProvider.disconnect()}catch(e){}DON.wcProvider=null;DON.wcKind="";DON.wcAddress="";DON.wcChain="";try{localStorage.removeItem("cf_wc_kind");localStorage.removeItem("cf_wc_address")}catch(e){}const sb=$("#wcSendBox");if(sb)sb.style.display="none";const cb=$("#wcConnectBtn");if(cb)cb.style.display="block";const db=$("#wcDisconnectBtn");if(db)db.style.display="none";const tx=$("#wcTx");if(tx)tx.textContent="";wcStatus("Wallet disconnected. Connect again to send from your wallet, or use manual send below.")}
$("#wcConnectBtn")?.addEventListener("click",wcConnect);
$("#wcDisconnectBtn")?.addEventListener("click",wcDisconnect);
$("#wcSendBtn")?.addEventListener("click",wcSend);
$("#manualSentBtn")?.addEventListener("click",recordManual);
$("#wcWalletSel")?.addEventListener("change",e=>{const g=$("#walletChainSel");if(g)g.value=e.target.value;syncWalletUI()});
$("#manualWalletSel")?.addEventListener("change",e=>{const g=$("#walletChainSel");if(g)g.value=e.target.value;syncWalletUI()});
function showManual(force){const b=$("#manualSendBox"),tb=$("#manualToggleBtn");if(!b)return;const show=force===true?true:b.style.display==="none";b.style.display=show?"block":"none";if(tb)tb.textContent=show?"Hide":"No WalletConnect? Send manually instead"}
$("#manualToggleBtn")?.addEventListener("click",()=>showManual());
$("#walletChainSel")?.addEventListener("change",syncWalletUI);
$("#walletAssetSel")?.addEventListener("change",e=>{buildChainOpts(e.target.value);syncWalletUI()});
$("#copyAddrBtn")?.addEventListener("click",async()=>{const a=$("#manualAddr");if(!a||!a.value)return;try{await navigator.clipboard.writeText(a.value);toast("Wallet address copied ✓")}catch(e){a.select();try{document.execCommand("copy")}catch(_){}toast("Wallet address selected - copy it manually.")}});
loadWallets();restoreWalletConnection();

if(typeof fetch==="function"){fetch("/api/status").then(r=>r.ok?r.json():null).then(d=>{if(d)DON.wcProjectId=d.walletConnectProjectId||""}).catch(()=>{})}
upd()}
/* drawer + search */
const drawerLinks=[["Home","#/"],["About Us","#/about"],["Our Mission & Vision","#/mission"],["Our Programmes","#/programmes"],["Our Projects","#/projects"],["Where We Work","#/where"],["Campaigns","#/campaigns"],["Donate","#/donate"],["Sponsor a Programme","#/sponsor"],["Volunteer","#/volunteer"],["Corporate Partnerships","#/corporate"],["Fundraising","#/fundraising"],["Impact & Results","#/impact"],["Financial Transparency","#/transparency"],["Stories & News","#/stories"],["FAQs","#/faq"],["Contact Us","#/contact"],["Admin Dashboard","#/admin"]];
$("#drawerNav").innerHTML=drawerLinks.map(l=>`<a href="${l[1]}">${l[0]}</a>`).join("");
function closeDrawer(){$("#drawer").classList.remove("open");$("#drawer").setAttribute("aria-hidden","true");$("#menuOpen").setAttribute("aria-expanded","false")}
$("#menuOpen").addEventListener("click",()=>{$("#drawer").classList.add("open");$("#drawer").setAttribute("aria-hidden","false");$("#menuOpen").setAttribute("aria-expanded","true")});
$("#menuClose").addEventListener("click",closeDrawer);$("#scrim").addEventListener("click",closeDrawer);
function searchIndex(){return [
["About Us","#/about","Who we are, mission, values, registration status"],
["Our Mission & Vision","#/mission","Mission, vision, strategic objectives"],
...PROGRAMMES.map(p=>[p.title,"#/programme/"+p.id,p.short]),
...allCampaigns().map(c=>[c.title,"#/campaign/"+c.id,c.blurb]),
...allProjects().map(p=>[p.title,"#/project/"+p.id,p.desc]),
["Where We Work","#/where","Countries, pilot regions, world map"],
["Donate","#/donate","Give once or regularly - test mode preview"],
["Sponsor a Programme","#/sponsor","Fund education, health, nutrition, protection"],
["Become a Volunteer","#/volunteer","Volunteer application, safeguarding expectations"],
["Corporate Partnerships","#/corporate","Partner enquiry, sponsorship, employee fundraising"],
["Fundraising & Community Support","#/fundraising","Start a fundraiser, school and community giving"],
["Impact & Results","#/impact","Measurement framework - verified results only"],
["Financial Transparency","#/transparency","Allocation policy, download centre, reports"],
...STORIES.map(s=>[s.title,"#/story/"+s.id,s.excerpt]),
["FAQs","#/faq","Donations, tax, Gift Aid, receipts, volunteering"],
["Contact Us","#/contact","General, partnership, media enquiries"],
["Privacy Policy","#/privacy","Data, cookies, your rights"],
["Child Safeguarding Policy","#/safeguarding","Protection standards, reporting concerns"],
["Admin Dashboard","#/admin","Manage campaigns, projects, donations, volunteers"]]}
function doSearch(q){const term=q.toLowerCase().trim();const res=$("#searchResults");if(!term)return;const hits=searchIndex().filter(x=>(x[0]+" "+x[2]).toLowerCase().includes(term));res.innerHTML=hits.length?hits.map(h=>`<a href="${h[1]}"><strong>${h[0]}</strong><small>${h[2]}</small></a>`).join(""):'<p class="muted">No matches for “'+q+'”. Try “education”, “donate” or “volunteer”.</p>'}
$("#searchOpen").addEventListener("click",()=>{$("#searchOverlay").classList.add("open");$("#searchOverlay").setAttribute("aria-hidden","false");setTimeout(()=>$("#searchInput").focus(),50)});
const closeSearch=()=>{$("#searchOverlay").classList.remove("open");$("#searchOverlay").setAttribute("aria-hidden","true")};
$("#searchClose").addEventListener("click",closeSearch);
$("#searchOverlay").addEventListener("click",e=>{if(e.target.id==="searchOverlay")closeSearch()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeSearch();closeDrawer()}});
$("#searchInput").addEventListener("input",e=>doSearch(e.target.value));
$$(".chips button").forEach(b=>b.addEventListener("click",()=>{$("#searchInput").value=b.dataset.q;doSearch(b.dataset.q)}));
$("#searchResults").addEventListener("click",e=>{if(e.target.closest("a"))closeSearch()});
/* global forms & clicks */
document.addEventListener("click",e=>{
const faqBtn=e.target.closest(".faq button");if(faqBtn){const f=faqBtn.parentElement;f.classList.toggle("open");faqBtn.setAttribute("aria-expanded",f.classList.contains("open"));return}
const wt=e.target.closest("[data-wallet-toggle]");if(wt){const a=store.get("cf_wallets");const i=+wt.dataset.walletToggle;if(a[i]){a[i].enabled=a[i].enabled===false?true:false;store.set("cf_wallets",a);toast(a[i].enabled?"Wallet enabled for donors.":"Wallet disabled for donors.");render()}return}
const rv=e.target.closest("[data-reverify]");if(rv){(async()=>{const a=store.get("cf_donations");const d=a[+rv.dataset.reverify];if(!d)return;const w={asset:d.coin||"",network:d.network||"",chainId:d.chainId||null,address:d.charityAddress||""};if(!w.asset||!w.address){toast("This older record has no wallet snapshot - verify tx "+d.txHash+" manually on the network explorer.");return}toast("Re-checking on-chain...");const price=await livePriceGbp(w.asset);if(!price){toast("Could not get a live rate right now - try again in a moment.");return}const exp=(+d.amount||0)/price;const res=await verifyWithRetry(w,d.txHash,exp,4,2500);d.status=verifiedStatusText(w,d.txHash,res);d.verifiedAt=new Date().toISOString();if(res.received!==undefined)d.receivedAmount=res.received;store.set("cf_donations",a);toast(res.state==="verified"?"Verified on-chain \u2713":"Re-check complete - "+d.status);render()})();return}
if(e.target.id==="exportWallets"){const blob=new Blob([JSON.stringify({wallets:store.get("cf_wallets")},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="crypto-wallets.json";a.click();toast("Exported. Replace config/crypto-wallets.json in the repo with this file, commit and deploy to publish.");return}
if(e.target.id==="saveWcPid"){const v=(document.querySelector("#wcPidInput")||{}).value.trim();if(v)localStorage.setItem("cf_wc_project_id",v);else localStorage.removeItem("cf_wc_project_id");toast("Project ID saved on this device. For all visitors set WALLET_CONNECT_PROJECT_ID in Vercel env vars.");return}
const del=e.target.closest("[data-del]");if(del){const [k,i]=del.dataset.del.split(":");const a=store.get(k);a.splice(+i,1);store.set(k,a);toast("Record deleted.");render();return}
});
document.addEventListener("submit",async e=>{
const f=e.target;const id=f.id;
if(id==="footNews"||f.classList.contains("news-form")){e.preventDefault();const em=f.querySelector("input[type=email]").value.trim();if(store.get("cf_newsletter").some(n=>n.email===em))return toast("You're already subscribed - thank you!");store.add("cf_newsletter",{email:em,date:new Date().toLocaleDateString("en-GB")});f.reset();toast("Subscribed ✓ Welcome to the founding supporter list. Confirmation email will follow at launch.");return}
if(id==="donateForm"){e.preventDefault();const amt=DON.amt;if(!amt||amt<1)return toast("Please choose or enter an amount of at least 1.");
const ref="CF-CRYPTO-"+Math.random().toString(36).slice(2,8).toUpperCase();
store.add("cf_donations",{ref,date:new Date().toLocaleDateString("en-GB"),first:$("#dFirst").value.trim(),last:$("#dLast").value.trim(),email:$("#dEmail").value.trim(),country:($("#dCountry").value==="skip"?"":$("#dCountry").value),messsage:$("#dMsg").value,amount:amt,currency:DON.cur,freq:DON.freq,method:"crypto_wallet",coin:"",fund:$("#dFund").value,anonymous:$("#dAnon").checked,status:"PENDING VERIFICATION - donor sends via WalletConnect/manual wallet; charity verifies on-chain"});
const _mailEl=$("#dMailing");let _mailDone=false;if(_mailEl&&_mailEl.checked){const _em=$("#dEmail").value.trim();if(_em&&!store.get("cf_newsletter").some(n=>n.email===_em)){store.add("cf_newsletter",{email:_em,date:new Date().toLocaleDateString("en-GB")});_mailDone=true}}
toast("Donation recorded ✓ Now complete payment from your wallet above - we'll verify it on-chain."+(_mailDone?" You are subscribed to our mailing list.":"")+" Redirecting…");setTimeout(()=>{location.hash="#/thanks?ref="+ref},600);return}
if(id==="volunteerForm"){e.preventDefault();store.add("cf_volunteers",{name:$("#vName").value,email:$("#vEmail").value,country:$("#vCountry").value,area:$("#vArea").value,experience:$("#vExp").value,skills:$("#vSkills").value,avail:$("#vAvail").value,motivation:$("#vMot").value,status:"New",date:new Date().toLocaleDateString("en-GB")});f.reset();toast("Thank you - your volunteer application has been received ✓ Our team will be in touch about founding roles.");return}
if(id==="partnerForm"){e.preventDefault();store.add("cf_partners",{org:$("#pOrg").value,name:$("#pName").value,email:$("#pEmail").value,type:$("#pType").value,msg:$("#pMsg").value,status:"New",date:new Date().toLocaleDateString("en-GB")});f.reset();toast("Partnership enquiry sent ✓ Thank you - we'll reply shortly.");return}
if(id==="fundraiseForm"){e.preventDefault();store.add("cf_fundraisers",{name:$("#frName").value,email:$("#frEmail").value,type:$("#frType").value,msg:$("#frMsg").value,status:"New",date:new Date().toLocaleDateString("en-GB")});f.reset();toast("Love this idea ✓ Your fundraising enquiry is with our team.");return}
if(id==="contactForm"){e.preventDefault();if($("#cHp").value)return;store.add("cf_contacts",{name:$("#cName").value,email:$("#cEmail").value,subject:$("#cSubject").value,category:$("#cCat").value,message:$("#cMsg").value,date:new Date().toLocaleDateString("en-GB")});f.reset();toast("Message sent ✓ Thank you - we'll reply within a few working days.");return}
if(id==="walletForm"){e.preventDefault();const netRaw=$("#wNetwork").value;const addr=$("#wAddress").value.trim();const asset=$("#wAsset").value;const isEvm=["1","137","8453","42161","56"].includes(netRaw);let ok=true;let netName=netRaw;
if(isEvm){ok=/^0x[a-fA-F0-9]{40}$/.test(addr);netName={1:"Ethereum",137:"Polygon",8453:"Base",42161:"Arbitrum",56:"BNB Chain (BEP-20)"}[netRaw]}
else if(netRaw==="btc"){ok=/^([13][a-km-zA-HJ-NP-Z0-9]{25,34}|bc1[a-z0-9]{39,59})$/.test(addr);netName="Bitcoin"}
else if(netRaw==="sol"){ok=/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr);netName="Solana"}
else if(netRaw==="tron"){ok=/^T[A-Za-z1-9]{33}$/.test(addr);netName="Tron"}
else if(netRaw==="ltc"){ok=/^([LM3][a-km-zA-HJ-NP-Z0-9]{25,34}|ltc1[a-z0-9]{38,58})$/.test(addr);netName="Litecoin"}
let hint="";if(isEvm)hint=/^bc1/i.test(addr)?" That looks like a Bitcoin (bc1\u2026) address \u2014 this network needs an EVM address starting with 0x (42 characters, e.g. your MetaMask/BNB wallet address).":" Use an EVM address starting with 0x (42 characters).";else if(netRaw==="btc")hint=" Use a Bitcoin address (starts with 1, 3 or bc1).";else if(netRaw==="tron")hint=" Use a Tron address starting with T (34 characters).";else if(netRaw==="sol")hint=" Use a Solana address (32\u201344 characters).";else if(netRaw==="ltc")hint=" Use a Litecoin address (starts with L, M, 3 or ltc1).";
if(!ok)return toast("That address does not look valid for "+netName+"."+hint);
store.add("cf_wallets",{label:$("#wLabel").value.trim()||"Charity wallet",network:netName,chainId:isEvm?+netRaw:null,asset,address:addr,enabled:$("#wEnabled").checked,date:new Date().toLocaleDateString("en-GB")});
toast("Wallet saved ✓ Export + publish config/crypto-wallets.json to show it to all donors.");location.hash="#/admin/wallets";render();return}
if(id==="adminLogin"){e.preventDefault();if($("#aEmail").value.trim().toLowerCase()===ADMIN_EMAIL&&$("#aPass").value===ADMIN_PASS){sessionStorage.setItem("cf_admin","1");toast("Welcome back ✓ Signed in as Super Administrator (demo).");location.hash="#/admin/dashboard";render()}else toast("Incorrect email or password. Use the demo credentials shown below.");return}
if(id==="createCampaign"){e.preventDefault();const title=$("#ccTitle").value.trim();const item={id:title.toLowerCase().replace(/[^a-z0-9]+/g,"-"),title,prog:$("#ccProg").value,target:+$("#ccTarget").value,raised:0,deadline:$("#ccDeadline").value||"To be confirmed",status:"Fundraising",blurb:$("#ccBlurb").value,problem:"This campaign was created by an administrator. Add the problem statement, intervention and allocation breakdown before promoting it.",intervention:"Add delivery details in the campaign record.",use:[["Programme delivery","80%"],["Administration capped","5%"]],img:IMG.books,note:"Created via admin dashboard. Progress shows verified donations only."};store.add("cf_custom_campaigns",item);toast("Campaign published ✓");location.hash="#/campaign/"+item.id;return}
if(id==="createProject"){e.preventDefault();const title=$("#cpTitle").value.trim();const item={id:title.toLowerCase().replace(/[^a-z0-9]+/g,"-"),title,country:$("#cpCountry").value,region:"Added via admin",cat:$("#cpCat").value,status:"Fundraising",img:IMG.classroom,target:+$("#cpTarget").value,raised:0,start:"To be confirmed",end:"To be confirmed",desc:$("#cpDesc").value,objectives:["Objectives to be detailed by the project team."],partners:"To be confirmed after due diligence."};store.add("cf_custom_projects",item);toast("Project published ✓");location.hash="#/project/"+item.id;return}
});
$("#year").textContent=new Date().getFullYear();
window.addEventListener("hashchange",render);
render();
