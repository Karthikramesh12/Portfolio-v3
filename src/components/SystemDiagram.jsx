// Animated architecture diagrams that stand in for project imagery.
// Colours come from CSS: currentColor for lines/text, --accent for the moving flow.
// Edges with a `step` get a numbered badge that matches the request trace in the case study,
// and their flow animates in step order.

const W = 140;
const H = 44;

const DIAGRAMS = {
  // From vega-infra (Terraform): envs/prod + modules/*.
  vega: {
    view: [780, 475],
    groups: [
      { x: 180, y: 8, w: 592, h: 460, label: "AWS · ap-south-1 · Terraform" },
      { x: 192, y: 24, w: 400, h: 300, label: "VPC · 2 availability zones" },
    ],
    nodes: [
      { id: "users", x: 10, y: 150, label: "Browsers", sub: "school portals" },
      { id: "pay", x: 10, y: 250, label: "Razorpay", sub: "payment webhooks" },
      { id: "gh", x: 10, y: 380, label: "GitHub Actions", sub: "release tag v*" },
      { id: "alb", x: 205, y: 150, label: "Load balancer", sub: "TLS · host rules" },
      { id: "db", x: 400, y: 40, w: 170, label: "PostgreSQL 18", sub: "RDS · private subnet" },
      { id: "app", x: 400, y: 150, w: 170, label: "EC2 Auto Scaling", sub: "API · 2 workers · web" },
      { id: "cache", x: 400, y: 260, w: 170, label: "BullMQ · Redis", sub: "ElastiCache · TLS" },
      { id: "s3", x: 620, y: 40, w: 152, label: "S3", sub: "files · VPC endpoint" },
      { id: "ssm", x: 620, y: 150, w: 152, label: "SSM", sub: "env · secrets" },
      { id: "cw", x: 620, y: 260, w: 152, label: "CloudWatch", sub: "13 alarms → email" },
      { id: "ecr", x: 620, y: 380, w: 152, label: "ECR", sub: "Docker images" },
      { id: "oidc", x: 205, y: 380, label: "IAM role", sub: "OIDC · no keys" },
    ],
    edges: [
      { d: "M150 172 L205 172", step: 1 },
      { d: "M150 272 C180 272 180 186 205 186", dashed: true, label: "webhook", lx: 154, ly: 240 },
      { d: "M345 172 L400 172", step: 2 },
      { d: "M485 150 L485 84", step: 3 },
      { d: "M485 194 L485 260", step: 4 },
      { d: "M570 160 C596 160 596 62 620 62", step: 5 },
      { d: "M620 172 L570 172", label: "env at boot", lx: 574, ly: 192 },
      { d: "M570 282 L620 282", dashed: true },
      { d: "M150 402 L205 402", step: "D1" },
      { d: "M345 402 L620 402", step: "D2", label: "push image", lx: 450, ly: 394 },
      { d: "M330 380 C360 310 380 230 400 188", step: "D3", dashed: true },
    ],
  },
  // From collabengine (Spring Boot): realtime/gateway, realtime/engine, realtime/persistance.
  editor: {
    view: [800, 400],
    groups: [{ x: 175, y: 8, w: 420, h: 384, label: "Spring Boot · one JVM" }],
    nodes: [
      { id: "a", x: 10, y: 90, label: "Client A", sub: "sends an edit" },
      { id: "b", x: 10, y: 250, label: "Client B", sub: "subscribed" },
      { id: "gw", x: 190, y: 90, w: 150, label: "WS gateway", sub: "STOMP · JWT check" },
      { id: "rest", x: 190, y: 300, w: 150, label: "REST API", sub: "auth · docs · invites" },
      { id: "dedupe", x: 390, y: 20, w: 170, label: "Lock + dedupe", sub: "op window → op_log" },
      { id: "rebase", x: 390, y: 95, w: 170, label: "Rebase", sub: "if base < version" },
      { id: "apply", x: 390, y: 170, w: 170, label: "Apply + version++", sub: "in-memory document" },
      { id: "persist", x: 390, y: 245, w: 170, label: "Persist", sub: "op_log · BIGSERIAL seq" },
      { id: "snap", x: 620, y: 40, w: 160, label: "Snapshotter", sub: "idle 15 min → evict" },
      { id: "pg", x: 620, y: 200, w: 160, label: "PostgreSQL", sub: "op_log · snapshots" },
    ],
    edges: [
      { d: "M150 104 L190 104", step: 1 },
      { d: "M340 104 C365 104 365 42 390 42", step: 2 },
      { d: "M475 64 L475 95", step: 3 },
      { d: "M475 139 L475 170", step: 4 },
      { d: "M475 214 L475 245", step: 5 },
      { d: "M560 267 C590 267 595 235 620 235", step: 6 },
      { d: "M390 267 C350 267 320 190 300 134", step: 7 },
      { d: "M190 122 L150 122", step: 8 },
      { d: "M220 134 C220 220 190 272 150 272", step: 9 },
      { d: "M620 214 C595 214 590 192 560 192", dashed: true, label: "cold load", lx: 572, ly: 160 },
      { d: "M700 84 L700 200", dashed: true, label: "snapshot", lx: 708, ly: 146 },
      { d: "M80 294 C80 330 130 322 190 322", dashed: true, label: "login · JWT", lx: 26, ly: 340 },
      { d: "M340 330 C560 340 700 320 700 244", dashed: true },
    ],
  },
  // Deepcept AI: the MERN app, and the model on a private server behind a Cloudflare Tunnel.
  tryon: {
    view: [610, 352],
    groups: [{ x: 410, y: 20, w: 180, h: 290, label: "Private server" }],
    nodes: [
      { id: "user", x: 20, y: 143, label: "Browser", sub: "React" },
      { id: "api", x: 215, y: 143, label: "API", sub: "Express" },
      { id: "db", x: 215, y: 250, label: "MongoDB", sub: "jobs · results" },
      { id: "prep", x: 430, y: 80, label: "Preprocess", sub: "ML" },
      { id: "infer", x: 430, y: 206, label: "Inference", sub: "try-on model" },
    ],
    edges: [
      { d: "M160 165 L215 165", step: 1 },
      { d: "M285 187 L285 250", step: 2 },
      { d: "M355 158 C390 158 400 102 430 102", step: 3, label: "Cloudflare Tunnel", lx: 300, ly: 108 },
      { d: "M500 124 L500 206", step: 4 },
      { d: "M430 228 C390 228 390 172 355 172", step: 5 },
    ],
  },
  // From chess_game/js: board.js, movegen.js, search.js, pvtable.js, evaluate.js, perft.js.
  chess: {
    view: [840, 340],
    groups: [{ x: 195, y: 10, w: 635, h: 320, label: "Runs in the browser · no server" }],
    nodes: [
      { id: "ui", x: 10, y: 150, label: "Board UI", sub: "jQuery · FEN input" },
      { id: "search", x: 210, y: 150, w: 170, label: "Iterative deepening", sub: "alpha-beta · time limit" },
      { id: "gen", x: 430, y: 40, w: 180, label: "Move generator", sub: "10×12 board · packed" },
      { id: "order", x: 430, y: 150, w: 180, label: "Move ordering", sub: "MVV-LVA · killers" },
      { id: "q", x: 430, y: 260, w: 180, label: "Quiescence", sub: "captures only" },
      { id: "perft", x: 650, y: 40, w: 170, label: "Perft", sub: "move-count check" },
      { id: "pv", x: 650, y: 150, w: 170, label: "PV table", sub: "Zobrist key → move" },
      { id: "eval", x: 650, y: 260, w: 170, label: "Evaluate", sub: "material + squares" },
    ],
    edges: [
      { d: "M150 162 L210 162", step: 1 },
      { d: "M380 160 C405 160 405 62 430 62", step: 2 },
      { d: "M520 84 L520 150", step: 3 },
      { d: "M520 194 L520 260", step: 4 },
      { d: "M610 282 L650 282", step: 5 },
      { d: "M650 172 L610 172", label: "best move first", lx: 612, ly: 210 },
      { d: "M380 176 L430 176" },
      { d: "M650 62 L610 62", dashed: true },
      { d: "M210 184 L150 184", step: 6 },
    ],
  },
};

