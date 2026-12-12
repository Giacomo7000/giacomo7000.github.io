---
title:
  en: "silvIA"
  it: "silvIA"
subtitle:
  en: "Transcribe meetings on your Mac and keep the recordings local."
  it: "Un'app macOS per trascrivere audio in locale, pensata per mantenere il controllo sulle registrazioni delle riunioni."
summary:
  en: "A Mac app that turns recordings into transcripts, separates speakers and shows how much memory the job is using."
  it: "Un'app macOS personale che unisce trascrizione locale, separazione degli interlocutori e monitoraggio di RAM e temperatura, senza inviare le registrazioni a servizi cloud."
year: "October 2026"
date: "2026-10"
order: 890
status:
  en: "Completed"
  it: "Completato"
role:
  en: "Personal project"
  it: "Progetto personale"
technologies: ["SwiftUI", "macOS", "Python", "MLX", "Whisper", "Parakeet", "pyannote.audio", "SQLite"]
spotlight:
  order: 1
  caption:
    it: "Trascrizione privata delle riunioni"
    en: "Private meeting transcription"
  description:
    it: "Ho sviluppato un’app Mac che trascrive le registrazioni e distingue gli interlocutori. L’audio delle riunioni viene elaborato sul dispositivo, anche quando contiene informazioni riservate."
    en: "I built a Mac app that transcribes meetings and labels who spoke when. The audio stays on the device, which makes the app useful for confidential conversations."
cover: "/assets/projects/silvia.webp"
coverFit: "logo"
sections:
  - title:
      en: "Context"
      it: "Contesto"
    body:
      en: "I often want a transcript of a meeting without handing the recording to a cloud service. I built silvIA for that use case. Once it’s set up, the Mac handles the audio locally and I can keep using the app without a subscription."
      it: |-
        Ho sviluppato silvIA per trascrivere registrazioni senza dipendere da servizi online a pagamento e senza inviare l'audio a server esterni. L'idea nasce soprattutto pensando alle riunioni aziendali: conversazioni che possono contenere informazioni da mantenere all'interno dell'azienda, pur beneficiando degli strumenti AI.

        La privacy è una motivazione, l'indipendenza è l'altra. Volevo uno strumento da poter continuare a usare senza dipendere da un abbonamento, dalla disponibilità di un servizio o dalle scelte di un fornitore. Una volta installati modelli e dipendenze, l'elaborazione dell'audio avviene in locale sul Mac.
  - title:
      en: "How it works"
      it: "Come funziona"
    body:
      en: |-
        I import a recording, choose a transcription model and start processing. The app shows the transcript and keeps the original audio, generated text and speaker labels separately in the local meeting library.

        I can stop the processing engine when I’m done to free the memory used by the models.
      it: |-
        Importo la registrazione, scelgo il modello di trascrizione e avvio l’elaborazione. L’app mostra il testo e conserva separatamente l’audio originale, la trascrizione e le etichette degli interlocutori nell’archivio locale.

        Quando ho finito posso arrestare l’elaborazione per liberare la memoria occupata dai modelli.
  - title:
      en: "Separating and recognising speakers"
      it: "Distinguere e riconoscere gli interlocutori"
    body:
      en: |-
        I tested two transcription models and kept both available so I could compare them in the same workflow. The app detects when the speaker changes and labels each turn in the transcript.

        Voice recognition is optional and off by default. It checks against profiles the user has saved on the Mac. When a match is uncertain, the transcript keeps the anonymous label.
      it: |-
        Ho provato due modelli di trascrizione e li ho mantenuti entrambi disponibili per poterli confrontare nello stesso flusso. L’app rileva quando cambia l’interlocutore e lo indica nel testo.

        Il riconoscimento vocale è facoltativo e disattivato per impostazione predefinita. Il confronto avviene con i profili salvati sul Mac. Se l’associazione è incerta, il nome rimane anonimo.
  - title:
      en: "Monitoring the Mac during transcription"
      it: "Rendere visibile l'elaborazione locale"
    body:
      en: "The app shows processing progress, memory usage and chip temperature when a sensor reading is available. I use those live readings to keep an eye on the Mac during long recordings."
      it: "Eseguire l'AI sul proprio computer significa anche capire quali risorse sta utilizzando. L'interfaccia mostra l'utilizzo della RAM di sistema e la temperatura del chip, quando la lettura del sensore è disponibile, insieme allo stato del motore e all'avanzamento dell'elaborazione. Queste informazioni mi permettono di tenere sotto controllo il Mac durante le registrazioni più lunghe; vengono usate in tempo reale nell'interfaccia, senza essere raccolte come metriche di ricerca."
  - title:
      en: "Result"
      it: "Risultato"
    body:
      en: "I finished silvIA in October 2026 and use it to transcribe recordings on my Mac. Import, transcription and speaker labelling happen in one workflow, with the original audio and the output stored locally."
      it: "Completata a ottobre 2026, silvIA è un'applicazione personale che utilizzo per la trascrizione locale. Il risultato è un unico flusso che riunisce importazione dell'audio, trascrizione, separazione degli interlocutori e monitoraggio delle risorse. L'idea iniziale è diventata uno strumento funzionante: mantenere il controllo sulle registrazioni e sulla loro elaborazione, con le riunioni aziendali come principale scenario che ha ispirato il progetto."
---
