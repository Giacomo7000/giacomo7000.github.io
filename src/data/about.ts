import { site } from "./site";

// Both routes share one layout and keep their copy together.
export const about = {
  it: {
    title: "Chi sono",
    description: `Il percorso, il metodo e gli interessi di Giacomo Mariuzza, ${site.role.it}.`,
    headline: ["Ho iniziato amando la tecnologia.", "Ho continuato costruendola."],
    introduction: "Sono Giacomo Mariuzza. Il mio lavoro unisce sviluppo e consulenza su soluzioni AI: sviluppo software, comprendo le esigenze dei clienti e collaboro con i team tecnici per trasformare sfide complesse in soluzioni concrete basate sull’AI.",
    belief: "Mi piacciono le idee che diventano strumenti utili. E i dettagli che li rendono semplici da usare.",
    now: "In questo momento",
    work: "Lavoro",
    study: "Studio",
    workDetail: site.role.it,
    studyDetail: "Magistrale · doppio titolo con Klagenfurt",
    journey: "Il percorso",
    journeyTitle: "Dalla curiosità alla pratica.",
    journeyIntro: "La mia passione per l’informatica nasce anche da Apple: dal modo in cui tecnologia, design ed esperienza utente diventano una cosa sola. È un’attenzione che cerco di portare in quello che faccio.",
    timelineOrder: "Dal presente agli inizi",
    method: "Il metodo",
    methodTitle: "Capire. Costruire. Migliorare.",
    methodIntro: "Mi piace mettere le idee alla prova, comprenderne i limiti e farle diventare qualcosa di utile.",
    principles: [
      { title: "Chiarezza", body: "Parto dalle persone e dalle loro esigenze. Metto a fuoco requisiti, vincoli e prossimi passi, prima di scegliere la tecnologia." },
      { title: "Concretezza", body: "Porto presto le idee in una demo, un prototipo o uno strumento da provare. Qualcosa di tangibile, da valutare e migliorare insieme." },
      { title: "Curiosità", body: "Continuo a studiare e sperimentare tra AI, cybersecurity e design. Cerco connessioni che possano trovare un’applicazione reale." }
    ],
    focus: "Gli interessi",
    focusTitle: "Quello che mi fa sperimentare.",
    interests: [
      { label: "Intelligenza artificiale", title: "AI applicata. Anche in locale.", body: "Dalle automazioni all’analisi di dati, documenti e immagini, fino alle interfacce conversazionali. Mi interessa soprattutto integrare i Local LLM: modelli linguistici che possono funzionare direttamente in locale." },
      { label: "Product design", title: "La cura dell’esperienza.", body: "Interfacce essenziali, dettagli curati e interazioni fluide, soprattutto in ambiente iOS. Per me, l’eleganza di un software passa anche da quanto risulta naturale usarlo." }
    ],
    next: "Dalle idee ai progetti.",
    nextIntro: "Il mio modo di lavorare, messo in pratica."
  },
  en: {
    title: "About",
    description: `Get to know Giacomo Mariuzza, his background in AI development and his approach to technical consulting.`,
    headline: ["I’ve always been curious about technology.", "Now I build with it."],
    introduction: "I’m Giacomo Mariuzza. I help clients work out where AI can solve a problem, then work with developers to design and build the software.",
    belief: "I enjoy turning a good idea into a tool people can use. The small details often make the biggest difference.",
    now: "Right now",
    work: "Work",
    study: "Study",
    workDetail: site.role.en,
    studyDetail: "Master’s · dual degree with the University of Klagenfurt",
    journey: "Journey",
    journeyTitle: "How I got here",
    journeyIntro: "Apple first got me interested in computing. I liked how much care went into making sophisticated products feel simple to use. That’s something I try to bring to my own work.",
    timelineOrder: "Most recent first",
    method: "Approach",
    methodTitle: "Understand. Build. Improve.",
    methodIntro: "I try ideas early to see where they work, where they break and what would make them more useful.",
    principles: [
      { title: "Clarity", body: "I start by talking to the people who will use the tool. We agree on what it needs to do, what might get in the way and what to try first." },
      { title: "Practicality", body: "I build a demo or prototype early so the team has something concrete to try and improve together." },
      { title: "Curiosity", body: "I keep experimenting with AI, cybersecurity and design to see where ideas from one field can solve a problem in another." }
    ],
    focus: "Interests",
    focusTitle: "What I like to explore",
    interests: [
      { label: "Artificial intelligence", title: "AI that can run on your device", body: "I’m interested in making AI useful for tasks such as analysing documents and images or automating routine work. I’m especially drawn to language models that run on your own device." },
      { label: "Product design", title: "Software that feels natural to use", body: "I like uncluttered interfaces and responsive interactions, especially on iPhone. A well-designed app makes the next step feel obvious." }
    ],
    next: "See what I’ve built",
    nextIntro: "Explore the projects where I’ve put this approach into practice."
  }
};
