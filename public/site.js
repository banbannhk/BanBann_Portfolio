{
const LOGOS={
 jp:{src:'/img/logos/jurong-port-mark.png',alt:'Jurong Port',bg:'#ffffff',fit:'contain'},
 codigo:{src:'/img/logos/codigo-tile.png',alt:'Codigo',bg:'#ee2a26',fit:'contain'},
 sistic:{src:'/img/logos/sistic-badge.png',alt:'SISTIC',bg:'#003497',fit:'contain'},
 mbs:{src:'/img/logos/mbs-crop.png',alt:'Marina Bay Sands',bg:'#e0e2d5',fit:'contain'},
 advent:{src:'/img/logos/adventsoft-tile.svg',alt:'AdventSoft',bg:'#ffffff',fit:'contain'},
 pro1:{src:'/img/logos/pro1-logo.png',alt:'PRO 1 Global Home Center',bg:'#ffffff',fit:'contain'},
 linn:{src:'/img/logos/linn-logo.png',alt:'Linn IT Mart',bg:'#ffffff',fit:'contain'},
 ggi:{src:'/img/logos/ggi-logo.png',alt:'GGI Insurance',bg:'#ffffff',fit:'contain'},
 fni:{src:'/img/logos/fni-logo.svg',alt:'FNI General',bg:'#00aab4',fit:'contain'},
 thuriya:{src:'/img/logos/thuriya-ace-tile.svg',alt:'Thuriya ACE',bg:'#eab738',fit:'contain'},
 gh:{src:'/img/logos/github-tile.svg',alt:'GitHub',bg:'#1f2328',fit:'contain'}
};
const logoImg=(k,cls='')=>{const l=LOGOS[k];return l?`<span class="lgt${l.fit==='contain'?' pad':''}${cls?' '+cls:''}" style="background:${l.bg}" aria-hidden="true"><img src="${l.src}" alt="" style="object-fit:${l.fit}${l.pos?`;object-position:${l.pos}`:''}"></span>`:''};
const P=[
 {id:"port",t:"Berth & Boat Booking System",c:"Microservices",w:1,brand:"#24bdb6",acc:"#0f5f5b",app:"Port Booking",
  company:"Codigo – The Mobile App Company",coKey:"codigo",client:"Jurong Port Pte Ltd",clKey:"jp",role:"Senior Backend Developer",period:"Sep 2025 – Present",
  sum:"Migrating on-premises port workloads to AWS ECS Fargate microservices unifying web check-in, mobile gate-in, and berth–crane booking via Kafka & Oracle.",
  lead:"Jurong Port's vessel and cargo operations span three connected systems — a web check-in portal, a mobile gate-in app, and a boat booking portal for berth and crane scheduling — currently undergoing an active migration from on-premises infrastructure to AWS Cloud. Working remotely from Bangkok with Codigo's Singapore team, I build and migrate the Java and AWS backend services keeping all three synchronized.",
  numbers:{
   items:[
    ["On-Prem → AWS","Migrating legacy on-premises port workloads to AWS ECS Fargate & serverless (ongoing)"],
    ["3 Systems","Web check-in, mobile gate-in, and boat booking portal connected end to end"],
    ["Kafka + REST","Event streaming paired with synchronous cargo pre-validation"],
    ["Oracle + Redis","Batched SQL job enrichment and cached berth availability reads"]
   ]
  },
  challenge:{
   headline:"Migrating three live port systems from on-premises to AWS without breaking sync.",
   items:[
    ["Incremental cloud migration","Moving mission-critical port workloads from on-premises systems to AWS ECS Fargate and serverless services while daily vessel operations continue uninterrupted."],
    ["Cross-system handoffs & validation","Check-in (web), gate-in (mobile), and berth–crane booking must stay strictly consistent — invalid declarations cannot cause partial database writes or audit drift."],
    ["High-frequency scheduling reads","Per-vessel external lookups and frequent berth availability queries create latency unless backed by batched SQL, Redis caching, and decoupled partner queues."]
   ]
  },
  projects:[
   {id:"port-checkin",num:"01",name:"Web Portal — Vessel & Cargo Check-In",logo:"jp",domain:"Port Arrival Operations",platform:"Web Portal · GraphQL / REST BFF",
    overview:"Digital entry point where port staff and vessel operators register incoming vessels and initiate cargo check-in before field operations begin. Built and modernized for AWS Cloud to authenticate users cleanly and feed accurate arrival data into downstream gate-in and scheduling workflows.",
    built:[
     ["GraphQL & REST BFF / DSL","Built Backend-for-Frontend and Domain Service Layer APIs in Core Java and Spring Boot behind AWS API Gateway as part of the on-premises to AWS migration."],
     ["Keycloak JWT Security","Secured check-in and domain endpoints with Spring Security and Keycloak JWT role validation."],
     ["Kafka Lifecycle Publishing","Streamed vessel arrival and check-in state transitions through Apache Kafka into Oracle and PostgreSQL domain schemas."]
    ],
    flow:"Web Portal → AWS API Gateway → GraphQL/REST BFF (Keycloak JWT) → Spring Boot Service (ECS Fargate) → Oracle / PostgreSQL + Kafka",
    outcome:"Reliable arrival handoff from web check-in into mobile gate-in and berth scheduling, backed by JUnit/Mockito tests and Postman collections.",
    stack:["Core Java","Spring Boot","GraphQL","REST APIs","Spring Security","Keycloak","AWS API Gateway","Apache Kafka","Oracle","PostgreSQL"]
   },
   {id:"port-gatein",num:"02",name:"Mobile App — Gate-In & Cargo Validation",logo:"jp",domain:"Field Gate Operations",platform:"Mobile App · Sync Pre-Check + Async Events",
    overview:"Field workflow used at port gates to submit cargo declarations and confirm clearances before cargo moves to berths. Designed so invalid declarations are caught immediately instead of failing halfway through asynchronous processing.",
    built:[
     ["Synchronous REST Pre-Validation","Added a synchronous REST status pre-check in the BFF before async Kafka submission so invalid declarations fail fast with zero partial writes or audit drift."],
     ["Kafka Consumer & Guard Fixes","Traced live consumer logs to fix guard conditions so loading-in-progress and berth-assigned events publish reliably across systems."],
     ["UAT & Data Verification","Verified UAT-to-DEV Oracle test datasets with Toad alongside automated Postman regression suites."]
    ],
    flow:"Mobile App → API Gateway → BFF → Gate-In & Cargo API (Sync REST Pre-Check) → Oracle DB + Kafka Async Submit",
    outcome:"Immediate validation feedback for mobile operators and clean, atomic gate-in persistence without audit mismatches.",
    stack:["Spring Boot","BFF Services","REST APIs","Apache Kafka","Spring Security","Keycloak","Oracle","JUnit","Mockito","Postman","Toad"]
   },
   {id:"port-boat",num:"03",name:"Boat Booking Portal — Berth & Crane Assignment",logo:"jp",domain:"Marine Scheduling & Dispatch",platform:"Boat Booking Portal · AWS ECS Fargate + Serverless",
    overview:"Unified scheduling portal for booking service boats and water-bunker slots and mapping each booking to available berths and cranes. Engineered on AWS ECS Fargate for responsive schedule reads and scalable partner notifications.",
    built:[
     ["Set-Based Berth–Crane Mapping","Implemented set-based berth-to-crane mappings for boat and water-bunker bookings in containerized Spring Boot DSL services on AWS ECS Fargate."],
     ["Batched Oracle SQL & Redis Cache","Replaced per-vessel external API calls with batched Oracle queries for faster job enrichment and layered Redis caching on berth availability reads."],
     ["AWS Serverless Partner Flows","Built asynchronous fan-out integrations using AWS SNS, SQS queues, and Lambda workers so partner traffic scales independently."]
    ],
    flow:"Boat Booking Portal → API Gateway → BFF → Booking & Berth DSL (ECS Fargate) → Oracle + Redis → Kafka / AWS SNS → SQS → Lambda",
    outcome:"Faster vessel job enrichment and berth availability lookups with partner notifications isolated on serverless AWS queues.",
    stack:["AWS ECS Fargate","AWS Lambda","SNS","SQS","Spring Boot","DSL Services","GraphQL","Oracle","Redis","Docker","LocalStack"]
   }
  ],
  decisions:[
   ["Synchronous pre-check before async Kafka","Validates cargo declarations synchronously before emitting Kafka events so invalid requests fail fast without partial writes or audit drift."],
   ["Batched SQL and set-based mappings","Replaced per-vessel external API calls with batched Oracle SQL and set-based berth–crane lookups, backed by Redis for fast availability reads."],
   ["ECS Fargate core with serverless fan-out","Kept transactional Java microservices on AWS ECS Fargate while offloading decoupled partner workflows onto SNS, SQS, and AWS Lambda."]
  ],
  roleItems:[
   "Drive ongoing backend migration of legacy on-premises port workloads to AWS ECS Fargate and serverless services",
   "Collaborate remotely from Bangkok with Singapore BAs, UI/UX designers, QA engineers, PMs, and engineering managers across Jira sprints",
   "Write JUnit and Mockito unit tests, maintain Postman API collections, review GitLab merge requests, and verify UAT-to-DEV Oracle data via Toad",
   "Built and documented a Docker local stack (Keycloak, Redis, LocalStack) to speed up local development for the team"
  ],
  ch:"Jurong Port's vessel and cargo lifecycle spans three client systems — Web Portal check-in, Mobile App gate-in, and the Boat Booking Portal for assigning boats to berths and cranes. Keeping high-concurrency bookings, strict cargo validation, and async partner events consistent across ECS Fargate, Kafka, AWS serverless, and Oracle requires tight synchronization without hurting throughput.",
  resp:[
   ["3-System Port Workflow","Built backend services connecting Check-In (Web Portal), Gate-In (Mobile App), and Boat Booking with Berth & Crane assignment (Boat Booking Portal) for Singapore's leading multipurpose port."],
   ["GraphQL BFF & Sync Pre-Validation","Implemented Backend-for-Frontend (BFF) and Domain Service Layer (DSL) services with Spring Security and Keycloak JWT; added synchronous REST pre-validation before async Kafka submission so invalid declarations fail fast without partial writes or audit drift."],
   ["Berth–Crane & Query Optimization","Built set-based berth-to-crane mappings for boat and water-bunker bookings, and replaced per-vessel external API calls with batched Oracle queries for faster job enrichment."],
   ["Event-Driven Kafka & Lifecycle Sync","Streamed vessel, lighter berthing-time, and dockage events via Apache Kafka; traced consumer logs to fix guard conditions so loading-in-progress and berth-assigned events publish reliably."],
   ["AWS ECS Fargate & Serverless","Deployed containerized Core Java and Spring Boot microservices on AWS ECS Fargate and built serverless integrations with API Gateway, SNS/SQS queues, and AWS Lambda workers."],
   ["Oracle, PostgreSQL & Redis Caching","Designed Oracle and PostgreSQL schemas for berth availability, bookings, and cargo state with Redis caching optimization and UAT-to-DEV test data verification via Toad."],
   ["Agile Delivery & Local Dev Stack","Delivered Jira stories, bugs, and improvements across sprints with JUnit, Mockito, and Postman collections, GitLab merge requests, and a Docker local stack (Keycloak, Redis, LocalStack) documented for the team."]
  ],
  built:["Backend connecting Web Portal (Check-In), Mobile App (Gate-In), and Boat Booking Portal (Berth & Crane)","Spring Boot microservices on AWS ECS Fargate with Kafka event streaming and AWS SNS/SQS + Lambda","BFF and DSL services secured with Spring Security and Keycloak JWT","Sync REST pre-validation before async Kafka submission for atomic gate-in persistence","Batched Oracle SQL queries and set-based berth–crane mapping with Redis caching"],
  arch:[["Web Portal · Check-In","Mobile App · Gate-In","Boat Booking Portal"],["API Gateway","BFF · Spring Security"],["Gate-In & Cargo","Booking & Berth DSL","Vessel Sync"],["Kafka · SNS/SQS","AWS Lambda"],["Oracle · PostgreSQL","Redis Cache"]],hl:2,
  hls:["Company: Codigo – The Mobile App Company · Client: Jurong Port Pte Ltd (Remote from Bangkok)","Connected 3-system flow: Web Portal (Check-In) → Mobile App (Gate-In) → Boat Booking Portal (Berth & Crane)","Cloud-native Java / Spring Boot on AWS ECS Fargate with GraphQL BFF, Kafka, AWS SNS/SQS/Lambda, Oracle/PostgreSQL, and Redis"],
  tags:["Core Java","Spring Boot","AWS ECS Fargate","AWS Lambda","API Gateway","SNS","SQS","Apache Kafka","REST APIs","GraphQL","Spring Security","Keycloak","Spring Data JPA","BFF Services","DSL Services","Oracle","PostgreSQL","Redis","Docker","LocalStack","JUnit","Mockito","Postman","Toad","Jira","GitLab"]},
 {id:"ticket",t:"Enterprise Ticketing Platform",c:"Microservices",brand:"#0a3e9d",acc:"#f43f5e",app:"SISTIC",
  client:"SISTIC.com Pte Ltd",clKey:"sistic",venue:"Marina Bay Sands",vnKey:"mbs",role:"Product Engineer",period:"Feb 2022 – Aug 2025",
  sum:"High-concurrency web & box-office microservices sustaining 1,000+ concurrent users with 90% faster peak ticketing & seat-map response across Oracle & Redis.",
  lead:"SISTIC is Singapore's largest live-event ticketing platform, serving public web buyers and box-office teams for major venues including Marina Bay Sands. Over 3.5 years as a remote Product Engineer, I engineered the core ticketing microservices, achieved 90% faster peak ticketing and seat-map response via Oracle Native SQL and Redis, and delivered fulfillment and partner integrations.",
  numbers:{
   items:[
    ["90% Faster","Peak ticketing & seat-map response via Oracle Native SQL tuning and Redis caching"],
    ["1,000+","Concurrent users handled stably during major live-event launches"],
    ["3 Modules","Core seat-map ticketing, payment & fulfillment, and partner integrations"],
    ["1 Shared DB","Unified Oracle database serving both public web buyers and box-office counters"]
   ]
  },
  challenge:{
   headline:"Peak launch demand hitting web and box office at the exact same second.",
   items:[
    ["Shared seat inventory under load","Major Marina Bay Sands launches draw sudden spikes from online buyers and box-office staff simultaneously, requiring zero double-booking on one shared Oracle DB."],
    ["Multi-step fulfillment reliability","Each confirmed payment must reliably route to either digital E-Ticket (PDF/QR) or counter Physical Ticket issuance without losing audit state."],
    ["Decoupled partner traffic","External venue partners and internal fee/event services need continuous sync without adding latency to live customer checkouts."]
   ]
  },
  projects:[
   {id:"ticket-core",num:"01",name:"Main Ticketing Service & HTML5 Seat Map",logo:"sistic",domain:"Core Event & Venue Sales",platform:"Web Portal & SISTIC Admin Panel · High-Concurrency Orchestrator",
    overview:"Core ticket-purchasing engine serving both online customers and SISTIC Admin Panel counter staff to browse events by venue and reserve interactive seats without contention.",
    built:[
     ["Main Ticketing Orchestrator","Engineered the Spring MVC / Spring Boot Main Ticketing Service receiving purchases by event and venue from both Web and Admin Panel channels."],
     ["HTML5 Seat Map & Product APIs","Connected the Main Service to the HTML5 Seat Map service alongside Event, Venue, and Product services on the shared Oracle database."],
     ["Native SQL & Redis Tuning (90% Faster)","Replaced slow ORM queries on hot seat-map and event reads with tuned Oracle Native SQL and Redis caching, cutting peak ticketing query latency by 90% across 1,000+ concurrent users."]
    ],
    flow:"Web Portal / SISTIC Admin Panel → Main Ticketing Service → HTML5 Seat Map + Event/Venue/Product MS → Redis Cache + Shared Oracle DB",
    outcome:"90% faster peak ticketing and seat-map response, keeping checkout stable across 1,000+ concurrent buyers during major launches.",
    stack:["Java","Spring MVC","Spring Boot","Hibernate","HTML5 Seat Map","Oracle","Native SQL","Redis"]
   },
   {id:"ticket-fulfill",num:"02",name:"Payment, E-Ticket & Physical Ticket Fulfillment",logo:"sistic",domain:"Checkout, Issuance & Observability",platform:"Payment Service · Digital PDF/QR & Counter Printing",
    overview:"Checkout authorization and ticket issuance flow handling both instant digital E-Tickets (PDF/QR) for web buyers and printed Physical Tickets at venue counters.",
    built:[
     ["Payment & Conditional Issuance","Orchestrated Payment Service confirmation followed by E-Ticket Service (digital PDF/QR) or Physical Ticket Service issuance on the shared Oracle DB."],
     ["Production Observability","Traced live requests and investigated peak-event incidents using Splunk and GCP Graylog."],
     ["Executive & Sales Reporting","Built and maintained operational sales and venue reporting using JasperReports."]
    ],
    flow:"Main Ticketing Service → Payment Service → [E-Ticket Service (PDF/QR) | Physical Ticket Service] → Shared Oracle DB → Splunk / Graylog & JasperReports",
    outcome:"Unified digital and box-office fulfillment with real-time operational tracing and reliable sales reporting.",
    stack:["Spring Boot","REST APIs","Oracle","Splunk","GCP Graylog","JasperReports"]
   },
   {id:"ticket-partner",num:"03",name:"Partner, Fee & Event API Integrations",logo:"sistic",domain:"Third-Party & Internal Microservices",platform:"REST Partner APIs · RabbitMQ Async Messaging · CI/CD",
    overview:"Asynchronous integration layer connecting SISTIC with external venue partners and internal Fee and Event microservices so partner updates never slow down live sales.",
    built:[
     ["REST Partner APIs & RabbitMQ","Built resilient third-party REST APIs and RabbitMQ queues routing asynchronous updates to dedicated Fee and Event microservices."],
     ["Centralized Log Monitoring","Monitored integration health, retries, and latency in GCP Graylog."],
     ["Docker & Jenkins CI/CD","Packaged services with Docker and shipped automated releases through Jenkins CI/CD pipelines."]
    ],
    flow:"Partner Systems → REST APIs → RabbitMQ Async Queues → Fee & Event Microservices → GCP Graylog",
    outcome:"Isolated partner synchronization from live customer ticket traffic with repeatable CI/CD deployments.",
    stack:["Spring Boot","REST APIs","RabbitMQ","Docker","Jenkins","GCP Graylog"]
   }
  ],
  decisions:[
   ["Native SQL + Redis on hot seat lookups","Bypassed heavy ORM overhead on peak seat-map queries with tuned Oracle Native SQL and Redis caching, driving 90% faster peak query response."],
   ["Single shared Oracle source of truth","Coordinated Main, Seat Map, Event/Venue/Product, Payment, and E-Ticket/Physical services on one shared Oracle DB so Web and Admin stock never diverges."],
   ["RabbitMQ isolation for partner sync","Moved third-party partner updates and fee/event messaging onto RabbitMQ queues so external latency never blocks ticket checkout."]
  ],
  roleItems:[
   "Worked remotely as a Product Engineer with Singapore engineering and operations teams supporting major venues like Marina Bay Sands",
   "Profiled peak-traffic bottlenecks and led Oracle Native SQL and Redis tuning for high-demand launches",
   "Monitored live on-sale events and traced production incidents in Splunk and GCP Graylog",
   "Owned containerized service releases through Docker and Jenkins CI/CD pipelines"
  ],
  ch:"Major launches at Marina Bay Sands spike concurrent demand across Web buyers and SISTIC Admin Panel box-office teams. The Main Ticketing Service orchestrates Event/Venue/Product rules, HTML5 seat selection, payment, and E-Ticket or Physical ticket issuance on a single shared Oracle DB without latency bottlenecks.",
  resp:[
   ["Web &amp; Admin Main Service","Engineered the Main Ticketing Service receiving ticket purchases by event and venue from both Web buyers and the SISTIC Admin Panel."],
   ["HTML5 / Seat Map &amp; Product APIs","Connected Main Service calls to the Seat Map / HTML5 service for interactive venue seat selection alongside Event, Venue, and Product services."],
   ["Payment, E-Ticket &amp; Physical Issuance","Orchestrated Payment processing followed by E-Ticket Service (digital PDF/QR) or Physical Ticket Service issuance based on purchase delivery type."],
   ["Shared Oracle DB (90% Faster)","Persisted all ticketing services to one shared Oracle DB; achieved 90% faster peak ticketing query response and sustained 1,000+ concurrent users via Native SQL &amp; Redis."],
   ["Splunk, Graylog &amp; Reporting","Integrated REST partner flows with RabbitMQ, traced live telemetry in Splunk and GCP Graylog, and generated sales reports via JasperReports."]
  ],
  built:["Main Ticketing Service serving Web & SISTIC Admin Panel","Seat Map / HTML5, Event-Venue-Product, Payment & E-Ticket / Physical services","Shared Oracle DB with Redis caching & native SQL optimization","REST & RabbitMQ partner integrations","Splunk, GCP Graylog monitoring & JasperReports reporting"],
  arch:[["Web / Admin Panel"],["Main Ticketing Service"],["HTML5 Seat Map","Event · Venue · Prod","Payment Service","E-Ticket · Physical"],["Shared Oracle DB","Redis Cache"],["Splunk · Graylog"]],hl:1,
  hls:["Web + SISTIC Admin Panel → Main Ticketing Service","HTML5 Seat Map, Event/Venue/Product, Payment & E-Ticket / Physical","Shared Oracle DB · 90% faster peak response · 1,000+ concurrent users · Splunk"],
  tags:["Java","Spring MVC","Spring Boot","Hibernate","HTML5 Seat Map","REST APIs","RabbitMQ","Redis","Oracle","Splunk","GCP Graylog","JasperReports","Docker","Jenkins"]},
 {id:"cart",t:"Retail & Electronics Mobile Apps",c:"Enterprise",brand:"#0f766e",acc:"#f2552c",app:"AdventSoft",
  company:"Advent-Soft Co., Ltd",coKey:"advent",client:"PRO 1 Global",clKey:"pro1",partner:"Linn IT Mart",ptKey:"linn",clLbl:"Client · PRO 1",ptLbl:"Client · Linn",role:"Software Engineer",period:"Feb 2020 – Jan 2022",roleShort:"Engineer · 2020–22",
  sum:"Mobile REST APIs integrating VIP points & voucher sync with core enterprise retail, plus online electronics checkout and JasperReports analytics.",
  lead:"At Advent-Soft Co., Ltd, I built backend services for two major Myanmar retail e-commerce platforms — PRO 1 Global Home Center and Linn IT Mart — spanning mobile REST APIs, core enterprise VIP membership synchronization, operational reporting, and junior mentoring.",
  numbers:{
   items:[
    ["2 Platforms","PRO 1 Global Home Center & Linn IT Mart shipped on Java and Spring Boot"],
    ["Core Sync","VIP member IDs, points, and vouchers synced with PRO 1's core enterprise system"],
    ["Mobile + Web","Shared REST APIs powering Android, iOS, and browser storefronts"],
    ["JasperReports","Automated sales, SKU, and VIP activity reports over MySQL"]
   ]
  },
  challenge:{
   headline:"Two distinct retail businesses with different operational demands.",
   items:[
    ["Unified VIP loyalty","PRO 1 Global shoppers expected their online and mobile points, coupons, and purchase history to match in-store records inside PRO 1's core enterprise system."],
    ["Regional retail catalogs","Home-improvement inventory and promotions varied by Myanmar division and township across Android, iOS, and web clients."],
    ["Multi-category electronics orders","Linn IT Mart needed clean catalog, cart, and order workflows covering laptops, mobile phones, printers, CCTV, and solar products with dependable live support."]
   ]
  },
  projects:[
   {id:"cart-pro1",num:"01",name:"PRO 1 Global Home Center",logo:"pro1",domain:"Home-Improvement Retail · pro1globalhomecenter.com",platform:"Android / iOS Mobile APIs · Web Portal · Core Enterprise Sync",
    overview:"Mobile and web shopping backend for PRO 1 Global Home Center ('One Place, Get All'), structured around Myanmar divisions and townships and directly integrated with PRO 1's core enterprise system for VIP loyalty rewards.",
    built:[
     ["Core Enterprise Membership Sync","Integrated the mobile and web membership system with PRO 1 Global's core enterprise platform to synchronize VIP member IDs, points collection, coupon redemptions, and purchase history."],
     ["Mobile & Storefront REST APIs","Built Java and Spring Boot REST APIs powering division/township catalog browsing, product comparison, promotions, shopping cart, and checkout across Android, iOS, and web."],
     ["Operational JasperReports","Built sales, SKU, and VIP membership activity reports with JasperReports backed by MySQL and Hibernate."]
    ],
    flow:"Android / iOS App & Web → Spring Boot REST APIs → PRO 1 Core Membership Sync + Hibernate / MySQL → JasperReports",
    outcome:"Consistent VIP rewards between online apps and PRO 1's core retail system, plus automated sales and membership reports for operations.",
    stack:["Java","Spring Boot","Hibernate","REST APIs","MySQL","JasperReports","jQuery"]
   },
   {id:"cart-linn",num:"02",name:"Linn IT Mart",logo:"linn",domain:"IT & Electronics E-Commerce · linncomputer.com",platform:"Web Storefront (shop.linn.com.mm) · Catalog & Order Backend",
    overview:"Online shopping backend for Linn IT Mart serving customers browsing and ordering laptops, mobile phones, printers, CCTV kits, and solar equipment across Myanmar.",
    built:[
     ["Catalog & Order Workflows","Developed Spring Boot and Hibernate backend workflows supporting multi-category IT and electronics browsing, cart management, and online order processing."],
     ["Storefront Integration & Fixes","Supported jQuery storefront flows and resolved live production defects across catalog, checkout, and MySQL queries."],
     ["Team Code Support","Reviewed changes and guided junior developers working across Advent-Soft's Java e-commerce modules."]
    ],
    flow:"Linn Web Storefront (jQuery) → Spring Boot Backend Services → Hibernate ORM → MySQL DB",
    outcome:"Stable multi-category electronics purchasing workflows with responsive production defect resolution.",
    stack:["Java","Spring Boot","Hibernate","REST APIs","MySQL","jQuery"]
   }
  ],
  archLanes:[
   {label:"PRO 1 Global Home Center — Mobile APIs, Core Membership Sync & Reporting",logo:"pro1",hl:1,cols:[["PRO 1 Mobile App","Web Storefront"],["Spring Boot REST APIs","Catalog · Cart · VIP"],["PRO 1 Core Sync","JasperReports"],["PRO 1 Core System","MySQL DB"]]},
   {label:"Linn IT Mart — IT & Electronics E-Commerce Storefront",logo:"linn",hl:1,cols:[["Linn IT Mart Web","jQuery Storefront"],["Spring Boot Services","Catalog · Cart · Orders"],["Hibernate ORM","Defect Fixes"],["MySQL DB"]]}
  ],
  decisions:[
   ["Direct core enterprise sync for VIP loyalty","Synchronized VIP member IDs, points, and coupon vouchers directly with PRO 1's core enterprise platform instead of maintaining isolated e-commerce balances."],
   ["Division- and township-aware REST contracts","Structured mobile and web endpoints around regional availability so Android, iOS, and web storefronts consumed one consistent API."],
   ["Repeatable JasperReports over MySQL","Automated recurring sales, SKU, and membership summaries with JasperReports templates rather than manual database exports."]
  ],
  roleItems:[
   "Delivered backend features across two active Myanmar retail client accounts simultaneously",
   "Coordinated integration contracts with mobile app engineers and PRO 1's core enterprise system team",
   "Investigated and resolved live production bugs across checkout, catalog, and MySQL queries",
   "Reviewed code and mentored junior developers on Java, Spring Boot, and Hibernate practices"
  ],
  ch:"PRO 1 Global Home Center ('One Place, Get All') runs web and mobile storefronts organized by division and township that needed mobile REST APIs, reporting, and a unified VIP Membership System integrated directly with PRO 1's core enterprise platform — while Linn IT Mart required tailored catalog, cart, and order workflows for IT and electronics online shopping.",
  resp:[
   ["PRO 1 Membership Integration","Integrated the mobile & web membership system with PRO 1 Global's core enterprise system, syncing VIP member IDs, points collection, coupon redemptions, and purchase history."],
   ["PRO 1 Mobile & Storefront APIs","Built REST APIs powering division/township catalog browsing, product comparison, cart, checkout, and promotions for PRO 1's mobile app and web portal."],
   ["Linn IT Mart Electronics Store","Developed e-commerce backend workflows for Linn IT Mart (shop.linn.com.mm), supporting laptops, mobile phones, printers, CCTV & solar catalog, cart, and online orders."],
   ["Enterprise Reporting & Mentoring","Built sales, SKU, and membership activity reports with JasperReports and MySQL, resolved production defects, and mentored junior developers."]
  ],
  built:["Mobile REST APIs connecting Android/iOS shopping apps to PRO 1 & Linn storefronts","Membership system integration synced with PRO 1 Global's core enterprise system","Division/township catalog, promotions, cart & purchase flows across PRO 1 and Linn IT Mart","Operational sales & membership reporting with JasperReports and MySQL"],
  arch:[["PRO 1 Mobile App","Linn IT Mart Web"],["Spring Boot REST APIs"],["PRO 1 Membership Sync","Cart & Orders","JasperReports"],["PRO 1 Core System","MySQL DB"]],hl:2,
  hls:["PRO 1 Global membership system integrated with PRO 1 core enterprise system","Mobile REST APIs & JasperReports sales reporting","Linn IT Mart IT, mobile & electronics online shopping platform"],
  tags:["Java","Spring Boot","Hibernate","REST APIs","MySQL","JasperReports","jQuery"]},
 {id:"shield",t:"Insurance Reporting & Core Systems",c:"Enterprise",brand:"#00aab4",acc:"#eab738",app:"InsureCore",
  company:"Thuriya ACE Technology",coKey:"thuriya",client:"GGI Insurance",clKey:"ggi",partner:"FNI General",ptKey:"fni",
  clLbl:"Client · GGI",ptLbl:"Client · FNI",role:"Junior Software Engineer",period:"Jan 2018 – Jan 2020",roleShort:"Jr. Eng · 2018–20",
  sum:"Customised core underwriting workflows for two insurers alongside MSSQL-backed JasperReports PDF/Excel reporting, support, and client staff training.",
  lead:"At Thuriya ACE Technology, I worked on enterprise core insurance software customized separately for two major Myanmar insurers — Grand Guardian Insurance (GGI) and First National Insurance (FNI General) — focusing on JasperReports financial reporting, module customisation, live support, and hands-on client staff training.",
  numbers:{
   items:[
    ["2 Insurers","GGI Insurance & FNI General customized on a shared Java insurance core"],
    ["PDF & Excel","JasperReports (.jrxml) policy and financial schedules backed by MSSQL"],
    ["6+ Lines","Fire, Motor, Marine Cargo, Health, Life, and Travel workflows"],
    ["Onboarding","Hands-on staff training and live support for client ops and finance teams"]
   ]
  },
  challenge:{
   headline:"Two major insurers sharing one core system, each with its own rules.",
   items:[
    ["Distinct policy & underwriting rules","GGI Insurance and FNI General shared a core Java platform but required separate workflows across Fire, Motor, Marine Cargo, Health, Life, and Travel lines."],
    ["Auditable financial reporting","Underwriting and finance teams relied on accurate multi-branch policy schedules, premium summaries, and claims reconciliation in PDF and Excel formats."],
    ["Smooth staff adoption","New features and reports only succeeded when client underwriting and finance teams were trained directly and backed by responsive production support."]
   ]
  },
  projects:[
   {id:"shield-ggi",num:"01",name:"GGI Insurance (Grand Guardian Insurance)",logo:"ggi",domain:"General & Life Insurance · ggipinsurance.com",platform:"Core Insurance Portal · JasperReports PDF/Excel · Staff Training",
    overview:"Core insurance platform customisation, automated reporting, and staff onboarding for Grand Guardian Insurance across Fire, Motor, Marine Cargo, Health, and Life/Travel lines.",
    built:[
     ["JasperReports & MSSQL Reporting","Built, customized, and tuned .jrxml JasperReports templates exporting PDF and Excel policy schedules, premium summaries, and claims reconciliation backed by MSSQL."],
     ["Core Module Customisation","Tailored Java, JSF, Spring MVC, and Hibernate modules to match GGI's underwriting, endorsement, and policy business rules."],
     ["Customer Training & Live Support","Conducted hands-on walkthroughs for GGI underwriting, operations, and finance staff and resolved live JSF/Spring MVC and SQL incidents."]
    ],
    flow:"GGI Staff (JSF Web Portal) → Spring MVC + Hibernate Modules → MSSQL Server → JasperReports (.jrxml → PDF / Excel)",
    outcome:"Accurate automated PDF/Excel reporting and confident daily portal adoption across GGI's underwriting and finance teams.",
    stack:["Java","JSF","Spring MVC","Hibernate","MSSQL","JasperReports","Client Training"]
   },
   {id:"shield-fni",num:"02",name:"FNI General (First National Insurance)",logo:"fni",domain:"General Insurance · fnigeneral.com",platform:"Core General Lines Portal · Multi-Branch Reporting · Support",
    overview:"Tailored general insurance workflows, multi-branch reporting, and production support for First National Insurance covering Motor, Fire, Marine Cargo, and Travel lines.",
    built:[
     ["FNI Rule Customisation","Implemented FNI-specific underwriting, endorsement, and policy workflow rules within the Java, JSF, Spring MVC, and Hibernate codebase."],
     ["Multi-Branch MSSQL Reports","Authored MSSQL aggregation queries powering JasperReports underwriting, marine cargo, and claim settlement reconciliation reports."],
     ["Onboarding & Incident Resolution","Trained FNI operations and finance staff on portal filters and report exports while maintaining live production stability."]
    ],
    flow:"FNI Staff (JSF Web Portal) → Custom Spring MVC / Hibernate Rules → MSSQL Multi-Branch SQL → JasperReports PDF / Excel",
    outcome:"Consistent multi-branch policy and claim reconciliation outputs with dependable live production continuity for FNI General.",
    stack:["Java","JSF","Spring MVC","Hibernate","MSSQL","JasperReports","Client Training"]
   }
  ],
  archLanes:[
   {label:"GGI Insurance — General & Life Core Customisation, Reporting & Training",logo:"ggi",hl:1,cols:[["GGI Ops & Finance","Staff Training"],["JSF Web Portal","Fire · Motor · Health"],["Spring MVC","Hibernate ORM"],["MSSQL Server","JasperReports PDF/XLS"]]},
   {label:"FNI General — General Lines Customisation, Multi-Branch Reports & Support",logo:"fni",hl:1,cols:[["FNI Ops & Finance","Onboarding & Support"],["JSF Web Portal","Motor · Cargo · Travel"],["Spring MVC","Hibernate ORM"],["MSSQL Server","JasperReports PDF/XLS"]]}
  ],
  decisions:[
   ["Client-isolated rules on a shared core","Structured GGI and FNI underwriting and endorsement customisations cleanly over the shared Java/Spring MVC core to keep maintenance predictable."],
   ["SQL-tuned JasperReports templates","Backed .jrxml PDF and Excel reports with tuned MSSQL queries so finance teams could export accurate multi-branch schedules directly from the portal."],
   ["Training paired with production support","Combined hands-on client staff onboarding with live defect resolution to catch workflow edge cases early."]
  ],
  roleItems:[
   "Partnered directly with underwriting, operations, and finance teams at GGI Insurance and FNI General to gather reporting and rule requirements",
   "Delivered hands-on customer training sessions and portal walkthroughs to support smooth daily staff onboarding",
   "Provided live production support and resolved JSF, Spring MVC, and MSSQL data incidents across both insurers"
  ],
  ch:"Two major Myanmar insurers — Grand Guardian Insurance (GGI) and First National Insurance (FNI General) — ran shared core insurance software but required distinct underwriting rules across Fire, Motor, Marine Cargo, Health, and Travel lines alongside clear JasperReports outputs and hands-on staff training.",
  resp:[
   ["Insurance Reporting (JasperReports & MSSQL)","Built, customized, and tuned JasperReports templates (.jrxml → PDF/Excel) backed by MSSQL queries for policy schedules, premium summaries, and claims reconciliation."],
   ["Customer Training & Staff Onboarding","Delivered hands-on customer training sessions and user walkthroughs for GGI and FNI operations, underwriting, and finance teams to support smooth daily adoption."],
   ["GGI & FNI Project Customisation","Tailored core Java, JSF, Spring MVC, and Hibernate modules to match client-specific underwriting, endorsement, and policy workflows across GGI Insurance and FNI General."],
   ["Production Support & Bug Resolution","Investigated live production incidents, fixed JSF/Spring MVC defects and MSSQL query issues, and supported operational continuity across both insurers."]
  ],
  built:["JasperReports PDF/Excel reporting backed by MSSQL queries","Hands-on customer training & onboarding for GGI and FNI staff","Customised GGI Insurance and FNI General modules to client rules","Production support and JSF / Spring MVC bug resolution"],
  arch:[["GGI · FNI Staff","Training & Onboarding"],["JSF Web Portal","Policy & Claims"],["Spring MVC","Hibernate ORM"],["MSSQL Server","JasperReports PDF"]],hl:2,
  hls:["Two insurers — GGI Insurance and FNI General — customized to client business rules","JasperReports reporting backed by MSSQL for operations and finance teams","Customer training and live production support ensuring smooth staff onboarding"],
  tags:["Java","JSF","Spring MVC","Hibernate","MSSQL","JasperReports","Client Training"]},
 {id:"flow",hide:1,t:"Partner & Event API Integrations",c:"Microservices",brand:"#003497",acc:"#34d399",app:"Integrations",
  client:"SISTIC.com Pte Ltd",clKey:"sistic",sub:"Partner APIs · RabbitMQ",role:"Product Engineer",period:"Feb 2022 – Aug 2025",
  sum:"Resilient partner REST APIs and RabbitMQ asynchronous messaging connecting external event & fee services with GCP Graylog and Jenkins CI/CD.",
  ch:"Partner systems and internal services had to talk reliably without slowing down ticket sales.",
  built:["REST APIs for third-party integrations","RabbitMQ messaging between services","Fee and event services as microservices","Log monitoring with GCP Graylog","CI/CD with Jenkins and Docker"],
  arch:[["Partner systems"],["REST APIs"],["RabbitMQ"],["Fee service","Event service"],["Graylog"]],hl:2,
  hls:["Async messaging with RabbitMQ","Monitored with Graylog","Shipped with Jenkins CI/CD"],
  tags:["REST","RabbitMQ","Docker","Jenkins","GCP Graylog"]},
 {id:"api",hide:1,t:"Booking System API",c:"Open source",brand:"#2f6bf0",acc:"#4ade80",app:"ClassBook",
  client:"Open source · GitHub",clKey:"gh",role:"Backend Engineer",period:"Open source",link:"https://github.com/banbannhk/booking",
  sum:"Production-grade Spring Boot 3 booking API using Redisson distributed locks to prevent overbooking, Quartz auto-refund jobs, and Kafka events.",
  ch:"When many users book the same class at once, a simple system can overbook. Refunds and time-based jobs also need to run without anyone pressing a button.",
  built:["Secure JWT authentication with email verification","Credit-based booking system","Redis distributed locks (Redisson) to stop overbooking at high volume","Quartz scheduler jobs for refunds and time-sensitive tasks","Kafka for real-time booking notifications and async processing","Docker and Docker Compose for easy deployment","Swagger UI for API docs"],
  arch:[["Mobile app"],["Spring Boot API","JWT auth"],["Redisson lock","Quartz jobs"],["MySQL","Kafka"]],hl:2,
  hls:["No overbooking with distributed locks","Refunds run automatically","Runs with one Docker Compose command"],
  tags:["Java 17","Spring Boot 3","Redisson","Kafka","Quartz","Docker"]}
];

/* ---------- dark-studio vector UI covers for work cards ---------- */
const R=(x,y,w,h,f,r=4,st='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${st?` stroke="${st}"`:''}/>`;
const T=(x,y,s,z=11,f="#e2e8f0",w=600,a="start",mono=0)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" font-family="${mono?'Space Mono,monospace':'Geist,sans-serif'}" text-anchor="${a}">${s}</text>`;
const COVERS={
 api:()=>{
  const eps=[['POST','#2f6bf0','/api/v1/bookings','201 Created'],['GET','#16a34a','/api/v1/classes','200 OK'],['POST','#2f6bf0','/api/v1/auth/login','JWT Issued'],['DELETE','#e11d48','/api/v1/bookings/{id}','Refund Queued']];
  return [
   R(52,82,368,292,'var(--am-card)',8,'var(--am-div)'),
   T(68,104,'Swagger UI · REST Endpoints',11.5,'var(--am-ink)',700),
   ...eps.map(([m,c,u,st],i)=>[
    R(68,118+i*58,336,46,'var(--am-subcard)',6,'var(--am-div)'),
    R(78,130+i*58,54,22,c,4),T(105,144+i*58,m,10,'#fff',700,'middle',1),
    T(142,144+i*58,u,11,'var(--am-ink)',600,'start',1),T(392,144+i*58,st,9.5,'var(--am-mute)',500,'end',1)
   ]).flat(),
   R(438,82,310,292,'var(--am-card)',8,'var(--am-div)'),
   T(454,104,'Lock &amp; Async Workers',11.5,'var(--am-ink)',700),
   [['RLock slot:42','Acquired · 0 overbooked','#16a34a'],['Quartz Job','Auto-refunds scheduled','#3b82f6'],['Apache Kafka','booking.created → Real-time','#9333ea']].map(([k,v,c],i)=>
    R(454,118+i*76,278,62,'var(--am-subcard)',6,'var(--am-div)')+
    `<circle cx="472" cy="${141+i*76}" r="5" fill="${c}"/>`+
    T(486,145+i*76,k,12,'var(--am-ink)',700)+T(472,165+i*76,v,10.5,'var(--am-sub)',400,'start',1)
   ).join('')
  ].join('');
 },
 shield:()=>[
  R(52,82,346,292,'var(--am-card)',8,'var(--am-div)'),
  T(68,104,'Policy Underwriting · GGI &amp; FNI',11.5,'var(--am-ink)',700),
  [['Policy No.','GGI-MTR-20441'],['Coverage','Comprehensive Motor'],['Insured Value','Ks 18,500,000']].map(([k,v],i)=>
   R(68,120+i*62,314,50,'var(--am-subcard)',6,'var(--am-div)')+
   T(82,138+i*62,k,9.5,'var(--am-mute)',500,'start',1)+T(82,158+i*62,v,12,'var(--am-ink)',600)
  ).join(''),
  R(68,314,136,36,'#eab738',6),T(136,336,'Policy Active',11.5,'#0f172a',700,'middle'),
  R(416,82,332,292,'var(--am-card)',8,'var(--am-div)'),
  T(432,104,'Premium &amp; Reporting',11.5,'var(--am-ink)',700),
  R(432,120,300,92,'var(--am-subcard)',6,'var(--am-div)'),
  T(448,142,'Annual Premium',10,'var(--am-mute)',500),
  T(448,174,'Ks 245,000',22,'var(--am-amb-s)',700),
  T(448,196,'Validated via Spring MVC + MSSQL',10,'var(--am-mute)',400),
  [['JasperReports','Motor & fire schedules','#0284c7'],['Two Insurers','Custom rules on 1 core','#16a34a']].map(([k,v,c],i)=>
   R(432,226+i*68,300,56,'var(--am-subcard)',6,'var(--am-div)')+
   `<circle cx="450" cy="${246+i*68}" r="4.5" fill="${c}"/>`+
   T(464,250+i*68,k,11.5,'var(--am-ink)',700)+T(450,268+i*68,v,10,'var(--am-mute)',400)
  ).join('')
 ].join(''),
 flow:()=>{
  const lanes=[['Partner REST','#3b82f6'],['Fee &amp; Event MS','#6366f1'],['RabbitMQ','#ea580c'],['GCP Graylog','#10b981']];
  const msgs=[['partner.venue.sync','ACK · 14ms','#10b981'],['fee.rule.updated','Routed → Event MS','#3b82f6'],['ticket.pdf.issued','Logged in Graylog','#9333ea']];
  return [
   R(52,82,696,92,'var(--am-card)',8,'var(--am-div)'),
   T(68,103,'Service-to-Service Pipeline',11,'var(--am-ink)',700),
   ...lanes.map(([lb,c],i)=>{const x=68+i*170;
    return (i<3?`<line x1="${x+140}" y1="138" x2="${x+170}" y2="138" stroke="var(--am-blue-st)" stroke-width="1.6" stroke-dasharray="4 3"/>`:'')+
    R(x,116,140,44,'var(--am-subcard)',6,'var(--am-div)')+`<circle cx="${x+16}" cy="138" r="5" fill="${c}"/>`+T(x+28,142,lb,11.5,'var(--am-ink)',600)}).join(''),
   R(52,188,696,186,'var(--am-card)',8,'var(--am-div)'),
   T(68,210,'Integration Bus · 3.2k msgs/min · 0.1% err',11,'var(--am-teal-s)',600,'start',1),
   ...msgs.map(([q,st,c],i)=>
    R(68,224+i*46,664,36,'var(--am-subcard)',6,'var(--am-div)')+
    `<circle cx="86" cy="${242+i*46}" r="4.5" fill="${c}"/>`+
    T(102,246+i*46,q,11.5,'var(--am-ink)',600,'start',1)+
    T(716,246+i*46,st,10.5,'var(--am-mute)',500,'end',1)
   ).join('')
  ].join('');
 }
};
const MOCK_HDR={api:'booking-api · java 17 · spring boot 3',shield:'insurecore · jsf · spring mvc · mssql',flow:'partner apis · rabbitmq · graylog'};
function mock(p){
 if(p.id=='port')return portPageMock();
 if(p.id=='ticket')return ticketPageMock();
 if(p.id=='cart')return cartPageMock();
 if(p.id=='shield')return shieldPageMock();
 return `<svg class="am-svg" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <g fill="var(--am-dot)">${Array.from({length:12},(_,i)=>Array.from({length:7},(__,j)=>`<circle cx="${32+i*68}" cy="${24+j*62}" r="1"/>`).join('')).join('')}</g>
 <rect x="34" y="24" width="732" height="372" rx="12" fill="var(--am-win)" stroke="var(--am-win-st)"/>
 <rect x="34" y="24" width="732" height="40" rx="12" fill="var(--am-bar)"/>
 <rect x="34" y="48" width="732" height="16" fill="var(--am-bar)"/>
 <circle cx="56" cy="44" r="5" fill="#f87171"/><circle cx="74" cy="44" r="5" fill="#fbbf24"/><circle cx="92" cy="44" r="5" fill="#4ade80"/>
 <rect x="200" y="33" width="380" height="22" rx="11" fill="var(--am-well)" stroke="var(--am-div)"/>
 ${T(390,48,MOCK_HDR[p.id]||p.app,10.5,'var(--am-sub)',500,'middle',1)}
 ${COVERS[p.id](p)}
 </svg>`;
}
let jpMockUid=0;
const JP_STEPS=[
 {st:0,bar:'b1a',q:0,play:22,time:'08:30',chk:'142',chkD:'Checked in',gateD:'DSAs valid',berth:'128',berthD:'Assigning',crnD:'3 active',q0t:'Check-In · 08:30',q0s:'Checked In',q2t:'Berth B5 · 14:30',q2s:'Pending',msg:'Web Portal → Check-in completed — Harbour Star ready for mobile gate-in'},
 {st:1,bar:'b3b',q:1,play:42,time:'10:15',chk:'142',chkD:'Cleared',gateD:'Gate-In OK',berth:'128',berthD:'Queued',crnD:'3 active',q0t:'Check-In · 08:30',q0s:'Checked In',q2t:'Berth B5 · 14:30',q2s:'Gate-In OK',msg:'Mobile App → Gate-in passed — cargo declarations validated before submit'},
 {st:2,bar:'b5a',q:2,play:61,time:'12:30',chk:'142',chkD:'Cleared',gateD:'DSAs valid',berth:'128',berthD:'B5 mapped',crnD:'CR-1 ready',q0t:'Check-In · 08:30',q0s:'Checked In',q2t:'Berth B5 · 12:30',q2s:'Assigned B5',msg:'Boat Booking Portal → Lighter L-22 assigned to Berth B5 (Crane CR-1)'},
 {st:3,bar:'b2a',q:0,play:79,time:'14:45',chk:'143',chkD:'+1 cleared',gateD:'All valid',berth:'129',berthD:'Confirmed',crnD:'CR-2 active',q0t:'Berth B2 · 14:45',q0s:'Berth + CR-2',q2t:'Berth B5 · 12:30',q2s:'Assigned B5',msg:'Boat Booking Portal → Berth B2 & Crane CR-2 active — loading in progress'}
];
function portPageMock(){
 const u=++jpMockUid;
 const rows=[
  ['B1',[['b1a',3,34,'teal','MV Pacific · CR-1',1],['b1b',42,30,'deep','Lighter L-14',2]]],
  ['B2',[['b2a',10,36,'gold','Harbour Star · CR-2',3],['b2b',53,27,'teal','Supply B-08 · CR-2',4]]],
  ['B3',[['b3a',4,29,'teal','Coastal Run',5],['b3b',39,34,'gold','Bunker V-04 · Gate-In',6]]],
  ['B4',[['b4a',15,28,'deep','Tug Alpha-2',7],['b4b',48,33,'teal','MV Horizon · CR-3',8]]],
  ['B5',[['b5a',26,33,'gold','Lighter L-22 → B5 · CR-1',9],['b5b',64,29,'teal','Cargo B-19',10]]]
 ];
 const queue=[
  ['Check-In · 08:30','Harbour Star','Checked In','ok','Web Portal','CR-2'],
  ['Gate-In · 10:15','Bunker V-04','Gate-In OK','warn','Mobile App','CR-1'],
  ['Berth B5 · 14:30','Lighter L-22','Pending','info','Boat Booking Portal','CR-1']
 ];
 return `<div class="jp-cov" data-cov="port" data-jpc="${u}" data-step="0" aria-hidden="true">
  <div class="jp-fit"><div class="jp-sc">
   <div class="jp-win">
    <div class="jp-chr">
     <div class="jp-dots"><i></i><i></i><i></i></div>
     <div class="jp-url">port-ops.internal · check-in → gate-in → berth</div>
     <div class="jp-live"><i class="jp-ldot"></i><span>Live</span><b class="jp-tm">08:30</b></div>
    </div>
    <div class="jp-hdr">
     <div class="jp-brand"><span class="jp-logo"><img src="/img/logos/jurong-port-mark.png" alt=""></span><b>Jurong Port</b><span>Operations</span></div>
    </div>
    <div class="jp-main">
     <div class="jp-stages">
      <div class="jp-st on" data-st="0"><div class="jp-sttop"><span>01 · Check-In</span><em>Web Portal</em></div><div class="jp-stval"><b class="jp-cv">142</b><i class="jp-kt ok">Checked in</i></div></div>
      <span class="jp-starr" data-sa="1">→</span>
      <div class="jp-st" data-st="1"><div class="jp-sttop"><span>02 · Gate-In</span><em>Mobile App</em></div><div class="jp-stval"><b>99.4%</b><i class="jp-kt info">DSAs valid</i></div></div>
      <span class="jp-starr" data-sa="2">→</span>
      <div class="jp-grp">
       <div class="jp-grph"><span>Boat Booking Portal</span><i>One System</i></div>
       <div class="jp-grpin">
        <div class="jp-st" data-st="2"><div class="jp-sttop"><span>03 · Boat Booking</span></div><div class="jp-stval"><b class="jp-kv">128</b><i class="jp-kt warn">Assigning</i></div></div>
        <span class="jp-starr" data-sa="3">→</span>
        <div class="jp-st" data-st="3"><div class="jp-sttop"><span>04 · Berth &amp; Crane</span></div><div class="jp-stval"><b>CR-1–3</b><i class="jp-kt ok">3 active</i></div></div>
       </div>
      </div>
     </div>
     <div class="jp-cols">
      <div class="jp-sched">
       <div class="jp-sh"><b>Berth &amp; Crane Assignment</b><div class="jp-sleg"><span><i style="background:#24bdb6"></i>Assigned</span><span><i style="background:#f5b700"></i>In Queue</span></div></div>
       <div class="jp-grid">
        <div class="jp-times"><span>08:00</span><span>11:00</span><span>14:00</span><span>17:00</span><span>20:00</span></div>
        <div class="jp-tracks">
         <div class="jp-now" style="--p:.22"><i></i></div>
         ${rows.map(([b,items])=>`<div class="jp-row"><b>${b}</b><div class="jp-lane">${items.map(([id,l,w,cl,lb,d])=>`<div class="jp-bar ${cl}" data-b="${id}" style="left:${l}%;width:${w}%;--d:${d}"><span>${lb}</span></div>`).join('')}</div></div>`).join('')}
        </div>
       </div>
      </div>
      <div class="jp-q">
       <div class="jp-qh"><b>Cross-System Feed</b><span>3 Systems</span></div>
       ${queue.map(([tm,nm,st,cl,src,cr],i)=>`<div class="jp-qi${i?'':' on'}" data-q="${i}"><div class="jp-qtop"><span class="jp-qtm">${tm}</span><em>${cr}</em></div><div class="jp-qnm">${nm} · <b>${src}</b></div><span class="jp-qst ${cl}">${st}</span></div>`).join('')}
      </div>
     </div>
     <div class="jp-toast"><i class="jp-ldot"></i><span class="jp-tmsg">Web Portal → Check-in completed — Harbour Star ready for mobile gate-in</span></div>
    </div>
   </div>
  </div></div>
 </div>`;
}
const SK_STEPS=[
 {ch:'web',ful:'eticket',ms:['evp','seat'],chTag:'WEB BUYER',evName:'Sands Theatre',pickLbl:'Hold B4 · B5',curTxt:'Web HTML5 Select',evp:'2 × VIP',seat:'Lock B4–5',pay:'$240 wait',fulNm:'E-Ticket / Physical MS',fulSt:'Queued',modeLbl:'E-TICKET HOLD',stubCh:'WEB PORTAL',tSeat:'B4, B5',tDel:'E-Ticket QR',tAmt:'$240',fulTitle:'HTML5 Seat Lock',fulSub:'Event & Venue MS synced',txId:'TX #8F41 · HOLD',spSt:'Splunk · Trace',spEv:'seatmap.lock'},
 {ch:'web',ful:'eticket',ms:['pay','ful'],chTag:'WEB CHECKOUT',evName:'Sands Theatre',pickLbl:'Sold B4 · B5',curTxt:'Web Checkout OK',evp:'Synced',seat:'Committed',pay:'Paid $240',fulNm:'E-Ticket Service',fulSt:'QR + PDF',modeLbl:'E-TICKET PASS',stubCh:'WEB PORTAL',tSeat:'B4, B5',tDel:'PDF + QR',tAmt:'$240',fulTitle:'E-Ticket Issued',fulSub:'Digital PDF & QR sent',txId:'TX #8F42 · OK',spSt:'Splunk · Logged',spEv:'eticket.issued'},
 {ch:'admin',ful:'phys',ms:['evp','seat'],chTag:'ADMIN PANEL',evName:'Main Box Office',pickLbl:'Hold C6 · C7',curTxt:'Admin HTML5 Map',evp:'2 × Std',seat:'Lock C6–7',pay:'$180 wait',fulNm:'Physical Ticket MS',fulSt:'Counter',modeLbl:'PHYSICAL HOLD',stubCh:'BOX OFFICE',tSeat:'C6, C7',tDel:'Thermal Stub',tAmt:'$180',fulTitle:'Counter Box-Office',fulSub:'Admin HTML5 seat map',txId:'TX #9C16 · HOLD',spSt:'Splunk · Trace',spEv:'admin.seat.hold'},
 {ch:'admin',ful:'phys',ms:['pay','ful'],chTag:'ADMIN ISSUE',evName:'Main Box Office',pickLbl:'Sold C6 · C7',curTxt:'Counter Print OK',evp:'Synced',seat:'Committed',pay:'Paid $180',fulNm:'Physical Ticket MS',fulSt:'Print #04',modeLbl:'PHYSICAL TICKET',stubCh:'BOX OFFICE',tSeat:'C6, C7',tDel:'Print #04',tAmt:'$180',fulTitle:'Physical Printed',fulSub:'Counter #04 ticket stub',txId:'TX #9C17 · OK',spSt:'Splunk · Logged',spEv:'physical.printed'}
];
function ticketPageMock(){
 const u=++jpMockUid;
 const rNames=['A','B','C','D','E'];
 const rows=rNames.map((rn,r)=>{
  const cells=[];
  for(let c=0;c<8;c++){
   const w1=r===1&&(c===3||c===4);
   const a1=r===2&&(c===5||c===6);
   const sold=!w1&&!a1&&(r*5+c*3)%7<3;
   const vip=!w1&&!a1&&!sold&&r===0;
   cells.push(`<i class="sk-seat${w1?' w1':a1?' a1':sold?' sold':vip?' vip':''}"></i>`);
  }
  return `<div class="sk-row"><em>${rn}</em><div class="sk-rseats">${cells.join('')}</div></div>`;
 }).join('');
 const qr=[1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1].map(v=>`<i${v?'':' class="w"'}></i>`).join('');
 const barc=['','t','g','','','','t','g','','t','','g','',''].map(c=>`<i${c?` class="${c}"`:''}></i>`).join('');
 return `<div class="sk-cov" data-cov="ticket" data-jpc="${u}" data-step="0" aria-hidden="true">
  <div class="sk-fit"><div class="sk-sc"><div class="sk-anim">
   <div class="sk-top">
    <div class="sk-evtag"><span class="sk-brand"><img src="/img/logos/sistic-badge.png" alt=""></span><b class="sk-evname">Sands Theatre</b></div>
    <div class="sk-chans"><span data-ch="web" class="on"><i></i>Web Portal</span><span data-ch="admin"><i></i>Admin Panel</span></div>
    <div class="sk-splk"><i></i><b>Splunk</b><em class="sk-txid">TX #8F41 · HOLD</em></div>
   </div>
   <div class="sk-grid">
    <div class="sk-pane sk-map">
     <div class="sk-ph"><span>HTML5 · Seat Map</span><b class="sk-picklbl">Hold B4 · B5</b></div>
     <div class="sk-arc">STAGE · SANDS THEATRE</div>
     <div class="sk-rows">${rows}</div>
     <div class="sk-mfoot"><div class="sk-mleg"><span><i style="background:#1d4ed8"></i>Sold</span><span><i style="background:#9f1239"></i>VIP</span><span><i style="background:#f59e0b"></i>Hold</span></div><b class="sk-curtxt">Web HTML5 Select</b></div>
    </div>
    <div class="sk-pane sk-orch">
     <div class="sk-mainhub"><div class="sk-mh-top"><b>Main Ticketing Service</b><span class="sk-chtag">WEB BUYER</span></div><div class="sk-mh-sub">Core Orchestrator · 4 Microservices</div></div>
     <div class="sk-mslist">
      <div class="sk-ms on" data-ms="evp"><i></i><b>Event · Venue · Product MS</b><em class="sk-ms-evp">2 × VIP</em></div>
      <div class="sk-ms on" data-ms="seat"><i></i><b>HTML5 / Seat Map MS</b><em class="sk-ms-seat">Lock B4–5</em></div>
      <div class="sk-ms" data-ms="pay"><i></i><b>Payment Service</b><em class="sk-ms-pay">$240 wait</em></div>
      <div class="sk-ms" data-ms="ful"><i></i><b class="sk-ful-nm">E-Ticket / Physical MS</b><em class="sk-ms-ful">Queued</em></div>
     </div>
     <div class="sk-dbtrunk">
      <div class="sk-db"><i></i><div><b>Shared Oracle DB</b><span>Single Core DB</span></div></div>
      <div class="sk-sp"><div><b class="sk-sp-st">Splunk · Trace</b><span class="sk-sp-ev">seatmap.lock</span></div></div>
     </div>
    </div>
    <div class="sk-stub" data-ful="eticket">
     <div class="sk-stub-top">
      <div class="sk-stub-hd"><span class="sk-stub-mode">E-TICKET HOLD</span><b class="sk-stub-ch">WEB PORTAL</b></div>
      <div class="sk-stub-ev"><b>Phantom · Live Show</b><span>Theatre Hall · Unified API</span></div>
      <div class="sk-stub-kv"><div><em>SEATS</em><b class="sk-tseat">B4, B5</b></div><div><em>TYPE</em><b class="sk-tdel">E-Ticket QR</b></div><div><em>TOTAL</em><b class="sk-tamt">$240</b></div></div>
     </div>
     <div class="sk-tear"></div>
     <div class="sk-stub-bot">
      <div class="sk-code"><div class="sk-qr">${qr}</div><div class="sk-barc">${barc}</div></div>
      <div class="sk-codetxt"><b class="sk-fultitle">HTML5 Seat Lock</b><span class="sk-fulsub">Event &amp; Venue MS synced</span><em class="sk-dbbadge">Shared Oracle DB ✓</em></div>
     </div>
    </div>
   </div>
  </div></div></div>
 </div>`;
}
function paintPortStep(el,i){
 const s=JP_STEPS[i];
 el.dataset.step=i;
 el.querySelectorAll('.jp-st').forEach(x=>x.classList.toggle('on',+x.dataset.st===s.st));
 el.querySelector('.jp-grp')?.classList.toggle('on',s.st>=2);
 el.querySelectorAll('.jp-starr').forEach(x=>x.classList.toggle('on',+x.dataset.sa===s.st));
 el.querySelectorAll('.jp-bar').forEach(x=>x.classList.toggle('on',x.dataset.b===s.bar));
 el.querySelectorAll('.jp-qi').forEach(x=>x.classList.toggle('on',+x.dataset.q===s.q));
 const nw=el.querySelector('.jp-now');if(nw)nw.style.setProperty('--p',(s.play/100).toFixed(2));
 const btm=el.querySelector('.jp-tm');if(btm)btm.textContent=s.time;
 const cv=el.querySelector('.jp-cv');if(cv)cv.textContent=s.chk;
 const kd=el.querySelector('[data-st="0"] .jp-kt');if(kd)kd.textContent=s.chkD;
 const gd=el.querySelector('[data-st="1"] .jp-kt');if(gd)gd.textContent=s.gateD;
 const kv=el.querySelector('.jp-kv');if(kv)kv.textContent=s.berth;
 const bd=el.querySelector('[data-st="2"] .jp-kt');if(bd)bd.textContent=s.berthD;
 const cd=el.querySelector('[data-st="3"] .jp-kt');if(cd)cd.textContent=s.crnD;
 const q0t=el.querySelector('[data-q="0"] .jp-qtm');if(q0t)q0t.textContent=s.q0t;
 const q0s=el.querySelector('[data-q="0"] .jp-qst');if(q0s)q0s.textContent=s.q0s;
 const q2t=el.querySelector('[data-q="2"] .jp-qtm');if(q2t)q2t.textContent=s.q2t;
 const q2s=el.querySelector('[data-q="2"] .jp-qst');if(q2s)q2s.textContent=s.q2s;
 const msg=el.querySelector('.jp-tmsg');if(msg&&msg.textContent!==s.msg){msg.textContent=s.msg;const ts=el.querySelector('.jp-toast');if(ts){ts.classList.remove('pop');void ts.offsetWidth;ts.classList.add('pop')}}
}
function paintTicketStep(el,i){
 const s=SK_STEPS[i];
 el.dataset.step=i;
 el.querySelectorAll('.sk-chans span').forEach(x=>x.classList.toggle('on',x.dataset.ch===s.ch));
 el.querySelectorAll('.sk-ms').forEach(x=>x.classList.toggle('on',s.ms.includes(x.dataset.ms)));
 const stub=el.querySelector('.sk-stub');if(stub)stub.dataset.ful=s.ful;
 const set=(sel,v)=>{const n=el.querySelector(sel);if(n)n.textContent=v};
 set('.sk-evname',s.evName);set('.sk-txid',s.txId);set('.sk-picklbl',s.pickLbl);set('.sk-curtxt',s.curTxt);
 set('.sk-chtag',s.chTag);set('.sk-ms-evp',s.evp);set('.sk-ms-seat',s.seat);set('.sk-ms-pay',s.pay);
 set('.sk-ful-nm',s.fulNm);set('.sk-ms-ful',s.fulSt);set('.sk-sp-st',s.spSt);set('.sk-sp-ev',s.spEv);
 set('.sk-stub-mode',s.modeLbl);set('.sk-stub-ch',s.stubCh);set('.sk-tseat',s.tSeat);
 set('.sk-tdel',s.tDel);set('.sk-tamt',s.tAmt);set('.sk-fultitle',s.fulTitle);set('.sk-fulsub',s.fulSub);
}
const EC_STEPS=[
 {on:['pro1'],time:'9:41',vipSt:'Core Synced',pts:'2,450 pts',pDelta:'Member Tier · Gold',pBtn:'Sync Points',lStat:'Catalog Ready',lTime:'MySQL OK',lBtn:'Order Now',lOrder:'Linn IT Mart · Online'},
 {on:['vip'],time:'9:42',vipSt:'+185 pts Earned',pts:'2,635 pts',pDelta:'PRO 1 Core Sync ✓',pBtn:'Redeemed ✓',lStat:'Catalog Ready',lTime:'API Sync',lBtn:'Order Now',lOrder:'Mobile REST Sync'},
 {on:['linn'],time:'9:43',vipSt:'Core Synced',pts:'2,635 pts',pDelta:'Synced · P1-8842',pBtn:'Member OK',lStat:'Order #LN-4082',lTime:'Paid ✓',lBtn:'Ordered ✓',lOrder:'Order #LN-4082 ✓'},
 {on:['pro1','vip','linn'],time:'9:44',vipSt:'Report Ready',pts:'2,635 pts',pDelta:'JasperReports PDF',pBtn:'Synced ✓',lStat:'Fulfilled · NPT',lTime:'Reported',lBtn:'Synced ✓',lOrder:'JasperReports Ready ✓'}
];
function cartPageMock(){
 const u=++jpMockUid;
 return `<div class="ec-cov" data-cov="cart" data-jpc="${u}" data-step="0" aria-hidden="true">
  <div class="ec-fit"><div class="ec-sc"><div class="ec-anim">
   <div class="ec-phones">
    <div class="ec-phone ec-pro1 on">
     <div class="ec-screen ec-scr-light">
      <div class="ec-phtop"><span class="ec-tm">9:41</span><div class="ec-island"></div><div class="ec-sig"><i></i><i></i><i></i><u class="ec-bat"></u></div></div>
      <div class="ec-pbar"><img src="/img/logos/pro1-logo.png" alt=""><em>Home App</em></div>
      <div class="ec-search"><span>Search tools, paint, LED…</span><i></i></div>
      <div class="ec-pbanner">
       <span>PRO 1 HOME CENTER</span>
       <b>Tools &amp; Building Deals</b>
       <small>Division &amp; Township Delivery</small>
       <em>Shop Now</em>
      </div>
      <div class="ec-pcats"><span>Hardware</span><span>Paint</span><span>Tools</span><span>Lighting</span></div>
      <div class="ec-pgrid">
       <div class="ec-ptile"><i class="ec-pico p1"></i><b>Bosch 18V</b><em>Ks 185,000</em></div>
       <div class="ec-ptile"><i class="ec-pico p2"></i><b>Dulux 5L</b><em>Ks 64,000</em></div>
       <div class="ec-ptile"><i class="ec-pico p3"></i><b>Makita Set</b><em>Ks 240,000</em></div>
       <div class="ec-ptile"><i class="ec-pico p4"></i><b>LED Flood</b><em>Ks 38,000</em></div>
      </div>
     </div>
    </div>
    <div class="ec-phone ec-vipphone">
     <div class="ec-screen ec-scr-light">
      <div class="ec-phtop"><span class="ec-tm">9:41</span><div class="ec-island"></div><div class="ec-sig"><i></i><i></i><i></i><u class="ec-bat"></u></div></div>
      <div class="ec-vbar"><span>‹</span><b>PRO 1 Membership</b><em class="ec-syncpill">Core Synced</em></div>
      <div class="ec-vip">
       <div class="ec-vip-hd"><span>PRO 1 VIP PASS</span><small class="ec-pdelta">Member Tier · Gold</small></div>
       <div class="ec-vip-row"><small>ID P1-8842</small><b class="ec-pts">2,450 pts</b></div>
       <div class="ec-vip-bar"><i></i></div>
      </div>
      <div class="ec-mcard">
       <div class="ec-mtop"><b>Bosch Drill 18V</b><span>VIP Price</span></div>
       <div class="ec-msub">Integrated w/ PRO 1 Core System</div>
       <div class="ec-mfoot"><em>Ks 185,000</em><span class="ec-pbtn">Sync Points</span></div>
      </div>
      <div class="ec-voucher"><span>Coupon Voucher</span><b>Ks 15,000 Off</b></div>
      <div class="ec-vlog"><span>PRO 1 Core REST API</span><b>Synced ✓</b></div>
     </div>
    </div>
    <div class="ec-phone ec-linn">
     <div class="ec-screen ec-scr-dark">
      <div class="ec-phtop"><span class="ec-tm">9:41</span><div class="ec-island"></div><div class="ec-sig"><i></i><i></i><i></i><u class="ec-bat"></u></div></div>
      <div class="ec-pbar"><span class="ec-llogo"><img src="/img/logos/linn-logo.png" alt=""></span><em>IT Mart</em></div>
      <div class="ec-cats"><span class="on">Laptops</span><span>Phones</span><span>CCTV</span><span>Solar</span></div>
      <div class="ec-prod">
       <div class="ec-dev"><span class="ec-dev-scr"><i>ASUS</i><b>VivoBook 15</b></span></div>
       <div class="ec-ptop"><b>ASUS VivoBook 15</b><span>16GB</span></div>
       <div class="ec-lsub ec-lorder">Linn IT Mart · Online</div>
       <div class="ec-pfoot"><em>Ks 1,420,000</em><span class="ec-lbtn">Order Now</span></div>
      </div>
      <div class="ec-lstat"><span class="ec-lbadge">Catalog Ready</span><em class="ec-ltime">MySQL OK</em></div>
      <div class="ec-lminis"><span><b>iPhone 15</b><em>In Stock</em></span><span><b>Hikvision</b><em>4-Cam Kit</em></span></div>
     </div>
    </div>
   </div>
  </div></div></div>
 </div>`;
}
function paintCartStep(el,i){
 const s=EC_STEPS[i];
 el.dataset.step=i;
 el.querySelector('.ec-pro1')?.classList.toggle('on',s.on.includes('pro1'));
 el.querySelector('.ec-vipphone')?.classList.toggle('on',s.on.includes('vip'));
 el.querySelector('.ec-linn')?.classList.toggle('on',s.on.includes('linn'));
 el.querySelectorAll('.ec-tm').forEach(x=>x.textContent=s.time);
 const set=(sel,v)=>{const n=el.querySelector(sel);if(n)n.textContent=v};
 set('.ec-syncpill',s.vipSt);set('.ec-pts',s.pts);set('.ec-pdelta',s.pDelta);
 set('.ec-pbtn',s.pBtn);set('.ec-lbadge',s.lStat);set('.ec-ltime',s.lTime);
 set('.ec-lbtn',s.lBtn);set('.ec-lorder',s.lOrder);
}
const IN_STEPS=[
 {ins:'ggi',badge:'JASPERREPORTS · PDF',code:'RPT-GGI-204',exp:'PDF Exported ✓',title:'GGI Policy & Premium Report (.jrxml)',sub:'MSSQL Aggregated · General & Life Lines',bars:[82,64,92,54],r1:['Fire & Allied Perils','Ks 32.4M','Active'],r2:['Motor Commercial','Ks 19.8M','Verified'],trn:1,msg:'JasperReports PDF generated for GGI Insurance underwriting & finance teams'},
 {ins:'ggi',badge:'CLIENT TRAINING · GGI',code:'TRN-GGI-01',exp:'Session Done ✓',title:'GGI Staff Onboarding · Report & Filter Guide',sub:'Live Walkthrough · JSF Portal + Exports',bars:[68,86,76,94],r1:['Underwriting Portal','12 Staff','Trained'],r2:['Monthly PDF / Excel','Auto-Run','Adopted'],trn:0,msg:'Customer training delivered for GGI Tokio Marine / Nippon Life staff'},
 {ins:'fni',badge:'JASPERREPORTS · FNI',code:'RPT-FNI-118',exp:'PDF Exported ✓',title:'FNI General Underwriting & Cargo Schedule',sub:'MSSQL Native Query · Multi-Branch Totals',bars:[74,92,66,88],r1:['Motor & EV Policies','Ks 41.0M','Synced'],r2:['Marine Cargo Schedule','Ks 22.6M','Verified'],trn:1,msg:'Custom JasperReports policy & cargo schedules generated for FNI General'},
 {ins:'fni',badge:'SUPPORT & TRAINING',code:'SUP-FNI-09',exp:'Verified ✓',title:'FNI Finance Reconciliation & Claim Summary',sub:'Spring MVC · Hibernate · MSSQL Fix Deployed',bars:[90,72,84,96],r1:['Claim Settlement Rpt','100% Match','Balanced'],r2:['Finance Staff Guide','Handover','Completed'],trn:2,msg:'Production support & staff training verified with FNI General teams'}
];
function shieldPageMock(){
 const u=++jpMockUid;
 return `<div class="in-cov" data-cov="shield" data-jpc="${u}" data-step="0" data-ins="ggi" aria-hidden="true">
  <div class="in-fit"><div class="in-sc"><div class="in-anim">
   <div class="in-top">
    <div class="in-co">
     <span class="in-cob" style="background:#1e3a8a;color:#93c5fd;font:700 10px/1 'Space Mono',monospace">IC</span>
     <div><b>InsureCore Portal</b><em>Java · JSF · Spring MVC · MSSQL</em></div>
    </div>
    <div class="in-pill"><i></i><span class="in-badge">JASPERREPORTS · PDF</span></div>
   </div>
   <div class="in-grid">
    <div class="in-left">
     <div class="in-card in-ggi on" data-ins="ggi">
      <div class="in-ch ggi-h"><img src="/img/logos/ggi-logo.png" alt=""><span>General &amp; Life</span></div>
      <div class="in-cb">
       <div class="in-tags"><span>Fire</span><span>Motor</span><span>Marine</span><span>Health &amp; Life</span></div>
      </div>
     </div>
     <div class="in-card in-fni" data-ins="fni">
      <div class="in-ch fni-h"><img src="/img/logos/fni-logo.svg" alt=""><span>General Lines</span></div>
      <div class="in-cb">
       <div class="in-tags"><span>Motor / EV</span><span>Fire &amp; Cash</span><span>Cargo</span><span>Travel</span></div>
      </div>
     </div>
    </div>
    <div class="in-right">
     <div class="in-rep">
      <div class="in-rhd"><b>JasperReports Studio</b><em class="in-rsub">MSSQL → .jrxml → PDF / Excel</em></div>
      <div class="in-doc">
       <div class="in-dtop"><span class="in-dcode">RPT-GGI-204</span><b class="in-dexp">PDF Exported ✓</b></div>
       <div class="in-dtit">GGI Policy &amp; Premium Report (.jrxml)</div>
       <div class="in-dsub">MSSQL Aggregated · General &amp; Life Lines</div>
       <div class="in-dbody">
        <div class="in-bars">${[82,64,92,54].map((h,i)=>`<span style="height:${h}%" data-b="${i}"></span>`).join('')}</div>
        <div class="in-rows">
         <div class="in-drow"><span class="in-r1k">Fire &amp; Allied Perils</span><b class="in-r1v">Ks 32.4M</b><em class="in-r1s">Active</em></div>
         <div class="in-drow"><span class="in-r2k">Motor Commercial</span><b class="in-r2v">Ks 19.8M</b><em class="in-r2s">Verified</em></div>
        </div>
       </div>
      </div>
     </div>
     <div class="in-trn">
      <div class="in-rhd"><b>Customer Training &amp; Support</b><em>Client Onboarding</em></div>
      <div class="in-tlist">
       <div class="in-ti" data-trn="0"><i></i><b>01 · Staff Onboarding &amp; Portal Walkthrough</b><em>GGI · FNI Teams</em></div>
       <div class="in-ti on" data-trn="1"><i></i><b>02 · JasperReports Filter &amp; PDF Export Training</b><em>Finance &amp; Ops</em></div>
       <div class="in-ti" data-trn="2"><i></i><b>03 · Live Production Support &amp; Bug Resolution</b><em>JSF · MSSQL</em></div>
      </div>
     </div>
    </div>
   </div>
   <div class="in-foot"><i class="in-fdot"></i><span class="in-fmsg">JasperReports PDF generated for GGI Insurance underwriting &amp; finance teams</span><b>2 Insurers · 1 Core</b></div>
  </div></div></div>
 </div>`;
}
function paintShieldStep(el,i){
 const s=IN_STEPS[i];
 el.dataset.step=i;el.dataset.ins=s.ins;
 el.querySelectorAll('.in-swp,.in-card').forEach(x=>x.classList.toggle('on',x.dataset.ins===s.ins));
 el.querySelectorAll('.in-ti').forEach(x=>x.classList.toggle('on',+x.dataset.trn===s.trn));
 el.querySelectorAll('.in-bars span').forEach((b,k)=>{if(s.bars[k]!=null)b.style.height=s.bars[k]+'%'});
 const set=(sel,v)=>{const n=el.querySelector(sel);if(n)n.textContent=v};
 set('.in-badge',s.badge);set('.in-dcode',s.code);set('.in-dexp',s.exp);
 set('.in-dtit',s.title);set('.in-dsub',s.sub);set('.in-fmsg',s.msg);
 set('.in-r1k',s.r1[0]);set('.in-r1v',s.r1[1]);set('.in-r1s',s.r1[2]);
 set('.in-r2k',s.r2[0]);set('.in-r2v',s.r2[1]);set('.in-r2s',s.r2[2]);
}
const COVER_ANIM={port:{steps:JP_STEPS,paint:paintPortStep},ticket:{steps:SK_STEPS,paint:paintTicketStep},cart:{steps:EC_STEPS,paint:paintCartStep},shield:{steps:IN_STEPS,paint:paintShieldStep}};
let jpCovStop=()=>{};
function initPortCovers(){
 jpCovStop();
 const els=[...document.querySelectorAll('[data-cov]')];if(!els.length)return;
 const clean=[];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 els.forEach(el=>{
  const fit=el.querySelector('.jp-fit,.sk-fit,.ec-fit,.in-fit'),sc=el.querySelector('.jp-sc,.sk-sc,.ec-sc,.in-sc');if(!fit||!sc)return;
  const anim=COVER_ANIM[el.dataset.cov];if(!anim)return;
  const isBox=!el.classList.contains('jp-cov')&&!el.classList.contains('ec-cov');
  const size=()=>{
   const cs=getComputedStyle(el);
   const avW=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
   const bw=sc.offsetWidth||(isBox?788:820);
   if(avW<=0)return;
   let s=Math.min(1,avW/bw);
   if(isBox&&el.closest('.th,.pd-th')&&el.clientHeight>60){
    const avH=el.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
    s=Math.min(s,avH/(sc.offsetHeight||315));
   }
   const tx=Math.max(0,(avW-bw*s)/2);
   sc.style.transform=`translateX(${tx}px) scale(${s})`;
   fit.style.height=(sc.offsetHeight*s)+'px';
  };
  size();
  requestAnimationFrame(size);
  const ro=new ResizeObserver(size);ro.observe(el);ro.observe(sc);
  addEventListener('resize',size);
  clean.push(()=>removeEventListener('resize',size));
  let step=0,vis=false,tm=0;
  anim.paint(el,0);
  const io=new IntersectionObserver(es=>{
   vis=es[0].isIntersecting;
   if(vis)el.classList.add('in');
  },{threshold:.2});
  io.observe(el);
  if(!reduce){
   tm=setInterval(()=>{if(!vis||document.hidden)return;step=(step+1)%anim.steps.length;anim.paint(el,step)},2600);
   clean.push(()=>clearInterval(tm));
  }else{el.classList.add('in')}
  clean.push(()=>{ro.disconnect();io.disconnect()});
 });
 jpCovStop=()=>clean.forEach(fn=>fn());
}
function portArchMock(){
 const u=++jpMockUid,p=`jpm-${u}`;
 const zn=(x,y,w,h,t,c='var(--am-mute)',bg='var(--am-zn)',st='var(--am-zn-st)')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${bg}" stroke="${st}" stroke-dasharray="4 4"/><text x="${x+12}" y="${y+17}" font-family="Space Mono,monospace" font-size="8.5" letter-spacing=".07em" fill="${c}">${t}</text>`;
 const bx=(x,y,w,h,t,s1,s2,bg='var(--am-box)',st='var(--am-box-st)',tc='var(--am-ink)',sc='var(--am-mute)',sc2='var(--am-sub)',sw=1)=>{
  const sm=h<=48,y1=s2?y+24:s1?(sm?y+17.5:y+25):y+h/2+4,y2=s2?y+41:(sm?y+31.5:y+42);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${bg}" stroke="${st}" stroke-width="${sw}"/><text x="${x+w/2}" y="${y1}" text-anchor="middle" font-family="Geist,sans-serif" font-size="${s2?12:sm?11:11.5}" font-weight="600" fill="${tc}">${t}</text>${s1?`<text x="${x+w/2}" y="${y2}" text-anchor="middle" font-family="Space Mono,monospace" font-size="${sm?8.5:9}" fill="${sc}">${s1}</text>`:''}${s2?`<text x="${x+w/2}" y="${y+56}" text-anchor="middle" font-family="Geist,sans-serif" font-size="9.5" fill="${sc2}">${s2}</text>`:''}`;
 };
 const edges=[
  ['e0','M174 219 C188 219 188 281 174 281','#24bdb6',1.9,.1],
  ['e1','M174 345 C192 345 192 147 210 147','#24bdb6',2.2,0],
  ['e2','M174 345 C192 345 192 235 210 235','#6ea8fe',2.0,.4],
  ['e3','M174 345 C192 345 192 323 210 323','#24bdb6',2.4,.8],
  ['e4','M380 147 C409 147 409 134 438 134','#fb923c',2.1,.2],
  ['e5','M380 230 C409 230 409 140 438 140','#fb923c',2.5,.7],
  ['e6','M380 240 C409 240 409 192 438 192','#a78bfa',2.2,1.0],
  ['e7','M588 192 H612','#a78bfa',1.5,.3],
  ['e8','M380 250 C409 250 409 288 438 288','#22c55e',2.4,.5],
  ['e9','M380 318 C409 318 409 298 438 298','#22c55e',2.1,.9],
  ['e10','M380 330 C409 330 409 350 438 350','#ef4444',2.3,.6]
 ];
 const pills=[[88,118,'Java · Spring Boot'],[213,98,'GraphQL · REST'],[318,102,'Kafka · SNS/SQS'],[427,94,'Oracle · Redis'],[528,116,'Docker · LocalStack'],[651,110,'Jira · JUnit · GitLab']];
 return `<svg class="am-svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 <defs>
  <radialGradient id="${p}-gl" cx="38%" cy="48%" r="50%"><stop offset="0" stop-color="#24bdb6" stop-opacity=".1"/><stop offset="1" stop-color="#24bdb6" stop-opacity="0"/></radialGradient>
  <pattern id="${p}-dot" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="var(--am-dot)"/></pattern>
 </defs>
 <rect width="800" height="500" fill="url(#${p}-dot)"/>
 <rect width="800" height="500" fill="url(#${p}-gl)"/>
 <rect x="18" y="24" width="764" height="452" rx="10" fill="var(--am-win)" stroke="var(--am-win-st)"/>
 <line x1="18" y1="62" x2="782" y2="62" stroke="var(--am-div)"/>
 <circle cx="36" cy="43" r="3.5" fill="#f87171" fill-opacity=".85"/><circle cx="48" cy="43" r="3.5" fill="#fbbf24" fill-opacity=".85"/><circle cx="60" cy="43" r="3.5" fill="#4ade80" fill-opacity=".85"/>
 <text x="76" y="47" font-family="Space Mono,monospace" font-size="11" font-weight="700" letter-spacing=".05em" fill="var(--am-ink)">CODIGO · JURONG PORT</text>
 <text x="234" y="47" font-family="Geist,sans-serif" font-size="11" fill="var(--am-mute)">3-System Backend Architecture &amp; Event Flow</text>
 <rect x="578" y="33" width="188" height="20" rx="10" fill="var(--am-teal-bg)" stroke="var(--am-teal-st)" stroke-opacity=".55"/>
 <circle cx="591" cy="43" r="3" fill="var(--am-teal-st)"/>
 <text x="601" y="46.5" font-family="Space Mono,monospace" font-size="9.2" fill="var(--am-teal-s)">AWS ECS · KAFKA · ORACLE</text>
 ${zn(28,78,156,310,'3 SYSTEMS & EDGE')}
 ${zn(198,78,194,310,'AWS ECS FARGATE · JAVA','var(--am-teal-s)','var(--am-teal-zn)','var(--am-teal-st)')}
 ${zn(426,78,346,148,'ASYNC EVENTS & AWS SERVERLESS','var(--am-org-s)')}
 ${zn(426,240,346,148,'DATABASE & CACHING','var(--am-grn-s)')}
 <g fill="none" stroke-width="1.35">
  <path d="M106 144 V150 M106 190 V196 M106 242 V258 M106 304 V316" stroke="var(--am-teal-st)" stroke-opacity=".5"/><path d="M592 293 H606" stroke="var(--am-grn-st)" stroke-opacity=".6"/>
  ${edges.map(([id,d,c])=>`<path id="${p}-${id}" d="${d}" stroke="${c}" stroke-opacity=".6" stroke-dasharray="4 4"/>`).join('')}
 </g>
 <g>${edges.map(([id,,c,dur,bg])=>`<circle class="pkt" r="2.7" fill="${c}"><animateMotion dur="${dur}s" begin="-${bg}s" repeatCount="indefinite"><mpath href="#${p}-${id}"/></animateMotion></circle>`).join('')}</g>
 ${bx(38,104,136,40,'Web Portal','01 · Check-In','','var(--am-box)','var(--am-teal-st)','var(--am-ink)','var(--am-teal-s)')}
 ${bx(38,150,136,40,'Mobile App','02 · Gate-In','','var(--am-box)','var(--am-blue-st)','var(--am-ink)','var(--am-blue-s)')}
 ${bx(38,196,136,46,'Boat Booking Portal','03–04 · Berth & Crane','','var(--am-teal-bg)','var(--am-teal-st)','var(--am-teal-t)','var(--am-teal-s)','',1.25)}
 ${bx(38,258,136,46,'API Gateway','AWS Edge Routing')}
 ${bx(38,316,136,58,'BFF Service','Spring Security · JWT','Keycloak Auth','var(--am-teal-bg)','var(--am-teal-st)','var(--am-teal-t)','var(--am-teal-s)','var(--am-sub)',1.15)}
 ${bx(210,110,170,74,'Berth & Crane Service','DSL · Berth–Crane Map','Core Java · Spring Boot','var(--am-teal-bg)','var(--am-teal-st)','var(--am-teal-t)','var(--am-teal-s)','var(--am-teal-s2)',1.35)}
 ${bx(210,198,170,74,'Cargo & Gate-In API','Sync Pre-Check → Async','GraphQL · REST Validation','var(--am-blue-bg)','var(--am-blue-st)','var(--am-blue-t)','var(--am-blue-s)','var(--am-blue-s2)',1.35)}
 ${bx(210,286,170,74,'Vessel & Dockage Sync','Batched SQL · Lifecycle','Event Consumer & Status','var(--am-teal-bg)','var(--am-teal-st)','var(--am-teal-t)','var(--am-teal-s)','var(--am-teal-s2)',1.35)}
 <rect x="438" y="112" width="322" height="44" rx="6" fill="var(--am-org-bg)" stroke="var(--am-org-st)" stroke-width="1.2"/>
 <circle cx="454" cy="134" r="3.5" fill="#fb923c"/>
 <text x="466" y="138" font-family="Geist,sans-serif" font-size="12" font-weight="600" fill="var(--am-org-t)">Apache Kafka</text>
 <text x="748" y="138" text-anchor="end" font-family="Space Mono,monospace" font-size="9.2" fill="var(--am-org-s)">Check-In · Gate-In · Visit Topics</text>
 <rect x="438" y="170" width="150" height="44" rx="6" fill="var(--am-pur-bg)" stroke="var(--am-pur-st)"/>
 <text x="513" y="189.5" text-anchor="middle" font-family="Geist,sans-serif" font-size="11.5" font-weight="600" fill="var(--am-pur-t)">AWS SNS · SQS</text>
 <text x="513" y="204.5" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" fill="var(--am-pur-s)">Async Fan-Out</text>
 <rect x="612" y="170" width="148" height="44" rx="6" fill="var(--am-pur-bg)" stroke="var(--am-pur-st)"/>
 <text x="686" y="189.5" text-anchor="middle" font-family="Geist,sans-serif" font-size="11.5" font-weight="600" fill="var(--am-pur-t)">AWS Lambda</text>
 <text x="686" y="204.5" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" fill="var(--am-pur-s)">Partner Workers</text>
 <rect x="438" y="270" width="154" height="46" rx="6" fill="var(--am-grn-bg)" stroke="var(--am-grn-st)"/>
 <text x="515" y="290" text-anchor="middle" font-family="Geist,sans-serif" font-size="11.5" font-weight="600" fill="var(--am-grn-t)">Oracle DB</text>
 <text x="515" y="305" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" fill="var(--am-grn-s)">Berth · Crane · Cargo</text>
 <rect x="606" y="270" width="154" height="46" rx="6" fill="var(--am-grn-bg)" stroke="var(--am-grn-st)"/>
 <text x="683" y="290" text-anchor="middle" font-family="Geist,sans-serif" font-size="11.5" font-weight="600" fill="var(--am-grn-t)">PostgreSQL</text>
 <text x="683" y="305" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" fill="var(--am-grn-s)">Domain Store</text>
 <rect x="438" y="328" width="322" height="44" rx="6" fill="var(--am-red-bg)" stroke="var(--am-red-st)" stroke-width="1.15"/>
 <circle cx="454" cy="350" r="3.5" fill="#ef4444"/>
 <text x="466" y="354" font-family="Geist,sans-serif" font-size="12" font-weight="600" fill="var(--am-red-t)">Redis Cache</text>
 <text x="748" y="354" text-anchor="end" font-family="Space Mono,monospace" font-size="9.2" fill="var(--am-red-s)">Fast Berth Availability Reads</text>
 <rect x="28" y="408" width="744" height="46" rx="7" fill="var(--am-card)" stroke="var(--am-div)"/>
 <text x="42" y="434.5" font-family="Space Mono,monospace" font-size="9.2" font-weight="700" fill="var(--am-teal-s)">STACK</text>
 ${pills.map(([x,w,t])=>`<rect x="${x}" y="420" width="${w}" height="22" rx="11" fill="var(--am-pill)" stroke="var(--am-pill-st)"/><text x="${x+w/2}" y="434.5" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" fill="var(--am-pill-t)">${t}</text>`).join('')}
 </svg>`;
}
function ticketArchMock(){
 const u=++jpMockUid,p=`tkm-${u}`;
 const zn=(x,y,w,h,t,c='var(--am-mute)',bg='var(--am-zn)',st='var(--am-zn-st)')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${bg}" stroke="${st}" stroke-dasharray="4 4"/><text x="${x+12}" y="${y+17}" font-family="Space Mono,monospace" font-size="8.5" letter-spacing=".07em" fill="${c}">${t}</text>`;
 const bx=(x,y,w,h,t,s1,bg='var(--am-box)',st='var(--am-box-st)',tc='var(--am-ink)',sc='var(--am-sub)',sw=1)=>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${bg}" stroke="${st}" stroke-width="${sw}"/><text x="${x+w/2}" y="${y+(s1?19:h/2+4)}" text-anchor="middle" font-family="Geist,sans-serif" font-size="11.5" font-weight="600" fill="${tc}">${t}</text>${s1?`<text x="${x+w/2}" y="${y+34}" text-anchor="middle" font-family="Space Mono,monospace" font-size="8.5" fill="${sc}">${s1}</text>`:''}`;
 const edges=[
  ['e1','M162 152 C180 152 180 218 198 218','#60a5fa',2.0,0],
  ['e2','M162 286 C180 286 180 238 198 238','#60a5fa',2.0,.4],
  ['e3','M344 218 C362 218 362 126 380 126','#38bdf8',2.1,.2],
  ['e4','M344 224 C362 224 362 180 380 180','#60a5fa',2.2,.5],
  ['e5','M344 230 C362 230 362 234 380 234','#22c55e',2.0,.8],
  ['e6','M344 236 C362 236 362 288 380 288','#a78bfa',2.3,1.1],
  ['e7','M344 242 C362 242 362 342 380 342','#fb923c',2.4,.3],
  ['e8','M550 126 C570 126 570 144 590 144','#22c55e',2.2,.6],
  ['e9','M550 180 C570 180 570 148 590 148','#22c55e',2.5,.9],
  ['e10','M550 234 C570 234 570 152 590 152','#22c55e',2.1,.1],
  ['e11','M550 288 C570 288 570 156 590 156','#22c55e',2.3,.7],
  ['e12','M550 342 C570 342 570 160 590 160','#22c55e',2.4,1.0],
  ['e13','M550 132 C570 132 570 218 590 218','#ef4444',1.9,.4],
  ['e14','M550 238 C570 238 570 294 590 294','#f59e0b',2.2,.8]
 ];
 const pills=[[88,118,'Spring MVC · Boot'],[213,110,'HTML5 Seat Map'],[330,116,'Main Service MS'],[453,116,'Shared Oracle DB'],[576,94,'Redis · 90%'],[677,94,'Splunk · Log']];
 return `<svg class="am-svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 <defs>
  <radialGradient id="${p}-gl" cx="42%" cy="48%" r="50%"><stop offset="0" stop-color="#60a5fa" stop-opacity=".1"/><stop offset="1" stop-color="#60a5fa" stop-opacity="0"/></radialGradient>
  <pattern id="${p}-dot" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="var(--am-dot)"/></pattern>
 </defs>
 <rect width="800" height="500" fill="url(#${p}-dot)"/><rect width="800" height="500" fill="url(#${p}-gl)"/>
 <rect x="18" y="24" width="764" height="452" rx="10" fill="var(--am-win)" stroke="var(--am-win-st)"/>
 <line x1="18" y1="62" x2="782" y2="62" stroke="var(--am-div)"/>
 <circle cx="36" cy="43" r="3.5" fill="#f87171" fill-opacity=".85"/><circle cx="48" cy="43" r="3.5" fill="#fbbf24" fill-opacity=".85"/><circle cx="60" cy="43" r="3.5" fill="#4ade80" fill-opacity=".85"/>
 <text x="76" y="47" font-family="Space Mono,monospace" font-size="11" font-weight="700" letter-spacing=".05em" fill="var(--am-ink)">SISTIC · TICKETING</text>
 <text x="218" y="47" font-family="Geist,sans-serif" font-size="11" fill="var(--am-mute)">Web &amp; Admin → Main Service → Shared Oracle DB</text>
 <rect x="572" y="33" width="194" height="20" rx="10" fill="var(--am-blue-bg)" stroke="var(--am-blue-st)" stroke-opacity=".55"/>
 <circle cx="585" cy="43" r="3" fill="var(--am-blue-st)"/>
 <text x="595" y="46.5" font-family="Space Mono,monospace" font-size="9.2" fill="var(--am-blue-s)">SHARED DB · SPLUNK · REDIS</text>
 ${zn(28,78,144,310,'CHANNELS')}
 ${zn(186,78,170,310,'MAIN SERVICE','var(--am-blue-s)','var(--am-blue-zn)','var(--am-blue-st)')}
 ${zn(370,78,192,310,'DOWNSTREAM SERVICES')}
 ${zn(576,78,196,176,'SAME SHARED DB &amp; CACHE','var(--am-grn-s)')}
 ${zn(576,266,196,122,'OBSERVABILITY &amp; SYNC','var(--am-amb-s)')}
 <g fill="none" stroke-width="1.3">${edges.map(([id,d,c])=>`<path id="${p}-${id}" d="${d}" stroke="${c}" stroke-opacity=".6" stroke-dasharray="4 4"/>`).join('')}</g>
 <g>${edges.map(([id,,c,dur,bg])=>`<circle class="pkt" r="2.6" fill="${c}"><animateMotion dur="${dur}s" begin="-${bg}s" repeatCount="indefinite"><mpath href="#${p}-${id}"/></animateMotion></circle>`).join('')}</g>
 ${bx(38,128,124,48,'Web Portal','Event · Venue Buy','var(--am-blue-bg)','var(--am-blue-st)','var(--am-blue-t)','var(--am-blue-s)',1.2)}
 ${bx(38,262,124,48,'Admin Panel','Box-Office Ticket','var(--am-blue-bg)','var(--am-blue-st)','var(--am-blue-t)','var(--am-blue-s)',1.2)}
 ${bx(198,176,146,104,'Main Ticketing','Orchestrator Service','var(--am-blue-bg)','var(--am-blue-st)','var(--am-blue-t)','var(--am-blue-s)',1.4)}
 ${bx(380,104,170,44,'HTML5 / Seat Map','Venue Seat Select','var(--am-sky-bg)','var(--am-sky-st)','var(--am-sky-t)','var(--am-sky-s)')}
 ${bx(380,158,170,44,'Event · Venue · Prod','Catalog &amp; Fee APIs')}
 ${bx(380,212,170,44,'Payment Service','Checkout Confirm','var(--am-grn-bg)','var(--am-grn-st)','var(--am-grn-t)','var(--am-grn-s)')}
 ${bx(380,266,170,44,'E-Ticket Service','Digital PDF · QR')}
 ${bx(380,320,170,44,'Physical Ticket','Counter Fulfillment')}
 ${bx(590,114,170,64,'Shared Oracle DB','1 DB for All Services','var(--am-grn-bg)','var(--am-grn-st)','var(--am-grn-t)','var(--am-grn-s)',1.3)}
 ${bx(590,192,170,48,'Redis Cache','90% Faster · 1ms','var(--am-red-bg)','var(--am-red-st)','var(--am-red-t)','var(--am-red-s)')}
 ${bx(590,290,170,42,'Splunk · Graylog','Telemetry &amp; Traces','var(--am-amb-bg)','var(--am-amb-st)','var(--am-amb-t)','var(--am-amb-s)')}
 ${bx(590,338,170,40,'RabbitMQ · Jasper','Async · PDF Reports')}
 <rect x="28" y="408" width="744" height="46" rx="7" fill="var(--am-card)" stroke="var(--am-div)"/>
 <text x="42" y="434.5" font-family="Space Mono,monospace" font-size="9.2" font-weight="700" fill="var(--am-blue-s)">STACK</text>
 ${pills.map(([x,w,t])=>`<rect x="${x}" y="420" width="${w}" height="22" rx="11" fill="var(--am-pill)" stroke="var(--am-pill-st)"/><text x="${x+w/2}" y="434.5" text-anchor="middle" font-family="Space Mono,monospace" font-size="9" fill="var(--am-pill-t)">${t}</text>`).join('')}
 </svg>`;
}
/* mock() moved cleanly above */

const VP=P.filter(p=>!p.hide);
const cats=["All",...new Set(VP.map(p=>p.c))];
const filt=document.getElementById('filter'),grid=document.getElementById('grid');
filt.innerHTML='<span class="flt-lbl">Filter</span>'+cats.map((c,i)=>`<button type="button" aria-pressed="${!i}" data-c="${c}">${c}</button>`).join('');
const cardArr='<svg class="carr" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/></svg>';
const coShort=s=>s.split(' – ')[0].replace(/(?: Co\.,? Ltd\.?| Technology)$/,'');
const projShort=n=>n.split(' — ')[0].split(' (')[0];
const cardMeta=p=>{
 if(p.ptKey)return `<p class="cmeta">${coShort(p.company)}<i aria-hidden="true">·</i>${p.client} &amp; ${p.partner}</p>`;
 if(p.coKey&&p.clKey)return `<p class="cmeta">${coShort(p.company)}<i aria-hidden="true">·</i>${p.client}</p>`;
 if(p.vnKey)return `<p class="cmeta">${p.client}<i aria-hidden="true">·</i>Venue: ${p.venue}</p>`;
 if(p.clKey)return `<p class="cmeta">${p.client}${p.sub?`<i aria-hidden="true">·</i>${p.sub}`:''}</p>`;
 return '';
};
grid.innerHTML=VP.map(p=>`<a class="card" data-id="${p.id}" data-c="${p.c}" href="#work-${p.id}"><div class="th">${mock(p)}</div><div class="body"><h4><span class="ctitle">${p.t}</span>${cardArr}</h4>${cardMeta(p)}<p class="cdesc">${p.sum}</p><ul>${p.tags.slice(0,3).map(t=>`<li>${t}</li>`).join('')}<li class="cat">${p.c}</li></ul></div></a>`).join('');
initPortCovers();

function pairGrid(){const vis=[...grid.querySelectorAll('.card:not(.hide)')];grid.querySelectorAll('.card').forEach(c=>c.classList.remove('has-r'));for(let i=0;i+1<vis.length;i+=2)vis[i].classList.add('has-r')}
pairGrid();
filt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));grid.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide',b.dataset.c!="All"&&c.dataset.c!=b.dataset.c));pairGrid()});

