---
title:
  en: "NBA Forecasting"
  it: "NBA Forecasting"
subtitle:
  en: "A Mac app that estimates NBA win probabilities and tracks how the predictions hold up."
  it: "Dalle statistiche del basket alle probabilità di vittoria, con un'app Mac per confrontare le previsioni."
summary:
  en: "I built a game archive, compared forecasting models and turned the results into a Mac app I use to follow the NBA."
  it: "Un progetto personale di machine learning che unisce preparazione dei dati NBA, sperimentazione con reti neurali e un'app Mac per prevedere i vincitori e seguire i risultati."
year: "November 2026"
date: "2026-11"
order: 895
status:
  en: "Completed"
  it: "Completato"
role:
  en: "Personal project · data, modelling and app development"
  it: "Progetto personale: pipeline dati, sperimentazione dei modelli e sviluppo dell'applicazione"
technologies: ["Python", "PyTorch", "scikit-learn", "CatBoost", "SQLite", "Parquet", "DuckDB", "SwiftUI", "AppKit"]
spotlight:
  order: 3
  caption:
    it: "Modelli predittivi per il basket"
    en: "NBA win probabilities"
  description:
    it: "Ho raccolto i dati di oltre 14.000 partite NBA e costruito un’app Mac per confrontare le probabilità di vittoria stimate da più modelli. Per ogni partita uso solo le informazioni disponibili prima della previsione."
    en: "I collected data from more than 14,000 NBA games and built a Mac app to compare models. Each forecast uses information that was available at the time it was made."
cover: "/assets/projects/nba-forecasting-logo.webp"
coverFit: "logo"
detailCover: "/assets/projects/nba-forecasting-match-preview.webp"
detailCoverAlt:
  en: "NBA Forecast on Mac comparing win probabilities for the Milwaukee Bucks and Memphis Grizzlies, with a separate experimental estimate."
  it: "NBA Forecast su Mac confronta le probabilità di vittoria di Milwaukee Bucks e Memphis Grizzlies, con una stima sperimentale separata."
