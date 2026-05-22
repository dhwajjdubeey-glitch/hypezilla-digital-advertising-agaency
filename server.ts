import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON bodies
  app.use(express.json());

  // Free simulated human-like AI chatbot for Shresth Dental Clinic
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const msg = message.toLowerCase();
      let reply = "I'm not sure I understand, but I'd love to help! Could you provide a bit more detail, or would you like to schedule a quick call with Dr. Shrey Vardhan?";

      // Simulated human-like responses using regex / keywords
      if (msg.match(/\b(hi|hello|hey|greetings|morning|afternoon)\b/i)) {
        const greetings = [
          "Hey there! I'm the assistant here at Shresth Dental. How can I help you today?",
          "Hi! Welcome to Shresth Dental Clinic. What can I do for you?",
          "Hello! I'm here to help with any questions about our dental services or booking an appointment."
        ];
        reply = greetings[Math.floor(Math.random() * greetings.length)];
      } else if (msg.match(/\b(implant|implants|tooth|teeth|missing)\b/i)) {
        reply = "We specialize in painless dental implants! They are a fantastic, permanent solution. Would you like to schedule a free consultation with Dr. Shrey Vardhan to evaluate your case?";
      } else if (msg.match(/\b(price|cost|how much|fee|expensive)\b/i)) {
        reply = "Our pricing varies depending on the specific treatment plan, but we always discuss costs fully before starting anything. I'd recommend a brief consultation so we can give you an accurate estimate. Sound good?";
      } else if (msg.match(/\b(appointment|book|schedule|consultation|visit|time)\b/i)) {
        reply = "Awesome! We'd love to see you. For the fastest booking, you can click the 'Book Appointment' button on our site or reach out via WhatsApp. What day works best for you?";
      } else if (msg.match(/\b(pain|hurt|scared|fear|painless)\b/i)) {
        reply = "Don't worry at all! Dr. Shrey Vardhan is known for his gentle touch and advanced painless techniques. We make sure our patients are completely comfortable. Are you experiencing any pain right now?";
      } else if (msg.match(/\b(where|location|address|mathura)\b/i)) {
        reply = "We are located right in the heart of Mathura. Full details are on our Contact page. How soon are you planning to visit us?";
      } else if (msg.match(/\b(thanks|thank you|ok|okay|great|awesome)\b/i)) {
        reply = "You're very welcome! Feel free to ask if you need anything else. We hope to see you at the clinic soon!";
      }

      // Add realistic delay
      const delay = Math.floor(Math.random() * 1000) + 1000;
      await new Promise(resolve => setTimeout(resolve, delay));

      res.json({ reply });
    } catch (error: any) {
      console.error("Chat API error:", error);
      res.status(500).json({ error: "Failed to fetch response" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
