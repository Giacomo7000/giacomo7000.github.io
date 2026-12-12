---
title:
  en: "IoT Face Recognition System"
  it: "Sistema IoT di riconoscimento facciale"
subtitle:
  en: "On-device face recognition with a separate access log."
  it: "Riconoscimento dei volti sul dispositivo e registro degli accessi su un computer separato."
summary:
  en: "My team built a small prototype that recognised faces locally and logged confirmed visits on a separate computer."
  it: "In un progetto di gruppo della triennale ho contribuito a sviluppare un prototipo che riconosce le persone in locale e registra gli accessi confermati."
year: "July 2024"
date: "2024-07"
order: 600
status:
  en: "Completed"
  it: "Completato"
role:
  en: "University group project"
  it: "Progetto universitario di gruppo"
technologies: ["Raspberry Pi", "Python", "PiCamera", "MySQL", "Sockets (TCP)", "RSA Encryption", "Computer Vision"]
featured: false
cover: "/assets/projects/iot.png"
sections:
  - title:
      en: "Context"
      it: "Contesto"
    body:
      en: "We split the system into two parts. A small device beside the camera captured images and recognised faces. A separate computer recorded and displayed visits."
      it: "Abbiamo diviso il sistema in due parti. Il dispositivo accanto alla videocamera acquisiva le immagini e riconosceva i volti. Un computer separato conservava e mostrava il registro degli accessi."
  - title:
      en: "Recognition and logging"
      it: "Approccio tecnico"
    body:
      en: |-
        The camera-side device processed images locally and sent only confirmed names to the server. It compared each face with a set of known faces and required a stable match before it logged a visit. It ignored frames with several faces and used a cooldown to avoid duplicates.

        We encrypted the messages in transit. Each log entry used the name and timestamp together as its unique identifier.
      it: |-
        Le immagini venivano elaborate sul dispositivo, che trasmetteva soltanto i nomi confermati. Il sistema confrontava ogni volto con quelli conosciuti, richiedeva un riscontro stabile nel tempo, ignorava le inquadrature con più persone e attendeva prima di registrare di nuovo la stessa persona.

        I messaggi viaggiavano cifrati. Il nome e l’ora, insieme, identificavano ogni voce del registro.
  - title:
      en: "What we learned"
      it: "Apprendimento"
    body:
      en: "We planned a live dashboard but ran into database integration problems, so we switched to offline charts. The project also exposed the limits of relying on flat images to confirm identity. A real access-control system would need a way to verify that a person is physically present."
      it: "Avevamo previsto un pannello in tempo reale, ma le difficoltà di integrazione ci hanno portato a preparare grafici da consultare a posteriori. Il progetto ha anche mostrato il limite di usare immagini bidimensionali per confermare un’identità. Un sistema di controllo accessi reale dovrebbe verificare la presenza fisica della persona."
---
