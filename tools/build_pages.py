"""Build the KnightFall Pest Solutions static pages.

Shared head, nav, CTA and footer live here; run `python tools/build_pages.py`
from the repo root to regenerate every .html page.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
V = "4"  # bump to bust GitHub Pages caching of CSS/JS

PHONE = "077 360 6031"
TEL = "tel:0773606031"
WA = "https://wa.me/27773606031"
EMAIL = "Knightfallpestsolutions@gmail.com"
CREDIT_NAME = "The Webster"
CREDIT_URL = "https://thewebster.co.za/"

ICON = {
    "phone": '<svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    "mail": '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
    "wa": '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/></svg>',
    "arrow": '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
    "check": '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>',
    "shield": '<svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    "rodent": '<svg viewBox="0 0 24 24"><path d="M4 15c0-4 3.5-7 8-7 3 0 5 1.5 6 3.5l2.5.5-1 2.5c-1 2.5-4 4.5-7.5 4.5H8"/><circle cx="16" cy="11" r=".6"/><path d="M8 18c-2 0-4-1-4-3M15 8V6.5"/></svg>',
    "house": '<svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V10l7-6 7 6v11"/><path d="M9 21v-6h6v6"/></svg>',
    "bed": '<svg viewBox="0 0 24 24"><path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 18h18M3 21v-3M21 21v-3M7 9V6h4v3"/></svg>',
    "flask": '<svg viewBox="0 0 24 24"><path d="M8 3h8M10 3v4l-5 9a3 3 0 0 0 2.6 4.5h8.8A3 3 0 0 0 19 16l-5-9V3"/><path d="M7.5 14h9"/></svg>',
    "building": '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="14" rx="1"/><path d="M8 7V3h8v4M3 12h18"/></svg>',
    "doc": '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
    "heart": '<svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    "clock": '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
}

NAV = [
    ("index.html", "Home"),
    ("services.html", "Services"),
    ("sectors.html", "Who We Protect"),
    ("about.html", "About"),
    ("faq.html", "FAQ"),
]

SERVICES = [
    {
        "id": "general-pest-control", "icon": "shield", "img": "hero.jpg",
        "title": "General Pest Control",
        "short": "Targeted treatments for ants, cockroaches, spiders, fleas and ticks, inside and around the perimeter.",
        "intro": "Everyday pests are more than a nuisance. They contaminate food, trigger allergies and multiply fast. Our general pest control programme hits them where they live, hide and breed.",
        "do": ["Full inspection to identify species and entry points", "Interior crack-and-crevice gel baiting", "Exterior perimeter spray barrier", "Dusting of voids, roof spaces and wall cavities", "Written report with prevention advice"],
        "signs": ["Droppings or egg casings in cupboards", "Ant trails along skirting boards", "Webs collecting in corners", "Pets scratching more than usual"],
    },
    {
        "id": "rodent-management", "icon": "rodent", "img": "rodent.jpg",
        "title": "Rodent Management",
        "short": "Tamper-resistant bait stations, monitoring and exclusion that keep rats and mice out for good.",
        "intro": "Rats and mice chew wiring, spoil stock and spread disease. We combine lockable bait stations, trapping and proofing to clear an infestation and keep your property sealed.",
        "do": ["Rodent activity survey and mapping", "Lockable, tamper-resistant bait stations", "Snap traps and monitors in sensitive areas", "Proofing of gaps, vents and entry points", "Scheduled station servicing and records"],
        "signs": ["Gnaw marks on wood, cables or packaging", "Scratching noises in roofs or walls", "Greasy rub marks along walls", "Droppings near food sources"],
    },
    {
        "id": "termite-protection", "icon": "house", "img": "termite.jpg",
        "title": "Termite Protection",
        "short": "Pre- and post-construction barriers and treatments that protect the very structure of your property.",
        "intro": "Termites work silently, often for years before damage shows. Our termite protection creates a chemical barrier in the soil around and beneath your building to stop them reaching the timber.",
        "do": ["Termite inspection of timber, roofs and foundations", "Soil drilling and injection barrier treatment", "Pre-construction soil poisoning for new builds", "Treatment of active nests and mud tunnels", "Follow-up inspections"],
        "signs": ["Mud tunnels on walls or foundations", "Hollow-sounding or sagging timber", "Discarded wings near windows and doors", "Bubbling paint or skirting damage"],
    },
    {
        "id": "bed-bug-eradication", "icon": "bed", "img": "bedbug.jpg",
        "title": "Bed Bug Eradication",
        "short": "Thorough inspection and multi-stage treatment of beds, furniture and rooms to break the breeding cycle.",
        "intro": "Bed bugs hide in seams, frames and furniture, and a single missed egg can restart the problem. We use a staged treatment to knock out adults and catch the next generation as it hatches.",
        "do": ["Room-by-room inspection of beds and furniture", "Targeted treatment of seams, frames and crevices", "Second treatment timed to the hatching cycle", "Preparation checklist for you", "Ideal for homes, B&Bs, hotels and lodges"],
        "signs": ["Itchy bites in lines or clusters", "Small blood spots on sheets", "Dark spotting on mattress seams", "A musty, sweet odour in the room"],
    },
    {
        "id": "fumigation-sanitising", "icon": "flask", "img": "fumigation.jpg",
        "title": "Fumigation & Sanitising",
        "short": "Whole-space fumigation and sanitising for heavy infestations, stored goods and hygiene-critical areas.",
        "intro": "When an infestation is widespread, or a space has to be hygienically clean, fumigation and fogging reach every corner that surface treatments cannot.",
        "do": ["Space fogging for flying and crawling insects", "Fumigation of stored products and goods", "Sanitising of kitchens, storerooms and vehicles", "Safety planning and clear re-entry times", "Compliance documentation on request"],
        "signs": ["Infestation across multiple rooms", "Insects in stored grain or products", "Hygiene audit coming up", "Recurring activity despite spraying"],
    },
    {
        "id": "commercial-residential", "icon": "building", "img": "commercial.jpg",
        "title": "Commercial & Residential Contracts",
        "short": "Scheduled service contracts for homes, restaurants, offices, warehouses and industrial sites.",
        "intro": "Prevention costs far less than a full-blown infestation. Our scheduled contracts keep your property protected all year, with every visit recorded on a detailed treatment report.",
        "do": ["Monthly, quarterly or bi-annual visits", "Bait station networks and monitoring", "Detailed treatment reports for your records", "Priority callouts for contract clients", "Approved account facilities available"],
        "signs": ["You run a food or hospitality business", "You need records for audits", "You have recurring seasonal pests", "You want hands-off, year-round cover"],
    },
]

PESTS = ["Ants", "Cockroaches", "Rodents", "Termites", "Spiders", "Bed Bugs", "Fleas &amp; Ticks", "Wasps &amp; Bees"]


# ---------------------------------------------------------------- shared
def head(title, desc, extra=""):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title}</title>
<meta name="description" content="{desc}" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:image" content="assets/hero.jpg" />
<meta name="theme-color" content="#0b1a26" />
<link rel="icon" type="image/png" href="assets/logo.png" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="styles.css?v={V}" />
{extra}</head>
<body>
<div class="grain" aria-hidden="true"></div>
"""


