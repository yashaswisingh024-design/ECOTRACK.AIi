import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Coach Chat Proxy using Google GenAI SDK
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, context } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        console.warn("GEMINI_API_KEY is not set or is set to placeholder. Using backup Eco-Coach responder.");
        
        // Clever contextual fallback
        const cleanMsg = message.toLowerCase();
        let fallbackReply = "Hello! I am your EcoTrack AI Coach. To activate my fully capable dynamic brainstorming power, please specify a valid Google GEMINI_API_KEY in the Secrets panel. \n\nIn the meantime, I can advise you: reducing emissions starts with low-hanging fruit, like transitioning key energy patterns or cutting daily transport dependencies!";
        
        if (cleanMsg.includes("car") || cleanMsg.includes("transport") || cleanMsg.includes("mile") || cleanMsg.includes("drive")) {
          fallbackReply = "### 🚗 Transportation Impact & Solutions\n\nTransportation is historically one of the largest single contributors to home emissions (responsible for about 27% of a household's footprint):\n\n" +
            "1. **Active Commuting**: For distances under 3 miles, bicycling or walking produces exactly 0 kg CO₂. It is also great cardiorespiratory exercise!\n" +
            "2. **Transit Efficiency**: High-density buses and electric trains emit roughly **80% less CO₂ per passenger-mile** compared to single-occupancy SUVs.\n" +
            "3. **Eco-Driving Techniques**: Keeping tires inflated saves 3% fuel; driving within the speed limit (65mph instead of 75mph) improves fuel efficiency by 10-15% immediately.";
        } else if (cleanMsg.includes("eat") || cleanMsg.includes("food") || cleanMsg.includes("meat") || cleanMsg.includes("vegan") || cleanMsg.includes("diet")) {
          fallbackReply = "### 🥗 Sustainable Eating Patterns\n\nOur food system is responsible for roughly 26% of planetary greenhouse emissions. Beef and dairy require extensive land use and methane cycles:\n\n" +
            "1. **The Meatless-Day Effect**: Swapping one portion of red meat for lentils or beans saves around 4.5kg of CO₂ eq! Doing this twice a week cuts 450kg annually.\n" +
            "2. **Mitigate Waste**: Up to 40% of home food purchases end up in trash bins, releasing methane in landfills. Planning portions and composting leftovers can reduce your footprint by another 200 kg.\n" +
            "3. **Local & Seasonal**: Out-of-season berries flown across continents generate high freight transport emissions. Opt for local market items where possible.";
        } else if (cleanMsg.includes("electric") || cleanMsg.includes("power") || cleanMsg.includes("energy") || cleanMsg.includes("home") || cleanMsg.includes("carbon")) {
          fallbackReply = "### ⚡ Clean Home Energy Optimization\n\nHeating and electrical loads are major household emission sources, especially when supported by coal/gas municipal grids:\n\n" +
            "1. **Eliminate Phantom Power**: Consumer electronics draw 'phantom loads' even when powered off. Unplugging high-draw gadgets can cut up to 10% of home utility bills.\n" +
            "2. **Thermostat Balancing**: Lowering your winter heating target by just 2°F (or raising your summer AC target by 2°F) reduces electricity loads by roughly 5%.\n" +
            "3. **Eco-Bulb Upgrade**: Modern LEDs use 75% less energy than old incandescent sockets and last 25 times longer.";
        } else if (cleanMsg.includes("challenge") || cleanMsg.includes("plan") || cleanMsg.includes("start")) {
          fallbackReply = "### 🌱 Your Guided 3-Day Green Kickstart Plan\n\nHere is a simple, highly rewarding 3-day action timeline to build eco-momentum:\n\n" +
            "*   **Day 1: Zero-Freeway Commuting** - Bike, walk, carpool, or take the bus to all activities.\n" +
            "*   **Day 2: Sustainable Plate** - Choose organic ingredients and completely plant-based meals.\n" +
            "*   **Day 3: Digital Unplug** - Unplug all unused chargers, lower display brightness, and enjoy 2 hours of outdoor screen-free time to curb phantom power grids.";
        }
        
        res.json({ text: fallbackReply });
        return;
      }

      // Initialize the Google GenAI instance using key with recommended telemetry headers
      const aiInstance = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      
      const systemInstruction = 
        "You are EcoTrack AI, a highly intelligent and enthusiastic AI Sustainability Coach. " +
        "Your mission is to guide individuals and organizations to measure, understand, and reduce carbon emissions. " +
        "You provide factual, scientifically sound suggestions on home energy, clean transportation, sustainable eating, waste reduction, carbon offsets, and eco-challenges. " +
        "Support Markdown output. Format headings and lists clearly using modern formatting. " +
        (context ? `\n\nUser Profile Context:\n- Profile: ${context.profileName}\n- Latest Footprint: ${context.recentEmissions || 'uncalculated'} kg CO2/mo\n- Main footprint driver: ${context.primarySource || 'undetermined'}` : "");

      // Structure conversation history
      const formattedHistory = (history || []).map((msg: any) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      }));

      // Add user's latest query
      formattedHistory.push({
        role: "user",
        parts: [{ text: message }]
      });

      // Request a response from the latest gemini-3.5-flash model
      const response = await aiInstance.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedHistory,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error in proxy server:", error);
      res.status(500).json({ error: error.message || "An error occurred with EcoTrack's AI server proxy." });
    }
  });

  // Serve static frontend files in production or hook into Vite dev server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EcoTrack server running on http://localhost:${PORT}`);
  });
}

startServer();
