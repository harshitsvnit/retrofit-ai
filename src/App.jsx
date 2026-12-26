import React, { useEffect, useRef, useState } from "react";
import { Activity, AlertTriangle, ArrowDownToLine, Camera, Check, CircleHelp, ClipboardCheck, FileImage, Gauge, Layers3, Maximize2, Pause, Play, RotateCcw, ScanEye, ShieldCheck, Upload, Video, X, Zap } from "lucide-react";
import Scene from "./Scene.jsx";
import { defects, samples } from "./data.js";

const tabs = ["Cause","Remedy","Materials & Codes","NDT"];
const riskColor = s => s==="Critical" ? "#ff6b62" : s==="Moderate" ? "#f5b64b" : "#35c99b";

function App(){
 const [selected,setSelected]=useState("corrosion"), [activeTab,setActiveTab]=useState("Cause");
 const [file,setFile]=useState(null), [preview,setPreview]=useState(samples[0].image);
 const [playing,setPlaying]=useState(true), [progress,setProgress]=useState(.18), [mode,setMode]=useState("defect"), [xray,setXray]=useState(false);
 const [analysis,setAnalysis]=useState(defects.corrosion), [busy,setBusy]=useState(false), [source,setSource]=useState("MOCK ENGINE");
 const [cameraOpen,setCameraOpen]=useState(false), [error,setError]=useState("");
 const [videoFrame,setVideoFrame]=useState(false);
 const videoRef=useRef(null), cameraRef=useRef(null), canvasRef=useRef(null), timer=useRef(null);
 const current=analysis || defects[selected];
 const defect=defects[selected];

 useEffect(()=>{ if(!playing)return; timer.current=setInterval(()=>setProgress(p=>{if(p>=1){setPlaying(false);return 1;}return Math.min(1,p+.0045)}),40); return ()=>clearInterval(timer.current);},[playing]);
 useEffect(()=>{setAnalysis(defects[selected]);setProgress(.12);setPlaying(true);setMode("defect");setActiveTab("Cause");},[selected]);
 useEffect(()=>()=>{if(preview?.startsWith("blob:"))URL.revokeObjectURL(preview)},[preview]);

 const chooseSample=(id)=>{setSelected(id);setFile(null);setPreview(samples.find(s=>s.id===id).image);setError("");setSource("MOCK ENGINE");};
 const onFile=(f)=>{
   if(!f)return;
   const ok=/image\/(jpeg|png|webp)|video\/(mp4|quicktime)/.test(f.type);
   if(!ok){setError("Please choose JPG, PNG, WEBP, MP4 or MOV.");return;}
   setFile(f);setError("");setVideoFrame(false);
   if(preview?.startsWith("blob:"))URL.revokeObjectURL(preview);
   setPreview(URL.createObjectURL(f));
 };
 async function inspect(){
   setBusy(true);setError("");
   try{
     if(file && file.type.startsWith("image/")){
       const form=new FormData();form.append("file",file);
       const result=await fetch("/api/analyze",{method:"POST",body:form});
       if(result.ok){const data=await result.json();if(data?.defectId && defects[data.defectId]){setSelected(data.defectId);setAnalysis({...defects[data.defectId],...data,source:"GEMINI VISION"});setSource("GEMINI VISION");setBusy(false);return;}}
     }
     await new Promise(r=>setTimeout(r,850));
     setAnalysis({...defects[selected],source:"MOCK ENGINE"});setSource("MOCK ENGINE");
   }catch(e){setAnalysis({...defects[selected],source:"MOCK ENGINE"});setSource("MOCK ENGINE");}
   setBusy(false);
 }
 async function startCamera(){
   try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});cameraRef.current.srcObject=stream;await cameraRef.current.play();setCameraOpen(true);}
   catch(e){setError("Camera access was blocked or is unavailable. Check browser permissions.");}
 }
 function capture(){
   const v=cameraRef.current,c=canvasRef.current;c.width=v.videoWidth;c.height=v.videoHeight;c.getContext("2d").drawImage(v,0,0);
   c.toBlob(blob=>{const f=new File([blob],"inspection-capture.jpg",{type:"image/jpeg"});onFile(f);}, "image/jpeg",.92);
   v.srcObject?.getTracks().forEach(t=>t.stop());setCameraOpen(false);
 }
 function grabFrame(){
   const v=videoRef.current;if(!v)return;
   const c=canvasRef.current;c.width=v.videoWidth;c.height=v.videoHeight;c.getContext("2d").drawImage(v,0,0);
   c.toBlob(blob=>{const f=new File([blob],"video-frame.jpg",{type:"image/jpeg"});onFile(f);setVideoFrame(true);},"image/jpeg",.92);
 }
 function exportPdf(){
   import("jspdf").then(({jsPDF})=>{
     const doc=new jsPDF();let y=18;
     doc.setFont("helvetica","bold");doc.setFontSize(18);doc.text("STRUCTURAL HEALTH INSPECTION REPORT",14,y);y+=10;
     doc.setFont("helvetica","normal");doc.setFontSize(9);doc.text(`RetroFit AI  |  Generated ${new Date().toLocaleString()}  |  Source: ${source}`,14,y);y+=12;
     doc.setFontSize(13);doc.setFont("helvetica","bold");doc.text(current.name,14,y);y+=8;
     doc.setFont("helvetica","normal");doc.setFontSize(10);
     const add=(label,txt)=>{doc.setFont("helvetica","bold");doc.text(label,14,y);y+=5;doc.setFont("helvetica","normal");const lines=doc.splitTextToSize(String(txt),180);doc.text(lines,14,y);y+=lines.length*5+5;if(y>270){doc.addPage();y=18;}};
     add("Severity / visual risk",`${current.severity} — ${current.risk}/100`);
     add("Preliminary visual observations",current.cues);
     add("Potential root cause",current.cause);
     add("Recommended retrofit sequence",current.remedy.map((s,i)=>`${i+1}. ${s}`).join("\n"));
     add("Materials",current.materials.join("\n"));
     add("Applicable references",current.codes.join("\n"));
     add("Recommended NDT / site checks",current.ndt.join("\n"));
     add("Indicative cost tier",current.cost);
     add("Engineering limitation","AI-assisted visual screening only. Confirm diagnosis, severity, design, temporary works and retrofit details through site investigation and a qualified structural engineer. Cost is indicative, not a quotation.");
     doc.save("retrofit-ai-inspection-report.pdf");
   });
 }
 const progressLabel=mode==="defect"?"Defect simulation":"Retrofit sequence";
 return <div className="app-shell">
  <header className="topbar">
   <div className="brand"><div className="brand-mark"><Layers3 size={19}/></div><div><b>RETROFIT<span>AI</span></b><small>STRUCTURAL INTELLIGENCE PLATFORM</small></div></div>
   <div className="top-center"><span className="live-dot"/> INSPECTION WORKSPACE <i/> <span>PROJECT / SH-2026-001</span></div>
   <div className="top-right"><span className="status-pill"><span/> SYSTEM ONLINE</span><button className="icon-btn" title="Help"><CircleHelp size={17}/></button><div className="avatar">SE</div></div>
  </header>
  <main className="workspace">
   <aside className="left-panel">
    <div className="panel-heading"><div><small className="eyebrow">01 / INPUT</small><h2>Inspection media</h2></div><span className="step-number">01</span></div>
    <label className="upload-zone">
      <input type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime" onChange={e=>onFile(e.target.files?.[0])}/>
      <div className="upload-icon"><Upload size={20}/></div><b>Drop inspection media</b><span>or browse files</span><small>JPG · PNG · WEBP · MP4 · MOV</small>
    </label>
    <div className="quick-actions"><button onClick={startCamera}><Camera size={15}/> Capture photo</button><button onClick={()=>document.getElementById("video-input").click()}><Video size={15}/> Add video</button><input id="video-input" hidden type="file" accept="video/mp4,video/quicktime" onChange={e=>onFile(e.target.files?.[0])}/></div>
    {cameraOpen && <div className="camera-box"><video ref={cameraRef} playsInline muted/><button className="primary-btn" onClick={capture}><Camera size={15}/> Capture frame</button><button className="text-btn" onClick={()=>{cameraRef.current.srcObject?.getTracks().forEach(t=>t.stop());setCameraOpen(false)}}>Cancel</button></div>}
    {preview && <div className="media-preview">
      <div className="media-label"><span>SELECTED MEDIA</span><button onClick={()=>{setFile(null);setPreview(null)}}><X size={14}/></button></div>
      {file?.type.startsWith("video/") ? <><video ref={videoRef} src={preview} controls muted onLoadedMetadata={()=>setVideoFrame(false)}/><button className="frame-btn" onClick={grabFrame}><ScanEye size={14}/> Extract current frame for inspection</button></> : <div className="preview-image"><img src={preview} alt="Selected inspection"/><div className="detect-box"><span>DEFECT REGION</span></div><span className="pin pin-a">A</span><span className="pin pin-b">B</span></div>}
      <div className="preview-meta"><FileImage size={14}/><span>{file?.name || "SAMPLE / "+defect.short.toUpperCase()}</span><span className="media-ok"><Check size={12}/> READY</span></div>
    </div>}
    {error && <div className="error-msg"><AlertTriangle size={14}/>{error}</div>}
    <button className="analyze-btn" onClick={inspect} disabled={busy}><Zap size={16}/>{busy?"ANALYSING VISUAL DATA...":"RUN AI INSPECTION"}<span>↗</span></button>
    <div className="sample-section"><div className="section-label">TRY A SAMPLE DEFECT <span>05 PRESETS</span></div><div className="sample-grid">
      {samples.map(s=><button key={s.id} className={`sample-card ${selected===s.id?"selected":""}`} onClick={()=>chooseSample(s.id)}><img src={s.image} alt=""/><span>{s.label}</span>{selected===s.id&&<Check size={13}/>}</button>)}
    </div></div>
    <div className="left-foot"><ShieldCheck size={15}/> LOCAL MOCK MODE AVAILABLE <span>v1.0.0</span></div>
   </aside>

   <section className="viewer-panel">
    <div className="viewer-head"><div><small className="eyebrow">02 / ENGINEERING VISUALIZATION</small><h2>Structural digital twin</h2></div><div className="viewer-actions"><span className="model-tag">PROCEDURAL 3D</span><button className="icon-btn" title="Reset view" onClick={()=>{setProgress(.12);setPlaying(true)}}><RotateCcw size={15}/></button><button className="icon-btn" title="Expand"><Maximize2 size={15}/></button></div></div>
    <div className="model-title"><div><span className="model-index">{defect.code}</span><b>{defect.name}</b></div><span className="model-state"><i/> LIVE MODEL</span></div>
    <div className="canvas-wrap"><Scene type={selected} progress={progress} xray={xray} mode={mode}/>
      <div className="canvas-overlay top-left"><span>VIEW / {selected.toUpperCase()}</span><span>1 UNIT = 1 M (SCHEMATIC)</span></div>
      <div className="canvas-overlay bottom-left"><span className="axis">X <i/> Y <i/> Z</span><span>ORBIT · PAN · ZOOM</span></div>
      <div className="canvas-overlay top-right"><span className="legend-dot amber"/> DEFECT / STRESS <span className="legend-dot green"/> RETROFIT</div>
      <div className="canvas-watermark">RETROFIT AI <span>ENGINEERING VIEWPORT</span></div>
    </div>
    <div className="animation-console">
      <div className="console-top"><div className="mode-switch"><button className={mode==="defect"?"active":""} onClick={()=>{setMode("defect");setProgress(.12);setPlaying(true)}}>Defect simulation</button><button className={mode==="retrofit"?"active":""} onClick={()=>{setMode("retrofit");setProgress(0);setPlaying(true)}}>Retrofit process</button></div><div className="console-tools"><button className={xray?"toggle-on":""} onClick={()=>setXray(!xray)}><ScanEye size={14}/> X-Ray</button><button onClick={()=>setProgress(1)}><Layers3 size={14}/> Before / After</button></div></div>
      <div className="timeline-row"><button className="play-btn" onClick={()=>setPlaying(!playing)}>{playing?<Pause size={16}/>:<Play size={16}/>}</button><span className="timecode">{Math.round(progress*100).toString().padStart(2,"0")}%</span><input type="range" min="0" max="1" step=".01" value={progress} onChange={e=>{setProgress(Number(e.target.value));setPlaying(false)}}/><span className="timecode">100%</span><button className="step-btn" onClick={()=>{setPlaying(false);setProgress(p=>Math.min(1,p+.1))}}>STEP +</button></div>
      <div className="timeline-caption"><span>{progressLabel.toUpperCase()}</span><span>{progress<.25?"INITIAL CONDITION":progress<.75?"INTERVENTION IN PROGRESS":"COMPLETED STATE"}</span></div>
    </div>
    <div className="viewer-foot"><span><i/> REAL-TIME RENDER</span><span>WEBGL / THREE.JS</span><span>DRAG TO ROTATE · SCROLL TO ZOOM</span></div>
   </section>

   <aside className="right-panel">
    <div className="panel-heading"><div><small className="eyebrow">03 / DIAGNOSTICS</small><h2>Inspection report</h2></div><span className="report-icon"><ClipboardCheck size={17}/></span></div>
    <div className="diagnosis-card">
      <div className="diagnosis-top"><span className="risk-label">VISUAL RISK INDEX</span><span className="confidence">{current.confidence}% CONF.</span></div>
      <div className="risk-number" style={{color:riskColor(current.severity)}}>{current.risk}<small>/100</small></div>
      <div className="risk-track"><span style={{width:`${current.risk}%`,background:riskColor(current.severity)}}/></div>
      <div className="risk-bottom"><span className="severity-dot" style={{background:riskColor(current.severity)}}/>{current.severity.toUpperCase()} PRIORITY <span>{current.category}</span></div>
    </div>
    <div className="diagnosis-name"><small>DETECTED CONDITION</small><h3>{current.name}</h3><div><span className="category-chip">{current.category}</span><span className="source-chip">{source}</span></div></div>
    <div className="report-tabs">{tabs.map(t=><button key={t} onClick={()=>setActiveTab(t)} className={activeTab===t?"active":""}>{t}</button>)}</div>
    <div className="report-content">
      {activeTab==="Cause"&&<><div className="content-heading"><Activity size={15}/> ROOT CAUSE ANALYSIS</div><p>{current.cause}</p><div className="observation-box"><b>VISUAL INDICATORS</b><p>{current.cues}</p></div><div className="mini-note"><AlertTriangle size={14}/> Visual patterns are not conclusive proof of structural capacity.</div></>}
      {activeTab==="Remedy"&&<><div className="content-heading"><ClipboardCheck size={15}/> RETROFIT METHODOLOGY</div><ol className="remedy-list">{current.remedy.map((s,i)=><li key={i}><span>{String(i+1).padStart(2,"0")}</span><p>{s}</p></li>)}</ol><div className="cost-box"><small>INDICATIVE COST TIER</small><b>{current.cost}</b></div></>}
      {activeTab==="Materials & Codes"&&<><div className="content-heading"><Layers3 size={15}/> SPECIFIED MATERIALS</div><ul className="check-list">{current.materials.map(x=><li key={x}><Check size={14}/>{x}</li>)}</ul><div className="content-heading codes-head"><ShieldCheck size={15}/> REFERENCE STANDARDS</div><ul className="code-list">{current.codes.map(x=><li key={x}>{x}</li>)}</ul></>}
      {activeTab==="NDT"&&<><div className="content-heading"><Gauge size={15}/> FIELD VERIFICATION PLAN</div><p className="muted-copy">Recommended tests to support or reject the visual hypothesis. Select methods based on access, material and investigation objectives.</p><ul className="check-list ndt-list">{current.ndt.map(x=><li key={x}><span className="checkbox"/>{x}</li>)}</ul></>}
    </div>
    <div className="report-bottom"><div className="report-id"><span>REPORT REF.</span><b>{current.code}-SH-001</b></div><button className="pdf-btn" onClick={exportPdf}><ArrowDownToLine size={15}/> DOWNLOAD INSPECTION REPORT</button></div>
   </aside>
  </main>
  <footer className="app-footer"><span>© 2026 RETROFIT AI <i/> STRUCTURAL HEALTH INTELLIGENCE</span><span>PRELIMINARY AI SCREENING · ENGINEER VALIDATION REQUIRED</span><span>INDIA / SI UNITS</span></footer>
  <canvas ref={canvasRef} hidden/>
 </div>
}
export default App;
