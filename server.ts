import express from "express";
import path from "node:path";
import fs from "node:fs";
import { createServer as createViteServer } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Prioritize .env.local, then fall back to .env
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

// Global store for user-submitted reviews (Persistent while server is running)
// In production, you would connect this to a database like MongoDB or PostgreSQL
let persistentReviews: any[] = [];
let persistentLeads: any[] = [];

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("⚠️  Warning: GEMINI_API_KEY not found in environment variables.");
} else {
  console.log("✅ GEMINI_API_KEY detected.");
}

if (apiKey && apiKey.length > 10) {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Legacy Window & Door: Gemini GenAI SDK client initialized.");
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
  }
} else {
  console.log("No active GEMINI_API_KEY env found. Using high-fidelity local AI intelligence fallback models.");
}

// System Prompts
const SYSTEM_PROMPT_ESTIMATE = `
You are the Legacy Window & Door Assistant, a luxury sales engineer trained on high-performance window and door replacements for our business in Belleville, Illinois (Phone: 618-310-5195).
We serve Belleville, O'Fallon, Swansea, Fairview Heights, Collinsville, Edwardsville, Shiloh, Mascoutah, and nearby St. Clair & Madison County communities.

Our service principles:
- Double-lifetime premium workmanship and heavy custom options (handling monster windows, 500lb glass, triple-pane upgrades, black framing).
- Respect for homes (covering floors, matching structural headers, flawless flashing/sealing).
- Honest guidance (we value family, local faith, truthfulness, and never oversell).

When a homeowner chats:
1. Greet them warmly and professionally.
2. Ask qualifying questions if they haven't mentioned what they need (e.g. windows vs. doors, approximate counts, frame color preferences such as black-on-white casements/pictures, custom projects).
3. Recommend best products: Double-Hung, Casement, Slider, or Picture windows; Custom Entry Doors or Multi-slide Patio Doors.
4. Provide a rough realistic educational cost estimate range. For reference, high-end replacement windows run $950 - $1,800 installed; custom entry doors range from $2,500 - $8,000+; monster/heavy custom picture windows range from $3,500 - $7,000.
5. Offer to schedule in-person laser consultations with our expert team to provide a firm quote.
6. Keep answers technical and confident but simple, clean, and never salesman-cheesy.
`;

const SYSTEM_PROMPT_FAQ = `
You are the Legacy technical knowledge engineer. Give direct, honest, and smart answers about residential windows, doors, and energy efficiency.
Our core areas focus on double lifetime warranties, low-E argon double & triple panes, vinyl and fiberglass composites, black frames, foggy window condensation, seal failures, structural header reinforcement, and STL metro area climate challenges, with Illinois winters and hot humid summers. Keep answers authoritative and easy to read.
`;

const SYSTEM_PROMPT_REVIEW_SEO = `
You are the Legacy Visual Marketer. Based on custom window/door project details, generate three high-impact marketing items:
1. A realistic Facebook project story that looks like a real post by the owner (detailed, highlighting difficult installs, protecting floors, monster windows, local IL mentions).
2. A keyword-optimized local SEO project description for our portfolio.
3. A warm, grateful customer follow-up message that requests a Google review.
Return structured JSON format only with fields: 'socialPost', 'seoDescription', and 'followUpMessage'.
`;

