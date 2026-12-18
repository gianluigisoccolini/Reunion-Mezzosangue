import React from "react";
import { Check, Users, Tent } from "lucide-react";

// Componenti grafici condivisi dai moduli (Campo e Reunion).

export function euro(n) {
  const v = Number(n) || 0;
  return "€" + v.toLocaleString("it-IT", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function uiCss(p) {
  return `
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; }
    .sr { position: absolute; opacity: 0; width: 1px; height: 1px; pointer-events: none; }

    .formcard { padding: 28px; }
    @media (max-width: 560px) { .formcard { padding: 18px; } }

    .step { display: flex; align-items: center; gap: 12px; margin: 34px 0 16px; padding-top: 22px; border-top: 1px solid ${p.parchmentDeep}; }
    .step.first { margin-top: 4px; padding-top: 0; border-top: none; }
    .step-n { flex: none; width: 32px; height: 32px; border-radius: 50%; background: ${p.pine}; color: ${p.parchment}; display: grid; place-items: center; font-family: 'Cinzel', serif; font-weight: 700; font-size: 15px; box-shadow: 0 0 0 3px ${p.parchment}, 0 0 0 4px ${p.moss}; }
    .step-t { font-family: 'Cinzel', serif; font-size: 19px; font-weight: 700; color: ${p.pine}; margin: 0; line-height: 1.2; }
    .step-d { font-size: 13px; color: #4a4636; margin: -6px 0 14px; line-height: 1.5; }

    .field.err > label { color: ${p.ember} !important; }
    .field.err input, .field.err select { border-color: ${p.ember} !important; box-shadow: 0 0 0 2px rgba(176,81,46,.18); }
    .field.err .choice:not(.on) { border-color: ${p.ember}; }
    .err-msg { margin-top: 7px; font-size: 13px; font-weight: 700; color: ${p.ember}; }
    @media (prefers-reduced-motion: no-preference) { .field.err { animation: shake .35s ease-in-out; } @keyframes shake { 25%{transform:translateX(-4px)} 75%{transform:translateX(4px)} } }

    .choices { display: grid; grid-template-columns: 1fr; gap: 8px; }
    .choices.two { grid-template-columns: 1fr 1fr; }
    .choices.row { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
    @media (max-width: 560px) { .choices.two { grid-template-columns: 1fr; } }

    .choice { position: relative; display: flex; align-items: center; gap: 11px; padding: 11px 13px; min-height: 48px; background: #FBF8F1; border: 1.5px solid #CDBF9E; border-radius: 8px; cursor: pointer; font-size: 14px; line-height: 1.35; color: ${p.ink}; transition: border-color .15s, background .15s, box-shadow .15s; }
    .choice:hover { border-color: ${p.moss}; }
    .choice:focus-within { outline: 2px solid ${p.emberBright}; outline-offset: 2px; }
    .choice .tick { flex: none; width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid #B4A684; background: #fff; display: grid; place-items: center; color: transparent; transition: all .15s; }
    .choice.on { border-color: ${p.ember}; background: #FCEBDD; box-shadow: 0 2px 10px rgba(176,81,46,.16); }
    .choice.on .tick { background: ${p.ember}; border-color: ${p.ember}; color: #fff; }
    .choice.off { opacity: .5; cursor: not-allowed; }
    .choice-body { flex: 1; min-width: 0; }
    .choice-aside { flex: none; display: flex; align-items: center; gap: 8px; font-size: 12px; color: #6b6450; font-weight: 600; }
    .choices.row .tick { display: none; }
    .choices.row .choice { justify-content: center; text-align: center; padding: 10px 8px; font-weight: 600; }
    .choice small { display: block; font-size: 12px; color: #6b6450; margin-top: 2px; }
    .big-price { display: inline-block; min-width: 54px; font-family: 'Cinzel', serif; font-weight: 700; font-size: 19px; color: ${p.pine}; margin-right: 8px; }
    .choice.on .big-price { color: ${p.ember}; }

    .meter { display: inline-block; width: 64px; height: 7px; border-radius: 7px; background: #E2D7BC; overflow: hidden; vertical-align: middle; }
    .meter > span { display: block; height: 100%; border-radius: 7px; transition: width .4s; }
    .meter.wide { width: 100%; height: 10px; }

    .note { display: flex; align-items: flex-start; gap: 9px; background: #F3E6D2; border-left: 4px solid ${p.ember}; border-radius: 6px; padding: 10px 13px; margin-bottom: 14px; font-size: 13.5px; line-height: 1.45; }
    .note.green { border-left-color: ${p.moss}; background: #E7E6D2; }

    .seats { background: ${p.pine}; color: ${p.parchment}; border-radius: 10px; padding: 16px 18px; margin-bottom: 6px; }
    .seats-big { font-family: 'Cinzel', serif; font-size: 26px; font-weight: 700; line-height: 1; }
    .seats .meter { background: rgba(255,255,255,.15); }

    .paybox { background: #FBF8F1; border: 1px solid #CDBF9E; border-radius: 8px; padding: 16px; margin-bottom: 18px; }
    .paybox-row { display: flex; justify-content: space-between; font-size: 14px; padding: 3px 0; }
    .paybox-tot { display: flex; justify-content: space-between; align-items: baseline; border-top: 1px dashed #CDBF9E; margin-top: 8px; padding-top: 10px; font-weight: 700; color: ${p.pine}; }
    .paybox-tot b { font-family: 'Cinzel', serif; font-size: 22px; }

    .paybar { position: sticky; bottom: 0; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: 14px; margin: 26px -28px -28px; padding: 14px 28px; background: ${p.pine}; color: ${p.parchment}; border-radius: 0 0 4px 4px; box-shadow: 0 -8px 20px rgba(0,0,0,.22); }
    @media (max-width: 560px) { .paybar { margin: 22px -18px -18px; padding: 11px 16px; } }
    .paybar-l { font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; opacity: .75; }
    .paybar-t { font-family: 'Cinzel', serif; font-size: 24px; font-weight: 700; line-height: 1.1; }
    .cta { background: ${p.emberBright}; color: #fff; border: none; border-radius: 26px; padding: 13px 22px; font-size: 15px; font-weight: 700; cursor: pointer; white-space: nowrap; box-shadow: 0 3px 10px rgba(0,0,0,.25); }
    .cta:hover { background: ${p.ember}; }
    .cta:disabled { opacity: .65; cursor: wait; }

    .ticket { max-width: 440px; margin: 0 auto 20px; background: #FBF8F1; border-radius: 14px; box-shadow: 0 10px 28px rgba(0,0,0,.18); overflow: hidden; text-align: left; }
    .ticket-top { background: ${p.pine}; color: ${p.parchment}; padding: 18px 20px 16px; display: flex; align-items: center; gap: 14px; }
    .ticket-top img { width: 62px; height: 62px; object-fit: contain; background: ${p.parchment}; border-radius: 50%; padding: 5px; flex: none; }
    .ticket-top .disp { font-size: 18px; font-weight: 700; line-height: 1.15; }
    .ticket-top small { display: block; font-size: 12px; opacity: .8; margin-top: 3px; }
    .ticket-name { font-family: 'Cinzel', serif; font-size: 22px; font-weight: 700; color: ${p.pine}; padding: 16px 20px 4px; }
    .ticket-rows { padding: 6px 20px 14px; display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; font-size: 13.5px; }
    .ticket-rows dt { color: #7a7460; } .ticket-rows dd { margin: 0; font-weight: 600; color: ${p.ink}; }
    .ticket-cut { position: relative; height: 0; border-top: 2px dashed #CDBF9E; margin: 0 14px; }
    .ticket-cut::before, .ticket-cut::after { content: ""; position: absolute; top: -12px; width: 22px; height: 22px; border-radius: 50%; background: ${p.parchment}; }
    .ticket-cut::before { left: -26px; } .ticket-cut::after { right: -26px; }
    .ticket-foot { padding: 14px 20px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .ticket-foot b { font-family: 'Cinzel', serif; font-size: 24px; color: ${p.pine}; }
    .ticket-paid { font-size: 12px; color: #7a7460; }
    .ticket-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
    @media (prefers-reduced-motion: no-preference) { .ticket { animation: pop .45s cubic-bezier(.2,1.4,.4,1); } @keyframes pop { from { transform: translateY(14px) scale(.97); opacity: 0; } } }
  `;
}

export function Step({ n, title, icon, first }) {
  return (
    <div className={"step" + (first ? " first" : "")}>
      <span className="step-n">{n}</span>
      <h3 className="step-t">{title}</h3>
      {icon && <span style={{ marginLeft: "auto", color: "#6E8968", display: "flex" }}>{icon}</span>}
    </div>
  );
}

export function Choice({ name, checked, onChange, disabled, aside, children }) {
  return (
    <label className={"choice" + (checked ? " on" : "") + (disabled ? " off" : "")}>
      <input type="radio" className="sr" name={name} checked={!!checked} disabled={!!disabled} onChange={onChange} />
      <span className="tick" aria-hidden="true"><Check size={13} strokeWidth={3.5} /></span>
      <span className="choice-body">{children}</span>
      {aside != null && aside !== false && <span className="choice-aside">{aside}</span>}
    </label>
  );
}

export function Meter({ value, max, palette, wide }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 100;
  const color = pct >= 100 ? "#9a8f74" : pct >= 75 ? palette.emberBright : palette.moss;
  return <span className={"meter" + (wide ? " wide" : "")} role="img" aria-label={`${value} su ${max}`}><span style={{ width: pct + "%", background: color }} /></span>;
}

// Capienza: "3/8" con barretta, oppure "pieno"
export function Capacity({ taken, cap, palette }) {
  const full = taken >= cap;
  return (<>{!full && <Meter value={taken} max={cap} palette={palette} />}<span style={{ color: full ? "#9a8f74" : palette.ember, minWidth: 34, textAlign: "right" }}>{full ? "pieno" : `${taken}/${cap}`}</span></>);
}

// Tenda: estrae le misure dal nome, es. "Tenda XL (2,5 larghezza x 3,5 lunghezza)"
export function parseTent(label) {
  const m = (label || "").match(/\(([\d.,]+)\s*larghezza\s*x\s*([\d.,]+)\s*lunghezza\)/i);
  if (!m) return { name: label, w: null, l: null };
  const toN = (s) => parseFloat(s.replace(",", "."));
  return { name: label.replace(m[0], "").trim(), w: toN(m[1]), l: toN(m[2]), wTxt: m[1], lTxt: m[2] };
}

export function TentChoice({ tent, palette, ...rest }) {
  const t = parseTent(tent.label);
  const S = 46, scale = (S - 8) / 5.2;
  let pic;
  if (t.w) {
    const w = t.w * scale, h = t.l * scale;
    pic = (
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} aria-hidden="true">
        <rect x="0.5" y="0.5" width={S - 1} height={S - 1} rx="6" fill="#EFE6D2" stroke="#DCCFAE" />
        <rect x={(S - w) / 2} y={(S - h) / 2} width={w} height={h} rx="2" fill={palette.moss} fillOpacity=".35" stroke={palette.pine} strokeWidth="1.5" />
        {t.w >= 4 && <line x1={S / 2} y1={(S - h) / 2} x2={S / 2} y2={(S + h) / 2} stroke={palette.pine} strokeWidth="1" strokeDasharray="2 2" />}
      </svg>
    );
  } else {
    pic = (
      <span style={{ width: S, height: S, borderRadius: 6, background: "#EFE6D2", border: "1px solid #DCCFAE", display: "grid", placeItems: "center", color: palette.moss, flex: "none" }}>
        {tent.requiresHost ? <Users size={20} /> : <Tent size={20} style={{ opacity: .45 }} />}
      </span>
    );
  }
  return (
    <Choice {...rest}>
      <span style={{ display: "flex", alignItems: "center", gap: 11 }}>
        {pic}
        <span>{t.name}{t.w && <small>{t.wTxt} × {t.lTxt} m (larghezza × lunghezza)</small>}</span>
      </span>
    </Choice>
  );
}

export function PayBar({ total, label, busy, busyLabel, onClick }) {
  return (
    <div className="paybar">
      <div><div className="paybar-l">Totale</div><div className="paybar-t">{euro(total)}</div></div>
      <button type="button" className="cta" onClick={onClick} disabled={busy}>{busy ? busyLabel : label}</button>
    </div>
  );
}

// Schermata finale: un "biglietto" con i dati principali
export function TicketSuccess({ palette, heading, logo, title, subtitle, name, rows, total, payHref, text, summaryText, mailtoHref, onAgain, againLabel }) {
  const [copied, setCopied] = React.useState(false);
  const topRef = React.useRef(null);
  React.useEffect(() => { if (topRef.current) topRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); }, []);
  async function copySummary() {
    try { await navigator.clipboard.writeText(summaryText || ""); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch (e) { console.error(e); }
  }
  const btn = { background: "transparent", color: palette.pine, border: `1px solid ${palette.pine}`, borderRadius: 20, padding: "8px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer", textDecoration: "none", display: "inline-block" };
  return (
    <div ref={topRef} style={{ textAlign: "center", padding: "6px 0 4px", scrollMarginTop: 16 }}>
      <h2 className="disp" style={{ fontSize: 24, margin: "0 0 6px", color: palette.pine }}>{heading || "Iscrizione registrata!"}</h2>
      <p style={{ color: "#4a4636", margin: "0 0 20px", fontSize: 14.5 }}>{text}</p>
      <div className="ticket">
        <div className="ticket-top">
          {logo && <img src={logo} alt="" />}
          <div><div className="disp">{title}</div>{subtitle && <small>{subtitle}</small>}</div>
        </div>
        {name && <div className="ticket-name">{name}</div>}
        {rows && rows.length > 0 && (
          <dl className="ticket-rows">
            {rows.filter((r) => r[1]).map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}
          </dl>
        )}
        <div className="ticket-cut" />
        <div className="ticket-foot">
          <div><div className="ticket-paid">Totale da pagare</div><b>{euro(total)}</b></div>
          {payHref && total > 0 && <a href={payHref} target="_blank" rel="noopener noreferrer" className="cta" style={{ textDecoration: "none" }}>Paga con PayPal</a>}
        </div>
      </div>
      <div className="ticket-actions">
        {summaryText && <button type="button" onClick={copySummary} style={btn}>{copied ? "✅ Copiato!" : "📋 Copia riepilogo"}</button>}
        {mailtoHref && <a href={mailtoHref} style={btn}>📧 Mandalo alla tua email</a>}
        <button type="button" onClick={onAgain} style={{ ...btn, background: palette.pine, color: palette.parchment }}>{againLabel || "Iscrivi un'altra persona"}</button>
      </div>
      {summaryText && (
        <details style={{ marginTop: 16, textAlign: "left", fontSize: 13 }}>
          <summary style={{ cursor: "pointer", color: "#5c5744", textAlign: "center" }}>Mostra il riepilogo completo</summary>
          <div style={{ background: "#FBF8F1", border: "1px solid #CDBF9E", borderRadius: 8, padding: 14, marginTop: 10, whiteSpace: "pre-wrap", color: "#241F17" }}>{summaryText}</div>
        </details>
      )}
    </div>
  );
}
