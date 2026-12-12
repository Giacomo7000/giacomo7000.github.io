---
title:
  en: "Tempo d'Europa 2025"
  it: "Tempo d'Europa 2025"
summary:
  en: "A talk in Venice on how reinforcement learning might help reduce leaks in water networks."
  it: "Una breve conferenza su reinforcement learning, Q-Learning e AI applicata alla gestione sostenibile della pressione nelle reti idriche."
date: "2025-05-22"
location: "Friuli Venezia Giulia, Italy"
order: 600
cover: "/assets/archive/tempo-europa-1.webp"
contribution:
  order: 3
  title:
    it: "Tempo d’Europa"
    en: "Tempo d’Europa"
  context:
    it: "Relatore · Venezia"
    en: "Speaker · Venice"
  description:
    it: "Ho spiegato il Q-learning usando le valvole di una rete idrica per mostrare come si può ridurre la dispersione d’acqua. All’incontro hanno partecipato circa 200 studenti del Triveneto."
    en: "I used a water valve to explain Q-learning at an event attended by around 200 students from north-eastern Italy."
gallery: ["/assets/archive/tempo-europa-1.webp", "/assets/archive/tempo-europa-2.webp"]
tags: ["AI", "Reinforcement learning", "Speaking"]
sections:
  - title:
      en: "Explaining Q-learning with a valve"
      it: "Talk"
    body:
      en: "I wanted the audience to see what trial and error means for an AI agent. I used an example from a water network. The agent observes the pressure, decides whether to open or close a valve, then receives feedback based on the effect. Over time, the table it builds helps it choose an action for each pressure level."
      it: "Ho parlato di reinforcement learning, concentrandomi sul Q-Learning: come un agente impari per tentativi ed errori, senza istruzioni esplicite, costruendo una Q-table che associa a ogni stato l'azione più conveniente. Per rendere il concetto concreto ho usato l'esempio della rete idrica: lo stato è il livello di pressione in una zona, l'azione è apri o chiudi una valvola, e il reward è positivo se l'azione riduce le perdite, negativo se causa sovrappressione. Con l'esperienza, la Q-table diventa una vera mappa delle decisioni. Ho cercato di rendere il tema visivo e accessibile senza togliere la parte tecnica."
  - title:
      en: "Project context"
      it: "Contesto del progetto"
    body:
      en: "The talk grew out of an extracurricular project with students and researchers. We looked at whether adjusting valve pressure automatically could reduce water loss in a network."
      it: "Il talk faceva parte di un progetto extra-curriculare con studenti e ricercatori, orientato a ridurre la perdita d'acqua nelle reti idrauliche regolando automaticamente la pressione delle valvole. È stato un buon promemoria: l'AI diventa più interessante quando è collegata a un problema reale di infrastruttura."
  - title:
      en: "The event and the example"
      it: "Note tecniche"
    body:
      en: "Our University of Udine group presented the Europe and AI session in Venice to around 200 students. I showed a Q-table with pressure states down the side and possible valve actions across the top. Each cell captures what the agent has learned about the value of taking that action in that state."
      it: "Il nucleo tecnico era il Q-Learning applicato alla gestione della pressione nelle reti idriche: una Q-table con uno stato per riga (es. livello di pressione in una zona) e un'azione per colonna (es. apertura/chiusura di una valvola), dove ogni cella stima quanto convenga quell'azione in quello stato, valore aggiornato nel tempo tramite il segnale di reward, fino a ridurre le perdite di rete. L'evento si è svolto a Venezia con circa 200 studenti del Triveneto, e il nostro gruppo dell'Università di Udine ha presentato la sezione su Europa e AI."
---