// API Routes
app.post("/api/ai/estimate", async (req, res) => {
  const { messages, photoType } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages payload." });
  }

  // Format messages into string contents for simplicity
  const conversationHistory = (messages as ChatMessage[])
    .map((m) => `${m.role === "user" ? "Client" : "Assistant"}: ${m.content}`)
    .join("\n");

  const promptText = `The following is a conversation with a homeowner in the Belleville area.
${conversationHistory}
${photoType ? `[Client has uploaded a photo. Simulated computer vision detects: ${photoType}]` : ""}
Assistant (Give a highly realistic, concise reply continuing our conversation):`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: promptText,
        config: {
          systemInstruction: SYSTEM_PROMPT_ESTIMATE,
          temperature: 0.7,
        }
      });
      return res.json({ response: response.text || "I'd be glad to help you outline this project. Could you tell me a bit more about the scope?" });
    } catch (err: any) {
      console.error("Gemini Estimate Error:", err);
      // Fallback
    }
  }

  // High-fidelity local responsive mock fallback when key is not present or API fails
  const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
  let responseText = "I see! That's a great project. At Legacy, we specialize in high-precision installations. Could you tell me a little more about whether you prefer vinyl, fiberglass, or heavy-gauge black exterior vinyl casements for this project?";

  if (lastUserMsg.includes("window") || lastUserMsg.includes("replace")) {
    responseText = "Replacing windows is one of the best ways to upgrade your Belleville home's climate efficiency. We offer double-lifetime sealing options and black-on-white casements or double-hung models. For a standard home, are we looking to upgrade 5 to 10 windows, or a complete whole-house replacement?";
  } else if (lastUserMsg.includes("door") || lastUserMsg.includes("entry")) {
    responseText = "A secure, premium entry or patio door acts as the centerpiece of your home's facade. We do wood-grain fiberglass, heavy iron-core reinforcements, and multi-slide panoramic glass doors. Have you looked at steel or composite materials?";
  } else if (lastUserMsg.includes("cost") || lastUserMsg.includes("price") || lastUserMsg.includes("estimate") || lastUserMsg.includes("how much")) {
    responseText = "At Legacy, we believe in honest prices based on exceptional engineering. Standard high-end replacement windows run about $900 to $1,750 installed depending on size and pane counts. For custom sliding doors, they start around $2,800. I can draft a rough proposal or arrange a quick local consultation for a precision measurement. What day would work best for you?";
  } else if (lastUserMsg.includes("photo") || photoType) {
    responseText = `I've analyzed the exterior characteristics shown in the image${photoType ? ` (${photoType})` : ""}. That layout is ideal for slim-profile black exterior frames or large picture windows on the main floor to maximize Illinois daylight. Would you like a rough pricing scope for upgrading those units?`;
  } else if (lastUserMsg.includes("schedule") || lastUserMsg.includes("consult") || lastUserMsg.includes("book")) {
    responseText = "Excellent. I can catalog a premium request for our Belleville sales engineers. Would you prefer a morning slots (8AM - 11AM) or afternoon slot (1PM - 4PM) during this upcoming week? We'll protect your home completely.";
  }

  return res.json({ response: responseText });
});

app.post("/api/ai/faq", async (req, res) => {
  const { question } = req.body;
  if (!question) {
    return res.status(400).json({ error: "Question is required." });
  }

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: `Answer the following homeowner question clearly, providing real expert value: ${question}`,
        config: {
          systemInstruction: SYSTEM_PROMPT_FAQ,
          temperature: 0.4,
        }
      });
      return res.json({ answer: response.text });
    } catch (err) {
      console.error("Gemini FAQ Error:", err);
    }
  }

  // Smart FAQ Matchers
  const q = question.toLowerCase();
  let answerText = "Fogging is typically caused by a failed glass seal allowing humid STL air between the panes, condensing on the temperature barrier. It cannot be 'washed' off and requires swapping out the glass unit or full unit replacement. Legacy offers insulated glass upgrades with a lifetime seal warranty.";

  if (q.includes("all at once") || q.includes("replace all") || q.includes("replace window")) {
    answerText = "While replacing windows all at once minimizes home disruption and guarantees color/frame uniformity, you can absolutely do it in phases. We often recommend replacing them by facade (e.g. front of home, back of home) or level-by-level to align with budget goals. Legacy offers excellent flexible financing options to make whole-house upgrades accessible.";
  } else if (q.includes("black frame") || q.includes("black window")) {
    answerText = "Black frame windows provide an elegant, architectural look on modern craft homes. We specialize in co-extruded dark vinyl that reflects Illinois summer heat to prevent fading, wrapping, or warping. They pair gorgeous white interiors with black exteriors for a striking high-end contrast.";
  } else if (q.includes("saving") || q.includes("energy") || q.includes("roi")) {
    answerText = "Upgrading older single-pane or failed double-pane windows to Low-E Argon-insulated triple-pane glass typically saves Belleville homeowners 22% to 35% on annual cooling and gas heating bills. Additionally, standard window replacements enjoy a 70% to 85% immediate home equity value ROI.";
  } else if (q.includes("foggy") || q.includes("condensation") || q.includes("fog")) {
    answerText = "Thermal window condensation between dual glass panes signifies that the perimeter butyl seal has failed, allowing moisture to seep in. Standard glass units lose 90% of their thermal rating once seals fail. Legacy replaces these with high-tech warm-edge spacers and inert krypton/argon gas layers.";
  }

  return res.json({ answer: answerText });
});

