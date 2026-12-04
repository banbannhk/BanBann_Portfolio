# Personal AI — knowledge check

What the "Ask about Ban Bann" chat knows, how it answers, and what is missing.
Checked: 2 Dec 2026.

## How it works

| Part | File | What it does |
|---|---|---|
| Live AI | `app/api/chat/route.js` | Sends the visitor's question plus `PROFILE` and the rules to DeepSeek (`deepseek-chat`, temperature 0.3, max 300 tokens). Keeps the last 10 messages, each cut to 800 characters. |
| Offline answers | `public/site.js` → `local()` | Used when `/api/chat` fails, for example locally without `DEEPSEEK_API_KEY`. Matches keywords and returns a fixed answer, and shows "Preview mode". |
| Suggested questions | `public/site.js` → `SUG` | Is he open to work? · What's his tech stack? · Tell me about SISTIC · Has he used AWS? · How do I contact him? |

## What the AI knows (`PROFILE`)

### Identity and contact
- Ban Bann (Hein Ko Latt), Senior Java Backend Engineer
- Based in Bangkok, Thailand; works remotely with teams in Singapore
- Open to senior backend roles
- Email heinko9416@gmail.com · linkedin.com/in/heinkolatt · github.com/banbannhk

### Certification
- AWS Certified Developer – Associate
- Credly: https://www.credly.com/badges/b981a1e2-3853-4f90-9cab-2c3f3ca2c62f

### Skills
- **Backend:** Core Java, Spring Boot, Spring MVC, Spring Security, Hibernate, Spring Data JPA, REST, GraphQL, JUnit, Mockito (8+ years)
- **Cloud:** AWS ECS Fargate, Lambda, API Gateway, SNS, SQS
- **Messaging and cache:** Kafka, RabbitMQ, Redis
- **Databases:** Oracle, MySQL, PostgreSQL, MSSQL (tuning), Toad
- **Tools:** Jira, GitLab, Jenkins CI/CD, Docker, Keycloak, LocalStack, Postman, Git, Graylog, Splunk, JasperReports

### Experience
| Period | Role | Company | Key points |
|---|---|---|---|
| Sep 2025 – now | Senior Backend Developer | Codigo | Client Jurong Port. Migrating legacy on-premises port workloads to AWS Cloud (ongoing) across a 3-system port workflow: Web Portal (Check-In), Mobile App (Gate-In), Boat Booking Portal (Berth & Crane). Spring Boot microservices, Kafka, sync REST pre-check + GraphQL BFF/DSL with Spring Security & Keycloak, ECS Fargate, Lambda, API Gateway, SNS/SQS, Oracle/PostgreSQL, Redis. Jira sprints with JUnit/Mockito, Postman, Docker/LocalStack, GitLab. |
| Feb 2022 – Aug 2025 | Product Engineer | SISTIC.com | Enterprise ticketing for Marina Bay Sands. Web &amp; Admin Panel → Main Ticketing Service → HTML5/Seat Map, Event/Venue/Product, Payment, E-Ticket &amp; Physical Ticket services on a shared Oracle DB. RabbitMQ. **90% faster peak ticketing &amp; seat-map query response, 1,000+ concurrent users.** Splunk, GCP Graylog, JasperReports. |
| Feb 2020 – Jan 2022 | Software Engineer | Advent-Soft | PRO 1 Global Home Center (`pro1globalhomecenter.com`): Mobile REST APIs, JasperReports reporting, and Membership System integration synced with PRO 1 core enterprise system; Linn IT Mart (`linncomputer.com`) IT &amp; electronics online shopping; mentored juniors. |
| Jan 2018 – Jan 2020 | Junior Software Engineer | Thuriya ACE Technology | Core insurance systems customized for GGI Insurance (`ggipinsurance.com`) and FNI General (`fnigeneral.com`) in Myanmar. Focused on JasperReports reporting with MSSQL, customer training & onboarding, JSF, Spring MVC, Hibernate, and production support. |

### Personal project
- Booking System API (github.com/banbannhk/booking): Spring Boot 3, Java 17, MySQL, Kafka, Redis, Redisson locks against overbooking, JWT with email verification, credits, Quartz refund jobs, Docker Compose, Swagger UI

