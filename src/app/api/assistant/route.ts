import { featured, projects } from "@/work";

const work = [...featured, ...projects];
const bio = "Syeda Gulzar Bano is a Forward Deployed Engineer (FDE) and AI Engineer based in Karachi, with a computer science degree. She studied at GIAIC and completed a three-month Oracle development internship at the State Bank of Pakistan.";
const skills = "Next.js, React, TypeScript, Tailwind CSS, Python, FastAPI, Node.js, Oracle, PostgreSQL, OpenAI Agents SDK, MCP, Docker and Kubernetes.";
const contact = "Email: syedagulzarbano@gmail.com · WhatsApp: https://wa.me/923363893198";
const github = "https://github.com/Syedabanog-1";
const describe = (p: typeof work[number]) => p.title + " — " + p.description + " " + p.url;
const extra = [
  {title:"AZINCO",description:"Python project for accounting, bookkeeping and tax management.",url:github+"/AZINCO"},
  {title:"MCP Library Agent",description:"A library server with Claude, LiteLLM and OpenAI Agents SDK.",url:github+"/class21-mcp-library-agent"}
];

function lookup(text: string) {
  const q = text.toLowerCase();
  if (/whats|phone|contact|email|rabta|number|hire/.test(q)) return contact;
  if (/github|repositories/.test(q)) return github;
  if (/\bcv\b|resume/.test(q)) return "Open the CV from the navigation bar or visit /cv.";
  const match = [...work,...extra].find(p=>q.includes(p.title.toLowerCase()) || q.includes(p.title.toLowerCase().split(" ")[0]));
  if (match) return describe(match);
  if (/mcq|exam/.test(q)) return describe(featured[2]);
  if (/chatbot/.test(q)) return describe(featured[5]);
  if (/project|portfolio|kaam|work samples/.test(q)) return "Featured projects: "+featured.map(p=>p.title).join(", ")+". Ask for a project by name for its live link. More work: "+github;
  if (/skill|stack|tech|language|expertise/.test(q)) return skills;
  if (/about|fde|role|engineer|syeda|gulzar|experience|intern|education|who|kon|kaun|study|qualification/.test(q)) return bio;
  return "Hi! I can answer questions about Syeda’s projects, skills, experience and contact details. Try “LearnFlow” or “WhatsApp”.";
}

export async function POST(req: Request) {
  const body = await req.json().catch(()=>null);
  const text = typeof body?.message === "string" ? body.message.trim() : "";
  if (!text || text.length > 1000) return new Response("Invalid message", {status:400});
  if (process.env.OPENAI_API_KEY) {
    try {
      const {Agent,run} = await import("@openai/agents");
      const agent = new Agent({name:"Portfolio Assistant", instructions:
        "Answer only about Syeda using the following facts. Follow the visitor's language. Keep answers brief. "+[bio,skills,contact,github,...[...work,...extra].map(describe)].join("\n")});
      const result = await run(agent,text,{signal:AbortSignal.timeout(10000)});
      if (result.finalOutput) return new Response(result.finalOutput);
    } catch {
      console.warn("Portfolio assistant using local answers");
    }
  }
  return new Response(lookup(text));
}