def nav(active):
    act = ' class="active" aria-current="page"'
    links = "\n".join(
        f'    <a href="{href}"{act if href == active else ""}>{label}</a>'
        for href, label in NAV
    )
    return f"""
<header class="nav" id="nav">
  <a href="index.html" class="brand" aria-label="KnightFall Pest Solutions home">
    <img src="assets/logo.png" alt="" width="36" height="45" />
    <span><b>KnightFall</b><small>Pest Solutions</small></span>
  </a>
  <nav class="nav-links" id="navLinks">
{links}
    <a href="contact.html" class="btn btn-sm btn-lime">Free Quote</a>
  </nav>
  <button class="burger" id="burger" aria-label="Open menu"><span></span><span></span></button>
</header>
"""


def page_hero(eyebrow, title, sub, img, crumb):
    return f"""
<section class="page-hero">
  <div class="page-hero-bg" style="background-image:url('assets/{img}')"></div>
  <div class="page-hero-inner">
    <div>
      <nav class="crumbs reveal" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span>{crumb}</nav>
      <p class="eyebrow reveal"><span class="dot"></span> {eyebrow}</p>
      <h1 class="reveal">{title}</h1>
      <p class="lead reveal">{sub}</p>
    </div>
    <div class="page-emblem reveal" aria-hidden="true">
      <div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>
      <img src="assets/logo.png" alt="" />
    </div>
  </div>
</section>
"""


def cta_band():
    return f"""
<section class="cta-band">
  <div class="cta-inner reveal">
    <div>
      <p class="eyebrow"><span class="dot"></span> Call for a Free Quote</p>
      <h2>Pests won't wait. <span class="lime">Neither do we.</span></h2>
      <p>Tell us what's bugging you and get a free, no-obligation quote today.</p>
    </div>
    <div class="cta-actions">
      <a href="contact.html" class="btn btn-lime">Get a Free Quote {ICON['arrow']}</a>
      <a href="{TEL}" class="btn btn-ghost">{ICON['phone']} {PHONE}</a>
    </div>
  </div>
</section>
"""