/* ---------- interactive architecture showcases (all 4 work detail pages) ---------- */
const scZone=(x,y,w,h,t)=>`<g class="jp-zone"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text x="${x+12}" y="${y+18}">${t}</text></g>`;
const scNode=(id,x,y,w,h,t,s,hl)=>`<g class="jp-node${hl?' core':''}" data-node="${id}" tabindex="0" role="button" aria-label="${t} ${s}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><text class="nt" x="${x+w/2}" y="${y+h/2-(s?4:-4)}" text-anchor="middle">${t}</text>${s?`<text class="ns" x="${x+w/2}" y="${y+h/2+12}" text-anchor="middle">${s}</text>`:''}</g>`;
const scEdge=(id,d,a,b)=>`<path class="jp-e" id="${id}" data-edge="${id}" data-a="${a}" data-b="${b}" d="${d}"/>`;
const SHOWCASES={
 port:{
  color:'#24bdb6',tx:'#5eead4',hi:'#ccfbf1',init:'checkin',
  flows:{
   checkin:{label:'Check-In & Gate-In',path:'Web Portal (Check-In) + Mobile App (Gate-In) → API Gateway → BFF (Keycloak JWT) → Gate-In & Cargo API (Sync REST Pre-Check) → Oracle DB + Kafka',
    note:'Check-In starts on the Web Portal before Mobile App gate-in: BFF calls a synchronous REST status pre-check so invalid declarations fail fast without DB writes or audit drift before publishing the async Kafka submit event.',
    nodes:['web','mobile','apigw','bff','gatein','oracle','kafka'],
    edges:['e-web-gw','e-mob-gw','e-gw-bff','e-bff-gate','e-gate-ora','e-gate-kafka']},
   booking:{label:'Boat → Berth & Crane',path:'Boat Booking Portal → API Gateway → BFF (Spring Security) → Booking & DSL + Vessel & Berth (ECS Fargate) → Oracle / PostgreSQL + Redis → Kafka',
    note:'Inside the Boat Booking Portal, bookings are assigned to berths and mapped cranes (set-based berth–crane lookups and batched vessel SQL) with Redis caching and Kafka lifecycle sync.',
    nodes:['portal','apigw','bff','booking','berth','oracle','pg','redis','kafka'],
    edges:['e-por-gw','e-gw-bff','e-bff-book','e-bff-berth','e-book-ora','e-berth-ora','e-ora-pg','e-berth-redis','e-book-kafka']},
   serverless:{label:'AWS Serverless (SNS · SQS · Lambda)',path:'Booking & DSL (ECS Fargate) → Apache Kafka + AWS SNS → SQS → AWS Lambda Workers',
    note:'Asynchronous event-driven workflows on AWS: Booking services fan out notifications and dockage updates via Kafka and SNS/SQS to AWS Lambda workers so partner integrations scale independently.',
    nodes:['booking','kafka','sns','lambda'],
    edges:['e-book-kafka','e-book-sns','e-sns-lam']},
   cache:{label:'Berth Availability Read',path:'Boat Booking Portal (GraphQL) → API Gateway → BFF (Spring Security) → Vessel & Berth (ECS Fargate) → Redis Cache (Oracle fallback)',
    note:'High-frequency berth schedule queries resolve through Redis caching first with clean fallback to tuned Oracle berth and crane schemas.',
    nodes:['portal','apigw','bff','berth','redis','oracle'],
    edges:['e-por-gw','e-gw-bff','e-bff-berth','e-berth-redis','e-berth-ora']}
  },
  nodes:{
   web:['Web Portal · Check-In','Web portal where vessel and cargo check-in starts before gate-in submission.'],
   mobile:['Mobile App · Gate-In','Mobile application handling gate-in submissions with strict declaration validation.'],
   portal:['Boat Booking Portal · Berth & Crane','Unified portal for booking boats and assigning each booking to a berth and mapped crane.'],
   apigw:['AWS API Gateway','Managed AWS edge entrypoint routing REST and GraphQL traffic from all 3 client systems into the BFF layer.'],
   bff:['BFF Service · Spring Security & Keycloak','Backend-for-Frontend pattern enforcing Spring Security + Keycloak JWT auth and coordinating sync pre-checks before async events.'],
   gatein:['Gate-In & Cargo API · ECS Fargate','Validates cargo declaration statuses synchronously via REST before publishing async Kafka submission events.'],
   booking:['Booking & DSL · AWS ECS Fargate','Domain Service Layer encapsulating boat booking rules, set-based berth–crane mapping, and transactional persistence.'],
   berth:['Vessel & Berth · AWS ECS Fargate','Manages real-time berth availability, batched vessel MMSI/IMO lookups, dockage syncs, and Redis-backed reads.'],
   kafka:['Apache Kafka · Event Streaming','Distributed event backbone streaming check-in, gate-in, lighter berthing-time, and vessel loading transitions.'],
   sns:['AWS SNS · SQS','Managed pub/sub fan-out (SNS) and durable queues (SQS) powering reliable asynchronous workflows.'],
   lambda:['AWS Lambda · Serverless Integrations','Serverless workers triggered by SNS/SQS for decoupled async event processing with zero server overhead.'],
   oracle:['Oracle DB · Berth, Crane & Cargo SQL','Tuned relational schemas for berth schedules, crane mappings, vessel enrichment, and cargo declarations.'],
   pg:['PostgreSQL · Domain Persistence','Relational database supporting domain service storage alongside Oracle.'],
   redis:['Redis Cache · Availability Optimization','In-memory caching layer accelerating berth availability lookups and reducing load on Oracle.']
  },
  svg:()=>{
   const edges=[
    ['e-web-gw','M164 82 C189 82 189 104 214 104','web','apigw'],['e-mob-gw','M164 170 C189 170 189 104 214 104','mobile','apigw'],
    ['e-por-gw','M164 260 C189 260 189 104 214 104','portal','apigw'],['e-gw-bff','M276 132 V184','apigw','bff'],
    ['e-bff-gate','M338 220 C364 220 364 81 390 81','bff','gatein'],['e-bff-book','M338 220 C364 220 364 169 390 169','bff','booking'],
    ['e-bff-berth','M338 220 C364 220 364 257 390 257','bff','berth'],['e-gate-kafka','M548 81 C578 81 578 65 608 65','gatein','kafka'],
    ['e-gate-ora','M548 81 C578 81 578 226 608 226','gatein','oracle'],['e-book-kafka','M548 169 C578 169 578 72 608 72','booking','kafka'],
    ['e-book-sns','M548 169 C578 169 578 125 608 125','booking','sns'],['e-sns-lam','M744 125 H760','sns','lambda'],
    ['e-book-ora','M548 169 C578 169 578 232 608 232','booking','oracle'],['e-berth-ora','M548 257 C578 257 578 238 608 238','berth','oracle'],
    ['e-berth-redis','M548 257 C578 257 578 292 608 292','berth','redis'],['e-ora-pg','M746 232 H758','oracle','pg']
   ];
   return `<svg class="jp-svg" viewBox="0 0 920 340" role="img" aria-label="Interactive Jurong Port backend architecture">
    <defs><marker id="sc-arr-port" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#24bdb6"/></marker></defs>
    ${scZone(10,10,166,320,'3 CLIENT SYSTEMS')}${scZone(202,10,148,320,'EDGE &amp; BFF')}${scZone(376,10,186,320,'AWS ECS FARGATE')}
    ${scZone(594,10,316,152,'ASYNC EVENTS &amp; SERVERLESS')}${scZone(594,178,316,152,'DATABASE &amp; CACHING')}
    ${edges.map(([id,d,a,b])=>scEdge(id,d,a,b)).join('')}
    <g class="jp-pkts">${edges.map(([id],k)=>`<circle class="jp-pkt" data-edge="${id}" r="2.6"><animateMotion dur="${1.9+(k%4)*.28}s" begin="-${k*.35}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join('')}</g>
    ${scNode('web',22,54,142,56,'Web Portal','Check-In')}${scNode('mobile',22,142,142,56,'Mobile App','Gate-In')}
    ${scNode('portal',22,230,142,60,'Boat Booking','Berth &amp; Crane Portal',1)}${scNode('apigw',214,76,124,56,'API Gateway','REST · GraphQL')}
    ${scNode('bff',214,184,124,72,'BFF Service','Security · Keycloak',1)}${scNode('gatein',390,52,158,58,'Gate-In &amp; Cargo','Sync Pre-Check API',1)}
    ${scNode('booking',390,140,158,58,'Booking &amp; DSL','Boat → Berth–Crane',1)}${scNode('berth',390,228,158,58,'Vessel &amp; Berth','Batched SQL · Sync',1)}
    ${scNode('kafka',608,42,288,46,'Apache Kafka','Event Streaming · Visit Topics')}${scNode('sns',608,102,136,46,'AWS SNS · SQS','Async Fan-Out')}
    ${scNode('lambda',760,102,136,46,'AWS Lambda','Partner Workers')}${scNode('oracle',608,208,138,48,'Oracle DB','Berth · Crane · Cargo')}
    ${scNode('pg',758,208,138,48,'PostgreSQL','Service Store')}${scNode('redis',608,268,288,48,'Redis Cache','Berth Availability Cache')}
   </svg>`;
  }
 },
 cart:{
  color:'#14b8a6',tx:'#5eead4',hi:'#ccfbf1',init:'pro1',
  flows:{
   pro1:{label:'PRO 1 · Mobile & Storefront',path:'PRO 1 Mobile App + Web Storefront → Spring Boot REST APIs → PRO 1 Catalog & Cart (Hibernate) → MySQL DB',
    note:'Division- and township-aware REST APIs serve Android, iOS, and web shoppers for catalog browsing, product comparison, promotions, cart, and checkout.',
    nodes:['pro1app','pro1web','rest','catalog','mysql'],
    edges:['e-p1a-api','e-p1w-api','e-api-cat','e-cat-sql']},
   vip:{label:'PRO 1 · VIP Core Membership Sync',path:'PRO 1 Mobile App + Web → Spring Boot REST APIs → VIP Membership Sync → PRO 1 Core Enterprise System + MySQL DB',
    note:'Synchronizes VIP member IDs, points collection, coupon voucher redemptions, and purchase history directly with PRO 1 Global\'s core enterprise platform.',
    nodes:['pro1app','pro1web','rest','vip','core','mysql'],
    edges:['e-p1a-api','e-p1w-api','e-api-vip','e-vip-core','e-vip-sql']},
   linn:{label:'Linn IT Mart · Electronics Store',path:'Linn IT Mart Web (jQuery) → Spring Boot Backend Services → Linn Orders & Catalog (Hibernate) → MySQL DB',
    note:'Powers multi-category IT and electronics browsing (laptops, mobile phones, printers, CCTV, solar), shopping cart workflows, and online order fulfillment.',
    nodes:['linnweb','rest','orders','mysql'],
    edges:['e-lnw-api','e-api-ord','e-ord-sql']},
   reports:{label:'JasperReports · Sales & VIP Analytics',path:'PRO 1 & Linn Services → MySQL DB → JasperReports (.jrxml) → Operational PDF / Excel Reports',
    note:'Generates recurring sales, SKU movement, and VIP membership activity reports directly from MySQL for retail operations and management.',
    nodes:['catalog','vip','orders','mysql','jasper'],
    edges:['e-cat-sql','e-vip-sql','e-ord-sql','e-sql-jas']}
  },
  nodes:{
   pro1app:['PRO 1 Mobile App · Android & iOS','Customer mobile shopping app consuming division/township catalog, promotions, cart, and VIP loyalty REST APIs.'],
   pro1web:['PRO 1 Web Portal · Storefront','Web storefront for PRO 1 Global Home Center sharing the same REST backend and VIP membership integration.'],
   linnweb:['Linn IT Mart Web · Electronics Store','jQuery storefront for shop.linn.com.mm covering laptops, mobile phones, printers, CCTV, and solar products.'],
   rest:['Spring Boot REST APIs','Unified Java and Spring Boot controller layer serving mobile apps and web storefronts across both retail platforms.'],
   catalog:['PRO 1 Catalog & Cart · Hibernate','Handles division/township product catalogs, product comparisons, promotions, cart state, and checkout flows.'],
   vip:['VIP Membership Sync Service','Integrates online and mobile VIP member accounts with PRO 1 Global\'s core enterprise system for points and coupons.'],
   orders:['Linn Orders & Catalog · Hibernate','Manages multi-category electronics catalog listings, shopping cart updates, and online order processing for Linn IT Mart.'],
   core:['PRO 1 Core Enterprise System','External core retail platform synced for real-time VIP member IDs, points collection, coupon vouchers, and purchase history.'],
   mysql:['MySQL Database · Shared Persistence','Relational datastore storing product catalogs, orders, promotions, and synced VIP activity records.'],
   jasper:['JasperReports · PDF & Excel','Operational reporting engine generating recurring sales, SKU, and VIP membership activity reports from MySQL.']
  },
  svg:()=>{
   const edges=[
    ['e-p1a-api','M174 81 C199 81 199 156 224 156','pro1app','rest'],['e-p1w-api','M174 170 H224','pro1web','rest'],
    ['e-lnw-api','M174 259 C199 259 199 184 224 184','linnweb','rest'],['e-api-cat','M366 156 C391 156 391 81 416 81','rest','catalog'],
    ['e-api-vip','M366 170 H416','rest','vip'],['e-api-ord','M366 184 C391 184 391 259 416 259','rest','orders'],
    ['e-cat-sql','M606 81 C631 81 631 158 656 158','catalog','mysql'],['e-vip-core','M606 162 C631 162 631 81 656 81','vip','core'],
    ['e-vip-sql','M606 174 H656','vip','mysql'],['e-ord-sql','M606 259 C631 259 631 182 656 182','orders','mysql'],
    ['e-sql-jas','M777 199 V230','mysql','jasper']
   ];
   return `<svg class="jp-svg" viewBox="0 0 920 340" role="img" aria-label="Interactive Advent-Soft e-commerce architecture">
    <defs><marker id="sc-arr-cart" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#14b8a6"/></marker></defs>
    ${scZone(10,10,176,320,'CLIENT STOREFRONTS')}${scZone(212,10,166,320,'API LAYER')}${scZone(404,10,214,320,'DOMAIN SERVICES')}
    ${scZone(644,10,266,320,'ENTERPRISE &amp; DATA')}
    ${edges.map(([id,d,a,b])=>scEdge(id,d,a,b)).join('')}
    <g class="jp-pkts">${edges.map(([id],k)=>`<circle class="jp-pkt" data-edge="${id}" r="2.6"><animateMotion dur="${1.9+(k%4)*.28}s" begin="-${k*.35}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join('')}</g>
    ${scNode('pro1app',22,52,152,58,'PRO 1 Mobile App','Android · iOS')}${scNode('pro1web',22,141,152,58,'PRO 1 Web Portal','Division · Township')}
    ${scNode('linnweb',22,230,152,58,'Linn IT Mart Web','jQuery Storefront')}${scNode('rest',224,128,142,84,'Spring Boot APIs','REST · Controllers',1)}
    ${scNode('catalog',416,52,190,58,'PRO 1 Catalog &amp; Cart','Hibernate · Promos',1)}${scNode('vip',416,141,190,58,'VIP Membership Sync','Points · Vouchers',1)}
    ${scNode('orders',416,230,190,58,'Linn Orders &amp; Catalog','IT &amp; Electronics',1)}${scNode('core',656,52,242,58,'PRO 1 Core System','Enterprise Loyalty',1)}
    ${scNode('mysql',656,141,242,58,'MySQL Database','Orders · SKUs · VIP',1)}${scNode('jasper',656,230,242,58,'JasperReports','Sales &amp; VIP PDF / Excel')}
   </svg>`;
  }
 },
 ticket:{
  color:'#60a5fa',tx:'#93c5fd',hi:'#dbeafe',init:'buy',
  flows:{
   buy:{label:'Web / Admin → Main Service',path:'Web Portal + SISTIC Admin Panel → Main Ticketing Service → Event / Venue / Product Service → Shared Oracle DB',
    note:'Both online Web buyers and SISTIC Admin Panel box-office staff initiate purchases by event and venue through the Main Ticketing Service, calling Event/Venue/Product rules on the same shared Oracle DB.',
    nodes:['web','admin','mainms','eventms','oracle'],
    edges:['e-web-main','e-adm-main','e-main-ev','e-ev-ora']},
   seat:{label:'HTML5 Seat Map & Redis',path:'Web / Admin → Main Ticketing Service → Seat Map / HTML5 Service → Redis Cache + Shared Oracle DB (Native SQL)',
    note:'Main Service calls Seat Map / HTML5 services so buyers select venue seats on interactive HTML5 maps backed by Redis seat caching and tuned Oracle Native SQL (90% faster peak query response at 1,000+ users).',
    nodes:['web','admin','mainms','seatmap','redis','oracle'],
    edges:['e-web-main','e-adm-main','e-main-seat','e-seat-red','e-seat-ora']},
   pay:{label:'Payment → E-Ticket / Physical',path:'Main Ticketing Service → Payment Service → [E-Ticket Service | Physical Ticket Service] → Shared Oracle DB + RabbitMQ',
    note:'After Payment completes, Main Ticketing Service triggers E-Ticket Service (digital PDF/QR) or Physical Ticket Service (counter fulfillment), persisting orders to the same shared Oracle DB and syncing partners via RabbitMQ.',
    nodes:['mainms','payment','eticket','physical','oracle','rabbit'],
    edges:['e-main-pay','e-pay-ora','e-main-etk','e-main-phy','e-etk-ora','e-phy-ora','e-etk-rab']},
   obs:{label:'Shared DB · Splunk · Graylog',path:'Main Service + Downstream Services → Shared Oracle DB + Splunk + GCP Graylog + JasperReports',
    note:'All ticketing services read and write to one shared Oracle DB while streaming operational traces to Splunk and GCP Graylog, with sales and fee reports built in JasperReports.',
    nodes:['mainms','eventms','payment','oracle','splunk','rabbit'],
    edges:['e-ev-ora','e-pay-ora','e-ev-spl','e-pay-spl','e-etk-rab']}
  },
  nodes:{
   web:['Web Portal · Online Buyers','Public web portal where customers browse events by venue, select seats via HTML5, pay, and choose e-ticket or physical delivery.'],
   admin:['SISTIC Admin Panel · Box Office','Internal SISTIC admin & box-office console selling tickets across venues using the exact same Main Ticketing Service.'],
   mainms:['Main Ticketing Service · Core Orchestrator','Primary Spring ticketing service invoked by Web and Admin Panel, coordinating Seat Map, Event/Venue/Product, Payment, and fulfillment services.'],
   seatmap:['HTML5 / Seat Map Service','Renders interactive venue seat maps in HTML5 and handles real-time seat locks against Redis and the shared Oracle DB.'],
   eventms:['Event · Venue · Product Service','Manages event schedules, venue layouts, ticket products, fee rules, and stock stored in the shared Oracle DB.'],
   payment:['Payment Service','Processes checkout authorization for ticket orders before handing off to e-ticket or physical issuance.'],
   eticket:['E-Ticket Service','Issues digital e-tickets (PDF/QR) upon confirmed payment and stores delivery state in the shared Oracle DB.'],
   physical:['Physical Ticket Service','Handles physical counter ticket printing and fulfillment tied to the shared Oracle DB.'],
   oracle:['Shared Oracle DB · Single Shared Schema','Common Oracle database shared across Main, Seat Map, Event/Venue/Product, Payment, E-Ticket, and Physical services (tuned Native SQL for 90% faster peak reads).'],
   redis:['Redis Cache · Fast Seat Availability','In-memory cache cutting DB pressure during peak launches across 1,000+ concurrent buyers.'],
   splunk:['Splunk · GCP Graylog Observability','Centralized log monitoring and incident tracing via Splunk and GCP Graylog across high-traffic Marina Bay Sands & SISTIC events.'],
   rabbit:['RabbitMQ · JasperReports','Async partner/third-party integrations via RabbitMQ plus scheduled/executive reporting in JasperReports.']
  },
  svg:()=>{
   const edges=[
    ['e-web-main','M148 111 C172 111 172 158 196 158','web','mainms'],['e-adm-main','M148 219 C172 219 172 180 196 180','admin','mainms'],
    ['e-main-seat','M336 152 C360 152 360 65 384 65','mainms','seatmap'],['e-main-ev','M336 160 C360 160 360 121 384 121','mainms','eventms'],
    ['e-main-pay','M336 169 C360 169 360 177 384 177','mainms','payment'],['e-main-etk','M336 178 C360 178 360 233 384 233','mainms','eticket'],
    ['e-main-phy','M336 186 C360 186 360 289 384 289','mainms','physical'],['e-seat-ora','M590 65 H640','seatmap','oracle'],
    ['e-ev-ora','M590 121 C615 121 615 68 640 68','eventms','oracle'],['e-pay-ora','M590 177 C615 177 615 74 640 74','payment','oracle'],
    ['e-etk-ora','M590 233 C615 233 615 80 640 80','eticket','oracle'],['e-phy-ora','M590 289 C615 289 615 86 640 86','physical','oracle'],
    ['e-seat-red','M590 72 C615 72 615 131 640 131','seatmap','redis'],['e-ev-spl','M590 130 C618 130 618 234 640 234','eventms','splunk'],
    ['e-pay-spl','M590 185 C612 185 612 242 640 242','payment','splunk'],['e-etk-rab','M590 241 C615 241 615 295 640 295','eticket','rabbit']
   ];
   return `<svg class="jp-svg" viewBox="0 0 920 340" role="img" aria-label="Interactive SISTIC ticketing architecture">
    <defs><marker id="sc-arr-ticket" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#60a5fa"/></marker></defs>
    ${scZone(10,10,150,320,'CHANNELS')}${scZone(184,10,164,320,'MAIN ORCHESTRATOR')}${scZone(372,10,230,320,'TICKETING SERVICES')}
    ${scZone(626,10,284,162,'SAME SHARED DB &amp; CACHE')}${scZone(626,184,284,146,'OBSERVABILITY &amp; SYNC')}
    ${edges.map(([id,d,a,b])=>scEdge(id,d,a,b)).join('')}
    <g class="jp-pkts">${edges.map(([id],k)=>`<circle class="jp-pkt" data-edge="${id}" r="2.6"><animateMotion dur="${1.9+(k%4)*.28}s" begin="-${k*.35}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join('')}</g>
    ${scNode('web',22,76,126,70,'Web Portal','Online Ticket Buy')}${scNode('admin',22,184,126,70,'Admin Panel','Box-Office Console',1)}
    ${scNode('mainms',196,126,140,86,'Main Service','Ticketing Orchestrator',1)}
    ${scNode('seatmap',384,42,206,46,'HTML5 / Seat Map','Venue Seat Selection')}
    ${scNode('eventms',384,98,206,46,'Event · Venue · Prod','Catalog, Fees &amp; Rules')}
    ${scNode('payment',384,154,206,46,'Payment Service','Checkout Confirm',1)}
    ${scNode('eticket',384,210,206,46,'E-Ticket Service','Digital PDF · QR')}
    ${scNode('physical',384,266,206,46,'Physical Ticket','Counter Issuance')}
    ${scNode('oracle',640,42,256,52,'Shared Oracle DB','1 Shared DB · Native SQL',1)}
    ${scNode('redis',640,106,256,50,'Redis Cache','90% Faster · 1ms Reads')}
    ${scNode('splunk',640,214,256,48,'Splunk · GCP Graylog','Live Logs &amp; Traces')}
    ${scNode('rabbit',640,272,256,46,'RabbitMQ · Jasper','Async Sync · PDF Reports')}
   </svg>`;
  }
 },
 shield:{
  color:'#00aab4',tx:'#5eead4',hi:'#cffafe',init:'ggi',
  flows:{
   ggi:{label:'GGI Insurance · Core Underwriting',path:'GGI Staff → JSF Web Portal → GGI Custom Modules + Shared InsureCore (Spring MVC / Hibernate) → MSSQL Server',
    note:'Tailored underwriting, endorsement, and policy workflows across Fire, Motor, Marine Cargo, Health, and Life lines for Grand Guardian Insurance.',
    nodes:['ggistaff','jsf','ggirules','core','mssql'],
    edges:['e-ggi-jsf','e-jsf-ggi','e-jsf-core','e-ggi-sql','e-core-sql']},
   fni:{label:'FNI General · Policy & Claims',path:'FNI Staff → JSF Web Portal → FNI Custom Modules + Shared InsureCore (Spring MVC / Hibernate) → MSSQL Server',
    note:'Client-specific general insurance rules covering Motor, Fire, Marine Cargo, and Travel products built cleanly over the shared Java core.',
    nodes:['fnistaff','jsf','fnirules','core','mssql'],
    edges:['e-fni-jsf','e-jsf-fni','e-jsf-core','e-fni-sql','e-core-sql']},
   report:{label:'JasperReports · PDF & Excel',path:'GGI & FNI Finance Staff → JSF Web Portal → Shared InsureCore → MSSQL Queries → JasperReports (.jrxml → PDF / Excel)',
    note:'Generates policy schedules, multi-branch premium summaries, marine cargo schedules, and claims reconciliation exports directly from MSSQL.',
    nodes:['ggistaff','fnistaff','jsf','core','mssql','jasper'],
    edges:['e-ggi-jsf','e-fni-jsf','e-jsf-core','e-core-sql','e-core-jas','e-sql-jas']}
  },
  nodes:{
   ggistaff:['GGI Insurance Staff · Ops & Finance','Underwriting, operations, and finance teams onboarded through hands-on customer training and portal walkthroughs.'],
   fnistaff:['FNI General Staff · Ops & Finance','General-lines operations and finance teams trained on policy workflows, report filters, and multi-branch exports.'],
   jsf:['JSF Web Portal · Policy & Claims UI','Server-rendered JavaServer Faces portal used daily for policy issuance, endorsements, claims, and report exports.'],
   ggirules:['GGI Custom Modules · General & Life','Client-specific underwriting, endorsement, and policy logic tailored to Grand Guardian Insurance rules.'],
   core:['Shared InsureCore · Spring MVC & Hibernate','Core Java insurance platform shared across both insurers with modular persistence via Hibernate ORM.'],
   fnirules:['FNI Custom Modules · General Lines','Client-specific Motor, Fire, Marine Cargo, and Travel workflows customized for First National Insurance.'],
   mssql:['MSSQL Server · Policy & Claims SQL','Relational database storing policies, endorsements, premiums, and claims with tuned multi-branch reporting queries.'],
   jasper:['JasperReports · PDF & Excel Exports','.jrxml report templates producing formatted policy schedules, premium summaries, and claims reconciliation reports.']
  },
  svg:()=>{
   const edges=[
    ['e-ggi-jsf','M174 116 C199 116 199 158 224 158','ggistaff','jsf'],['e-fni-jsf','M174 224 C199 224 199 182 224 182','fnistaff','jsf'],
    ['e-jsf-ggi','M366 156 C391 156 391 81 416 81','jsf','ggirules'],['e-jsf-core','M366 170 H416','jsf','core'],
    ['e-jsf-fni','M366 184 C391 184 391 259 416 259','jsf','fnirules'],['e-ggi-sql','M606 81 C631 81 631 104 656 104','ggirules','mssql'],
    ['e-core-sql','M606 164 C631 164 631 116 656 116','core','mssql'],['e-fni-sql','M606 259 C631 259 631 128 656 128','fnirules','mssql'],
    ['e-core-jas','M606 178 C631 178 631 224 656 224','core','jasper'],['e-sql-jas','M777 150 V190','mssql','jasper']
   ];
   return `<svg class="jp-svg" viewBox="0 0 920 340" role="img" aria-label="Interactive Thuriya ACE insurance architecture">
    <defs><marker id="sc-arr-shield" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#00aab4"/></marker></defs>
    ${scZone(10,10,176,320,'INSURER TEAMS')}${scZone(212,10,166,320,'WEB PORTAL')}${scZone(404,10,214,320,'SPRING MVC &amp; HIBERNATE')}
    ${scZone(644,10,266,320,'DATABASE &amp; REPORTING')}
    ${edges.map(([id,d,a,b])=>scEdge(id,d,a,b)).join('')}
    <g class="jp-pkts">${edges.map(([id],k)=>`<circle class="jp-pkt" data-edge="${id}" r="2.6"><animateMotion dur="${1.9+(k%4)*.28}s" begin="-${k*.35}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join('')}</g>
    ${scNode('ggistaff',22,82,152,68,'GGI Insurance Staff','Underwriting · Finance')}${scNode('fnistaff',22,190,152,68,'FNI General Staff','Ops · Finance · Claims')}
    ${scNode('jsf',224,128,142,84,'JSF Web Portal','Policy · Claims · UI',1)}
    ${scNode('ggirules',416,52,190,58,'GGI Custom Modules','General &amp; Life Rules',1)}${scNode('core',416,141,190,58,'Shared InsureCore','Spring MVC · Hibernate',1)}
    ${scNode('fnirules',416,230,190,58,'FNI Custom Modules','General Lines Rules',1)}
    ${scNode('mssql',656,82,242,68,'MSSQL Server','Policies · Claims SQL',1)}${scNode('jasper',656,190,242,68,'JasperReports','.jrxml → PDF / Excel',1)}
   </svg>`;
  }
 }
};
function archShowcase(key){
 const c=SHOWCASES[key];if(!c)return '';
 return `<div class="jp-show" id="sc-${key}" style="--jp-th:${c.color};--jp-tx:${c.tx};--jp-hi:${c.hi}">
  <div class="jp-head">
   <div class="jp-tabs" role="tablist" aria-label="Architecture flows">
    ${Object.entries(c.flows).map(([k,v],idx)=>`<button type="button" role="tab" data-flow="${k}" aria-selected="${!idx}">${v.label}</button>`).join('')}
   </div>
   <span class="jp-badge" id="scHint-${key}">Click any node to inspect connections</span>
  </div>
  <div class="jp-canvas">${c.svg()}</div>
  <div class="jp-foot">
   <p class="jp-path" id="scPath-${key}"></p>
   <p class="jp-note" id="scNote-${key}"></p>
  </div>
 </div>`;
}
function initArchShowcase(key){
 const c=SHOWCASES[key],box=document.getElementById(`sc-${key}`);if(!c||!box)return;
 const tabs=[...box.querySelectorAll('.jp-tabs button')],nodes=[...box.querySelectorAll('.jp-node')],edges=[...box.querySelectorAll('.jp-e')],pkts=[...box.querySelectorAll('.jp-pkt')],pathEl=document.getElementById(`scPath-${key}`),noteEl=document.getElementById(`scNote-${key}`),hintEl=document.getElementById(`scHint-${key}`),mk=`url(#sc-arr-${key})`;
 let curFlow=c.init,picked='';
 function setFlow(k){
  const f=c.flows[k];if(!f)return;curFlow=k;picked='';
  tabs.forEach(b=>b.setAttribute('aria-selected',b.dataset.flow==k));
  nodes.forEach(n=>{const on=f.nodes.includes(n.dataset.node);n.classList.toggle('on',on);n.classList.toggle('dim',!on);n.classList.remove('pick')});
  edges.forEach(e=>{const on=f.edges.includes(e.dataset.edge);e.classList.toggle('on',on);if(on)e.setAttribute('marker-end',mk);else e.removeAttribute('marker-end')});
  pkts.forEach(p=>p.classList.toggle('on',f.edges.includes(p.dataset.edge)));
  pathEl.textContent=f.path;noteEl.textContent=f.note;
  if(hintEl)hintEl.textContent='Click any node to inspect connections';
 }
 function inspectNode(id){
  if(picked===id){setFlow(curFlow);return;}
  const info=c.nodes[id];if(!info)return;picked=id;
  const relEdges=[],relNodes=new Set([id]);
  edges.forEach(e=>{
   const hit=e.dataset.a===id||e.dataset.b===id;
   e.classList.toggle('on',hit);
   if(hit){e.setAttribute('marker-end',mk);relEdges.push(e.dataset.edge);relNodes.add(e.dataset.a);relNodes.add(e.dataset.b);}
   else e.removeAttribute('marker-end');
  });
  nodes.forEach(n=>{const k=n.dataset.node;n.classList.toggle('pick',k===id);n.classList.toggle('on',relNodes.has(k));n.classList.toggle('dim',!relNodes.has(k))});
  pkts.forEach(p=>p.classList.toggle('on',relEdges.includes(p.dataset.edge)));
  tabs.forEach(b=>b.setAttribute('aria-selected','false'));
  pathEl.textContent=info[0];noteEl.textContent=info[1];
  if(hintEl)hintEl.textContent='Click again or pick a flow tab to reset';
 }
 tabs.forEach(b=>b.addEventListener('click',()=>setFlow(b.dataset.flow)));
 nodes.forEach(n=>{
  n.addEventListener('click',()=>inspectNode(n.dataset.node));
  n.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();inspectNode(n.dataset.node)}});
 });
 setFlow(c.init);
}

/* ---------- work detail pages (#work-<id>) ---------- */
const det=document.getElementById('detail'),main=document.getElementById('main');
det.addEventListener('click',e=>{
 const jb=e.target.closest('button[data-jump]');
 if(jb){
  const tgt=document.getElementById(jb.dataset.jump);
  if(tgt){
   const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
   tgt.scrollIntoView({behavior:red?'auto':'smooth',block:'start'});
   tgt.classList.remove('flash');void tgt.offsetWidth;tgt.classList.add('flash');
  }
 }
});
function detail(p){
 const i=VP.indexOf(p),pv=VP[(i+VP.length-1)%VP.length],nx=VP[(i+1)%VP.length];
 const archCols=(cols,hl)=>`<div class="arch">${cols.map((col,k)=>`${k?'<span class="ar" aria-hidden="true">→</span>':''}<div class="col${k==hl?' hl':''}">${col.map(b=>`<div class="box">${b}</div>`).join('')}</div>`).join('')}</div>`;
 const arch=SHOWCASES[p.id]
  ?archShowcase(p.id)
  :p.archLanes
  ?`<div class="arch-lanes">${p.archLanes.map(ln=>`<div class="arch-lane"><div class="arch-lh">${ln.logo?logoImg(ln.logo,'md'):''}<b>${ln.label}</b></div>${archCols(ln.cols,ln.hl)}</div>`).join('')}</div>`
  :archCols(p.arch,p.hl);
 const row=(label,body,w)=>`<section class="pd-row${w?' pd-wide':''}"><h2 class="pd-l">${label}</h2><div class="pd-r">${body}</div></section>`;
 const rules=a=>`<ul class="pd-list">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const resps=a=>`<ul class="pd-list pd-resp">${a.map(([k,v])=>`<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul>`;
 const metaVal=(t,k)=>k?`<span class="pd-mv"><span>${t}</span>${logoImg(k,'md')}</span>`:t;
 const meta=p.ptKey
  ?`<div><dt>Company</dt><dd>${metaVal(p.company.split(' – ')[0],p.coKey)}</dd></div><div><dt>${p.clLbl||'Enterprise'}</dt><dd>${metaVal(p.client,p.clKey)}</dd></div><div><dt>${p.ptLbl||'Electronics'}</dt><dd>${metaVal(p.partner,p.ptKey)}</dd></div><div><dt>Role · Period</dt><dd>${p.roleShort||'Engineer · 2020–22'}</dd></div>`
  :p.company
  ?`<div><dt>Company</dt><dd>${metaVal(p.company.split(' – ')[0],p.coKey)}</dd></div><div><dt>Client</dt><dd>${metaVal(p.client,p.clKey)}</dd></div><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Period</dt><dd>${p.period}</dd></div>`
  :`<div><dt>Client</dt><dd>${metaVal(p.client,p.clKey)}</dd></div><div><dt>${p.venue?'Key venue':'Role'}</dt><dd>${p.venue?metaVal(p.venue,p.vnKey):p.role}</dd></div><div><dt>${p.venue?'Role':'Period'}</dt><dd>${p.venue?p.role:p.period}</dd></div><div><dt>${p.venue?'Period':'Type'}</dt><dd>${p.venue?p.period:p.c}</dd></div>`;
 const numsSec=p.numbers?row('By the numbers',`
  <dl class="pd-nums">${p.numbers.items.map(([v,l])=>`<div><dd>${v}</dd><dt>${l}</dt></div>`).join('')}</dl>
  ${p.numbers.note?`<p class="pd-num-note">${p.numbers.note}</p>`:''}
 `):'';
 const chSec=p.challenge?row('The challenge',`
  <p class="pd-lead">${p.challenge.headline}</p>
  <ul class="pd-chgrid">${p.challenge.items.map(([k,v])=>`<li><b>${k}</b><p>${v}</p></li>`).join('')}</ul>
 `):row('Challenge',`<p class="pd-lead">${p.ch}</p>`);
 const projsSec=p.projects?`<section class="pd-row pd-wide">
  <div class="pd-prhead">
   <h2 class="pd-l">Projects</h2>
   <div class="pd-jumps" role="navigation" aria-label="Jump to project">
    ${p.projects.map(pr=>`<button type="button" data-jump="${pr.id}">${projShort(pr.name)}</button>`).join('')}
   </div>
  </div>
  <div class="pd-projs">
   ${p.projects.map(pr=>`<article class="pd-proj" id="${pr.id}">
    <header class="pd-proj-h">
     <div class="pd-proj-id">
      ${pr.logo?logoImg(pr.logo,'md'):''}
      <div class="pd-proj-t">
       <h3>${pr.name}</h3>
       <p class="pd-pdom">${pr.domain}<i aria-hidden="true">·</i>${pr.platform}</p>
      </div>
     </div>
    </header>
    <div class="pd-proj-b">
     <p class="pd-pover">${pr.overview}</p>
     <div class="pd-psec">
      <p class="pd-psub">What I built</p>
      ${resps(pr.built)}
     </div>
     <div class="pd-pfoot">
      <p class="pd-pout"><b>Outcome</b><span>${pr.outcome}</span></p>
      <ul class="pd-ptools">${pr.stack.map(t=>`<li>${t}</li>`).join('')}</ul>
     </div>
    </div>
   </article>`).join('')}
  </div>
 </section>`:'';
 const card=(q,dir)=>`<a class="pd-card" href="#work-${q.id}"><div class="pd-th">${mock(q)}</div><div class="pd-cb"><h3><span class="ctitle">${q.t}</span>${cardArr}</h3>${cardMeta(q)}</div><span class="sr-only">${dir} project</span></a>`;
 return `<div class="pd">
 <div class="pd-top"><a class="back" href="#work">← All work</a><span class="pd-l">${p.c}</span></div>
 <header class="pd-hero"><h1>${p.t}</h1><p>${p.lead||p.sum}</p>
  ${p.link?`<p><a class="btn" href="${p.link}" target="_blank" rel="noopener">View on GitHub ↗</a></p>`:''}</header>
 <dl class="pd-meta">${meta}</dl>
 ${SHOWCASES[p.id]?'':`<div class="pd-img${(p.id=='cart'||p.id=='shield')?' pd-dark':''}">${p.id=='cart'?cartPageMock():p.id=='shield'?shieldPageMock():mock(p).replace('preserveAspectRatio="xMidYMid slice"','preserveAspectRatio="xMidYMid meet"')}<p class="note">${p.id=='cart'?'PRO 1 Global &amp; Linn IT Mart dual mobile e-commerce apps synced with backend REST APIs, PRO 1 core membership &amp; JasperReports.':p.id=='shield'?'GGI Insurance &amp; FNI General insurance systems — custom rules, JasperReports PDF reporting &amp; customer training.':'Sample mockup image.'}</p></div>`}
 ${numsSec}
 ${chSec}
 ${projsSec}
 ${p.roleItems?row('My role',rules(p.roleItems)):''}
 ${row(SHOWCASES[p.id]?'System architecture':'Architecture',arch,1)}
 ${row('Tools',`<ul class="pd-tools">${p.tags.map(t=>`<li>${t}</li>`).join('')}</ul>`)}
 <div class="pd-pn" role="navigation" aria-label="More projects"><div class="pd-pnh"><a href="#work-${pv.id}">← Previous project</a><a href="#work-${nx.id}">Next project →</a></div>
  <div class="pd-cards">${card(pv,'Previous')}${card(nx,'Next')}</div></div>
 </div>`;
}
function route(){
 const h=location.hash.slice(1),p=VP.find(x=>"work-"+x.id==h);
 if(p){det.innerHTML=detail(p);initPortCovers();if(SHOWCASES[p.id])initArchShowcase(p.id);det.hidden=false;main.hidden=true;scrollTo(0,0);document.title=p.t+" · Ban Bann"}
 else{const was=main.hidden;det.hidden=true;main.hidden=false;document.title="Ban Bann · Backend Engineer";if(was){initPortCovers();requestAnimationFrame(()=>tlUpdate())}if(was&&h){const el=document.getElementById(h);if(el)el.scrollIntoView()}}
}
addEventListener('hashchange',route);route();

const E=[
 {r:"Senior Backend Developer @ Codigo",y:"Sep 2025 – Present",m:"Codigo – The Mobile App Company · Client: Jurong Port Pte Ltd (Singapore) · Remote from Bangkok",b:["Migrating legacy on-premises port workloads to AWS Cloud (ECS Fargate, API Gateway, SNS/SQS, Lambda) while building services across Web Portal (Check-In), Mobile App (Gate-In), and Boat Booking Portal (Berth & Crane)","Built Core Java & Spring Boot GraphQL/REST BFF and DSL microservices secured with Spring Security & Keycloak JWT, adding synchronous REST pre-validation before async Kafka submission to prevent partial writes and audit drift","Implemented set-based berth–crane mappings, replaced per-vessel external calls with batched Oracle SQL, and layered Redis caching over Oracle and PostgreSQL schemas","Delivered Jira sprint stories with Singapore cross-functional teams using JUnit/Mockito, Postman, Toad UAT-to-DEV verification, GitLab MRs, and a documented Docker local stack (Keycloak, Redis, LocalStack)"],t:["Core Java","Spring Boot","Spring Data JPA","Kafka","REST APIs","GraphQL","AWS ECS Fargate","AWS Lambda","API Gateway","SNS / SQS","Spring Security","Keycloak","BFF / DSL","Oracle","PostgreSQL","Redis","Docker","LocalStack","JUnit / Mockito","Postman","Toad","Jira","GitLab"]},
 {r:"Product Engineer @ SISTIC.com",y:"Feb 2022 – Aug 2025",m:"SISTIC.com Pte Ltd · Key venue: Marina Bay Sands (Singapore) · Remote",b:["Engineered the Main Ticketing Service for Web Portal and SISTIC Admin Panel sales by event and venue, orchestrating HTML5 Seat Map, Event/Venue/Product, Payment, and E-Ticket (PDF/QR) or Physical Ticket fulfillment","Unified ticketing services on one shared Oracle DB, achieving 90% faster peak ticketing & seat-map query response while sustaining 1,000+ concurrent users via tuned Native SQL and Redis caching","Built resilient third-party REST partner APIs and RabbitMQ async queues routing updates to dedicated Fee and Event microservices without slowing live checkout","Monitored high-traffic Marina Bay Sands launches in Splunk and GCP Graylog, maintained JasperReports sales reports, and shipped containerized releases via Docker and Jenkins CI/CD"],t:["Java","Spring MVC","Spring Boot","Hibernate","HTML5 Seat Map","REST APIs","RabbitMQ","Redis","Oracle","Splunk","GCP Graylog","JasperReports","Docker","Jenkins"]},
 {r:"Software Engineer @ Advent-Soft",y:"Feb 2020 – Jan 2022",m:"Advent-Soft Co., Ltd · Clients: PRO 1 Global Home Center & Linn IT Mart (Myanmar)",b:["Built Android, iOS, and web REST APIs for PRO 1 Global Home Center covering division/township catalogs, product comparisons, promotions, cart, and checkout, alongside operational sales, SKU, and VIP JasperReports over MySQL","Integrated PRO 1's online and mobile Membership System with its core enterprise platform to synchronize VIP member IDs, points collection, coupon vouchers, and purchase history","Developed multi-category IT & electronics catalog, cart, and order workflows for Linn IT Mart (linncomputer.com) with jQuery storefront support, live defect resolution, code reviews, and junior developer mentoring"],t:["Java","Spring Boot","Hibernate","REST APIs","MySQL","JasperReports","jQuery"]},
 {r:"Junior Software Engineer @ Thuriya ACE",y:"Jan 2018 – Jan 2020",m:"Thuriya ACE Technology · Clients: GGI Insurance & FNI General (Myanmar)",b:["Built and tuned JasperReports (.jrxml → PDF/Excel) policy schedules, premium summaries, and multi-branch claims reconciliation backed by MSSQL for GGI Insurance and FNI General","Customised shared Java, JSF, Spring MVC, and Hibernate insurance modules to separate client underwriting, endorsement, and policy rules across Fire, Motor, Marine Cargo, Health, Life, and Travel lines","Conducted hands-on customer training and portal onboarding for underwriting, operations, and finance teams while providing live production support and SQL/JSF incident resolution"],t:["Java","JSF","Spring MVC","Hibernate","MSSQL","JasperReports","Client Training"]}
];
const ex=document.getElementById('exp');ex.className='tl';
const LG={"Codigo":"codigo","SISTIC.com":"sistic","Advent-Soft":"advent","Thuriya ACE":"thuriya"};
ex.innerHTML=E.map((e,i)=>{const [role,co]=e.r.split(" @ ");const [y1,y2]=e.y.split(" – ");return `<article class="tl-i${i?'':' now'}"><div class="tl-d"><b>${y2}</b><span>${y1}</span></div><div class="tl-r" aria-hidden="true"><i></i></div><div class="tl-c"><div class="tl-h">${LG[co]?logoImg(LG[co],'lg-lg'):''}<h3>${role} <span>@ ${co}</span></h3></div><p class="tl-m">${e.m}</p><ul>${e.b.map(x=>`<li>${x}</li>`).join('')}</ul><div class="chips">${e.t.map(x=>`<span>${x}</span>`).join('')}</div></div></article>`}).join('');
ex.insertAdjacentHTML('beforeend','<div class="tl-fill" aria-hidden="true"></div>');
const tlFill=ex.querySelector('.tl-fill'),tlItems=[...ex.querySelectorAll('.tl-i')];
function tlUpdate(){if(!main||main.hidden)return;const r=ex.getBoundingClientRect(),dots=tlItems.map(i=>i.querySelector('.tl-r i').getBoundingClientRect()),lastRail=tlItems[tlItems.length-1].querySelector('.tl-r').getBoundingClientRect();
 const x=dots[0].left+dots[0].width/2-r.left,top=dots[0].top+dots[0].height/2-r.top,end=lastRail.bottom-r.top;
 const y=Math.min(Math.max(innerHeight*.55-r.top,top),end);
 tlFill.style.cssText=`left:${x-1}px;top:${top}px;height:${y-top}px`;
 tlItems.forEach((it,i)=>it.classList.toggle('on',dots[i].top+dots[i].height/2-r.top<=y+1))}
addEventListener('scroll',tlUpdate,{passive:true});addEventListener('resize',tlUpdate);tlUpdate();

const S=[
 ["Backend","8+ years","Core Java, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, JSF, REST, GraphQL, Spring Security, JWT, JUnit, Mockito"],
 ["Cloud","AWS certified","ECS Fargate, Lambda, API Gateway, SNS, SQS, GCP"],
 ["Data & messaging","4+ years","Oracle, PostgreSQL, MySQL, MSSQL, Redis, Redisson, Kafka, RabbitMQ"],
 ["DevOps & tools","4+ years","Jira, Docker, Jenkins CI/CD, Git, GitLab, Keycloak, LocalStack, Postman, Toad, Graylog, Splunk, JasperReports, Quartz"]
];
const SI=[["#60a5fa","<path d=\"M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12\"/>"],["#fb923c","<path d=\"M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z\"/>"],["#4ade80","<ellipse cx=\"12\" cy=\"6\" rx=\"7\" ry=\"2.5\"/><path d=\"M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5\"/>"],["#f472b6","<path d=\"M4 17l5-5-5-5M12 19h8\"/>"]];
document.getElementById('stack').innerHTML='<div class="st-head"><h3>Tech stack</h3><span>What I ship with, day to day</span></div>'+S.map((s,i)=>`<div class="st-c" style="--c:${SI[i][0]}"><div class="st-t"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SI[i][1]}</svg>${s[1]=="AWS certified"?'<a class="st-b" href="https://www.credly.com/badges/b981a1e2-3853-4f90-9cab-2c3f3ca2c62f" target="_blank" rel="noopener">AWS certified ↗</a>':`<span class="st-b">${s[1]}</span>`}</div><h4>${s[0]}</h4><ul>${s[2].split(", ").map(t=>`<li>${t}</li>`).join('')}</ul></div>`).join('');

const words=["Spring Boot microservices","Kafka & event-driven systems","AWS ECS · Lambda · SNS/SQS","Based in Bangkok"];
const ty=document.getElementById('typed');let wi=0,ci=0,del=false;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function tick(){if(!ty)return;const w=words[wi];if(still){ty.textContent=w;wi=(wi+1)%words.length;return setTimeout(tick,2500)}
 ty.textContent=w.slice(0,ci);if(!del&&ci<w.length)ci++;else if(!del){del=true;return setTimeout(tick,1600)}else if(ci>0)ci--;else{del=false;wi=(wi+1)%words.length}
 setTimeout(tick,del?35:70)}
if(ty)tick();
/* ---------- hero: hub graph + sequence diagram, smooth Codigo <-> SISTIC transitions ---------- */
{const fig=document.querySelector('.pipe'),hub=document.getElementById('hubFig'),seq=document.getElementById('seqFig'),lg=document.getElementById('plog'),tabs=[...document.querySelectorAll('.pipe-tabs button')],pill=document.querySelector('.pipe-pill'),tag=document.getElementById('pipeTag'),prog=document.getElementById('pipeProg'),hubSub=document.getElementById('hubSub'),seqSub=document.getElementById('seqSub');
 if(fig&&hub&&seq&&lg&&!fig.closest('[hidden]')){
  const NS='http://www.w3.org/2000/svg';
  /* nodes: [id, wideLabel, midLabel, narrowLabel] */
  const CO={
   codigo:{name:'Codigo',tag:'Berth booking',color:'#6ea8fe',
    hubSub:'ECS Fargate · Kafka · SNS/SQS',seqSub:'REST & GraphQL → SNS / SQS',total:31,
    hub:['Spring Boot','ECS Fargate · DSL','ECS Fargate'],
    L:[['web','REST · GraphQL APIs','REST · GraphQL','REST · GQL'],['apigw','API GW · Keycloak','API GW · Auth','API GW'],['bff','BFF · Spring Security','BFF · Security','BFF · Auth']],
    R:[['kafka','Kafka','Kafka','Kafka'],['sns','AWS SNS · SQS','AWS SNS · SQS','SNS · SQS'],['lambda','AWS Lambda','AWS Lambda','Lambda'],['db','Oracle · PostgreSQL','Oracle · PG','Oracle · PG'],['redis','Redis','Redis','Redis']],
    lanes:[['API Gateway','API GW'],['BFF · Auth','BFF'],['Spring Boot','Booking'],['Kafka','Kafka'],['SNS · SQS','SNS/SQS']],
    steps:[
     {f:0,t:1,l:'REST · GraphQL',log:'api-gw: REST pre-check + POST /graphql → bookBerth("B3")',e:['web','apigw']},
     {f:1,t:2,l:'Keycloak · BFF',log:'bff: Spring Security + Keycloak JWT → ECS Fargate DSL',e:['bff']},
     {f:2,t:3,l:'berth.booked',log:'kafka: gate-in & berth.booked → Oracle, PostgreSQL & Redis',e:['kafka','db','redis']},
     {f:2,t:4,l:'SNS → SQS',log:'aws: SNS fan-out → SQS queue → Lambda async workflow',e:['sns','lambda']},
     {f:2,t:1,l:'201 Created',r:1,log:'oracle: berth B3 & crane mapped · redis cache refreshed',e:['db','redis']},
     {f:1,t:0,l:'200 OK · synced',r:1,log:'200 OK  check-in, gate-in & berth B3 synced · ECS Fargate',e:['web','apigw']}]},
   sistic:{name:'SISTIC',tag:'Ticket checkout',color:'#6ea8fe',
    hubSub:'Main Service · RabbitMQ · Splunk',seqSub:'HTML5 SeatMap → Shared Oracle DB',total:18,
    hub:['Main Service','Ticketing · Core','Ticketing'],
    L:[['web','Web · Admin Panel','Web · Admin','Web/Admin'],['seatmap','HTML5 · Seat Map','HTML5 SeatMap','Seat Map'],['venue','Event · Venue · Prod','Event · Venue','Product']],
    R:[['etick','E-Ticket · Physical','E-Ticket · Print','Issuance'],['pay','Payment Service','Payment','Payment'],['oracle','Shared Oracle DB','Shared Oracle','Oracle DB'],['redis','Redis Cache','Redis Cache','Redis'],['splunk','Splunk · Graylog','Splunk · Gray','Splunk']],
    lanes:[['Web / Admin','Web/Admin'],['Seat Map','SeatMap'],['Main Service','Main MS'],['Payment','Payment'],['Shared DB','Oracle DB']],
    steps:[
     {f:0,t:2,l:'buyTicket()',log:'web/admin: event-venue buy → Main Ticketing Service',e:['web']},
     {f:2,t:1,l:'HTML5 seatmap',log:'seatmap: HTML5 venue seat locked + Event/Venue/Product checked',e:['seatmap','venue','redis']},
     {f:2,t:3,l:'pay · ticket',log:'payment: checkout authorized → E-Ticket or Physical Ticket MS',e:['pay','etick']},
     {f:2,t:4,l:'shared Oracle DB',log:'oracle: all services synced on shared DB (+90% perf gain)',e:['oracle']},
     {f:3,t:2,l:'emit · Splunk',r:1,log:'splunk: E-Ticket/Physical issued · Splunk & GCP Graylog logged',e:['etick','splunk']},
     {f:2,t:0,l:'200 OK · 1k+ users',r:1,log:'200 OK  order confirmed · 1,000+ concurrent users stable',e:['web']}]}
  };
  let co='codigo',cur=-1,timer=0,svgUid=0;
  const C=()=>CO[co];
  function movePill(immediate){
   const btn=tabs.find(b=>b.dataset.co==co);
   if(!pill||!btn)return;
   if(immediate)pill.classList.remove('anim');
   else pill.classList.add('anim');
   pill.style.width=btn.offsetWidth+'px';
   pill.style.transform=`translate3d(${btn.offsetLeft}px,0,0)`;
   if(immediate)requestAnimationFrame(()=>requestAnimationFrame(()=>pill.classList.add('anim')));
  }
  function swapSub(el,text,anim){
   if(!el)return;
   if(!anim||still){el.textContent=text;return;}
   el.classList.add('swap');
   setTimeout(()=>{el.textContent=text;el.classList.remove('swap');},140);
  }
  function swapSvg(el,html,anim){
   const prev=[...el.querySelectorAll('svg')];
   const tmp=document.createElement('div');
   tmp.innerHTML=html;
   const next=tmp.firstElementChild;
   if(!anim||still||!prev.length){el.innerHTML='';el.appendChild(next);return;}
   prev.forEach(s=>{s.classList.remove('entering');s.classList.add('leaving');setTimeout(()=>s.remove(),380);});
   next.classList.add('entering');
   el.appendChild(next);
   void next.getBoundingClientRect();
   requestAnimationFrame(()=>next.classList.remove('entering'));
  }
  function drawHub(anim=false){
   const W=hub.clientWidth,H=hub.clientHeight;if(!W)return;
   const d=C(),uid=++svgUid,tier=W<400?3:W<485?2:1,nw=Math.round(Math.min(148,Math.max(76,W*(W<390?.26:.27)))),nh=29,hw=Math.round(Math.min(156,Math.max(88,W*(W<390?.27:.28)))),hh=58,cx=W/2,cy=H/2,px=2;
   const pos=(n,i)=>H*(i+1)/(n+1);
   const curve=(x1,y1,x2,y2)=>{const m=(x1+x2)/2;return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`};
   const box=([id,w,m,s],x,y,idx)=>`<g class="hn" data-id="${id}" style="--d:${idx}"><rect x="${x}" y="${y-nh/2}" width="${nw}" height="${nh}" rx="6"/><text x="${x+nw/2}" y="${y+4.5}" text-anchor="middle">${tier===3?s:tier===2?m:w}</text></g>`;
   let e='',p='',n='',delay=0;
   d.L.forEach((item,i)=>{const y=pos(d.L.length,i),eid=`he-${co}-${uid}-${item[0]}`;e+=`<path class="he" id="${eid}" data-id="${item[0]}" d="${curve(px+nw,y,cx-hw/2,cy)}"/>`;n+=box(item,px,y,delay++)});
   d.R.forEach((item,i)=>{const y=pos(d.R.length,i),eid=`he-${co}-${uid}-${item[0]}`;e+=`<path class="he" id="${eid}" data-id="${item[0]}" d="${curve(cx+hw/2,cy,W-px-nw,y)}"/>`;n+=box(item,W-px-nw,y,delay++)});
   [...d.L,...d.R].forEach(([id],i)=>{p+=`<circle class="hp" r="2.8"><animateMotion dur="${2.2+i*.25}s" begin="-${i*.45}s" repeatCount="indefinite"><mpath href="#he-${co}-${uid}-${id}"/></animateMotion></circle>`});
   n+=`<g class="hh" style="--d:2"><rect x="${cx-hw/2}" y="${cy-hh/2}" width="${hw}" height="${hh}" rx="8"/><text x="${cx}" y="${tier===3?cy+5:cy-3}" text-anchor="middle">${d.hub[0]}</text>${tier===3?'':`<text class="sub" x="${cx}" y="${cy+16}" text-anchor="middle">${tier===2?d.hub[2]:d.hub[1]}</text>`}</g>`;
   swapSvg(hub,`<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${e}${p}${n}</svg>`,anim);
   mark();
  }
  function drawSeq(anim=false){
   const W=seq.clientWidth,H=seq.clientHeight;if(!W)return;
   const d=C(),uid=++svgUid,sm=W<460,pad=Math.round(Math.max(30,Math.min(54,W*(W<390?.095:.10)))),gap=(W-2*pad)/(d.lanes.length-1),xs=d.lanes.map((_,i)=>pad+i*gap);
   const bw=Math.round(Math.min(96,gap-5)),top=8,bh=30,y0=top+bh+26,dy=(H-y0-14)/(d.steps.length-1),mid=`sq-a-${co}-${uid}`;
   let o=`<defs><marker id="${mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--pipe-c)"/></marker></defs>`;
   xs.forEach((x,i)=>{o+=`<line class="sl" x1="${x}" y1="${top+bh}" x2="${x}" y2="${H-4}"/><g class="sh" data-lane="${i}" style="--d:${i}"><rect x="${x-bw/2}" y="${top}" width="${bw}" height="${bh}" rx="6"/><text x="${x}" y="${top+19.5}" text-anchor="middle">${d.lanes[i][sm?1:0]}</text></g>`});
   d.steps.forEach((s,i)=>{const y=y0+i*dy,x1=xs[s.f],x2=xs[s.t],dir=x2>x1?1:-1,mx=Math.max(48,Math.min(W-48,(x1+x2)/2));
    o+=`<g class="sm${s.r?' ret':''}" data-i="${i}"><line x1="${x1+dir*3}" y1="${y}" x2="${x2-dir*3}" y2="${y}" marker-end="url(#${mid})"/><text x="${mx}" y="${y-7}" text-anchor="middle">${s.l}</text></g>`});
   swapSvg(seq,`<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${o}</svg>`,anim);
   mark();
  }
  function mark(){
   const st=C().steps,active=cur>=0&&cur<st.length?st[cur]:null;
   const edges=active?(Array.isArray(active.e)?active.e:[active.e]):[];
   seq.querySelectorAll('svg:not(.leaving) .sm').forEach(g=>{const idx=+g.dataset.i;g.classList.toggle('on',idx==cur);g.classList.toggle('done',idx<cur)});
   seq.querySelectorAll('svg:not(.leaving) .sh').forEach(g=>{const lane=+g.dataset.lane;g.classList.toggle('on',!!active&&(lane==active.f||lane==active.t))});
   hub.querySelectorAll('svg:not(.leaving) .he').forEach(p=>p.classList.toggle('on',edges.includes(p.dataset.id)));
   hub.querySelectorAll('svg:not(.leaving) .hn').forEach(g=>g.classList.toggle('on',edges.includes(g.dataset.id)));
  }
  const say=(t,ok)=>{lg.classList.remove('in');void lg.offsetWidth;lg.innerHTML=ok?`${t} <b>✓ ${C().total}ms</b>`:t;lg.classList.add('in')};
  function updateMeta(stepIdx){
   const d=C(),total=d.steps.length;
   if(tag){tag.parentElement.classList.remove('handoff');tag.textContent=stepIdx>=0?`${d.tag} · ${stepIdx+1}/${total}`:d.tag}
   if(prog)prog.style.width=stepIdx>=0?`${Math.round(((stepIdx+1)/total)*100)}%`:'0%';
  }
  function pick(c,anim=false){
   co=c;fig.dataset.co=c;
   tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.co==c));
   movePill(!anim);
   swapSub(hubSub,C().hubSub,anim);
   swapSub(seqSub,C().seqSub,anim);
   drawHub(anim);drawSeq(anim);
  }
  const roH=new ResizeObserver(()=>{drawHub(false);movePill(true)}),roS=new ResizeObserver(()=>drawSeq(false));
  roH.observe(hub);roS.observe(seq);
  document.fonts?.ready?.then(()=>movePill(true));
  let i=0;
  function run(){
   const st=C().steps;
   if(i<st.length){
    cur=i;mark();updateMeta(i);say(st[i].log,i==st.length-1);i++;
    timer=setTimeout(run,i==st.length?2300:1300);
   }else{
    const next=co=='codigo'?'sistic':'codigo';
    if(tag){tag.parentElement.classList.add('handoff');tag.textContent=`Switching → ${CO[next].name}`}
    timer=setTimeout(()=>{i=0;cur=-1;pick(next,true);run()},650);
   }
  }
  tabs.forEach(b=>b.addEventListener('click',()=>{
   if(b.dataset.co==co&&cur>=0)return;
   clearTimeout(timer);i=0;cur=-1;
   pick(b.dataset.co,true);
   if(still){cur=C().steps.length-1;mark();updateMeta(cur);say(C().steps.at(-1).log,1)}
   else run();
  }));
  pick('codigo',false);
  if(still){cur=C().steps.length-1;mark();updateMeta(cur);say(C().steps.at(-1).log,1)}
  else run();
 }}


const nav=document.getElementById('nav'),top=document.getElementById('top');
const navLinks=[...document.querySelectorAll('#navLinks a[data-sec]:not([hidden])')],navLine=document.getElementById('navLine');
let navActive='home',navLock='',navLockTimer=0;
function moveNavLine(immediate){
 const a=navLinks.find(x=>x.dataset.sec==navActive);
 if(!navLine||!a||!a.offsetWidth)return;
 if(immediate)navLine.classList.remove('anim');
 else navLine.classList.add('anim');
 navLine.style.width=a.offsetWidth+'px';
 navLine.style.transform=`translate3d(${a.offsetLeft}px,0,0)`;
 navLine.classList.add('ready');
 if(immediate)requestAnimationFrame(()=>requestAnimationFrame(()=>navLine.classList.add('anim')));
}
function setNav(id,immediate=false){
 const a=navLinks.find(x=>x.dataset.sec==id);
 if(!a)return;
 const changed=navActive!==id;
 navActive=id;
 navLinks.forEach(x=>{const on=x===a;x.classList.toggle('on',on);if(on)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});
 if(changed||immediate||!navLine.classList.contains('ready'))moveNavLine(immediate);
}
function navScroll(immediate=false){
 const y=scrollY,docH=document.documentElement.scrollHeight-innerHeight;
 nav.classList.toggle('on',y>40);
 top.classList.toggle('on',y>600);
 if(!main||main.hidden){
  const ct=document.getElementById('contact');
  const atCt=(ct&&ct.getBoundingClientRect().top<=Math.max(110,innerHeight*.5))||(docH>0&&y>=docH-24);
  setNav(atCt?'contact':'work',immediate);
  return;
 }
 if(navLock){
  const target=document.getElementById(navLock);
  if(target&&Math.abs(target.getBoundingClientRect().top-72)<64){navLock='';clearTimeout(navLockTimer)}
  else return;
 }
 let id='home';
 if(y<40){id='home'}
 else if(docH>0&&y>=docH-24){id=navLinks.at(-1).dataset.sec}
 else{
  const cut=Math.max(110,innerHeight*.34);
  for(const a of navLinks){
   const sec=document.getElementById(a.dataset.sec);
   if(sec&&!sec.hidden&&sec.getBoundingClientRect().top<=cut)id=a.dataset.sec;
  }
 }
 setNav(id,immediate);
}
navLinks.forEach(a=>a.addEventListener('click',()=>{
 const id=a.dataset.sec;
 navLock=id;clearTimeout(navLockTimer);
 navLockTimer=setTimeout(()=>{navLock='';navScroll()},850);
 setNav(id,false);
}));
addEventListener('scroll',()=>navScroll(false),{passive:true});
addEventListener('resize',()=>{moveNavLine(true);navScroll(true)});
addEventListener('hashchange',()=>{if(main&&main.hidden)setNav('work',false);else setTimeout(()=>navScroll(false),60)});
document.fonts?.ready?.then(()=>moveNavLine(true));
if(main&&main.hidden)setNav('work',true);else navScroll(true);
top.addEventListener('click',()=>scrollTo({top:0,behavior:still?'auto':'smooth'}));
const copyBtn=document.getElementById('copyMail');
if(copyBtn)copyBtn.addEventListener('click',async()=>{
 const mail=copyBtn.dataset.mail||'heinko9416@gmail.com',lbl=copyBtn.querySelector('.ct-lbl')||copyBtn;
 try{await navigator.clipboard.writeText(mail)}catch(_){const ta=document.createElement('textarea');ta.value=mail;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}
 copyBtn.classList.add('copied');lbl.textContent='Copied ✓';
 setTimeout(()=>{copyBtn.classList.remove('copied');lbl.textContent='Copy email'},1800);
});

/* ---------- Theme switcher: System (default) / Light / Dark ---------- */
{const sw=document.getElementById('themeSw'),mq=matchMedia('(prefers-color-scheme: dark)'),root=document.documentElement;
 if(sw){
  const btns=[...sw.querySelectorAll('button[data-theme-set]')];
  const resolve=m=>m==='system'?(mq.matches?'dark':'light'):m;
  function applyTheme(mode,save){
   const m=(mode==='light'||mode==='dark'||mode==='system')?mode:'system';
   root.dataset.theme=resolve(m);
   root.dataset.themeMode=m;
   btns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeSet===m)));
   if(save){try{if(m==='system')localStorage.removeItem('theme');else localStorage.setItem('theme',m)}catch(_){}}
  }
  let saved='system';
  try{saved=localStorage.getItem('theme')||'system'}catch(_){}
  applyTheme(saved,false);
  btns.forEach(b=>b.addEventListener('click',()=>applyTheme(b.dataset.themeSet,true)));
  const onOs=()=>{if((root.dataset.themeMode||'system')==='system')applyTheme('system',false)};
  if(mq.addEventListener)mq.addEventListener('change',onOs);else if(mq.addListener)mq.addListener(onOs);
 }}

/* ---------- Ask about Ban Bann (DeepSeek via /api/chat) ---------- */
const askBtn=document.getElementById('askBtn'),ask=document.getElementById('ask'),msgs=document.getElementById('msgs'),sugs=document.getElementById('sugs'),form=document.getElementById('askForm'),inp=document.getElementById('askIn'),demo=document.getElementById('demo');
const SUG=["Is he open to work?","What's his tech stack?","Tell me about SISTIC","Has he used AWS?","How do I contact him?"];
const HELLO="Hi! I'm an AI that knows Ban Bann's work. Ask me about his experience, projects or skills.";
let hist=[],busy=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function add(role,text,link){const d=document.createElement('div');d.className='m '+(role=='user'?'u':'a');
 if(role=='user')d.textContent=text;else{const w=document.createElement('div');w.textContent=text;if(link){const a=document.createElement('a');a.className='go';a.href=link[1];a.textContent=link[0]+' →';a.addEventListener('click',()=>{if(innerWidth<600)closeAsk()});w.appendChild(document.createElement('br'));w.appendChild(a)}d.appendChild(w)}
 msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
function reset(){hist=[];msgs.innerHTML='';add('assistant',HELLO);sugs.innerHTML=SUG.map(s=>`<button type="button">${esc(s)}</button>`).join('');sugs.hidden=false}
function openAsk(){ask.hidden=false;askBtn.hidden=true;if(!msgs.children.length)reset();inp.focus()}
function closeAsk(){ask.hidden=true;askBtn.hidden=false;askBtn.focus()}
askBtn.addEventListener('click',openAsk);
document.getElementById('askClose').addEventListener('click',closeAsk);
document.getElementById('askNew').addEventListener('click',()=>{reset();inp.focus()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!ask.hidden)closeAsk()});
sugs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)send(b.textContent)});
form.addEventListener('submit',e=>{e.preventDefault();send(inp.value)});

/* offline answers from the CV, used when /api/chat is not reachable (e.g. this preview) */
function local(q){const my=/[က-႟]/.test(q),t=q.toLowerCase(),has=(...k)=>k.some(x=>t.includes(x));
 if(my)return["ကျွန်တော်က Ban Bann ရဲ့ အလုပ်အကြောင်းကို ဖြေပေးတဲ့ AI ပါ။ သူက Bangkok မှာနေတဲ့ Senior Java Backend Engineer ဖြစ်ပြီး အတွေ့အကြုံ ၈ နှစ်ကျော် ရှိပါတယ်။ အသေးစိတ် သိချင်ရင် heinko9416@gmail.com ကို ဆက်သွယ်နိုင်ပါတယ်။"];
 if(has("open source","open-source","github","booking api"))return["Yes — his Booking System API is open source on GitHub (github.com/banbannhk/booking), built with Java 17, Spring Boot 3, Redisson distributed locks, Kafka, Quartz refund jobs, MySQL, and Docker Compose."];
 if(has("speak","spoken","english","burmese","myanmar")||(has("language")&&!has("program","coding","code","backend","stack")))return["He speaks Myanmar (native) and English (professional working), collaborating daily with teams in Singapore."];
 if(has("where","location","based","live","bangkok","remote","relocat"))return["He's based in Bangkok, Thailand, and works remotely with engineering teams in Singapore."];
 if(has("open to","hire","hiring","available","job","role","freelance"))return["Yes. Ban Bann (Hein Ko Latt) is open to senior backend roles. He's based in Bangkok and works remotely with teams in Singapore. Email: heinko9416@gmail.com",["Contact","#contact"]];
 if(has("aws","cloud","migrat","lambda","fargate","serverless","cert"))return["Yes. He's an AWS Certified Developer – Associate (credly.com/badges/b981a1e2-3853-4f90-9cab-2c3f3ca2c62f). At Jurong Port he is migrating legacy on-premises workloads to AWS ECS Fargate and building serverless flows with Lambda, API Gateway, SNS, and SQS.",["See the port project","#work-port"]];
 if(has("sistic","ticket","90%","splunk","seatmap","html5"))return["At SISTIC (Feb 2022 – Aug 2025) he built the Main Ticketing Service for Web & Admin Panel sales by event venue — orchestrating HTML5 Seat Map, Event/Venue/Product, Payment, and E-Ticket/Physical services on a shared Oracle DB monitored with Splunk & GCP Graylog (90% faster peak query response, 1,000+ concurrent users).",["Open case study","#work-ticket"]];
 if(has("jurong","codigo","berth","crane","gate-in","check-in","vessel","lighter"))return["At Codigo for Jurong Port (Sep 2025 – now), he is migrating on-premises port workloads to AWS Cloud and building Java/Spring Boot microservices across Web Portal (Check-In), Mobile App (Gate-In), and Boat Booking Portal (Berth & Crane) with Kafka, GraphQL, ECS Fargate, SNS/SQS/Lambda, Oracle, and Redis.",["Open Jurong Port case study","#work-port"]];
 if(has("jira","agile","sprint","workflow","keycloak","localstack"))return["He delivers Jira sprint tickets end to end: log tracing and planning, Spring Boot changes with JUnit/Mockito and Postman suites, a Docker local stack (Keycloak, Redis, LocalStack), and GitLab merge requests through DEV and UAT.",["Open Jurong Port case study","#work-port"]];
 if(has("kafka","rabbit","redis","message","event"))return["He uses Kafka for event streaming (Jurong Port, his Booking API), RabbitMQ for integrations at SISTIC, and Redis for caching and distributed locks (Redisson)."];
 if(has("stack","skill","tech","java","spring","database","sql","program","language"))return["Core Java and Spring Boot (8+ years), plus Spring MVC, Hibernate, REST and GraphQL. Data: Oracle, PostgreSQL, MySQL, MSSQL. Messaging: Kafka, RabbitMQ, Redis. Cloud: AWS. Tools: Docker, Jenkins, Git, Graylog, Splunk.",["See expertise","#expertise"]];
 if(has("advent","pro1","pro 1","linn","membership","ecommerce","e-commerce"))return["At Advent-Soft (Feb 2020 – Jan 2022), he built Mobile REST APIs, JasperReports reporting, and the VIP Membership System syncing with PRO 1 Global Home Center's core enterprise system, plus online electronics e-commerce features for Linn IT Mart (linncomputer.com).",["Open e-commerce case study","#work-cart"]];
 if(has("thuriya","ggi","fni","insurance","training"))return["At Thuriya ACE Technology (Jan 2018 – Jan 2020), he worked on core insurance systems for GGI Insurance and FNI General in Myanmar — specializing in JasperReports PDF/Excel reporting with MSSQL, hands-on customer training for staff onboarding, JSF/Spring MVC/Hibernate customisation, and production support.",["Open insurance case study","#work-shield"]];
 if(has("project","work","portfolio","booking"))return["Highlights: Jurong Port on-prem to AWS migration & berth booking, Singapore's SISTIC ticketing platform, PRO 1 & Linn IT Mart e-commerce, GGI & FNI insurance systems, and an open-source Booking System API on GitHub.",["Browse projects","#work"]];
 if(has("experience","year","company","career","worked"))return["8+ years: Codigo (Jurong Port, 2025 – now), SISTIC (2022 – 2025), Advent-Soft (2020 – 2022) and Thuriya ACE (2018 – 2020).",["See experience","#experience"]];
 if(has("contact","email","reach","phone","linkedin"))return["Email heinko9416@gmail.com, or find him on LinkedIn (linkedin.com/in/heinkolatt).",["Contact","#contact"]];
 if(has("study","education","degree","university"))return["B.C.Sc. from the University of Computer Studies, Yangon, plus a Professional Diploma in Software Engineering from ICTTI."];
 return["I only know about Ban Bann's work, so I can't answer that one. You can ask him directly at heinko9416@gmail.com."]}

async function send(q){q=q.trim();if(!q||busy)return;busy=true;inp.value='';sugs.hidden=true;form.querySelector('button').disabled=true;
 add('user',q);hist.push({role:'user',content:q});
 const wait=add('assistant','');wait.lastChild.innerHTML='<span class="dots"><span></span><span></span><span></span></span>';
 let text,link;
 try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:hist.slice(-10)})});
  if(!r.ok)throw 0;const j=await r.json();if(!j.reply)throw 0;text=j.reply}
 catch(_){[text,link]=local(q);demo.hidden=false;await new Promise(r=>setTimeout(r,450))}
 wait.remove();add('assistant',text,link);hist.push({role:'assistant',content:text});
 busy=false;form.querySelector('button').disabled=false;inp.focus()}

{const box=document.querySelector('#expertise .ide'),code=box?.querySelector('.ide-code'),br=document.getElementById('ideBr'),meta=document.getElementById('ideMeta'),tabs=[...document.querySelectorAll('#expertise .ide-tab')],rows=[...document.querySelectorAll('#expertise .xp-list>li')];
 if(box&&code&&tabs.length){
  const LN=(n,h)=>`<span class="ln">${n}</span>${h}`;
  const SNIPS=[
   {br:'● main',meta:'Java 17 · Spring Boot 3 · banbannhk/booking',lines:[
    '<span class="an">@Service</span>',
    '<span class="k">public class</span> <span class="ty">BookingService</span> {',
    '  <span class="k">public</span> <span class="ty">Booking</span> <span class="fn">book</span>(<span class="ty">Long</span> slotId, <span class="ty">Long</span> userId) {',
    '    <span class="ty">RLock</span> lock = redisson.<span class="fn">getLock</span>(<span class="sv">"slot:"</span> + slotId);',
    '    <span class="k">if</span> (!lock.<span class="fn">tryLock</span>(3, 10, <span class="ty">SECONDS</span>)) <span class="cm">// bounded lock</span>',
    '      <span class="k">throw new</span> <span class="ty">BusySlotException</span>(slotId);',
    '    <span class="k">try</span> {',
    '      <span class="ty">Booking</span> b = tx.<span class="fn">execute</span>(s -&gt;',
    '        repo.<span class="fn">reserve</span>(slotId, userId));',
    '      kafka.<span class="fn">send</span>(<span class="sv">"booked"</span>, slotId);',
    '      <span class="k">return</span> b;',
    '    } <span class="k">finally</span> {',
    '      <span class="k">if</span> (lock.<span class="fn">isHeldByCurrentThread</span>()) lock.<span class="fn">unlock</span>();',
    '    }',
    '  }',
    '}'
   ].map((l,i)=>LN(i+1,l)).join('\n')},
   {br:'● ecs-fargate',meta:'Service Layer · Sync REST Pre-Check · Kafka · SNS',lines:[
    '<span class="an">@Service</span>',
    '<span class="k">public class</span> <span class="ty">GateInService</span> {',
    '  <span class="k">public</span> <span class="ty">Receipt</span> <span class="fn">submit</span>(<span class="ty">GateInCmd</span> cmd, <span class="ty">String</span> actorId) {',
    '    validator.<span class="fn">checkSync</span>(cmd);  <span class="cm">// fail fast before Kafka</span>',
    '    kafka.<span class="fn">send</span>(<span class="sv">"port.gate-in"</span>, actorId, cmd);',
    '    sns.<span class="fn">publish</span>(topicArn, cmd.<span class="fn">toEvent</span>());',
    '    <span class="k">return</span> <span class="ty">Receipt</span>.<span class="fn">queued</span>(cmd.<span class="fn">vesselId</span>());',
    '  }',
    '}'
   ].map((l,i)=>LN(i+1,l)).join('\n')},
   {br:'● perf-tuning',meta:'Redis Cache · Oracle Native SQL · 90% Faster Reads',lines:[
    '<span class="an">@Service</span>',
    '<span class="k">public class</span> <span class="ty">SeatCacheService</span> {',
    '  <span class="k">public</span> <span class="ty">List&lt;Seat&gt;</span> <span class="fn">findSeats</span>(<span class="ty">Long</span> eventId) {',
    '    <span class="ty">String</span> key = <span class="sv">"seats:"</span> + eventId;',
    '    <span class="k">return</span> redis.<span class="fn">getOrLoad</span>(key, <span class="ty">TTL_30S</span>, () -&gt;',
    '      jdbc.<span class="fn">query</span>(<span class="ty">NATIVE_SEAT_SQL</span>, <span class="ty">MAPPER</span>, eventId));',
    '  } <span class="cm">// Redis + native SQL: 90% faster peak reads, 1k+ users</span>',
    '}'
   ].map((l,i)=>LN(i+1,l)).join('\n')}
  ];
  let cur=0,manualY=null,swapT=0,raf=0;
  function showTab(i,fromUser=false){
   const d=SNIPS[i];if(!d)return;
   if(fromUser)manualY=window.scrollY;
   if(i===cur&&tabs[i].getAttribute('aria-selected')==='true')return;
   cur=i;
   tabs.forEach((b,idx)=>b.setAttribute('aria-selected',idx===i));
   rows.forEach((r,idx)=>r.classList.toggle('on',idx===i));
   clearTimeout(swapT);
   code.classList.add('swap');
   swapT=setTimeout(()=>{code.innerHTML=d.lines;if(br)br.textContent=d.br;if(meta)meta.textContent=d.meta;code.classList.remove('swap')},95);
  }
  function xpScroll(){
   raf=0;
   if(main&&main.hidden)return;
   if(manualY!==null){if(Math.abs(window.scrollY-manualY)<70)return;manualY=null;}
   const mid=Math.min(innerHeight*.46,390);
   let target=0;
   for(let i=rows.length-1;i>=0;i--){if(rows[i].getBoundingClientRect().top<=mid){target=i;break;}}
   if(target!==cur)showTab(target,false);
  }
  const onXpScroll=()=>{if(!raf)raf=requestAnimationFrame(xpScroll)};
  addEventListener('scroll',onXpScroll,{passive:true});addEventListener('resize',onXpScroll);xpScroll();
  tabs.forEach(b=>b.addEventListener('click',()=>showTab(+b.dataset.tab,true)));
  tabs.forEach((b,idx)=>b.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(idx+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[n].focus();showTab(n,true)}
  }));
  rows.forEach(r=>r.addEventListener('click',e=>{if(!e.target.closest('a'))showTab(+r.dataset.xp,true)}));
 }
}
/* ---------- Hero logo wall: staggered cross-fade slots ---------- */
{const wall=document.getElementById('logoWall');
 if(wall){
  const tiles=[...wall.querySelectorAll('.logo-tile')],dots=[...wall.querySelectorAll('.lm-dots button')];
  if(still){
   tiles.forEach(t=>{t.removeAttribute('tabindex');t.removeAttribute('aria-hidden')});
  }else{
   let page=0,paused=false,tm=0,resetT=0;
   function showPage(next){
    if(next===page)return;
    const prev=page;page=next;
    wall.dataset.page=String(next);
    clearTimeout(resetT);
    tiles.forEach(t=>{
     const s=+t.dataset.set;
     if(s===next){t.classList.remove('out');t.classList.add('on');t.removeAttribute('tabindex');t.removeAttribute('aria-hidden')}
     else if(s===prev){t.classList.remove('on');t.classList.add('out');t.setAttribute('tabindex','-1');t.setAttribute('aria-hidden','true')}
     else{t.classList.remove('on','out');t.setAttribute('tabindex','-1');t.setAttribute('aria-hidden','true')}
    });
    dots.forEach(b=>b.setAttribute('aria-selected',String(+b.dataset.lp===next)));
    resetT=setTimeout(()=>tiles.forEach(t=>{if(+t.dataset.set!==page)t.classList.remove('out')}),950);
   }
   const tickWall=()=>{if(!paused&&!document.hidden&&(!main||!main.hidden))showPage(page?0:1)};
   const startWall=()=>{clearInterval(tm);tm=setInterval(tickWall,2500)};
   wall.addEventListener('mouseenter',()=>{paused=true});
   wall.addEventListener('mouseleave',()=>{paused=false});
   wall.addEventListener('focusin',()=>{paused=true});
   wall.addEventListener('focusout',()=>{paused=false});
   dots.forEach(b=>b.addEventListener('click',()=>{showPage(+b.dataset.lp);startWall()}));
   startWall();
  }
 }
}
}