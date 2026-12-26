import express from "express";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 12 * 1024 * 1024 } });
const PORT = process.env.PORT || 8787;
const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";

const schema = {
  type: "OBJECT",
  properties: {
    defectId: {type:"STRING",enum:["corrosion","flexural","shear","masonry","softstorey"]},
    name:{type:"STRING"},category:{type:"STRING"},
    severity:{type:"STRING",enum:["Low","Moderate","Critical"]},
    risk:{type:"INTEGER"},confidence:{type:"INTEGER"},
    cause:{type:"STRING"},cues:{type:"STRING"},
    remedy:{type:"ARRAY",items:{type:"STRING"}},
    materials:{type:"ARRAY",items:{type:"STRING"}},
    cost:{type:"STRING"},
    codes:{type:"ARRAY",items:{type:"STRING"}},
    ndt:{type:"ARRAY",items:{type:"STRING"}}
  },
  required:["defectId","name","category","severity","risk","confidence","cause","cues","remedy","materials","cost","codes","ndt"]
};

app.post("/api/analyze", upload.single("file"), async (req,res) => {
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({error:"Gemini key not configured; use mock fallback."});
  if (!req.file) return res.status(400).json({error:"Image file required."});
  try {
    const base64 = req.file.buffer.toString("base64");
    const mimeType = req.file.mimetype || "image/jpeg";
    const prompt = `Act as a cautious structural inspection assistant. Analyse this building defect image. Return only the requested structured JSON. Select the closest defectId from corrosion, flexural, shear, masonry, softstorey. Do not claim certainty from an image. Distinguish observed cues from possible causes. Give a preliminary severity, practical site verification and retrofit steps. Indian standards should only be listed where relevant; do not invent clauses. Costs must be explicitly indicative India ranges in INR per sq.ft. State uncertainty and recommend an engineer-led site assessment.`;
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({contents:[{parts:[{text:prompt},{inline_data:{mime_type:mimeType,data:base64}}]}],
        generationConfig:{responseMimeType:"application/json",responseSchema:schema,temperature:.2}})
    });
    if(!response.ok) throw new Error(`Gemini API returned ${response.status}`);
    const payload=await response.json();
    const raw=payload.candidates?.[0]?.content?.parts?.[0]?.text;
    if(!raw) throw new Error("No structured response returned.");
    const result=JSON.parse(raw);
    result.source="GEMINI VISION";
    res.json(result);
  } catch(e) {
    console.error("Inspection API:",e.message);
    res.status(502).json({error:"Vision analysis unavailable. Use sample/mock mode.",detail:e.message});
  }
});

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.resolve(__dirname, "../dist");
app.use(express.static(distPath));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(distPath, "index.html"), err => err && next(err));
});

app.listen(PORT,()=>console.log(`RetroFit AI listening on :${PORT}`));
