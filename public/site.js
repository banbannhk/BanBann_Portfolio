{
const P=[
 {id:"port",t:"Jurong Port · Berth & Boat Booking",c:"Microservices",w:1,brand:"#0b3b8c",acc:"#f5b700",app:"Port Booking",
  company:"Codigo – The Mobile App Company",client:"Jurong Port Pte Ltd",role:"Senior Backend Developer",period:"Sep 2025 – Present",
  sum:"Boat booking and berth management backend for Singapore's next-generation multipurpose port (Transportation & Logistics), delivered at Codigo for client Jurong Port Pte Ltd.",
  ch:"Coordinating real-time berth availability, vessel bookings, and partner integrations for Singapore's leading multipurpose port requires a secure, event-driven, cloud-native backend built across cross-functional teams.",
  resp:[
   ["Port & Berth Booking Platform","Developing the web application backend for boat booking and berth management serving Singapore's leading multipurpose port."],
   ["Event-Driven Microservices","Built Core Java and Spring Boot microservices using Apache Kafka for event streaming and REST APIs / GraphQL for seamless frontend integration."],
   ["AWS ECS Fargate & Serverless","Deployed containerized microservices on AWS ECS Fargate and built serverless integrations using AWS Lambda, API Gateway, and SNS/SQS for asynchronous event-driven workflows."],
   ["BFF, DSL & Spring Security","Implemented the Backend-for-Frontend (BFF) service pattern and Domain Service Layer (DSL) services with Spring Security for secure authentication and authorization."],
   ["Database Design & Caching","Designed Oracle and PostgreSQL schemas for berth availability and booking management with Redis caching optimization."],
   ["Cross-Functional Delivery (Remote)","Collaborated remotely from Bangkok with UI/UX designers, QA engineers, engineering managers, and product managers to deliver end-to-end booking solutions."]
  ],
  built:["Microservices with Spring Boot, using Apache Kafka for event streaming","REST and GraphQL APIs for smooth integration with the web app","Containerised services on AWS ECS Fargate","Serverless integrations with AWS Lambda, API Gateway and SNS/SQS for async workflows","BFF and DSL services secured with Spring Security","Oracle schemas for berth availability and bookings, with Redis caching"],
  arch:[["Web app"],["API Gateway","BFF service"],["Booking service","Berth service","DSL services"],["Kafka","SNS / SQS","Lambda"],["Oracle","PostgreSQL","Redis"]],hl:2,
  hls:["Company: Codigo – The Mobile App Company · Client: Jurong Port Pte Ltd (Remote from Bangkok)","Cloud-native on AWS ECS Fargate with serverless Lambda, API Gateway, and SNS/SQS async workflows","Secure BFF & DSL architecture with Spring Security, Apache Kafka streaming, Oracle/PostgreSQL, and Redis"],
  tags:["Core Java","Spring Boot","AWS ECS Fargate","AWS Lambda","API Gateway","SNS","SQS","Apache Kafka","REST APIs","GraphQL","Spring Security","BFF Services","DSL Services","Oracle","PostgreSQL","Redis"]},
 {id:"api",t:"Booking System API",c:"Open source",brand:"#1f2937",acc:"#5fd3f3",app:"ClassBook",
  client:"Personal project",role:"Backend Engineer",period:"Open source",link:"https://github.com/banbannhk/booking",
  sum:"A backend API for a mobile class booking app, with user management, credits and automated workflows.",
  ch:"When many users book the same class at once, a simple system can overbook. Refunds and time-based jobs also need to run without anyone pressing a button.",
  built:["Secure JWT authentication with email verification","Credit-based booking system","Redis distributed locks (Redisson) to stop overbooking at high volume","Quartz scheduler jobs for refunds and time-sensitive tasks","Kafka for real-time booking notifications and async processing","Docker and Docker Compose for easy deployment","Swagger UI for API docs"],
  arch:[["Mobile app"],["Spring Boot API","JWT auth"],["Redisson lock","Quartz jobs"],["MySQL","Kafka"]],hl:2,
  hls:["No overbooking with distributed locks","Refunds run automatically","Runs with one Docker Compose command"],
  tags:["Java 17","Spring Boot 3","Redisson","Kafka","Quartz","Docker"]},
 {id:"ticket",t:"SISTIC Ticketing Platform",c:"Enterprise",brand:"#334155",acc:"#f43f5e",app:"SISTIC",
  client:"SISTIC.com Pte Ltd",role:"Product Engineer",period:"Feb 2022 – Aug 2025",
  sum:"Singapore's enterprise ticketing platform, serving premium venues like Marina Bay Sands and Jewel Changi.",
  ch:"Big ticket launches bring sudden traffic. Slow queries and downtime during a sale mean lost revenue for high-profile clients.",
  built:["Core modules: e-ticketing, events, sales, venues, fee management and e-ticket generation","Microservices and REST APIs, with RabbitMQ for third-party integrations","Query tuning with native SQL and Redis caching","Monitoring with GCP Graylog","Reporting modules with JasperReports","Production support with fast workarounds to keep sales running"],
  arch:[["Web / box office"],["Spring MVC app"],["E-ticket","Events","Sales","Venues"],["RabbitMQ","Redis"],["Oracle","JasperReports"]],hl:3,
  hls:["90% faster query response","1,000+ concurrent users handled","Stable through high-traffic events"],
  tags:["Spring MVC","Spring Boot","Hibernate","RabbitMQ","Redis","Oracle","GCP Graylog","JasperReports","Docker","Jenkins"]},
 {id:"cart",t:"E-commerce APIs · Southeast Asia",c:"Enterprise",brand:"#0f766e",acc:"#f2552c",app:"ShopSEA",
  client:"Advent-Soft Co., Ltd",role:"Software Engineer",period:"Feb 2020 – Jan 2022",
  sum:"API and platform work for e-commerce products in Southeast Asian markets, used by both web and mobile apps.",
  ch:"Web and mobile shops needed the same reliable cart, purchase and membership logic, while the team kept the platform healthy.",
  built:["API solutions connecting mobile and web e-commerce","Add-to-cart, purchase, membership and reporting features","Issue tracking, bug fixing and system optimisation","Mentoring and technical guidance for junior developers"],
  arch:[["Web shop","Mobile app"],["REST APIs"],["Cart","Purchase","Membership"],["MySQL","JasperReports"]],hl:2,
  hls:["One API for web and mobile","Cart to purchase flow","Mentored junior developers"],
  tags:["Java","Spring Boot","Hibernate","MySQL","jQuery"]},
 {id:"shield",t:"GGI & FNI Insurance Systems",c:"Enterprise",brand:"#1e40af",acc:"#22c55e",app:"InsureCore",
  client:"Thuriya ACE Technology",role:"Junior Software Engineer",period:"Jan 2018 – Jan 2020",
  sum:"Insurance management software for Grand Guardian Insurance and First National Insurance in Myanmar.",
  ch:"Each insurer had its own business rules. The system had to fit both, stay stable in production, and be easy for staff to adopt.",
  built:["Customised GGI and FNI projects to client business requirements","Production support and bug fixing","Client training for smooth onboarding","Detailed reports with JasperReports"],
  arch:[["Insurance staff"],["JSF web app"],["Spring MVC","Hibernate"],["MSSQL","JasperReports"]],hl:1,
  hls:["Two insurers, one product","Client training and onboarding","Reports for better decisions"],
  tags:["Java","JSF","Spring MVC","Hibernate","MSSQL"]},
 {id:"flow",t:"SISTIC Third-party Integrations",c:"Microservices",brand:"#9a3412",acc:"#3b82f6",app:"Integrations",
  client:"SISTIC.com Pte Ltd",role:"Product Engineer",period:"Feb 2022 – Aug 2025",
  sum:"Service-to-service and partner integrations for the SISTIC ticketing platform.",
  ch:"Partner systems and internal services had to talk reliably without slowing down ticket sales.",
  built:["REST APIs for third-party integrations","RabbitMQ messaging between services","Fee and event services as microservices","Log monitoring with GCP Graylog","CI/CD with Jenkins and Docker"],
  arch:[["Partner systems"],["REST APIs"],["RabbitMQ"],["Fee service","Event service"],["Graylog"]],hl:2,
  hls:["Async messaging with RabbitMQ","Monitored with Graylog","Shipped with Jenkins CI/CD"],
  tags:["REST","RabbitMQ","Docker","Jenkins","GCP Graylog"]}
];

/* ---------- sample mockup images ---------- */
const R=(x,y,w,h,f,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const T=(x,y,s,z=8,f="#1c1c28",w=600,a="start")=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" font-family="Geist,sans-serif" text-anchor="${a}">${s}</text>`;
const L=(x,y,w,f="#d7dae3")=>R(x,y,w,4,f,2);
const DESK={
 port:p=>{let s=T(70,44,"Berth schedule",10)+[["Booked","128"],["Berths free","6"],["Arrivals today","14"]].map((k,i)=>R(70+i*106,52,98,34,"#f3f5fa",4)+T(78,66,k[0],6.5,"#7a7f8f",400).replace('x="78"',`x="${78+i*106}"`)+T(78+i*106,80,k[1],11)).join('');
  for(let i=0;i<6;i++){s+=T(70,108+i*21,"B"+(i+1),7,"#7a7f8f",500)+R(88,100+i*21,300,12,"#f3f5fa",3);[[20,80],[130,60],[220,90]].forEach((b,j)=>{if((i+j)%3!=1)s+=R(88+b[0]+(i*7%30),100+i*21,b[1],12,j==1?p.acc:p.brand,3)})}return s},
 api:p=>{const m=[["GET","#2f9e6b","/api/classes"],["POST","#2f6bf0","/api/bookings"],["POST","#2f6bf0","/api/auth/login"],["PUT","#e0a21b","/api/users/{id}"],["GET","#2f9e6b","/api/credits"],["DELETE","#e0413c","/api/bookings/{id}"],["GET","#2f9e6b","/api/schedule"]];
  return T(70,44,"Booking API · Swagger UI",10)+m.map((e,i)=>R(70,54+i*25,318,20,"#f6f7fb",3)+R(76,58+i*25,34,12,e[1],2)+T(93,67+i*25,e[0],6.5,"#fff",700,"middle")+T(118,67.5+i*25,e[2],7.5,"#333",500)).join('')},
 ticket:p=>{let s=T(70,44,"Les Misérables · Seat map",10)+R(150,52,160,10,"#2a2a36",2)+T(230,60,"STAGE",6,"#fff",700,"middle");
  for(let r=0;r<8;r++)for(let c=0;c<16;c++){const sold=(r*5+c*3)%7<3;s+=`<circle cx="${92+c*18.5}" cy="${80+r*17}" r="5.5" fill="${sold?p.brand:(r<2?p.acc:"#d7dae3")}"/>`}
  return s+R(70,222,10,8,p.brand)+T(84,229,"Sold",7,"#555",400)+R(120,222,10,8,p.acc)+T(134,229,"VIP",7,"#555",400)},
 cart:p=>{let s=T(70,44,"New arrivals",10);const cols=["#f8c9a8","#b8e0d2","#c9cff8","#f5e3a3","#f7b5c4","#c5e8f5","#d9c8f5","#cde8b5"];
  cols.forEach((c,i)=>{const x=70+(i%4)*80,y=52+Math.floor(i/4)*92;s+=R(x,y,72,84,"#f6f7fb",4)+R(x+6,y+6,60,44,c,3)+L(x+6,y+56,48)+T(x+6,y+76,"฿"+(390+i*120),8,p.brand,700)});return s},
 shield:p=>{let s=T(70,44,"New policy · Motor",10);["Policy holder","NRC no.","Vehicle no.","Sum insured","Start date"].forEach((k,i)=>{s+=T(70,64+i*30,k,7,"#7a7f8f",400)+R(70,68+i*30,170,16,"#fff",3).replace('fill="#fff"','fill="#fff" stroke="#d7dae3"')});
  s+=R(70,222,80,18,p.brand,3)+T(110,234,"Save policy",7.5,"#fff",600,"middle")+R(256,56,132,184,"#f3f5fa",4)+T(266,72,"Premium",7,"#7a7f8f",400)+T(266,90,"Ks 245,000",12,p.brand,700);
  for(let i=0;i<6;i++)s+=L(266,104+i*20,100-i*8);return s},
 flow:p=>{let s=T(70,44,"Integration health",10)+[["Messages / min","3.2k"],["Partners","12"],["Errors","0.1%"]].map((k,i)=>R(70+i*106,52,98,34,"#f3f5fa",4)+T(78+i*106,66,k[0],6.5,"#7a7f8f",400)+T(78+i*106,80,k[1],11)).join('');
  s+=R(70,96,200,140,"#f3f5fa",4);[50,80,62,100,74,110,90,120].forEach((h,i)=>s+=R(82+i*23,226-h,14,h,i%2?p.acc:p.brand,2));
  return s+R(278,96,110,140,"#f3f5fa",4)+`<polyline points="286,210 304,190 322,198 340,160 358,170 380,130" fill="none" stroke="${p.brand}" stroke-width="2.5"/>`}
};
const PHONE={
 port:p=>[0,1,2].map(i=>R(10,58+i*62,110,54,"#fff",6)+T(18,74+i*62,"Berth B"+(i+2),8)+T(18,86+i*62,"08:00 – 14:30",6.5,"#7a7f8f",400)+R(18,93+i*62,40,11,i?"#e8eefc":p.acc,5)+T(38,101+i*62,i?"Pending":"Confirmed",5.5,i?p.brand:"#1c1c28",700,"middle")).join('')+R(10,250,110,18,p.brand,6)+T(65,262,"New booking",7,"#fff",600,"middle"),
 api:p=>["Yoga Flow","HIIT 45","Pilates","Spin"].map((n,i)=>R(10,58+i*50,110,42,"#fff",6)+T(18,74+i*50,n,8)+T(18,86+i*50,(7+i*2)+":00 · 2 credits",6,"#7a7f8f",400)+R(82,68+i*50,30,14,i==1?"#d7dae3":p.brand,7)+T(97,78+i*50,i==1?"Full":"Book",6,i==1?"#555":"#fff",700,"middle")).join(''),
 ticket:p=>R(10,58,110,170,"#fff",8)+R(10,58,110,52,p.brand,8)+T(18,78,"Les Misérables",8,"#fff")+T(18,92,"Sands Theatre · 8 PM",6,"#e5e7eb",400)+T(18,122,"Seat",6,"#7a7f8f",400)+T(18,134,"Stalls C14",8)+R(35,146,60,60,"#1c1c28",2)+R(42,153,18,18,"#fff")+R(70,153,18,18,"#fff")+R(42,181,18,18,"#fff")+R(72,183,8,8,"#fff")+T(65,220,"Scan at gate",6,"#7a7f8f",400,"middle"),
 cart:p=>R(10,58,110,96,"#f8c9a8",8)+T(14,172,"Linen Shirt",9)+T(14,186,"฿ 890",9,p.brand,700)+L(14,196,90)+L(14,206,70)+R(10,236,110,22,p.brand,6)+T(65,250,"Add to cart",7.5,"#fff",600,"middle"),
 shield:p=>R(10,58,110,74,p.brand,8)+T(18,76,"Motor policy",8,"#fff")+T(18,90,"No. GGI-20441",6,"#dbe4ff",400)+T(18,118,"Active",9,p.acc,700)+["Claims","Payments","Documents"].map((n,i)=>R(10,142+i*34,110,28,"#fff",6)+T(18,160+i*34,n,7.5)).join(''),
 flow:p=>["Partner A synced","Fee rule updated","Event published","Queue healthy"].map((n,i)=>R(10,58+i*44,110,36,"#fff",6)+`<circle cx="22" cy="${76+i*44}" r="5" fill="${i==1?p.acc:p.brand}"/>`+T(32,74+i*44,n,7)+T(32,84+i*44,(i+2)+" min ago",5.5,"#7a7f8f",400)).join('')
};
function mock(p){
 return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <rect width="800" height="500" fill="url(#mbg)"/>
 <ellipse cx="470" cy="408" rx="300" ry="16" fill="#000" opacity=".1"/>
 <rect x="250" y="80" width="440" height="290" rx="14" fill="#1c1c22"/>
 <svg x="262" y="92" width="416" height="266" viewBox="0 0 400 256"><rect width="400" height="256" fill="#fff"/>
  ${R(0,0,400,24,p.brand,0)}${T(10,16,p.app,9,"#fff",700)}${R(330,7,60,10,"rgba(255,255,255,.25)",5)}
  ${R(0,24,60,232,"#f3f4f8",0)}${[0,1,2,3,4].map(i=>L(10,40+i*18,i?36:42,i?"#d7dae3":p.brand)).join('')}
  ${DESK[p.id](p)}</svg>
 <path d="M210 370h520l-28 22H238z" fill="#c9ccd5"/><rect x="210" y="368" width="520" height="6" rx="3" fill="#dfe2e9"/>
 <rect x="110" y="150" width="150" height="300" rx="24" fill="#1c1c22"/>
 <svg x="120" y="160" width="130" height="280" viewBox="0 0 130 280"><rect width="130" height="280" rx="16" fill="#eef1f6"/>
  ${R(0,0,130,48,p.brand,0)}${R(45,4,40,8,"#1c1c22",4)}${T(10,36,p.app,10,"#fff",700)}${PHONE[p.id](p)}</svg>

 </svg>`;
}

const cats=["All",...new Set(P.map(p=>p.c))];
const filt=document.getElementById('filter'),grid=document.getElementById('grid');
filt.innerHTML='<span>Filter by</span>'+cats.map((c,i)=>{const n=c=="All"?P.length:P.filter(p=>p.c==c).length;return(i?'<span>/</span>':'')+`<button aria-pressed="${!i}" data-c="${c}">${c}<sup>${String(n).padStart(2,'0')}</sup></button>`}).join('');
const BG={port:"JP",api:"BB",ticket:"S",cart:"AS",shield:"TA",flow:"S"};
grid.innerHTML=P.map(p=>`<a class="card" data-c="${p.c}" href="#work-${p.id}"><div class="th">${mock(p)}<span class="cbadge" aria-hidden="true">${BG[p.id]||''}</span></div><div class="body"><h4>${p.t} <span aria-hidden="true">↗</span></h4>${p.company?`<p class="cmeta">Company: ${p.company.split(' – ')[0]} · Client: ${p.client}</p>`:''}<p class="cdesc">${p.sum}</p><ul>${p.tags.slice(0,3).map(t=>`<li>${t}</li>`).join('')}<li class="cat">${p.c}</li></ul></div></a>`).join('');

function pairGrid(){const vis=[...grid.querySelectorAll('.card:not(.hide)')];grid.querySelectorAll('.card').forEach(c=>c.classList.remove('has-r'));for(let i=0;i+1<vis.length;i+=2)vis[i].classList.add('has-r')}
pairGrid();
filt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;filt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b));grid.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide',b.dataset.c!="All"&&c.dataset.c!=b.dataset.c));pairGrid()});

/* ---------- Jurong Port recruiter architecture & ownership showcase ---------- */
const JP_FLOWS={
 booking:{label:'Berth Booking Flow',path:'Web App (GraphQL / REST) → API Gateway → BFF (Spring Security) → Booking & DSL (ECS Fargate) → Oracle / PostgreSQL + Redis → Kafka',
  note:'End-to-end reservation flow: BFF enforces Spring Security authentication before Spring Boot microservices on AWS ECS Fargate persist berth records to Oracle/PostgreSQL, refresh Redis, and publish booking events to Apache Kafka.',
  nodes:['web','apigw','bff','booking','dsl','kafka','oracle','pg','redis'],
  edges:['e-web-gw','e-gw-bff','e-bff-book','e-bff-dsl','e-book-kafka','e-dsl-ora','e-ora-pg','e-dsl-redis']},
 serverless:{label:'AWS Serverless (SNS · SQS · Lambda)',path:'Booking Service (ECS Fargate) → AWS SNS → SQS → AWS Lambda Workers + Apache Kafka',
  note:'Asynchronous event-driven workflows on AWS: Booking Service fans out notifications and downstream tasks through SNS/SQS to AWS Lambda workers so partner workflows scale independently without slowing down core bookings.',
  nodes:['booking','kafka','sns','lambda'],
  edges:['e-book-kafka','e-book-sns','e-sns-lam']},
 cache:{label:'Berth Availability Read',path:'Web App (GraphQL) → API Gateway → BFF (Spring Security) → Berth Service (ECS Fargate) → Redis Cache (Oracle fallback)',
  note:'High-frequency berth schedule queries resolve through Redis caching first with clean fallback to tuned Oracle berth schemas — built alongside UI/UX, QA, and Product teams for responsive port operations.',
  nodes:['web','apigw','bff','berth','redis','oracle'],
  edges:['e-web-gw','e-gw-bff','e-bff-berth','e-berth-redis','e-berth-ora']}
};
const JP_NODES={
 web:['Web App · REST & GraphQL','Boat booking and berth management interface delivered with UI/UX designers and integrated via GraphQL and REST APIs.'],
 apigw:['AWS API Gateway','Managed AWS edge entrypoint routing REST and GraphQL requests into the secured BFF boundary.'],
 bff:['BFF Service · Spring Security','Backend-for-Frontend pattern isolating authentication, authorization (Spring Security), and client-tailored aggregation.'],
 booking:['Booking Service · AWS ECS Fargate','Containerized Core Java / Spring Boot microservice handling vessel booking transactions and event publishing.'],
 berth:['Berth Service · AWS ECS Fargate','Containerized Spring Boot microservice managing real-time berth availability, schedules, and Redis-backed reads.'],
 dsl:['DSL Services · Domain Service Layer','Domain Service Layer encapsulating core port business rules, Spring Security authorization, and data orchestration.'],
 kafka:['Apache Kafka · Event Streaming','Distributed event backbone keeping booking, berth, and port services synchronized in real time.'],
 sns:['AWS SNS · SQS','Managed pub/sub fan-out (SNS) and durable queues (SQS) powering reliable asynchronous workflows.'],
 lambda:['AWS Lambda · Serverless Integrations','Serverless workers triggered by SNS/SQS for decoupled async event processing with zero server overhead.'],
 oracle:['Oracle DB · Berth & Booking Schemas','Designed relational schemas for berth availability and booking lifecycles with performance optimization.'],
 pg:['PostgreSQL · Domain Persistence','Relational database supporting microservices storage alongside Oracle.'],
 redis:['Redis Cache · Availability Optimization','In-memory caching layer accelerating berth availability lookups and reducing load on Oracle.']
};
function portShowcase(){
 const z=(x,y,w,h,t)=>`<g class="jp-zone"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><text x="${x+12}" y="${y+18}">${t}</text></g>`;
 const nd=(id,x,y,w,h,t,s,hl)=>`<g class="jp-node${hl?' core':''}" data-node="${id}" tabindex="0" role="button" aria-label="${t} ${s}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/><text class="nt" x="${x+w/2}" y="${y+h/2-(s?4:-4)}" text-anchor="middle">${t}</text>${s?`<text class="ns" x="${x+w/2}" y="${y+h/2+12}" text-anchor="middle">${s}</text>`:''}</g>`;
 const ed=(id,d)=>`<path class="jp-e" id="${id}" data-edge="${id}" d="${d}"/>`;
 const edges=[
  ['e-web-gw','M86 138 V194'],['e-gw-bff','M150 220 C177 220 177 166 204 166'],
  ['e-bff-book','M332 166 C360 166 360 79 388 79'],['e-bff-berth','M332 166 H388'],['e-bff-dsl','M332 166 C360 166 360 253 388 253'],
  ['e-book-kafka','M544 79 C583 79 583 62 622 62'],['e-book-sns','M544 79 C583 79 583 121 622 121'],['e-sns-lam','M746 121 H772'],
  ['e-berth-ora','M544 166 C583 166 583 218 622 218'],['e-berth-redis','M544 166 C583 166 583 276 622 276'],
  ['e-dsl-ora','M544 253 C583 253 583 230 622 230'],['e-dsl-redis','M544 253 C583 253 583 288 622 288'],['e-ora-pg','M752 225 H766']
 ];
 const svg=`<svg class="jp-svg" viewBox="0 0 920 330" role="img" aria-label="Interactive Jurong Port backend architecture at Codigo showing Web App, AWS API Gateway, BFF with Spring Security, Spring Boot microservices on ECS Fargate, Kafka, AWS SNS SQS Lambda, Oracle, PostgreSQL, and Redis">
  <defs><marker id="jp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6ea8fe"/></marker></defs>
  ${z(10,10,152,310,'CLIENT & EDGE')}
  ${z(192,10,152,310,'SECURITY & BFF')}
  ${z(374,10,184,310,'AWS ECS FARGATE')}
  ${z(608,10,302,148,'ASYNC EVENTS & SERVERLESS')}
  ${z(608,172,302,148,'DATABASE & CACHING')}
  ${edges.map(([id,d])=>ed(id,d)).join('')}
  <g class="jp-pkts">${edges.map(([id],k)=>`<circle class="jp-pkt" data-edge="${id}" r="2.6"><animateMotion dur="${1.9+(k%4)*.28}s" begin="-${k*.35}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join('')}</g>
  ${nd('web',22,86,128,52,'Web App','REST · GraphQL')}
  ${nd('apigw',22,194,128,52,'API Gateway','AWS Edge')}
  ${nd('bff',204,136,128,60,'BFF Service','Spring Security',1)}
  ${nd('booking',388,52,156,54,'Booking Service','Spring Boot',1)}
  ${nd('berth',388,139,156,54,'Berth Service','Spring Boot',1)}
  ${nd('dsl',388,226,156,54,'DSL Services','Domain Layer',1)}
  ${nd('kafka',622,40,274,44,'Apache Kafka','Event Streaming')}
  ${nd('sns',622,98,124,46,'AWS SNS · SQS','Async Fan-out')}
  ${nd('lambda',772,98,124,46,'AWS Lambda','Serverless Jobs')}
  ${nd('oracle',622,202,130,46,'Oracle DB','Berth Schemas')}
  ${nd('pg',766,202,130,46,'PostgreSQL','Service Store')}
  ${nd('redis',622,260,274,46,'Redis Cache','Berth Availability Cache')}
 </svg>`;
 return `<div class="jp-show" id="jpShow">
  <div class="jp-head">
   <div class="jp-tabs" role="tablist" aria-label="Architecture flows">
    ${Object.entries(JP_FLOWS).map(([k,v],idx)=>`<button type="button" role="tab" data-flow="${k}" aria-selected="${!idx}">${v.label}</button>`).join('')}
   </div>
   <span class="jp-badge">Click any service to inspect</span>
  </div>
  <div class="jp-canvas">${svg}</div>
  <div class="jp-foot">
   <p class="jp-path" id="jpPath"></p>
   <p class="jp-note" id="jpNote"></p>
  </div>
 </div>
 <div class="jp-own" aria-label="End-to-end engineering ownership">
  <div class="jp-oc"><span>01 · APIs &amp; Microservices</span><b>Core Java · Spring Boot</b><p>Booking, Berth, BFF &amp; DSL services exposed via REST APIs and GraphQL.</p></div>
  <div class="jp-oc"><span>02 · AWS Cloud &amp; Serverless</span><b>ECS Fargate · Lambda · SNS/SQS</b><p>Containerized services on Fargate with API Gateway and SNS/SQS async flows.</p></div>
  <div class="jp-oc"><span>03 · Streaming &amp; Data</span><b>Kafka · Oracle · PostgreSQL · Redis</b><p>Event streaming with Kafka, berth/booking schemas in Oracle, caching in Redis.</p></div>
  <div class="jp-oc"><span>04 · Security &amp; Delivery</span><b>Spring Security · Cross-Team</b><p>Remote from Bangkok collaborating with UI/UX, QA, Engineering &amp; Product Managers.</p></div>
 </div>`;
}
function initPortShowcase(){
 const box=document.getElementById('jpShow');if(!box)return;
 const tabs=[...box.querySelectorAll('.jp-tabs button')],nodes=[...box.querySelectorAll('.jp-node')],edges=[...box.querySelectorAll('.jp-e')],pkts=[...box.querySelectorAll('.jp-pkt')],pathEl=document.getElementById('jpPath'),noteEl=document.getElementById('jpNote');
 function setFlow(key){
  const f=JP_FLOWS[key];if(!f)return;
  tabs.forEach(b=>b.setAttribute('aria-selected',b.dataset.flow==key));
  nodes.forEach(n=>{const on=f.nodes.includes(n.dataset.node);n.classList.toggle('on',on);n.classList.toggle('dim',!on);n.classList.remove('pick')});
  edges.forEach(e=>{const on=f.edges.includes(e.dataset.edge);e.classList.toggle('on',on);if(on)e.setAttribute('marker-end','url(#jp-arr)');else e.removeAttribute('marker-end')});
  pkts.forEach(p=>p.classList.toggle('on',f.edges.includes(p.dataset.edge)));
  pathEl.textContent=f.path;noteEl.textContent=f.note;
 }
 function inspectNode(id){
  const info=JP_NODES[id];if(!info)return;
  nodes.forEach(n=>{const hit=n.dataset.node==id;n.classList.toggle('pick',hit);n.classList.toggle('on',hit);n.classList.toggle('dim',!hit)});
  edges.forEach(e=>{e.classList.remove('on');e.removeAttribute('marker-end')});
  pkts.forEach(p=>p.classList.remove('on'));
  tabs.forEach(b=>b.setAttribute('aria-selected','false'));
  pathEl.textContent=info[0];noteEl.textContent=info[1];
 }
 tabs.forEach(b=>b.addEventListener('click',()=>setFlow(b.dataset.flow)));
 nodes.forEach(n=>{
  n.addEventListener('click',()=>inspectNode(n.dataset.node));
  n.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();inspectNode(n.dataset.node)}});
 });
 setFlow('booking');
}

/* ---------- work detail pages (#work-<id>) ---------- */
const det=document.getElementById('detail'),main=document.getElementById('main');
function detail(p){
 const i=P.indexOf(p),pv=P[(i+P.length-1)%P.length],nx=P[(i+1)%P.length];
 const arch=p.id=='port'?portShowcase():`<div class="arch">${p.arch.map((col,k)=>`${k?'<span class="ar" aria-hidden="true">→</span>':''}<div class="col${k==p.hl?' hl':''}">${col.map(b=>`<div class="box">${b}</div>`).join('')}</div>`).join('')}</div>`;
 const row=(label,body,w)=>`<section class="pd-row${w?' pd-wide':''}"><h2 class="pd-l">${label}</h2><div class="pd-r">${body}</div></section>`;
 const rules=a=>`<ul class="pd-list">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 const resps=a=>`<ul class="pd-list pd-resp">${a.map(([k,v])=>`<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul>`;
 const meta=p.company
  ?`<div><dt>Company</dt><dd>${p.company}</dd></div><div><dt>Client</dt><dd>${p.client}</dd></div><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Period</dt><dd>${p.period}</dd></div>`
  :`<div><dt>Client</dt><dd>${p.client}</dd></div><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Period</dt><dd>${p.period}</dd></div><div><dt>Type</dt><dd>${p.c}</dd></div>`;
 const card=(q,dir)=>`<a class="pd-card" href="#work-${q.id}"><div class="pd-th">${mock(q)}</div><div class="pd-cb"><h3>${q.t} <span aria-hidden="true">↗</span></h3><p>${q.company?`${q.company.split(' – ')[0]} · Client: ${q.client}`:q.client}</p></div><span class="sr-only">${dir} project</span></a>`;
 return `<div class="pd">
 <div class="pd-top"><a class="back" href="#work">← All work</a><span class="pd-l">${p.c}</span></div>
 <header class="pd-hero"><h1>${p.t}</h1><p>${p.sum}</p>
  ${p.link?`<p><a class="btn" href="${p.link}" target="_blank" rel="noopener">View on GitHub ↗</a></p>`:''}</header>
 <dl class="pd-meta">${meta}</dl>
 <div class="pd-img">${mock(p).replace('preserveAspectRatio="xMidYMid slice"','preserveAspectRatio="xMidYMid meet"')}<p class="note">Sample mockup image.</p></div>
 ${row('Challenge',`<p class="pd-lead">${p.ch}</p>`)}
 ${p.resp?row('Key responsibilities',resps(p.resp)):row('What I built',rules(p.built))}
 ${row(p.id=='port'?'System architecture & ownership':'Architecture',arch,1)}
 ${row('Highlights',rules(p.hls))}
 ${row('Technical environment',`<ul class="pd-tools">${p.tags.map(t=>`<li>${t}</li>`).join('')}</ul>`)}
 <div class="pd-pn" role="navigation" aria-label="More projects"><div class="pd-pnh"><a href="#work-${pv.id}">← Previous project</a><a href="#work-${nx.id}">Next project →</a></div>
  <div class="pd-cards">${card(pv,'Previous')}${card(nx,'Next')}</div></div>
 </div>`;
}
function route(){
 const h=location.hash.slice(1),p=P.find(x=>"work-"+x.id==h);
 if(p){det.innerHTML=detail(p);if(p.id=='port')initPortShowcase();det.hidden=false;main.hidden=true;scrollTo(0,0);document.title=p.t+" · Ban Bann"}
 else{const was=main.hidden;det.hidden=true;main.hidden=false;document.title="Ban Bann · Backend Engineer";if(was&&h){const el=document.getElementById(h);if(el)el.scrollIntoView()}}
}
addEventListener('hashchange',route);route();

const E=[
 {r:"Senior Backend Developer @ Codigo",y:"Sep 2025 – Now",m:"Codigo – The Mobile App Company · Client: Jurong Port Pte Ltd (Singapore) · Remote from Bangkok",b:["Developing boat booking and berth management backend for Singapore's leading multipurpose port","Built Core Java & Spring Boot microservices with Apache Kafka event streaming, REST APIs and GraphQL","Deployed containerized services on AWS ECS Fargate; serverless async flows with Lambda, API Gateway and SNS/SQS","Implemented BFF and DSL services with Spring Security; designed Oracle schemas with Redis caching","Collaborated with UI/UX designers, QA engineers, engineering managers and product managers on end-to-end delivery"],t:["Core Java","Spring Boot","Kafka","REST","GraphQL","ECS Fargate","Lambda","API Gateway","SNS / SQS","Spring Security","BFF / DSL","Oracle","PostgreSQL","Redis"]},
 {r:"Product Engineer @ SISTIC.com",y:"Feb 2022 – Aug 2025",m:"Enterprise ticketing platform, Singapore · Remote",b:["Built e-ticketing, events, sales, venues and fee modules for clients like MBS and Jewel","Microservices and REST APIs with RabbitMQ for third-party integrations","Cut query response time by 90%, handling 1,000+ concurrent users with Redis and native SQL","Production support and stability during high-traffic events; JasperReports reporting"],t:["Spring MVC","Spring Boot","Hibernate","REST","RabbitMQ","Redis","Oracle","GCP Graylog","JasperReports","Jenkins","Docker"]},
 {r:"Software Engineer @ Advent-Soft",y:"Feb 2020 – Jan 2022",m:"E-commerce for Southeast Asian markets",b:["API solutions connecting mobile and web e-commerce","Cart, purchase, membership and reporting features","Bug fixing, optimisation, and mentoring junior developers"],t:["Java","Spring Boot","Hibernate","REST","MySQL","JasperReports","jQuery"]},
 {r:"Junior Software Engineer @ Thuriya ACE",y:"Jan 2018 – Jan 2020",m:"Insurance systems for Myanmar's financial sector",b:["Customised GGI and FNI insurance projects to client needs","Production support, bug fixing and client training","Performance and business reports with JasperReports"],t:["Java","JSF","Spring MVC","Hibernate","MSSQL","JasperReports"]}
];
const ex=document.getElementById('exp');ex.className='tl';
const LG={"Codigo":["Co","#7c3aed"],"SISTIC.com":["S","#e11d48"],"Advent-Soft":["AS","#0d9488"],"Thuriya ACE":["TA","#2563eb"]};
ex.innerHTML=E.map((e,i)=>{const [role,co]=e.r.split(" @ ");const [y1,y2]=e.y.split(" – ");return `<article class="tl-i${i?'':' now'}"><div class="tl-d"><b>${y2}</b><span>${y1}</span></div><div class="tl-r" aria-hidden="true"><i></i></div><div class="tl-c"><div class="tl-h">${LG[co]?`<span class="lg lg-lg" style="--c:${LG[co][1]}" aria-hidden="true">${LG[co][0]}</span>`:''}<h3>${role} <span>@ ${co}</span></h3></div><p class="tl-m">${e.m}</p><ul>${e.b.map(x=>`<li>${x}</li>`).join('')}</ul><div class="chips">${e.t.map(x=>`<span>${x}</span>`).join('')}</div></div></article>`}).join('');
ex.insertAdjacentHTML('beforeend','<div class="tl-fill" aria-hidden="true"></div>');
const tlFill=ex.querySelector('.tl-fill'),tlItems=[...ex.querySelectorAll('.tl-i')];
function tlUpdate(){const r=ex.getBoundingClientRect(),dots=tlItems.map(i=>i.querySelector('.tl-r i').getBoundingClientRect());
 const x=dots[0].left+dots[0].width/2-r.left,top=dots[0].top+dots[0].height/2-r.top,end=dots[dots.length-1].top+dots[dots.length-1].height/2-r.top;
 const y=Math.min(Math.max(innerHeight*.55-r.top,top),end);
 tlFill.style.cssText=`left:${x-1}px;top:${top}px;height:${y-top}px`;
 tlItems.forEach((it,i)=>it.classList.toggle('on',dots[i].top+dots[i].height/2-r.top<=y+1))}
addEventListener('scroll',tlUpdate,{passive:true});addEventListener('resize',tlUpdate);tlUpdate();

const S=[
 ["Backend","8+ years","Core Java, Spring Boot, Spring MVC, Hibernate, REST, GraphQL, Spring Security, JWT"],
 ["Cloud","AWS certified","ECS Fargate, Lambda, API Gateway, SNS, SQS, GCP"],
 ["Data & messaging","4+ years","Oracle, PostgreSQL, MySQL, MSSQL, Redis, Redisson, Kafka, RabbitMQ"],
 ["DevOps & tools","4+ years","Docker, Jenkins CI/CD, Git, Graylog, Splunk, Jira, JasperReports, Quartz"]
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
 if(fig&&hub&&seq&&lg){
  const NS='http://www.w3.org/2000/svg';
  /* nodes: [id, wideLabel, midLabel, narrowLabel] */
  const CO={
   codigo:{name:'Codigo',tag:'Berth booking',color:'#6ea8fe',
    hubSub:'ECS Fargate · Kafka · SNS/SQS',seqSub:'GraphQL → SNS / SQS',total:31,
    hub:['Spring Boot','ECS Fargate · DSL','ECS Fargate'],
    L:[['web','Web · GraphQL','Web · GraphQL','GraphQL'],['apigw','API Gateway','API Gateway','API GW'],['bff','BFF · Spring Security','BFF · Security','BFF · Auth']],
    R:[['kafka','Kafka','Kafka','Kafka'],['sns','AWS SNS · SQS','AWS SNS · SQS','SNS · SQS'],['lambda','AWS Lambda','AWS Lambda','Lambda'],['db','Oracle · PostgreSQL','Oracle · PG','Oracle · PG'],['redis','Redis','Redis','Redis']],
    lanes:[['API Gateway','API GW'],['BFF · Auth','BFF'],['Spring Boot','Booking'],['Kafka','Kafka'],['SNS · SQS','SNS/SQS']],
    steps:[
     {f:0,t:1,l:'bookBerth (GQL)',log:'api-gw: POST /graphql → mutation bookBerth("B3")',e:['web','apigw']},
     {f:1,t:2,l:'JWT + BFF',log:'bff: Spring Security verified JWT → ECS Fargate DSL',e:['bff']},
     {f:2,t:3,l:'berth.booked',log:'kafka: berth.booked → Oracle, PostgreSQL & Redis updated',e:['kafka','db','redis']},
     {f:2,t:4,l:'SNS → SQS',log:'aws: SNS fan-out → SQS queue → Lambda async workflow',e:['sns','lambda']},
     {f:2,t:1,l:'201 Created',r:1,log:'oracle: berth B3 reserved · redis cache refreshed',e:['db','redis']},
     {f:1,t:0,l:'OK · confirmed',r:1,log:'200 OK  berth B3 confirmed · ECS Fargate',e:['web','apigw']}]},
   sistic:{name:'SISTIC',tag:'Ticket checkout',color:'#f07186',
    hubSub:'Spring Boot · RabbitMQ · Redis',seqSub:'REST → Redis → Oracle',total:18,
    hub:['Spring Boot · MVC','Hibernate · Docker','Hibernate'],
    L:[['web','Web · Box office','Box office','Box office'],['rest','REST APIs','REST APIs','REST APIs'],['partner','Partner systems','Partner systems','Partners']],
    R:[['redis','Redis cache','Redis cache','Redis'],['oracle','Oracle · Native SQL','Oracle · SQL','Oracle SQL'],['rabbit','RabbitMQ','RabbitMQ','RabbitMQ'],['jasper','JasperReports','JasperReports','Jasper'],['gray','GCP Graylog','GCP Graylog','Graylog']],
    lanes:[['Box office','Web'],['Spring API','API'],['Redis','Redis'],['Oracle SQL','Oracle'],['RabbitMQ','RabbitMQ']],
    steps:[
     {f:0,t:1,l:'POST /orders',log:'rest: POST /api/orders · MBS & Jewel (1,000+ users)',e:['web','rest']},
     {f:1,t:2,l:'GET seatmap',log:'redis: seat map cache hit 1ms · zero DB bottleneck',e:['redis']},
     {f:1,t:3,l:'native SQL',log:'oracle: native SQL + Hibernate commit (90% faster)',e:['oracle']},
     {f:1,t:4,l:'order.paid',log:'rabbitmq: order.paid → partner sync & JasperReports',e:['rabbit','partner','jasper']},
     {f:3,t:1,l:'Graylog · PDF',r:1,log:'graylog: GCP Graylog logged · Jenkins & Docker CI/CD',e:['gray']},
     {f:1,t:0,l:'200 e-ticket',r:1,log:'200 OK  e-ticket PDF issued · 1,000+ concurrent stable',e:['web','rest']}]}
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
   const d=C(),uid=++svgUid,tier=W<400?3:W<485?2:1,nw=Math.round(Math.min(148,Math.max(92,W*.27))),nh=29,hw=Math.round(Math.min(156,Math.max(106,W*.28))),hh=58,cx=W/2,cy=H/2,px=2;
   const pos=(n,i)=>H*(i+1)/(n+1);
   const curve=(x1,y1,x2,y2)=>{const m=(x1+x2)/2;return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`};
   const box=([id,w,m,s],x,y,idx)=>`<g class="hn" data-id="${id}" style="--d:${idx}"><rect x="${x}" y="${y-nh/2}" width="${nw}" height="${nh}" rx="6"/><text x="${x+nw/2}" y="${y+4.5}" text-anchor="middle">${tier===3?s:tier===2?m:w}</text></g>`;
   let e='',p='',n='',delay=0;
   d.L.forEach((item,i)=>{const y=pos(d.L.length,i),eid=`he-${co}-${uid}-${item[0]}`;e+=`<path class="he" id="${eid}" data-id="${item[0]}" d="${curve(px+nw,y,cx-hw/2,cy)}"/>`;n+=box(item,px,y,delay++)});
   d.R.forEach((item,i)=>{const y=pos(d.R.length,i),eid=`he-${co}-${uid}-${item[0]}`;e+=`<path class="he" id="${eid}" data-id="${item[0]}" d="${curve(cx+hw/2,cy,W-px-nw,y)}"/>`;n+=box(item,W-px-nw,y,delay++)});
   [...d.L,...d.R].forEach(([id],i)=>{p+=`<circle class="hp" r="2.8"><animateMotion dur="${2.2+i*.25}s" begin="-${i*.45}s" repeatCount="indefinite"><mpath href="#he-${co}-${uid}-${id}"/></animateMotion></circle>`});
   n+=`<g class="hh" style="--d:2"><rect x="${cx-hw/2}" y="${cy-hh/2}" width="${hw}" height="${hh}" rx="8"/><text x="${cx}" y="${tier===3?cy+5:cy-3}" text-anchor="middle">${d.hub[0]}</text>${tier===3?'':`<text class="sub" x="${cx}" y="${cy+16}" text-anchor="middle">${tier===2?d.hub[2]:d.hub[1]}</text>`}</g>`;
   swapSvg(hub,`<svg xmlns="${NS}" width="${W}" height="${H}">${e}${p}${n}</svg>`,anim);
   mark();
  }
  function drawSeq(anim=false){
   const W=seq.clientWidth,H=seq.clientHeight;if(!W)return;
   const d=C(),uid=++svgUid,sm=W<460,pad=Math.round(Math.max(36,Math.min(54,W*.10))),gap=(W-2*pad)/(d.lanes.length-1),xs=d.lanes.map((_,i)=>pad+i*gap);
   const bw=Math.round(Math.min(96,gap-6)),top=8,bh=30,y0=top+bh+26,dy=(H-y0-14)/(d.steps.length-1),mid=`sq-a-${co}-${uid}`;
   let o=`<defs><marker id="${mid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${d.color}"/></marker></defs>`;
   xs.forEach((x,i)=>{o+=`<line class="sl" x1="${x}" y1="${top+bh}" x2="${x}" y2="${H-4}"/><g class="sh" data-lane="${i}" style="--d:${i}"><rect x="${x-bw/2}" y="${top}" width="${bw}" height="${bh}" rx="6"/><text x="${x}" y="${top+19.5}" text-anchor="middle">${d.lanes[i][sm?1:0]}</text></g>`});
   d.steps.forEach((s,i)=>{const y=y0+i*dy,x1=xs[s.f],x2=xs[s.t],dir=x2>x1?1:-1,lx=Math.min(x1,x2)+8;
    o+=`<g class="sm${s.r?' ret':''}" data-i="${i}"><line x1="${x1+dir*3}" y1="${y}" x2="${x2-dir*3}" y2="${y}" marker-end="url(#${mid})"/><text x="${lx}" y="${y-7}">${s.l}</text></g>`});
   swapSvg(seq,`<svg xmlns="${NS}" width="${W}" height="${H}">${o}</svg>`,anim);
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
const navLinks=[...document.querySelectorAll('#navLinks a[data-sec]')],navLine=document.getElementById('navLine');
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
   if(sec&&sec.getBoundingClientRect().top<=cut)id=a.dataset.sec;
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
 if(has("open","hire","hiring","available","job","role","freelance"))return["Yes. Ban Bann is open to senior backend roles. He's based in Bangkok and already works remotely with teams in Singapore. Email: heinko9416@gmail.com",["Contact","#contact"]];
 if(has("aws","cloud","lambda","fargate","serverless"))return["Yes. He's an AWS Certified Developer – Associate. At Jurong Port he runs services on ECS Fargate and builds serverless flows with Lambda, API Gateway, SNS and SQS.",["See the port project","#work-port"]];
 if(has("sistic","ticket","90%"))return["At SISTIC (Feb 2022 – Aug 2025) he built e-ticketing, events, sales and fee modules for clients like Marina Bay Sands and Jewel. He cut query response time by 90% and kept the platform stable for 1,000+ concurrent users.",["Open case study","#work-ticket"]];
 if(has("kafka","rabbit","redis","message","event"))return["He uses Kafka for event streaming (Jurong Port, his Booking API), RabbitMQ for integrations at SISTIC, and Redis for caching and distributed locks (Redisson)."];
 if(has("stack","skill","tech","java","spring","language","database","sql"))return["Core Java and Spring Boot (8+ years), plus Spring MVC, Hibernate, REST and GraphQL. Data: Oracle, PostgreSQL, MySQL, MSSQL. Messaging: Kafka, RabbitMQ, Redis. Cloud: AWS. Tools: Docker, Jenkins, Git, Graylog, Splunk.",["See expertise","#expertise"]];
 if(has("project","work","portfolio","github","booking"))return["Highlights: berth booking for Jurong Port, Singapore's SISTIC ticketing platform, e-commerce APIs, insurance systems, and an open-source Booking System API on GitHub.",["Browse projects","#work"]];
 if(has("experience","year","company","career","worked","codigo"))return["8+ years: Codigo (Jurong Port, 2025 – now), SISTIC (2022 – 2025), Advent-Soft (2020 – 2022) and Thuriya ACE (2018 – 2020).",["See experience","#experience"]];
 if(has("contact","email","reach","phone","linkedin"))return["Email heinko9416@gmail.com, or find him on LinkedIn (linkedin.com/in/heinkolatt).",["Contact","#contact"]];
 if(has("where","location","based","live","bangkok","remote","relocat"))return["He's based in Bangkok, Thailand, and works remotely with teams in Singapore."];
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
}