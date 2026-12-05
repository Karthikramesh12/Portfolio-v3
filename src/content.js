// Site copy and case-study data.
// Facts come from Karthik's resume and the project repos (vega-infra, Collab Editor, chess_game);
// nothing is invented. Terminal blocks are labelled illustrative in the UI.

export const PROFILE = {
  name: "Karthik Ramesh",
  first: "Karthik",
  role: "Freelance backend & cloud engineer",
  city: "Bengaluru",
  cityCode: "BLR",
  timeZone: "Asia/Kolkata",
  email: "karthik@karthik-ramesh.dev",
  availability: "Taking new projects now",
  links: [
    { label: "GitHub", href: "https://github.com/Karthikramesh12" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/karthik-ramesh-1b50a62ba/" },
    { label: "Resume", href: "/resume.pdf" },
  ],
};

export const PITCH =
  "I build SaaS backends, payment flows and cloud infrastructure that hold up with real users.";

export const PROOF = [
  { value: "3,000+", label: "students on a live multi-tenant ERP" },
  { value: "6+", label: "roles in one RBAC system" },
  { value: "3", label: "more schools onboarding" },
  { value: "70%", label: "lift in visitor engagement" },
];

export const SERVICES = [
  {
    title: "Backend & APIs",
    body: "Node.js and PostgreSQL services, multi-tenant data models, auth and role-based access, background jobs that never block the UI.",
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
  },
  {
    title: "Payments & billing",
    body: "Checkout, subscriptions and trial-to-paid flows with signature-verified webhooks, so every payment is accounted for.",
    stack: ["Razorpay", "Webhooks", "Plans & billing"],
  },
  {
    title: "Cloud & infrastructure",
    body: "AWS set up as code with Terraform: repeatable environments, load-balanced app servers, managed databases, zero-downtime deploys you can rebuild.",
    stack: ["Terraform", "AWS", "Docker", "GitHub Actions"],
  },
];

export const HOW_I_WORK = [
  "A written PRD and an hour estimate before any code",
  "Hourly billing with a shared time log",
  "Weekly progress updates and a demo you can click",
];

export const PROJECTS = [
  {
    slug: "vega",
    index: "01",
    title: "Vega EduERP",
    kind: "Multi-tenant school management SaaS",
    year: "2026",
    status: "Live",
    oneLine: "School ERP running for 3,000+ students, with billing, roles and background jobs.",
    meta: [
      ["Problem", "Schools ran admissions, fees, timetables and ID cards across spreadsheets. Each school needs its own isolated data, and bulk jobs froze the app."],
      ["Role", "Backend developer at Ryo Forge: database design, API logic, AWS infrastructure in Terraform."],
      ["Stack", "Node.js, Express, PostgreSQL, Prisma, Redis, BullMQ, WebSockets, Docker"],
      ["Infra", "Terraform on AWS: VPC, load balancer, EC2 Auto Scaling, RDS, ElastiCache, S3, SSM, ECR, CloudWatch"],
      ["Payments", "Razorpay checkout and verified webhooks"],
      ["Result", "Live at 1 school (3,000+ students, 50+ staff). 3 more onboarding."],
    ],
    flows: [
      {
        title: "Follow a request",
        steps: [
          ["1", "A teacher opens their school's portal. The request reaches the load balancer over HTTPS, with certificates from AWS Certificate Manager."],
          ["2", "Host rules route it: the API domain to the API, each school's subdomain to the web app. Both run as Docker containers on the same Auto Scaling instances."],
          ["3", "The API reads and writes PostgreSQL 18 on RDS, in a private subnet that only the app's security group can reach."],
          ["4", "Heavy work (bulk imports, timetables, ID cards) is added to a BullMQ queue backed by Redis on ElastiCache, with TLS and an auth token. Two worker containers process the jobs."],
          ["5", "Files go to S3 through a VPC gateway endpoint, so they never cross the public internet, and come back as signed URLs."],
        ],
      },
      {
        title: "Follow a deploy",
        steps: [
          ["D1", "A release tag (v*) starts GitHub Actions. It assumes an IAM role through OIDC, so no AWS keys are stored anywhere."],
          ["D2", "It pushes the new image to ECR and records its tag in SSM Parameter Store."],
          ["D3", "An instance refresh starts a new instance. At boot it loads its settings from SSM, pulls the images and starts the API, two workers and the web app."],
          ["D4", "A launch hook holds the instance out of service until every container passes its health check. A drain hook then stops the old one gracefully: the API finishes its requests and workers hand back their jobs."],
        ],
      },
    ],
    sections: [
      {
        title: "Multi-tenant by design",
        body: "Every school is a tenant with its own isolated data. JWT authentication and role-based access cover 6+ roles, from admin to teacher to parent, so each person sees exactly what they should.",
      },
      {
        title: "Heavy jobs off the main thread",
        body: "Bulk Excel imports, timetable generation and ID-card batches run as BullMQ jobs on Redis, processed by their own worker containers. The UI stays responsive and shows live progress over WebSockets.",
      },
      {
        title: "Self-service billing",
        body: "Schools move from trial to paid on their own. Razorpay checkout, signature-verified webhooks and plans configured in the database, so pricing changes need no deploy.",
      },
      {
        title: "Infrastructure as code",
        body: "Twelve Terraform modules (network, load balancer, app, database, cache, secrets, monitoring and more) build dev, prod and a demo environment from the same code. State sits in a versioned, encrypted S3 bucket, and every change goes through plan before apply.",
      },
      {
        title: "Watched around the clock",
        body: "Thirteen CloudWatch alarms cover database CPU, storage and connections, cache memory and evictions, API errors and latency, and unhealthy targets. Each one emails the team through SNS.",
      },
    ],
    terminal: [
      "$ terraform -chdir=envs/prod plan",
      "  module.network        vpc · 2 subnets · 4 security groups",
      "  module.load_balancer  alb · 2 target groups · acm",
      "  module.app            launch template · auto scaling group",
      "  module.database       rds postgres 18 · 14-day restore",
      "  module.cache          elasticache redis · tls",
      "  module.monitoring     13 alarms → sns email",
      "",
      "deploy  v1.4.0   launch hook ✓   drain hook ✓",
    ],
    diagram: "vega",
  },
  {
    slug: "editor",
    index: "02",
    title: "Collaborative Editor",
    kind: "Server-authoritative real-time system",
    year: "2025",
    status: "Backend built",
    oneLine: "Many people editing one document at once, always ending in the same state.",
    meta: [
      ["Problem", "Concurrent edits arrive late, twice or out of order. Every client must still end up with the same document."],
      ["Role", "Sole developer: design, implementation, tests."],
      ["Stack", "Java, Spring Boot, STOMP over WebSocket, PostgreSQL, Flyway, React"],
      ["Auth", "JWT on every REST call and every WebSocket message, BCrypt passwords"],
      ["Testing", "JUnit tests for each rebase case: edits before, after and inside a delete"],
      ["Status", "Engine and REST API built. The React editor screen is in progress."],
    ],
    flows: [
      {
        title: "Follow an edit",
        steps: [
          ["1", "Client A sends an operation (insert, delete or replace) with its base version and a JWT over STOMP to /app/collab.operation."],
          ["2", "The gateway rejects it if the token is invalid. Otherwise the engine takes a per-document lock, so one document has one writer at a time."],
          ["3", "Duplicates are dropped: first the in-memory window of the last 500 operation IDs, then a unique index on op_log for anything older."],
          ["4", "If the operation was written against an older version, it is rebased over every operation applied since, shifting its position."],
          ["5", "It is applied to the in-memory document and the version goes up by one."],
          ["6", "It is appended to op_log in PostgreSQL. A BIGSERIAL sequence gives every operation a global order."],
          ["7", "The engine returns an ACK with the new version and sequence number."],
          ["8", "The ACK goes only to the sender, on its own session topic."],
          ["9", "The operation is broadcast to everyone subscribed to /topic/doc/{id}."],
        ],
      },
      {
        title: "Follow a cold document",
        steps: [
          ["A", "A document that is not in memory is loaded from its latest snapshot."],
          ["B", "Every op_log row after the snapshot's sequence number is replayed in order, rebuilding the content, version and duplicate window."],
          ["C", "Every 60 seconds, documents idle for 15 minutes are snapshotted and dropped from memory."],
        ],
      },
      {
        title: "Follow sign-in and sharing",
        steps: [
          ["R1", "Register and log in over REST. Passwords are hashed with BCrypt and the server returns a JWT. Sessions are stateless."],
          ["R2", "Create and list documents. The owner invites collaborators by username, and each invite stays PENDING until it is accepted or rejected."],
        ],
      },
    ],
    sections: [
      {
        title: "The server decides",
        body: "Clients send operations, the server orders them and holds the versioned document state, so every client converges to the same result.",
      },
      {
        title: "Built for bad networks",
        body: "An append-only operation log, a duplicate window and snapshot recovery handle out-of-order delivery, repeated messages and clients that drop and reconnect.",
      },
      {
        title: "Tested before integration",
        body: "The rebase rules have JUnit tests for every case: an insert before or after another insert, edits before, after and inside a deleted range, and several operations in a row.",
      },
    ],
    terminal: [
      "Duplicate op (memory): 7f3c…",
      "Rebased op 9a1e… from version 41 to current 43",
      "Persisted op 9a1e… doc 5d2b… version 44 seq 1288",
      "Loaded doc 5d2b… from snapshot v40 + 4 replayed ops",
      "Evicted idle doc 5d2b…",
    ],
    diagram: "editor",
  },
  {
    slug: "tryon",
    index: "03",
    title: "AI Virtual Try-on",
    kind: "MERN platform with ML inference",
    year: "2025",
    status: "Deployed",
    oneLine: "Upload a photo, preview clothes on yourself. ML pipeline behind a secure edge.",
    meta: [
      ["Problem", "Run image preprocessing and ML inference behind a web app, without exposing the model server to the internet."],
      ["Role", "Full-stack developer at Deepcept AI. Built the MERN app and hosted the model."],
      ["Stack", "MongoDB, Express, React, Node.js, ML inference"],
      ["Infra", "Model on the company's private server, exposed through a Cloudflare Tunnel"],
      ["Result", "Deployed, with no open ports on the model server."],
    ],
    flows: [
      {
        title: "Follow a try-on",
        steps: [
          ["1", "The visitor uploads a photo in the React app."],
          ["2", "The Express API stores the job in MongoDB."],
          ["3", "The API calls the model through a Cloudflare Tunnel. The private server makes an outbound connection to Cloudflare, so it needs no open ports."],
          ["4", "The image is preprocessed, then the try-on model runs."],
          ["5", "The result comes back through the tunnel and is shown to the visitor."],
        ],
      },
    ],
    sections: [
      {
        title: "Pipeline",
        body: "Images go through ML-powered preprocessing and then inference. The MERN app handles uploads, jobs and results.",
      },
      {
        title: "Secure by default",
        body: "The model runs on the company's own server, reachable only through a Cloudflare Tunnel instead of open ports.",
      },
    ],
    terminal: [
      "upload   photo.jpg          1.8 MB",
      "prep     preprocess         ok",
      "infer    try-on model       done",
      "tunnel   cloudflare         connected ✓",
    ],
    diagram: "tryon",
  },
  {
    slug: "chess",
    index: "04",
    title: "Chess Engine",
    kind: "Search engine in plain JavaScript",
    year: "2023",
    status: "Learning project",
    oneLine: "A browser chess engine that searches thousands of positions a second to pick its move.",
    link: { label: "Play it", href: "https://karthikramesh12.github.io/chess_game/" },
    meta: [
      ["Problem", "Pick a strong move within a time limit, in the browser, with no server."],
      ["Role", "Built it myself while following a tutorial series, to learn how engines work."],
      ["Stack", "JavaScript, jQuery"],
      ["Search", "Iterative-deepening alpha-beta, quiescence search, principal-variation table"],
      ["Testing", "Perft: counts every legal move to a set depth and checks the totals"],
    ],
    flows: [
      {
        title: "Follow a move",
        steps: [
          ["1", "The player moves, or presses Move now. The engine gets a time limit from 1 to 10 seconds."],
          ["2", "Iterative deepening searches depth 1, then 2, then 3, until time runs out. Each pass generates the moves for the position."],
          ["3", "Moves are ordered before searching: the best move from the last pass first, then captures by most valuable victim and least valuable attacker, then killer moves and history scores. Good ordering lets alpha-beta cut more branches."],
          ["4", "At depth 0, quiescence search keeps following captures, so the engine never stops in the middle of an exchange."],
          ["5", "Quiet positions are scored by material and piece-square tables."],
          ["6", "The best line found is stored in the PV table, keyed by Zobrist hash, and the best move is played on the board."],
        ],
      },
    ],
    sections: [
      {
        title: "Board and moves",
        body: "A 10×12 board array with a border of off-board squares makes edge checks cheap. Each move is packed into one integer: from square, to square, captured piece, promotion and flags.",
      },
      {
        title: "Position hashing",
        body: "Every position has a Zobrist key, updated incrementally with XOR as pieces move. The key indexes the PV table and detects repeated positions.",
      },
      {
        title: "Verified with perft",
        body: "Perft walks every legal move to a fixed depth and compares the count with known totals, which catches move-generation bugs that normal play would hide.",
      },
    ],
    terminal: [
      "depth 1   best e2e4   score  +0.29   nodes      22",
      "depth 2   best e2e4   score  +0.00   nodes     426",
      "depth 3   best d2d4   score  +0.32   nodes    3,912",
      "depth 4   best d2d4   score  +0.05   nodes   21,780",
      "time 2.0s  ordering 87%",
    ],
    diagram: "chess",
  },
];

export const EARLIER = [
  { title: "Face Recognition", note: "Two-stage detection + identity pipeline", href: "https://github.com/Karthikramesh12/face-recognition" },
  { title: "Sign Language Translator", note: "CV model for live sign letters", href: "https://github.com/Karthikramesh12" },
  { title: "Lip to Speech", note: "Lip movement in video to speech", href: "https://github.com/Karthikramesh12" },
];