sections:
  - title:
      en: "Context"
      it: "Contesto"
    body:
      en: |-
        Which stats available before tip-off actually help predict who will win? From July to November 2026, I built an archive of NBA games, tested models and put the results into an app I now use to follow new games.

        The models estimate each team’s chance of winning. I used AI tools to help write, analyse and review the code. The forecasts come from models trained on basketball statistics. Training and predictions run on my Mac, with schedules, stats and player availability fetched online.
      it: |-
        La passione per il basket mi ha portato a una domanda concreta: quali informazioni disponibili prima di una partita NBA aiutano a prevederne il vincitore? Tra luglio e novembre 2026 ho sviluppato NBA Forecasting per esplorare questa domanda, dalla raccolta dei dati storici all'addestramento dei modelli, fino a un'applicazione che ora utilizzo per seguire le nuove partite.

        I modelli stimano la probabilità di vittoria delle due squadre, senza prevedere il punteggio finale. Ho sviluppato il progetto con strumenti AI di supporto alla programmazione, all'analisi e alla revisione; le previsioni provengono invece da modelli numerici addestrati sui dati del basket. Training e inferenza avvengono in locale, mentre Internet serve per acquisire calendario, statistiche e disponibilità dei giocatori.
  - title:
      en: "Building a reliable data pipeline"
      it: "Costruire una pipeline dati affidabile"
    body:
      en: |-
        The archive covers more than 14,000 completed games from the 2015–16 season onward. It includes team and player stats, play-by-play records and shot data. I reconciled team and player IDs across sources and checked scores, minutes, missing values and where the data came from.

        To prevent data leakage, I set a cutoff for each prediction and built its inputs from games completed before that point. I fitted preprocessing on training data and evaluated the models in chronological order, training on earlier games and predicting later ones.
      it: |-
        Ho costruito un archivio dalle stagioni 2015–16 in poi, con oltre 14.000 partite concluse, statistiche di squadra e giocatore, azioni di gioco e dati sui tiri. Ho uniformato le fonti, abbinato squadre e giocatori e verificato punteggi, minuti, valori mancanti e provenienza dei dati.

        Per impedire che informazioni future entrassero in una previsione, ho usato soltanto partite concluse prima dell’orario di riferimento. Ho preparato i dati usando solo il campione di addestramento e valutato i modelli in ordine cronologico, addestrandoli sulle gare precedenti e verificandoli su quelle successive.
  - title:
      en: "Testing what helps the prediction"
      it: "Capire cosa aiuta la previsione"
    body:
      en: |-
        I compared baseline models, then ran hundreds of neural network configurations. I varied architecture, regularisation, training time, the amount of history and how heavily to weight the current season. I repeated runs with different random seeds to check how stable the results were.

        I compared sets of 444, 264 and 88 inputs covering team strength, recent form, shooting, turnovers, home advantage, rest and previous matchups. Some versions also included player form and bench performance. The app shows the four configurations from this study side by side. Two use team and game context, and two also use player data. The screenshot includes a separate row labelled “Sperimentale”.
      it: |-
        Sono partito dai modelli di riferimento, poi ho confrontato centinaia di configurazioni di reti neurali. Ho variato architettura, regolarizzazione, durata del training, finestre storiche e peso della stagione corrente, verificando anche la stabilità con diversi semi casuali.

        Gli input descrivono forza e forma recente delle squadre, tiro, palle perse, vantaggio casalingo, riposo, densità del calendario e scontri diretti. Le versioni più ampie aggiungono forma dei giocatori e contributo della panchina. Ho confrontato schemi a 444, 264 e 88 ingressi, comprese maschere che indicano quali valori mancano: più input non significano necessariamente previsioni migliori. L’app mostra separatamente le probabilità delle quattro reti confrontate nello studio. Due usano dati di squadra e contesto, due includono anche informazioni sui giocatori. Nella schermata compare una riga separata, «Sperimentale».
  - title:
      en: "Results and what they mean"
      it: "Risultati e loro significato"
    body:
      en: |-
        On a development set of 237 games played across 30 dates in the 2025–26 season, the four models picked the winner 68.35%, 73.00%, 70.04% and 70.89% of the time. The most accurate model picked 173 winners. I also used Brier score and log loss to judge the probabilities themselves. The model with the most correct picks did not lead on every metric.

        I had already used this dataset during model selection, so these figures describe the development experiments. I now record fresh predictions before games and compare them with actual results to see how the models hold up.
      it: |-
        Su un campione storico di sviluppo di 237 partite distribuite su 30 giornate NBA della stagione 2025–26, le quattro configurazioni selezionate hanno raggiunto accuratezze del 68,35%, 73,00%, 70,04% e 70,89%. La migliore per accuratezza ha individuato 173 vincitori su 237. Ho valutato anche Brier score e log loss, che misurano la qualità delle probabilità e non soltanto il vincitore scelto: il modello con più pronostici corretti non era il migliore in tutte le metriche.

        Sono risultati retrospettivi di sviluppo su dati già esaminati nella selezione dei modelli, non un test futuro indipendente né le prestazioni live attuali dell'app. Ora utilizzo l'applicazione per raccogliere nuove previsioni e confrontarle con gli esiti reali, mantenendo distinti gli esperimenti storici dalla valutazione pratica in corso.
  - title:
      en: "From experiments to a working Mac app"
      it: "Dagli esperimenti a un'app Mac utilizzabile"
    body:
      en: |-
        The native Mac app fetches upcoming games, filters them by competition, runs the four models and saves each prediction with a timestamp and model version. Once games finish, it pulls in the scores and updates the history and performance summaries.

        The app also shows player absences. Its player-aware models use confirmed absences to adjust their inputs. I haven’t backtested that feature separately. The app brings the data, model comparisons and ongoing evaluation into a tool I use daily. This is an independent project. NBA names and logos belong to their respective owners.
      it: |-
        Ho raccolto la ricerca in un’app nativa per Mac. L’app aggiorna il calendario, filtra le prossime partite per competizione, esegue i quattro modelli e salva le previsioni con orario e versione. A partita conclusa recupera l’esito e aggiorna lo storico e i riepiloghi.

        L’interfaccia mostra le assenze. I modelli che usano dati sui giocatori tengono conto delle assenze confermate. Questa funzione non ha ancora un test retrospettivo dedicato. Il risultato è uno strumento che uso quotidianamente per collegare raccolta dati, confronto tra modelli e verifica delle previsioni. Il progetto è indipendente. Nomi e loghi NBA appartengono ai rispettivi titolari.
---
