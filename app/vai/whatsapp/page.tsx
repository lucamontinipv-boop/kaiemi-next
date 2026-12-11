import type { Metadata } from "next";

export const metadata: Metadata = { title: "Apri WhatsApp", robots: { index: false, follow: false } };

const WHATSAPP_NUMBER = "393664677155";
const BASE_MESSAGE = "Ciao Noemi, ho visto Kaiemi Coaching e vorrei capire se il percorso può aiutarmi a costruire il mio personal brand su Instagram.";

export default function WhatsAppPage() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(BASE_MESSAGE)}`;
  return (
    <main className="container" style={{ paddingBlock: "3rem" }}>
      <h1>Ti porto su WhatsApp…</h1>
      <a id="continua" href={url} rel="noreferrer">Continua su WhatsApp</a>
      <script dangerouslySetInnerHTML={{ __html: `        (function () {
          var link = document.getElementById("continua");
          var code = new URLSearchParams(location.hash.slice(1)).get("ref");
          if (code) {
            history.replaceState(null, "", location.pathname);
            var destination = new URL(link.href);
            destination.searchParams.set("text", destination.searchParams.get("text") + " Codice referral: " + code);
            link.href = destination.href;
          }
          function go() { window.location.replace(link.href); }
          var timeout = window.setTimeout(go, 2500);
          function loaded() {
            window.clearTimeout(timeout);
            window.setTimeout(go, 150);
          }
          if (document.readyState === "complete") loaded();
          else window.addEventListener("load", loaded, { once: true });
        })();` }} />
    </main>
  );
}