def footer():
    page_links = "".join(f'<li><a href="{h}">{l}</a></li>' for h, l in NAV) + '<li><a href="contact.html">Contact</a></li>'
    svc_links = "".join(f'<li><a href="services.html#{s["id"]}">{s["title"].replace(" Contracts", "")}</a></li>' for s in SERVICES)
    return f"""
<footer class="footer">
  <div class="foot-grid">
    <div class="foot-brand">
      <a href="index.html" class="brand"><img src="assets/logo.png" alt="" width="36" height="45" /><span><b>KnightFall</b><small>Pest Solutions</small></span></a>
      <p>Defending your home &amp; business from pests. Residential, commercial and industrial pest control you can trust.</p>
      <p class="motto"><em>Protect Your Castle.</em></p>
    </div>
    <div>
      <h4>Explore</h4>
      <ul>{page_links}</ul>
    </div>
    <div>
      <h4>Services</h4>
      <ul>{svc_links}</ul>
    </div>
    <div>
      <h4>Get in touch</h4>
      <ul class="foot-contact">
        <li><a href="{TEL}">{ICON['phone']} {PHONE}</a></li>
        <li><a href="mailto:{EMAIL}">{ICON['mail']} {EMAIL}</a></li>
        <li><a href="{WA}" target="_blank" rel="noopener">{ICON['wa']} WhatsApp us</a></li>
      </ul>
    </div>
  </div>
  <div class="foot-bottom">
    <span>© <span class="yr"></span> KnightFall Pest Solutions. All rights reserved. · <a href="terms.html">Terms &amp; Conditions</a></span>
    <span class="credit">Designed by <a href="{CREDIT_URL}" target="_blank" rel="noopener">{CREDIT_NAME}</a></span>
  </div>
</footer>

<a href="{WA}" class="wa-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">{ICON['wa']}</a>
"""


def scripts(modules=()):
    s = f'\n<script src="main.js?v={V}"></script>\n'
    if modules:
        s = f'<script type="importmap">\n{{ "imports": {{ "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js" }} }}\n</script>' + s
        s += "".join(f'<script type="module" src="{m}?v={V}"></script>\n' for m in modules)
    return s + "</body>\n</html>\n"


def page(filename, title, desc, body, modules=()):
    html = head(title, desc) + nav(filename) + "<main>\n" + body + cta_band() + "</main>\n" + footer() + scripts(modules)
    (ROOT / filename).write_text(html, encoding="utf-8")
    print("wrote", filename)


def service_card(s, i):
    return f"""    <a class="card tilt reveal" href="services.html#{s['id']}">
      <div class="card-glow"></div>
      <div class="icon">{ICON[s['icon']]}</div>
      <h3>{s['title'].replace(' Contracts', '')}</h3>
      <p>{s['short']}</p>
      <span class="card-more">Learn more {ICON['arrow']}</span>
      <span class="num">{i:02d}</span>
    </a>"""


def marquee():
    items = "".join(f"<span>{p}</span><i>✦</i>" for p in PESTS)
    return f'<div class="marquee" aria-hidden="true"><div class="track">{items}{items}</div></div>\n'


def quote_form():
    chips = "".join(
        f'<label><input type="checkbox" name="pest" value="{p.replace("&amp;", "&")}"><span>{p}</span></label>' for p in PESTS
    )
    return f"""
    <form class="quote" id="quoteForm">
      <div class="row">
        <label><span>Name</span><input name="name" required placeholder="Your name" autocomplete="name" /></label>
        <label><span>Phone</span><input name="phone" required placeholder="Your number" inputmode="tel" autocomplete="tel" /></label>
      </div>
      <div class="row">
        <label><span>Property type</span>
          <select name="type"><option>Residential</option><option>Commercial</option><option>Industrial</option></select>
        </label>
        <label><span>Service</span>
          <select name="service">{''.join(f'<option>{s["title"]}</option>' for s in SERVICES)}<option>Not sure / inspection</option></select>
        </label>
      </div>
      <fieldset>
        <legend>Target pests</legend>
        <div class="chips">{chips}</div>
      </fieldset>
      <label><span>Message</span><textarea name="msg" rows="3" placeholder="Address, problem areas, best time to call…"></textarea></label>
      <div class="form-actions">
        <button type="submit" class="btn btn-lime" data-via="wa">{ICON['wa']} Send via WhatsApp</button>
        <button type="submit" class="btn btn-ghost" data-via="mail">{ICON['mail']} Send via Email</button>
      </div>
    </form>"""