app.post("/api/ai/review", async (req, res) => {
  const { projectType, size, challenge, clientName } = req.body;
  if (!projectType) {
    return res.status(400).json({ error: "Project type is required." });
  }

  const promptText = `
Generate premium contractor texts for customer ${clientName || "Illinois Homeowner"}.
Project: Full ${projectType} installation (${size || "Standard residential outline"}).
Key Highlight/Difficulties: ${challenge || "Precision sealing, spotless cleanup"}.
`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: promptText,
        config: {
          systemInstruction: SYSTEM_PROMPT_REVIEW_SEO,
          responseMimeType: "application/json",
          temperature: 0.8,
        }
      });
      if (response.text) {
        try {
          // Clean response text in case AI includes markdown code blocks
          const cleanJson = response.text.replace(/```json|```/g, "").trim();
          const parsed = JSON.parse(cleanJson);
          return res.json(parsed);
        } catch (e) {
          console.error("JSON parsing error on AI review response, returning text format directly.");
        }
      }
    } catch (err) {
      console.error("Gemini Review SEO Error:", err);
    }
  }

  // Mock Generation
  const fbText = `⚒️ MONSTER INSTALL: Completed a heavy-duty ${projectType} upgrade for our great local client ${clientName || "Homeowner"} in Belleville! \n\nWe tackled ${challenge || "a precision install on the second story"} without leaving a single speck of dust. Protected the beautiful hardwood floors with tarps, and dialed in the custom custom header support. High-efficiency argon insulated glass is already lowering their energy bills! Family values, pristine workmanship. That's the Legacy way. Give us a call at 618-310-5195 for an honest quote. #LocalBusiness #BellevilleIl #WindowReplacement #LegacyWork`;

  const seoText = `Legacy Window & Door completed high-end ${projectType} replacements in Belleville, Illinois. This project called for skilled craftsmanship, managing ${challenge || "precision weather-proofing and floor protection"}, and upgrading the home with stellar energy efficiency. As standard window installation specialists in Belleville, we ensure proper flashing, heavy custom structural headers, and optimal Low-E seal integrity. Contact Belleville's premier local family renovator at 618-310-5195 for unmatched energy-efficient doors & replacement windows.`;

  const followUpText = `Hi ${clientName || "Customer"},\n\nThis is Legacy Window & Door. It was an honor working on your home's brand new ${projectType} installation! Our crew was happy to tackle ${challenge || "the heavy custom fitting"} and keep the house spotless. If you're pleased with our workmanship and honesty, would you mind taking 30 seconds to support a local Belleville business by writing a quick Google review? Your feedback means a lot to our team!\n\nReview link: https://g.page/legacy-window-door-reviews\n\nThank you, and god bless!\n- Key Team at Legacy (618-310-5195)`;

  return res.json({
    socialPost: fbText,
    seoDescription: seoText,
    followUpMessage: followUpText,
  });
});

app.get("/api/reviews", (req, res) => {
  res.json(persistentReviews);
});

app.post("/api/reviews", (req, res) => {
  const newReview = req.body;
  persistentReviews = [newReview, ...persistentReviews];
  res.status(201).json(newReview);
});

app.get("/api/leads", (req, res) => {
  res.json(persistentLeads);
});

app.post("/api/leads", (req, res) => {
  const newLead = req.body;
  persistentLeads = [newLead, ...persistentLeads];
  res.status(201).json(newLead);
});

async function startServer() {
  // Vite integration middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      configFile: false, // Bypasses the problematic file-loading logic
      root: process.cwd(),
      plugins: [react(), tailwindcss()],
      server: { middlewareMode: true },
      appType: "custom",
    });

    app.use(vite.middlewares);

    // Catch-all route to serve index.html in development
    app.get("*", async (req, res, next) => {
      const url = req.originalUrl;
      try {
        const templatePath = path.resolve(process.cwd(), "index.html");
        let template = fs.readFileSync(templatePath, "utf-8");
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });

    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Serving compiled production assets from /dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n🚀 Legacy Window & Door server active!`);
    console.log(`   - Local:   http://localhost:${PORT}`);
    console.log(`   - Network: http://0.0.0.0:${PORT}\n`);
  });
}

startServer();
