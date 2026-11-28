import { trgContent } from "@/content/ely";
import { ContactLink } from "./ContactLink";

const branches = [
  "M302 261C254 246 197 275 171 230S141 179 96 181S71 118 113 103S162 109 174 145S214 170 244 143S233 82 204 77S183 31 220 40S273 63 276 108S312 137 321 102S302 37 342 43S385 60 391 103S425 124 443 145S432 187 405 188S371 166 359 194S381 226 406 233S440 282 405 301S355 291 334 310",
  "M171 230C193 211 202 187 234 193S266 232 297 220S305 172 331 166S353 178 359 194",
  "M96 181C84 216 112 233 133 226S153 254 164 276S210 301 228 283S263 268 280 286S300 325 334 310",
  "M113 103C126 72 154 69 171 88S183 118 174 145M244 143C265 148 278 155 285 175S278 211 297 220M204 77C184 66 169 42 149 61S136 82 113 103",
  "M334 310C328 346 355 353 362 382M280 286C267 317 294 335 315 342S329 370 332 389M391 103C414 88 432 112 438 127S476 146 477 173S452 213 464 239S449 283 444 309S412 322 408 346",
  "M302 261C320 240 332 231 350 240S355 267 334 271S322 294 334 310M234 193C222 214 210 231 226 248S260 240 268 255S279 278 280 286",
];

export function TRGExperience() {
  return (
    <section id="trg" className="trg-section section-space" data-chapter data-phase="0" aria-labelledby="trg-title">
      <div className="content-width trg-layout">
        <div className="trg-copy">
          <span className="section-label">A abordagem TRG</span>
          <h2 id="trg-title">{trgContent.title}</h2>
          <p className="trg-description">{trgContent.description}</p>
          <p>{trgContent.detail}</p>
        </div>
        <figure className="trg-figure"><div className="trg-orbit" aria-hidden="true" /><svg className="trg-connections" viewBox="0 0 580 470" fill="none" aria-hidden="true"><defs><radialGradient id="trg-halo"><stop stopColor="#C6A15B" stopOpacity=".13" /><stop offset="1" stopColor="#C6A15B" stopOpacity="0" /></radialGradient></defs><circle cx="290" cy="220" r="215" fill="url(#trg-halo)" /><path className="trg-entry" d="M289 0C283 45 176 30 149 61" stroke="#C6A15B" strokeOpacity=".45" />{branches.map((d, i) => <path key={i} d={d} stroke="#C6A15B" strokeOpacity=".18" strokeWidth="1.2" strokeLinecap="round" />)}{branches.map((d, i) => <path key={i} data-progress-path d={d} pathLength="1" className="trg-drawn-path" stroke="#C6A15B" strokeWidth={i === 0 ? 2 : 1.4} strokeLinecap="round" />)}<path data-progress-path className="trg-drawn-path" d="M0 350C68 352 111 332 153 295S222 260 267 260S302 261 302 261C340 258 343 324 334 355S348 417 383 430S489 432 580 465" pathLength="1" stroke="#D8C9AE" strokeWidth="2" /><circle cx="302" cy="261" r="6" fill="#C6A15B" /><circle className="trg-center-ring" cx="302" cy="261" r="17" stroke="#C6A15B" strokeOpacity=".5" />{[[113,103],[174,145],[244,143],[359,194],[405,188],[171,230],[334,310],[228,283]].map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="3" fill="#C6A15B" fillOpacity=".6" />)}</svg><div className="trg-stages">{trgContent.stages.map((stage,i)=><span key={stage} className={`trg-stage trg-stage-${i}`}><span className="stage-dot" />{stage}</span>)}</div><figcaption>{trgContent.caption}</figcaption></figure>
      </div>
      <div className="content-width trg-protocols">
        <h3>Os cinco protocolos da TRG</h3>
        <ol className="protocol-list">
          {trgContent.protocols.map((protocol, index) => (
            <li key={protocol.name}>
              <span className="protocol-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h4>{protocol.name}</h4>
                <p>{protocol.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <ContactLink location="trg">{trgContent.cta}</ContactLink>
      </div>
      <span className="trg-exit-thread" aria-hidden="true" />
    </section>
  );
}