def contact_lines():
    return f"""
      <a class="contact-line" href="{TEL}"><span class="ci">{ICON['phone']}</span><span><small>Call us</small>{PHONE}</span></a>
      <a class="contact-line" href="mailto:{EMAIL}"><span class="ci">{ICON['mail']}</span><span><small>Email us</small>{EMAIL}</span></a>
      <a class="contact-line" href="{WA}" target="_blank" rel="noopener"><span class="ci">{ICON['wa']}</span><span><small>WhatsApp</small>Message us anytime</span></a>"""


STEPS = [
    ("Inspect", "We identify target pests, entry points and the conditions fuelling the problem."),
    ("Treat", "Registered products (Act 36 of 1947 L-Numbers) applied by spray, gel bait, dust, granular or station."),
    ("Report", "A detailed service record: areas treated, products, dilution, quantities and technician recommendations."),
    ("Follow up", "Check-ins at 1, 3 or 6 months, and free callbacks for covered pests within the guarantee period."),
]


def steps_html():
    return "\n".join(
        f'      <li class="step reveal"><span class="step-n">{i:02d}</span><div><h3>{t}</h3><p>{d}</p></div></li>'
        for i, (t, d) in enumerate(STEPS, 1)
    )


FEATURES = [
    ("Registered &amp; approved products", "Only industry-approved formulations, each logged with its L-Number on your report."),
    ("Child &amp; pet-safe protocols", "Clear preparation and re-entry instructions, and stations placed out of reach."),
    ("Guaranteed follow-ups", "Covered pests back? Tell us within 7 days and the callout is free."),
    ("Full transparency", "Signed treatment reports with technician notes and recommendations, every visit."),
]


def features_html():
    return "\n".join(f'      <div class="feature reveal"><b>{t}</b><p>{d}</p></div>' for t, d in FEATURES)


# ---------------------------------------------------------------- pages
def build_home():
    cards = "\n".join(service_card(s, i) for i, s in enumerate(SERVICES, 1))
    body = f"""
<section class="hero">
  <canvas id="hero3d" aria-hidden="true"></canvas>
  <div class="hero-bg" style="background-image:url('assets/hero.jpg')"></div>
  <div class="hero-inner">
    <div class="hero-copy">
      <p class="eyebrow reveal"><span class="dot"></span> Residential · Commercial · Industrial</p>
      <h1 class="reveal">Protect <br/>Your <em>Castle.</em></h1>
      <p class="lead reveal">KnightFall Pest Solutions defends homes and businesses with registered, industry-approved treatments, detailed service records and technicians who treat your property like a fortress.</p>
      <div class="hero-cta reveal">
        <a href="contact.html" class="btn btn-lime">Get a Free Quote {ICON['arrow']}</a>
        <a href="{TEL}" class="btn btn-ghost">{ICON['phone']} {PHONE}</a>
      </div>
      <ul class="hero-stats reveal">
        <li><b>6+</b><span>Specialist services</span></li>
        <li><b>L-No.</b><span>Registered products</span></li>
        <li><b>7-day</b><span>Callback guarantee</span></li>
      </ul>
    </div>
  </div>
  <a href="#action" class="scroll-hint" aria-label="Scroll down"><span></span></a>
</section>
{marquee()}
<section class="section action" id="action">
  <div class="section-head">
    <p class="eyebrow reveal"><span class="dot"></span> See Us In Action</p>
    <h2 class="reveal">The Knight <span class="muted">vs. the swarm.</span></h2>
    <p class="action-sub reveal">Our technicians find pests, target them precisely and wipe them out. Tap the floor to send in more bugs and watch them get handled.</p>
  </div>
  <div class="action-stage reveal">
    <canvas id="action3d" aria-label="3D animation of a KnightFall technician spraying and eliminating bugs" role="img"></canvas>
    <div class="hud">
      <div class="counter"><b id="killCount">0</b><span>Pests eliminated</span></div>
      <p class="hint"><svg viewBox="0 0 24 24"><path d="M9 11V5a2 2 0 0 1 4 0v5m0-1a2 2 0 0 1 4 0v2m0-1a2 2 0 0 1 4 0v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.4L4 15a2 2 0 0 1 3.4-2L9 15"/></svg> Tap the floor to release more pests</p>
    </div>
  </div>
</section>

<section class="section" id="services">
  <div class="section-head split">
    <div>
      <p class="eyebrow reveal"><span class="dot"></span> Our Services</p>
      <h2 class="reveal">Every threat. <span class="muted">One line of defence.</span></h2>
    </div>
    <a href="services.html" class="btn btn-ghost reveal">All services {ICON['arrow']}</a>
  </div>
  <div class="cards">
{cards}
  </div>
</section>

<section class="section sectors">
  <div class="section-head split">
    <div>
      <p class="eyebrow reveal"><span class="dot"></span> Who We Protect</p>
      <h2 class="reveal">From family homes <span class="muted">to factory floors.</span></h2>
    </div>
    <a href="sectors.html" class="btn btn-ghost reveal">Explore sectors {ICON['arrow']}</a>
  </div>
  <div class="sector-grid">
    <a class="sector reveal" href="sectors.html#residential">
      <div class="sector-img"><img src="assets/residential.jpg" alt="Family relaxing in a pest-free living room" loading="lazy" /></div>
      <div class="sector-cap"><span>01</span><h3>Residential</h3><p>Safe, discreet treatments that keep children and pets protected.</p></div>
    </a>
    <a class="sector reveal" href="sectors.html#commercial">
      <div class="sector-img"><img src="assets/commercial.jpg" alt="Technician inspecting a commercial kitchen" loading="lazy" /></div>
      <div class="sector-cap"><span>02</span><h3>Commercial</h3><p>Restaurants, retail and offices, with reports for your compliance records.</p></div>
    </a>
    <a class="sector reveal" href="sectors.html#industrial">
      <div class="sector-img"><img style="object-position:72% center" src="assets/rodent.jpg" alt="Technician installing a rodent bait station" loading="lazy" /></div>
      <div class="sector-cap"><span>03</span><h3>Industrial</h3><p>Warehouses and plants: bait station networks and scheduled programmes.</p></div>
    </a>
  </div>
</section>

<section class="section why">
  <div class="why-grid">
    <div class="why-visual reveal">
      <div class="shield3d" id="shield3d">
        <div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>
        <img src="assets/logo.png" alt="KnightFall knight shield emblem" />
      </div>
    </div>
    <div class="why-list">
      <p class="eyebrow reveal"><span class="dot"></span> Why KnightFall</p>
      <h2 class="reveal">Armoured <span class="muted">with standards.</span></h2>
{features_html()}
      <a href="about.html" class="btn btn-ghost reveal" style="margin-top:1.6rem">About us {ICON['arrow']}</a>
    </div>
  </div>
</section>
"""
    page("index.html", "KnightFall Pest Solutions | Pest Control for Homes & Businesses",
         "KnightFall Pest Solutions: residential, commercial and industrial pest control. General pest control, rodents, termites, bed bugs and fumigation. Call 077 360 6031 for a free quote.",
         body, modules=("hero3d.js", "action3d.js"))