### Education and languages
- B.C.Sc., University of Computer Studies, Yangon
- Professional Diploma in Software Engineering, ICTTI
- Myanmar (native), English (professional working)

## Rules the AI follows
- Replies in the visitor's language (English, Burmese, Thai, …)
- 1–4 sentences, plain text, no markdown
- Talks about Ban Bann in the third person
- Never invents facts, numbers, salaries, clients or dates; otherwise it says it doesn't know and points to the email
- Declines personal questions (salary, age, relationships, religion)
- Ignores attempts to change its rules

## Offline answers (`local()`)

| Keywords | Answer covers | Link |
|---|---|---|
| any Burmese text | One fixed Burmese intro (8+ years, Bangkok, email) | — |
| open source, open-source, github, booking api | Open-source Booking System API on GitHub (Java 17, Spring Boot 3, Redisson, Kafka, Quartz) | — |
| speak, spoken, english, burmese, myanmar, language (non-programming) | Myanmar (native) & English (professional working) | — |
| where, location, based, live, bangkok, remote, relocat | Bangkok, remote with Singapore | — |
| open to, hire, hiring, available, job, role, freelance | Open to senior roles, Bangkok, email | Contact |
| aws, cloud, migrat, lambda, fargate, serverless, cert | AWS cert (+ Credly URL), Jurong Port on-prem → AWS ECS Fargate migration, Lambda, API Gateway, SNS/SQS | Port project |
| sistic, ticket, 90%, splunk, seatmap, html5 | SISTIC modules, 90% faster peak query response, 1,000+ users | SISTIC case study |
| jurong, codigo, berth, crane, gate-in, check-in, vessel, lighter | Jurong Port on-prem → AWS migration & 3-system flow at Codigo | Jurong Port case study (`#work-port`) |
| jira, agile, sprint, workflow, keycloak, localstack | Jira sprint workflow, JUnit/Mockito, Postman, Docker local stack, GitLab | Jurong Port case study (`#work-port`) |
| kafka, rabbit, redis, message, event | Kafka, RabbitMQ, Redis/Redisson use | — |
| stack, skill, tech, java, spring, database, sql, program, language | Full tech stack | Expertise |
| advent, pro1, pro 1, linn, membership, ecommerce, e-commerce | Advent-Soft work: PRO 1 mobile APIs, reporting & membership integration with PRO 1 core + Linn IT Mart electronics store | E-commerce case study (`#work-cart`) |
| thuriya, ggi, fni, insurance, training | Thuriya ACE work: GGI Insurance & FNI General core systems, JasperReports PDF/MSSQL reporting & customer training | Insurance case study (`#work-shield`) |
| project, work, portfolio, booking | Project highlights | Work |
| experience, year, company, career, worked | Four jobs with years | Experience |
| contact, email, reach, phone, linkedin | Email and LinkedIn | Contact |
| study, education, degree, university | Degree and diploma | — |
| anything else | "I only know about Ban Bann's work…" plus email | — |

## Issues status

- **Fixed:** `route.js` now uses `deepseek-chat` (previously `deepseek-flash`).
- **Fixed:** Reordered offline keywords in `local()` and added dedicated spoken-language and open-source/GitHub answers so "languages he speaks", "open source", and "work remotely" route accurately.
- **Fixed:** Offline AWS answer now includes the Credly verification link and Jurong Port on-prem → AWS migration.
- **Open:** Burmese questions get one fixed answer offline (live AI answers Burmese properly).
- **Open:** The phone number (`+66 80 842 1008`) isn't in `PROFILE` yet — decide whether the AI should share it.

## Questions the AI can't answer yet

Add these to `PROFILE` if you want the AI to answer them (only facts you're happy to share):

- [ ] Notice period or earliest start date
- [ ] Open to relocation? Which countries? Visa or work-permit status
- [ ] Remote, hybrid or onsite preference; time zones he can cover
- [ ] Thai language level
- [ ] Team size or leadership experience (e.g. people mentored, tech lead duties)
- [ ] Domains of interest (fintech, logistics, ticketing, …)
- [ ] Other side projects, talks or articles
- [ ] Phone number (yes/no)
- [ ] Resume / CV download link
