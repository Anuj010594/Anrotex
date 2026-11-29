import { useState } from "react";
import { ArrowUpRight, Boxes, GitBranch, Layers3 } from "lucide-react";

const stages = [
  { name: "Build", icon: GitBranch, title: "Changes your team can review.", description: "Keep infrastructure in version control. Check the code, permissions and plan before a change moves forward." },
  { name: "Release", icon: Layers3, title: "A clear path into production.", description: "Build, test and promote a known version. Check its health and keep a compatible recovery path ready." },
  { name: "Operate", icon: Boxes, title: "Know what your cloud is doing.", description: "Connect useful logs, alerts and cost data to the people running the application." },
];

export default function CloudScene() {
  const [stage, setStage] = useState(1);
  return <div className="cloud-scene" data-stage={stage}>
    <div className="scene-caption"><span>From commit to cloud</span><span aria-hidden="true">01 — 03</span></div>
    <svg viewBox="0 0 620 440" className="infrastructure-art" role="img" aria-labelledby="cloud-diagram-title cloud-diagram-desc">
      <title id="cloud-diagram-title">Connected cloud infrastructure</title>
      <desc id="cloud-diagram-desc">Version-controlled code connects to release checks, application services and data storage, with monitoring around the running system.</desc>
      <defs>
        <linearGradient id="platform-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1c3448" /><stop offset="1" stopColor="#0b1723" /></linearGradient>
        <linearGradient id="platform-edge" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#c9f46b" /><stop offset="1" stopColor="#609cbf" /></linearGradient>
      </defs>
      <g stroke="#6a91aa" strokeWidth=".6" opacity=".17" fill="none">
        {[0,1,2,3,4,5,6].map(n => <path key={n} d={`M ${30+n*44} ${260-n*24} l 264 144 M ${30+n*44} ${260+n*24} l 264 -144`} />)}
      </g>
      <ellipse cx="310" cy="295" rx="232" ry="116" fill="none" stroke="#52798c" strokeDasharray="3 9" opacity=".4" />
      <path d="M310 111 L514 226 L514 266 L310 381 L106 266 L106 226Z" fill="#09131e" stroke="#385465" />
      <path d="M106 226 L310 341 L514 226 M310 341 L310 381" fill="none" stroke="#385465" />
      <path d="M310 111 L514 226 L310 341 L106 226Z" fill="url(#platform-fill)" stroke="url(#platform-edge)" strokeOpacity=".55" />
      <g fill="none" stroke="#577c8e" strokeWidth="1.5"><path d="M177 217 L246 178 L310 214 L374 178 L443 217 M310 214 L310 286 M246 178 L246 134 M374 178 L374 134" /><path className="data-flow" d="M177 217 L246 178 L310 214 L310 286 M310 214 L374 178 L443 217" stroke="#c9f46b" strokeWidth="2.5" strokeDasharray="6 92" /></g>
      <g className="scene-layer layer-code">
        <path d="M246 88 L286 111 L246 134 L206 111Z" fill="#263f50" stroke="#89b6c5" /><path d="M206 111 L246 134 L286 111 L286 143 L246 166 L206 143Z" fill="#102434" stroke="#52798c" /><path d="M246 134 L246 166" stroke="#52798c" />
        <path d="m237 105 -8 6 8 5 m18 -11 8 6 -8 5 m-9 -16 -3 22" fill="none" stroke="#c9f46b" strokeWidth="2" />
      </g>
      <g className="scene-layer layer-release">
        <path d="M374 88 L414 111 L374 134 L334 111Z" fill="#263f50" stroke="#89b6c5" /><path d="M334 111 L374 134 L414 111 L414 143 L374 166 L334 143Z" fill="#102434" stroke="#52798c" /><path d="M374 134 L374 166" stroke="#52798c" />
        <path d="m359 110 10 6 19 -12" fill="none" stroke="#c9f46b" strokeWidth="2.5" />
      </g>
      <g className="scene-layer layer-compute">
        <path d="M177 161 L215 183 L177 205 L139 183Z" fill="#26455a" stroke="#8db5c7" /><path d="M139 183 L177 205 L215 183 L215 222 L177 244 L139 222Z" fill="#173347" stroke="#648fa6" />
        <path d="m146 198 24 14 m-24 -4 24 14 m7 -17 v39" stroke="#648fa6" /><circle cx="198" cy="214" r="3" fill="#c9f46b" />
      </g>
      <g className="scene-layer layer-storage">
        <path d="M443 161 L481 183 L443 205 L405 183Z" fill="#26455a" stroke="#8db5c7" /><path d="M405 183 L443 205 L481 183 L481 222 L443 244 L405 222Z" fill="#173347" stroke="#648fa6" />
        <path d="m412 198 24 14 m-24 -4 24 14 m7 -17 v39" stroke="#648fa6" /><circle cx="464" cy="214" r="3" fill="#c9f46b" />
      </g>
      <g className="scene-layer layer-observe"><path d="M310 253 L344 272 L310 291 L276 272Z" fill="#c9f46b" stroke="#e1ffad" /><path d="M276 272 L310 291 L344 272 L344 283 L310 302 L276 283Z" fill="#779f3b" stroke="#a8d861" /><path d="m293 272 8 1 5 -8 7 12 4 -5 9 -1" fill="none" stroke="#10202c" strokeWidth="2" /></g>
      <g fill="#b6c9d4" fontSize="10" fontFamily="monospace" letterSpacing="1.5"><text x="200" y="66">CODE</text><text x="348" y="66">CHECKS</text><text x="67" y="173">COMPUTE</text><text x="477" y="173">DATA</text><text x="267" y="329">OBSERVABILITY</text></g>
      <g fill="#c9f46b"><circle cx="106" cy="226" r="3" /><circle cx="514" cy="226" r="3" /></g>
    </svg>
    <div className="scene-controls" aria-label="Explore the delivery process">
      {stages.map((item, index) => <button key={item.name} type="button" aria-pressed={index === stage} aria-controls="cloud-stage-description" onClick={() => setStage(index)}><item.icon size={15} aria-hidden="true" /><span>{item.name}</span><span className="stage-number">0{index+1}</span></button>)}
    </div>
    <div className="scene-description" id="cloud-stage-description" aria-live="polite"><strong>{stages[stage].title}</strong><p>{stages[stage].description}</p><ArrowUpRight size={18} aria-hidden="true" /></div>
  </div>;
}