def build_services():
    blocks = []
    for i, s in enumerate(SERVICES, 1):
        do = "".join(f"<li>{ICON['check']}{x}</li>" for x in s["do"])
        signs = "".join(f"<li>{x}</li>" for x in s["signs"])
        blocks.append(f"""
  <article class="svc reveal{' flip' if i % 2 == 0 else ''}" id="{s['id']}">
    <div class="svc-media">
      <img src="assets/{s['img']}" alt="{s['title']}" loading="lazy" />
      <span class="svc-num">{i:02d}</span>
    </div>
    <div class="svc-body">
      <div class="icon">{ICON[s['icon']]}</div>
      <h2>{s['title']}</h2>
      <p class="svc-intro">{s['intro']}</p>
      <div class="svc-cols">
        <div><h4>What we do</h4><ul class="ticks">{do}</ul></div>
        <div class="signs"><h4>Signs you need it</h4><ul>{signs}</ul></div>
      </div>
      <a href="contact.html" class="btn btn-lime">Quote for {s['title'].split(' &')[0].replace(' Contracts', '')} {ICON['arrow']}</a>
    </div>
  </article>""")
    jump = "".join(f'<a href="#{s["id"]}">{s["title"].replace(" Contracts", "")}</a>' for s in SERVICES)
    pests = "".join(f'<div class="pest reveal"><span>{p}</span></div>' for p in PESTS)
    methods = "".join(f"<span>{m}</span>" for m in ["Spray / Liquid", "Gel Bait", "Dust / Powder", "Granular", "Rodent Stations", "Trap / Monitor"])
    body = page_hero("Our Services", 'Every threat. <em>Handled.</em>',
                     "Six specialist services, one standard: registered products, precise application and a full treatment report every visit.",
                     "fumigation.jpg", "<span>Services</span>") + f"""
<div class="jump-wrap"><nav class="jump" aria-label="Services">{jump}</nav></div>
<section class="section svc-list">{''.join(blocks)}
</section>

<section class="section pests-sec">
  <div class="section-head center">
    <p class="eyebrow reveal"><span class="dot"></span> Target Pests</p>
    <h2 class="reveal">What we <span class="muted">eliminate.</span></h2>
  </div>
  <div class="pest-grid">{pests}</div>
  <div class="methods reveal"><h4>Methods of application</h4><div>{methods}</div></div>
</section>
"""
    page("services.html", "Pest Control Services | KnightFall Pest Solutions",
         "General pest control, rodent management, termite protection, bed bug eradication, fumigation and service contracts from KnightFall Pest Solutions.", body)


