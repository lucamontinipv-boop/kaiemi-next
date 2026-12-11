"use client";

import { useState } from "react";

export default function WhatsappCta() {
  const [referralCode, setReferralCode] = useState("");

  const code = referralCode.trim();
  const whatsappLink = code ? `/vai/whatsapp#ref=${encodeURIComponent(code)}` : "/vai/whatsapp";

  return (
    <section className="finale" id="finale">
      <div className="container finale-wrap">
        <div className="section-head center reveal">
          <span className="eyebrow">Ultimo passo</span>
          <h2>Iniziamo a costruire<br />il tuo <span className="accent">personal brand</span>.</h2>
          <p>Scrivimi su WhatsApp: parliamo del tuo profilo e capiamo insieme se il percorso è giusto per te.</p>
        </div>

        <div className="referral-box reveal">
          <div className="r-title">🎁 HAI UN CODICE REFERRAL?</div>
          <input
            type="text"
            className="referral-input"
            placeholder="Es. LUCA2026 (opzionale)"
            autoComplete="off"
            value={referralCode}
            onChange={(event) => setReferralCode(event.target.value)}
          />
          <p className="referral-note">Se qualcuno ti ha consigliato Kaiemi, inserisci qui il suo codice — verrà incluso automaticamente nel messaggio.</p>
        </div>

        <a href={whatsappLink} className="btn btn-whatsapp final-cta-btn reveal" target="_blank" rel="noopener noreferrer">
          💬 Scrivimi su WhatsApp
        </a>
        <p className="final-sub reveal">Rispondo personalmente · Nessun impegno</p>
      </div>
    </section>
  );
}
