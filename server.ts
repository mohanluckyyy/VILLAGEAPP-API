import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Key Validation Middleware
  const validateApiKey = (req: any, res: any, next: any) => {
    const apiKey = req.headers['x-api-key'];
    // In a real app, you would check this against your Firestore 'apiKeys' collection
    // For now, we'll accept your generated key or search for a valid pattern
    if (!apiKey) {
      return res.status(401).json({ error: "API Key is missing. Please provide x-api-key header." });
    }
    
    // Simple validation for the user's provided key
    if (apiKey === "ak_sd6teiasdhid49h4w4bn7c") {
      return next();
    }

    // Generic check for sandbox/real keys (starts with ak_)
    if (typeof apiKey === 'string' && apiKey.startsWith('ak_')) {
      return next();
    }

    return res.status(403).json({ error: "Invalid API Key." });
  };

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "VillageAPI Server is running" });
  });

  // Mock data for villages (in a real app, this would be in Firestore and heavily indexed)
  let villages = [
    { 
      id: "1", 
      name: "Koduru", 
      district: "Krishna", 
      state: "Andhra Pradesh", 
      pincode: "521328",
      populationTotal: 12500,
      populationMale: 6200,
      populationFemale: 6300,
      populationChildren: 2100
    },
    { 
      id: "2", 
      name: "Hampi", 
      district: "Vijayanagara", 
      state: "Karnataka", 
      pincode: "583239",
      populationTotal: 8400,
      populationMale: 4100,
      populationFemale: 4300,
      populationChildren: 1500
    },
    { 
      id: "3", 
      name: "Munnar", 
      district: "Idukki", 
      state: "Kerala", 
      pincode: "685612",
      populationTotal: 15200,
      populationMale: 7400,
      populationFemale: 7800,
      populationChildren: 2800
    },
    { 
      id: "4", 
      name: "Ajanta", 
      district: "Aurangabad", 
      state: "Maharashtra", 
      pincode: "431117",
      populationTotal: 5600,
      populationMale: 2700,
      populationFemale: 2900,
      populationChildren: 900
    },
    { 
      id: "5", 
      name: "Pushkar", 
      district: "Ajmer", 
      state: "Rajasthan", 
      pincode: "305022",
      populationTotal: 21000,
      populationMale: 10200,
      populationFemale: 10800,
      populationChildren: 3400
    }
  ];

  app.get("/api/villages", validateApiKey, (req, res) => {
    const { q } = req.query;
    if (q) {
      const filtered = villages.filter(v => 
        v.name.toLowerCase().includes(String(q).toLowerCase()) ||
        v.district.toLowerCase().includes(String(q).toLowerCase()) ||
        v.pincode.includes(String(q))
      );
      return res.json(filtered);
    }
    res.json(villages);
  });

  app.post("/api/villages/:id/add-member", validateApiKey, (req, res) => {
    const { id } = req.params;
    const { type } = req.body; // 'male', 'female', or 'child'
    
    const village = villages.find(v => v.id === id);
    if (!village) {
      return res.status(404).json({ error: "Village not found" });
    }

    // Update counts
    village.populationTotal += 1;
    if (type === 'male') village.populationMale += 1;
    else if (type === 'female') village.populationFemale += 1;
    else if (type === 'child') village.populationChildren += 1;
    else village.populationMale += 1; // default to male if type not specified

    res.json({ message: "Member added successfully", village });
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