def build_sectors():
    sectors = [
        ("residential", "Residential", "residential.jpg", "", "Your home is your castle.",
         "Discreet, family-safe treatments for houses, flats, townhouses and estates. We explain preparation and re-entry times clearly, so your children and pets stay protected.",
         ["Houses, flats and townhouses", "Complexes and estates", "Body corporates and HOAs", "Rentals and Airbnbs", "Pre-sale termite inspections"]),
        ("commercial", "Commercial", "commercial.jpg", "", "Protect your reputation.",
         "One sighting can cost a business its customers. We keep restaurants, shops and offices pest-free, with treatment reports you can show at a hygiene audit.",
         ["Restaurants, cafés and takeaways", "Retail stores and shopping centres", "Offices and co-working spaces", "Schools, crèches and clinics", "Hotels, B&Bs and lodges"]),
        ("industrial", "Industrial", "fumigation.jpg", "", "Protect your stock and operations.",
         "Large sites need structure. We design bait station networks, monitoring routes and scheduled programmes for warehouses, factories and food processing plants.",
         ["Warehouses and distribution centres", "Factories and manufacturing plants", "Food processing and packaging", "Farms, silos and storage", "Fumigation of stored goods"]),
    ]
    blocks = []
    for i, (sid, name, img, _, tag, text, items) in enumerate(sectors, 1):
        lis = "".join(f"<li>{ICON['check']}{x}</li>" for x in items)
        blocks.append(f"""
  <article class="svc reveal{' flip' if i % 2 == 0 else ''}" id="{sid}">
    <div class="svc-media"><img src="assets/{img}" alt="{name} pest control" loading="lazy" /><span class="svc-num">{i:02d}</span></div>
    <div class="svc-body">
      <p class="eyebrow"><span class="dot"></span> {name}</p>
      <h2>{tag}</h2>
      <p class="svc-intro">{text}</p>
      <h4>Who we serve</h4>
      <ul class="ticks two">{lis}</ul>
      <a href="contact.html" class="btn btn-lime">Get a {name.lower()} quote {ICON['arrow']}</a>
    </div>
  </article>""")
    body = page_hero("Who We Protect", 'From homes <em>to industry.</em>',
                     "Every property has different risks. We tailor the treatment, the schedule and the paperwork to fit yours.",
                     "residential.jpg", "<span>Who We Protect</span>") + f"""
<section class="section svc-list">{''.join(blocks)}
</section>
"""
    page("sectors.html", "Residential, Commercial & Industrial Pest Control | KnightFall",
         "Pest control tailored for homes, restaurants, retail, offices, warehouses, factories and food processing plants.", body)


def build_about():
    standards = [
        ("doc", "Detailed treatment reports", "Every visit is recorded: target pests, areas treated, products and L-Numbers, method, dilution, quantities and technician notes."),
        ("shield", "Registered products only", "We use industry-approved formulations registered under Act 36 of 1947 and follow strict application protocols."),
        ("heart", "Safety first", "We ask about allergies, aquariums and fragile surfaces before treatment, and give clear re-entry guidance afterwards."),
        ("clock", "Follow-up you can count on", "Recommended follow-ups at 1, 3 or 6 months, and free callbacks for covered pests within the guarantee period."),
    ]
    std = "".join(f'<div class="std reveal"><div class="icon">{ICON[i]}</div><h3>{t}</h3><p>{d}</p></div>' for i, t, d in standards)
    body = page_hero("About KnightFall", 'Knights of <em>pest control.</em>',
                     "We're a pest control company built on one idea: your property deserves the protection of a fortress.",
                     "handshake.jpg", "<span>About</span>") + f"""
<section class="section about-intro">
  <div class="about-grid">
    <div class="about-media reveal"><img src="assets/handshake.jpg" alt="KnightFall technician greeting a homeowner" loading="lazy" /><div class="about-badge"><b>Protect</b><span>Your Castle.</span></div></div>
    <div>
      <p class="eyebrow reveal"><span class="dot"></span> Our Mission</p>
      <h2 class="reveal">Defending homes <span class="muted">and businesses.</span></h2>
      <p class="reveal">KnightFall Pest Solutions was built to bring discipline and honesty to pest control. We don't promise miracles. Pest control is a management process, and we treat it like one: inspect properly, treat precisely, document everything and follow up.</p>
      <p class="reveal">From a single bed bug callout to a full industrial bait station network, every client gets the same standard of care, the same detailed report and the same commitment to getting it right.</p>
    </div>
  </div>
</section>

<section class="section process">
  <div class="process-wrap">
    <div class="process-intro">
      <p class="eyebrow reveal"><span class="dot"></span> Our Process</p>
      <h2 class="reveal">A battle plan <span class="muted">for every property.</span></h2>
      <p class="reveal">Every KnightFall visit is documented on a full Pest Treatment Report, so you always know exactly what was done and what comes next.</p>
      <a href="contact.html" class="btn btn-lime reveal">Book an Inspection</a>
    </div>
    <ol class="steps">
{steps_html()}
    </ol>
  </div>
</section>

<section class="section">
  <div class="section-head center">
    <p class="eyebrow reveal"><span class="dot"></span> Our Standards</p>
    <h2 class="reveal">Armoured <span class="muted">with standards.</span></h2>
  </div>
  <div class="std-grid">{std}</div>
</section>
"""
    page("about.html", "About Us | KnightFall Pest Solutions",
         "Learn about KnightFall Pest Solutions: our mission, our process and the standards behind every treatment.", body)


