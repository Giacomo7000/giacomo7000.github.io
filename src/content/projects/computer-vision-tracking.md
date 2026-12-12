---
title:
  en: "Computer Vision Tracking"
  it: "Tracking in Computer Vision"
subtitle:
  en: "Keeping a face in frame with digital zoom and a moving camera."
  it: "Rilevamento volti con zoom digitale e tracking di persone con telecamera mobile."
summary:
  en: "I prototyped two ways to keep people in frame in real time, then fixed a bottleneck that stalled the moving-camera demo."
  it: "Un progetto universitario di computer vision su rilevamento in tempo reale, zoom digitale dinamico, smoothing e tracking con camera mobile."
year: "December 2025"
date: "2025-12"
order: 720
status:
  en: "Completed"
  it: "Completato"
role:
  en: "University project"
  it: "Progetto universitario"
technologies: ["Python", "OpenCV", "Haar Cascade", "YOLOv8", "EMA Smoothing", "Multiprocessing", "RTSP", "Hardware control (SIYI SDK)"]
featured: false
cover: "/assets/projects/computer-vision.png"
sections:
  - title:
      en: "The two challenges"
      it: "Problema"
    body:
      en: "First, I wanted the image to keep a face the same size as the person moved closer or farther away. The second prototype used a motorised camera that turned to follow the person and keep them centred."
      it: "Due problemi distinti legati al tracking visivo in tempo reale. Il primo: mantenere una dimensione costante del volto nel frame quando la persona si avvicina o si allontana, senza controllo manuale dello zoom. Il secondo, più complesso: far inseguire automaticamente una persona a una telecamera gimbal mobile, mantenendola centrata senza che il sistema si blocchi sotto il carico dell'inferenza."
  - title:
      en: "Making tracking work in real time"
      it: "Approccio tecnico"
    body:
      en: "For fixed framing, I limited digital zoom to 0.5×–4× and smoothed changes to avoid jumps. The moving-camera prototype initially froze for 5–10 seconds at a time and dropped from 25 to 2–3 frames per second. I traced the slowdown to image capture waiting on detection. Separating capture, detection and camera control restored the frame rate to more than 25 FPS. I capped control updates at 15 Hz and added a 90-pixel dead zone to avoid unnecessary movement."
      it: "Per mantenere il volto della stessa dimensione ho limitato lo zoom digitale tra 0,5× e 4× e smussato le variazioni. Il primo prototipo con camera mobile si bloccava per 5–10 secondi e scendeva da 25 a 2–3 fotogrammi al secondo. Ho separato acquisizione, riconoscimento e controllo della camera, portando il sistema a oltre 25 fotogrammi al secondo. Ho limitato i comandi a 15 Hz e introdotto una zona di 90 pixel in cui la camera non si muove."
  - title:
      en: "What I learned"
      it: "Apprendimento"
    body:
      en: "The fixed-camera demo called for a lightweight approach that could work on devices with limited power. The moving-camera demo needed more accurate detection and a design that could keep up with live video. Moving the work into separate processes made the biggest difference."
      it: "Il progetto mi ha fatto affrontare lo stesso tema, tracking visivo in tempo reale, da due angolazioni opposte. Nel primo caso ho scelto consapevolmente un metodo classico per l'efficienza energetica, pensando a vincoli simili a IoT o drone. Nel secondo, dove contava più l'accuratezza, ho dovuto risolvere i problemi tipici di un sistema deep learning in produzione: il salto da 2-3 a 25+ FPS non è arrivato ottimizzando il codice, ma ripensando l'architettura. È stata la dimostrazione pratica che, nei sistemi real-time, l'architettura conta più dell'ottimizzazione locale."
---
