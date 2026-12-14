import { site } from "./site";

// Both routes share one layout and keep their copy together.
export const about = {
  it: {
    description: "Il percorso, il metodo e gli interessi di Giacomo Mariuzza tra AI applicata, consulenza e trasformazione dei processi aziendali.",
    headline: ["Ho iniziato amando la tecnologia.", "Ho continuato costruendola."],
    introduction: [
      "Sono Giacomo Mariuzza. Mi occupo di intelligenza artificiale applicata, con un particolare interesse per l’innovazione e la trasformazione dei processi aziendali.",
      "Il mio percorso tecnico mi permette di unire analisi, consulenza e sviluppo: mi piace comprendere problemi complessi, individuare opportunità di miglioramento, valutare la fattibilità delle idee e contribuire alla realizzazione di soluzioni realmente utili.",
      "Credo che il valore della tecnologia non dipenda soltanto da ciò che è in grado di fare, ma da come riesce a migliorare il lavoro e la vita delle persone."
    ],
    belief: "Mi piacciono le idee che diventano strumenti utili. E i dettagli che li rendono semplici da usare.",
    now: "In questo momento",
    work: "Lavoro",
    study: "Studio",
    workDetail: site.role.it,
    studyDetail: "Magistrale · doppio titolo con Klagenfurt",
    journey: "Il percorso",
    journeyTitle: "Dalla curiosità alla pratica.",
    journeyIntro: "La mia passione per l’informatica nasce anche da Apple, dal modo in cui tecnologia, design ed esperienza utente possono diventare una cosa sola. È una visione che cerco di portare nel mio lavoro: comprendere le esigenze delle persone e progettare soluzioni che siano non soltanto funzionali, ma anche intuitive, affidabili e semplici da utilizzare.",
    timelineOrder: "Dal presente agli inizi",
    method: "Il metodo",
    methodTitle: "Capire. Valutare. Realizzare. Migliorare.",
    methodIntro: "Mi piace mettere le idee alla prova, comprenderne i limiti e farle diventare qualcosa di utile.",
    principles: [
      { title: "Analisi", body: "Parto dalle persone, dai problemi e dai processi. Cerco di comprendere obiettivi, esigenze e vincoli prima di scegliere una tecnologia." },
      { title: "Valutazione", body: "Analizzo la fattibilità delle idee, considerando benefici, complessità, costi, sicurezza e limiti delle possibili soluzioni." },
      { title: "Concretezza", body: "Trasformo le idee in proposte, prototipi e strumenti da mettere alla prova, collaborando con persone dalle competenze differenti." },
      { title: "Miglioramento", body: "Valuto i risultati, ascolto i feedback e cerco di rendere ogni soluzione più efficace, affidabile e semplice da utilizzare." }
    ],
    focus: "Gli interessi",
    focusTitle: "Quello che mi fa sperimentare.",
    interests: [
      { label: "Innovazione aziendale", title: "Tecnologia e trasformazione digitale.", body: "Mi interessa comprendere come l’intelligenza artificiale possa integrarsi nelle organizzazioni, migliorare i processi, automatizzare attività ripetitive e supportare le persone nelle decisioni. Voglio approfondire il legame tra tecnologia, strategia aziendale e gestione dei progetti." },
      { label: "Intelligenza artificiale", title: "AI applicata. Anche in locale.", body: "Dalle automazioni all’analisi di dati, documenti e immagini, fino alle interfacce conversazionali. Mi interessa soprattutto integrare i Local LLM: modelli linguistici che possono funzionare direttamente in locale." },
      { label: "Product design", title: "La cura dell’esperienza.", body: "Interfacce essenziali, dettagli curati e interazioni fluide, soprattutto in ambiente iOS. Per me, l’eleganza di un software passa anche da quanto risulta naturale usarlo." }
    ],
    next: "Dalle idee ai progetti.",
    nextIntro: "Il mio modo di lavorare, messo in pratica."
  },
  en: {
    description: "Giacomo Mariuzza’s background and approach to applied AI, consulting and improving business processes.",
    headline: ["I’ve always been curious about technology.", "Now I build with it."],
    introduction: [
      "I’m Giacomo Mariuzza. I work in applied AI, with a particular interest in how organisations innovate and improve their processes.",
      "My technical background lets me bring analysis, consulting and software development together. I enjoy getting to the bottom of complex problems, finding opportunities to improve things, assessing what’s feasible and helping build solutions people can use.",
      "I believe technology earns its value through the difference it makes in how people work and live."
    ],
    belief: "I enjoy turning a good idea into a tool people can use. The small details often make the biggest difference.",
    now: "Right now",
    work: "Work",
    study: "Study",
    workDetail: site.role.en,
    studyDetail: "Master’s · double degree with the University of Klagenfurt",
    journey: "Journey",
    journeyTitle: "How I got here",
    journeyIntro: "Apple helped spark my interest in computing. I was drawn to how closely technology, design and the user experience could fit together. I try to bring that perspective to my work by understanding what people need and designing solutions that work reliably and feel intuitive to use.",
    timelineOrder: "Most recent first",
    method: "Approach",
    methodTitle: "Understand. Assess. Build. Improve.",
    methodIntro: "I try ideas early to see where they work, where they break and what would make them more useful.",
    principles: [
      { title: "Analysis", body: "I start with the people, the problem and the process. I work out the goals, needs and constraints before choosing a technology." },
      { title: "Assessment", body: "I assess whether an idea is feasible, weighing the benefits, complexity, cost, security and limitations of each option." },
      { title: "Prototyping", body: "I work with people from different disciplines to turn ideas into proposals, prototypes and tools we can test." },
      { title: "Improvement", body: "I review the results and listen to feedback to make the solution more effective, reliable and easier to use." }
    ],
    focus: "Interests",
    focusTitle: "What I like to explore",
    interests: [
      { label: "Business innovation", title: "Technology and digital transformation.", body: "I’m interested in how organisations can use AI to improve processes, automate repetitive work and help people make decisions. I want to explore how technology fits into business strategy and project management." },
      { label: "Artificial intelligence", title: "AI that can run on your device", body: "I’m interested in making AI useful for tasks such as analysing documents and images or automating routine work. I’m especially drawn to language models that run on your own device." },
      { label: "Product design", title: "Software that feels natural to use", body: "I like uncluttered interfaces and responsive interactions, especially on iPhone. A well-designed app makes the next step feel obvious." }
    ],
    next: "See what I’ve built",
    nextIntro: "Explore the projects where I’ve put this approach into practice."
  }
};