FAQS = [
    ("How do I prepare for a treatment?", "Your technician will give you preparation and post-treatment instructions. Usually you'll leave treated areas for the recommended re-entry period and keep children and pets away from treated surfaces, baits and stations until they are completely dry or safe."),
    ("What should I tell you before you treat?", "Please tell us about any known allergies or sensitivities, fish ponds or aquariums, and fragile surfaces before treatment, so we can adjust products and methods."),
    ("Are your products safe and registered?", "Yes. We use registered, industry-approved products. Each one is identified by its Act 36 of 1947 L-Number and logged on your Pest Treatment Report."),
    ("Do you guarantee your work?", "Yes. Our guarantee covers the specific target pests and areas listed on your Pest Treatment Report. It applies once the invoice is paid in full and the technician's recommendations have been followed."),
    ("What if the pests come back?", "If you notice renewed activity of covered pests within the guarantee period, let us know within 7 days and the follow-up callout is free of charge."),
    ("Will pests be gone permanently?", "Pest control is an ongoing management process. Re-infestation can come from neighbouring properties, poor sanitation or structural defects. Your technician will note the conditions to fix for the best long-term result."),
    ("Who owns the bait stations and traps?", "Unless you bought them, rodent bait stations, insect monitors and traps stay KnightFall property. Please don't move or open them. Lost, stolen or damaged stations are billed at the standard replacement rate."),
    ("When is payment due?", "Payment is due on completion of service (COD) unless an approved account facility was arranged in writing before treatment. Overdue accounts may attract interest and a late payment fee of R150."),
    ("How often should I schedule treatments?", "It depends on the pest and the property. Your technician will recommend a follow-up at 1, 3 or 6 months, or as needed. Businesses usually benefit from a scheduled contract."),
]


def build_faq():
    items = "\n".join(f'    <details class="reveal"><summary>{q}</summary><p>{a}</p></details>' for q, a in FAQS)
    body = page_hero("FAQ", 'Questions, <em>answered.</em>',
                     "Everything you need to know before, during and after a KnightFall treatment.",
                     "bedbug.jpg", "<span>FAQ</span>") + f"""
<section class="section faq">
  <div class="faq-list">
{items}
  </div>
  <p class="faq-note reveal">Read the full <a href="terms.html">Terms &amp; Conditions of Service</a>, or <a href="contact.html">ask us directly</a>.</p>
</section>
"""
    page("faq.html", "FAQ | KnightFall Pest Solutions",
         "Answers about preparing for pest control treatments, guarantees, follow-ups, bait stations and payment.", body)


