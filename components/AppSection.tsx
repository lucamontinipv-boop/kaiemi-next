import { CalendarDays, CheckCircle2, FolderOpen, Smartphone } from "lucide-react";

const appFeatures = [
  {
    icon: CalendarDays,
    title: "Lezioni",
    text: "Tieni sotto controllo gli appuntamenti e il percorso che stiamo costruendo insieme.",
  },
  {
    icon: CheckCircle2,
    title: "Compiti",
    text: "Sai sempre su cosa lavorare tra una lezione e la successiva.",
  },
  {
    icon: FolderOpen,
    title: "Materiali",
    text: "Ritrovi in un unico spazio le risorse condivise durante il percorso.",
  },
];

export default function AppSection() {
  return (
    <section className="kaiemi-app" aria-labelledby="kaiemi-app-title">
      <div className="container kaiemi-app-grid">
        <div className="kaiemi-app-copy reveal">
          <span className="eyebrow">Inclusa nel percorso</span>
          <h2 id="kaiemi-app-title">
            Il tuo spazio Kaiemi, <span className="accent">sempre con te.</span>
          </h2>
          <p className="kaiemi-app-intro">
            Durante tutto il percorso avrai accesso alla tua app personale Kaiemi:
            uno spazio dedicato dove ritrovare lezioni, attività e materiali condivisi,
            così hai tutto organizzato in un unico posto.
          </p>

          <div className="kaiemi-app-platforms" aria-label="Compatibile con iPhone e Android">
            <Smartphone size={18} aria-hidden="true" />
            <span>Installabile su iPhone e Android</span>
          </div>

          <div className="kaiemi-app-features">
            {appFeatures.map(({ icon: Icon, title, text }) => (
              <article className="kaiemi-app-feature" key={title}>
                <span className="kaiemi-app-feature-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="kaiemi-app-visual reveal" aria-hidden="true">
          <div className="app-phone">
            <div className="app-phone-speaker" />
            <div className="app-phone-screen">
              <div className="app-mini-header">
                <span className="app-mini-logo">Kaiemi</span>
                <span className="app-mini-dot" />
              </div>

              <div className="app-mini-welcome">
                <span>Il tuo percorso</span>
                <strong>Tutto in un unico spazio.</strong>
              </div>

              <div className="app-mini-card app-mini-card-main">
                <span className="app-mini-label">Prossima lezione</span>
                <div className="app-mini-row">
                  <span className="app-mini-icon">
                    <CalendarDays size={18} strokeWidth={2} />
                  </span>
                  <div className="app-mini-lines">
                    <span />
                    <span />
                  </div>
                </div>
              </div>

              <div className="app-mini-card">
                <span className="app-mini-label">Compiti</span>
                <div className="app-mini-task"><span /> <i /></div>
                <div className="app-mini-task"><span /> <i /></div>
              </div>

              <div className="app-mini-card">
                <span className="app-mini-label">Materiali</span>
                <div className="app-mini-materials">
                  <span><FolderOpen size={17} strokeWidth={2} /></span>
                  <i />
                </div>
              </div>
            </div>
          </div>
          <div className="app-orbit app-orbit-one" />
          <div className="app-orbit app-orbit-two" />
        </div>
      </div>
    </section>
  );
}
