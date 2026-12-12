---
title:
  en: "Coordinating Distributed Training with Federated Learning"
  it: "Orchestrazione AI distribuita con Federated Learning"
subtitle:
  en: "A prototype for coordinating training across organisations that keep their data in-house."
  it: "Un prototipo per coordinare l’addestramento tra organizzazioni che conservano i propri dati."
summary:
  en: "For a master’s project, I built a three-node prototype that coordinates training rounds and recovers when the node in charge drops out."
  it: "Per un progetto magistrale ho implementato e validato il coordinamento dei cicli di addestramento tra tre nodi simulati."
year: "May 2026"
date: "2026-05"
order: 840
status:
  en: "Completed"
  it: "Completato"
role:
  en: "University project"
  it: "Progetto universitario"
technologies: ["Erlang", "Python", "ErlPort", "BEAM", "Federated Learning", "Bully Algorithm", "Fault tolerance"]
spotlight:
  order: 5
  title:
    it: "Federated Learning"
    en: "Federated Learning"
  caption:
    it: "Coordinamento di sistemi distribuiti"
    en: "Coordinating distributed systems"
  description:
    it: "Ho verificato come tre nodi simulati possano accordarsi su quando avviare e concludere un round e quale nodo debba raccogliere i risultati."
    en: "I tested how three simulated nodes could agree on when to start and finish a round and choose which one would collect the results."
cover: "/assets/projects/distributed-system.png"
sections:
  - title:
      en: "Context"
      it: "Contesto"
    body:
      en: "I used healthcare as the design scenario. Organisations could train a model together while keeping patient records in-house. The design considered 2–100 organisations. The university prototype tested coordination with three simulated nodes and dummy data."
      it: "Il progetto era orientato al Federated Learning cross-silo in ambito sanitario, dove un insieme ridotto di silos affidabili coordina l'addestramento senza spostare dati grezzi dei pazienti. Il perimetro progettuale considerava da 2 a 100 organizzazioni, ma il prototipo universitario implementato si è concentrato sull'orchestrazione, non sull'addestramento di un modello clinico reale."
  - title:
      en: "What I built"
      it: "Cosa ho costruito"
    body:
      en: "I built a fully connected cluster and defined how nodes select an aggregator, share a random seed and wait for participants to finish a round. I connected the cluster to stateless workers and tested the exchange using dummy vectors."
      it: "Ho collegato i tre nodi in modo che potessero comunicare direttamente fra loro, scegliere un aggregatore, condividere il seme casuale e attendere che i partecipanti completassero il round. Ho verificato lo scambio dei risultati con vettori fittizi."
  - title:
      en: "What I validated"
      it: "Perimetro misurabile"
    body:
      en: "The report documents a working three-node proof of concept. Model accuracy, convergence time, throughput and larger-scale runs were outside the scope of the experiment. Training a real model was left for a later phase."
      it: "Il report documenta un prototipo funzionante a tre nodi. I tempi di convergenza, l’accuratezza del modello, la capacità di elaborazione e l’addestramento su dati reali erano fuori dal perimetro del test."
  - title:
      en: "Fault tolerance"
      it: "Fault tolerance"
    body:
      en: "If the aggregator crashes or the network splits during aggregation, the recovery policy calls for discarding partial updates, choosing a new aggregator and starting a fresh round with a new seed. The design considers thresholds such as requiring 80% of nodes to be active. The report leaves fault tolerance at scale unmeasured."
      it: "Se l’aggregatore si arresta o perde la connessione durante la raccolta dei risultati, la procedura prevede di scartare gli aggiornamenti parziali, eleggere un nuovo aggregatore e ripartire con un nuovo seme. Il progetto considera anche soglie di disponibilità, ad esempio l’80% di nodi attivi. Il report non misura il numero di guasti tollerati dal prototipo."
  - title:
      en: "What I learned"
      it: "Apprendimento"
    body:
      en: "Even with dummy data, the coordination questions were real. The nodes had to agree on who was in charge, start from the same state and decide what to do when a participant was late or unavailable."
      it: "L'apprendimento principale è stato che il Federated Learning non è solo un problema di addestramento del modello. In scenari cross-silo, la parte difficile diventa il coordinamento distribuito: elezione del leader, avvio deterministico dei round, partecipanti lenti o guasti, isolamento dei crash nel bridge e scelta di quando abortire un round sia più sicuro che recuperare stato parziale."
---