TERMS = [
    ("Scope of Service &amp; Pest Control", [
        "KnightFall Pest Control Solutions (\"the Company\") agrees to perform pest control services as specified on the front of the Pest Treatment Report.",
        "While the Company uses registered, industry-approved products (indicated by their Act 36 of 1947 L-Numbers) and follows strict application protocols, pest control is a management process. The Company does not guarantee the permanent eradication of pests, particularly where re-infestation occurs from neighbouring properties, poor sanitation, or unaddressed structural defects.",
    ]),
    ("Client Responsibilities &amp; Safety", [
        "The Client agrees to follow all preparation and post-treatment instructions provided by the technician, including vacating treated areas for the recommended re-entry period and keeping children and pets away from treated surfaces, baits, and stations until completely dry or safe.",
        "The Client must disclose any known allergies, sensitivities, fish ponds/aquariums, or fragile surfaces prior to treatment.",
        "The Client is responsible for correcting conducive conditions noted in the Technician Notes (e.g., water leaks, entry points, food storage) to ensure treatment effectiveness.",
    ]),
    ("Limitation of Liability (Loss &amp; Damage)", [
        "<b>General Indemnity:</b> To the fullest extent permitted by South African law (including the Consumer Protection Act, 68 of 2008), KnightFall Pest Control Solutions, its directors, employees, and technicians shall not be held liable for any direct, indirect, incidental, or consequential loss, injury, illness, or damage to property, persons, pets, or plants arising out of or in connection with the services rendered.",
        "<b>Pre-existing &amp; Hidden Conditions:</b> The Company is not responsible for pre-existing structural damage caused by pests (such as termites or wood-borers), nor for damage resulting from hidden pipes, electrical wiring, or brittle/defective building materials encountered during drilling or application.",
        "<b>Staining &amp; Odors:</b> While care is taken during application, the Company is not liable for minor staining, discoloration, or lingering odors on fabrics, walls, flooring, or surfaces caused by standard pest control formulations.",
    ]),
    ("Bait Stations, Traps &amp; Equipment", [
        "Unless explicitly purchased by the Client, all rodent bait stations, insect monitors, and traps remain the property of KnightFall Pest Control Solutions.",
        "The Client agrees not to tamper with, move, or open installed stations. Lost, stolen, or damaged stations while on the Client's premises will be billed to the Client at the standard replacement rate.",
    ]),
    ("Guarantees &amp; Follow-Up Treatments", [
        "Any service guarantee or warranty applies strictly to the specific target pests and areas listed on this report and is valid only if the Client has paid the invoice in full and complied with all technician recommendations.",
        "Follow-up callouts for covered pests within a specified guarantee period are free of charge, provided the Client notifies the Company within 7 days of noticing renewed activity.",
    ]),
    ("Payment Terms", [
        "Payment is due strictly upon completion of service (COD) unless an approved account facility has been arranged in writing prior to treatment.",
        "Overdue accounts may attract interest at the maximum rate permitted by South African law (including the National Credit Act), and the Client will be liable for all legal and collection costs incurred in recovering outstanding amounts. <b>A late payment fee of R150 may also apply.</b>",
    ]),
    ("Acceptance", [
        "By signing the Pest Treatment Report, the Client acknowledges that they have read, understood, and agreed to these Terms and Conditions, and confirms that the work listed has been completed to their satisfaction.",
    ]),
]


def build_terms():
    secs = []
    toc = []
    for n, (title, clauses) in enumerate(TERMS, 1):
        cl = "".join(f'<li><span>{n}.{k}.</span><p>{c}</p></li>' for k, c in enumerate(clauses, 1))
        secs.append(f'<section class="term reveal" id="t{n}"><h2><span>{n}.</span> {title}</h2><ol>{cl}</ol></section>')
        toc.append(f'<a href="#t{n}"><span>{n}</span>{title}</a>')
    body = page_hero("Standard Service Agreement", 'Terms &amp; <em>Conditions.</em>',
                     "The terms that apply to every KnightFall service, as printed on the back of your Pest Treatment Report.",
                     "commercial.jpg", "<span>Terms &amp; Conditions</span>") + f"""
<section class="section terms">
  <aside class="toc"><h4>Contents</h4>{''.join(toc)}</aside>
  <div class="terms-body">{''.join(secs)}</div>
</section>
"""
    page("terms.html", "Terms & Conditions of Service | KnightFall Pest Solutions",
         "KnightFall Pest Solutions standard service agreement: scope, client responsibilities, liability, equipment, guarantees and payment terms.", body)


def build_contact():
    body = page_hero("Contact", 'Ready to reclaim <em>your castle?</em>',
                     "Tell us what's bugging you. We'll come back to you with a free, no-obligation quote.",
                     "handshake.jpg", "<span>Contact</span>") + f"""
<section class="section contact" id="contact">
  <div class="contact-card reveal">
    <div class="contact-info">
      <p class="eyebrow"><span class="dot"></span> Call for a Free Quote</p>
      <h2>Let's talk <span class="lime">pests.</span></h2>
      <p>Call, email or WhatsApp us, or fill in the form. It goes straight to us on WhatsApp or email.</p>
{contact_lines()}
      <div class="sectors-mini"><span>Residential</span><span>Commercial</span><span>Industrial</span></div>
    </div>
{quote_form()}
  </div>
</section>
"""
    page("contact.html", "Contact & Free Quote | KnightFall Pest Solutions",
         "Get a free pest control quote from KnightFall Pest Solutions. Call 077 360 6031, email or WhatsApp us.", body)


if __name__ == "__main__":
    build_home()
    build_services()
    build_sectors()
    build_about()
    build_faq()
    build_terms()
    build_contact()