const STEP_GAP = 0.45; // seconds between numbered steps

export default function SystemDiagram({ name, className = "" }) {
  const g = DIAGRAMS[name];
  if (!g) return null;
  const [vw, vh] = g.view;
  const order = (e, i) => {
    if (typeof e.step === "number") return e.step - 1;
    if (typeof e.step === "string") return Number(e.step.slice(1)) - 1 + 0.5;
    return i * 0.6;
  };
  return (
    <svg
      viewBox={`0 0 ${vw} ${vh}`}
      className={`sysdiag ${className}`}
      role="img"
      aria-label={`Architecture diagram: ${g.nodes.map((n) => n.label).join(", ")}`}
    >
      {g.groups.map((gr) => (
        <g key={gr.label}>
          <rect x={gr.x} y={gr.y} width={gr.w} height={gr.h} rx="10" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 5" />
          <text x={gr.x + 12} y={gr.y + gr.h - 10} className="sysdiag-label" fill="currentColor" fillOpacity="0.55">
            {gr.label}
          </text>
        </g>
      ))}
      {g.edges.map((e, i) => (
        <g key={i}>
          <path d={e.d} fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray={e.dashed ? "3 4" : undefined} />
          <path d={e.d} fill="none" className="sysdiag-flow" style={{ animationDelay: `${order(e, i) * STEP_GAP}s` }} />
        </g>
      ))}
      {g.nodes.map((n) => (
        <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
          <rect width={n.w ?? W} height={H} rx="8" className="sysdiag-node" stroke="currentColor" strokeOpacity="0.6" />
          <text x="12" y="19" className="sysdiag-title" fill="currentColor">
            {n.label}
          </text>
          <text x="12" y="34" className="sysdiag-label" fill="currentColor" fillOpacity="0.6">
            {n.sub}
          </text>
        </g>
      ))}
      {g.edges.map((e, i) => {
        if (!e.label && e.step === undefined) return null;
        const nums = e.d.match(/-?\d+(\.\d+)?/g).map(Number);
        const mx = (nums[0] + nums[nums.length - 2]) / 2;
        const my = (nums[1] + nums[nums.length - 1]) / 2;
        return (
          <g key={`l${i}`}>
            {e.label && (
              <text x={e.lx ?? mx + 6} y={e.ly ?? my - 4} className="sysdiag-label" fill="currentColor" fillOpacity="0.6">
                {e.label}
              </text>
            )}
            {e.step !== undefined && (
              <g transform={`translate(${mx} ${my})`} className="sysdiag-step">
                <circle r="9" />
                <text y="3.2" textAnchor="middle">
                  {e.step}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
