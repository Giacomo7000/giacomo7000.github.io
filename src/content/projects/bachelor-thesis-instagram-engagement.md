---
title:
  en: "From Post to Like: Predicting Instagram Engagement"
  it: "Dal Post al Like: Modelli di Machine Learning per la previsione di engagement su Instagram"
subtitle:
  en: "My bachelor’s thesis on predicting how many likes an Instagram post will get."
  it: "Tesi triennale sulla previsione dell'engagement dei post Instagram con modelli di regressione e reti neurali."
summary:
  en: "I tested how well three models could predict a post’s three-day like count using information available after day one."
  it: "Un progetto di tesi triennale sulla previsione dei like Instagram dopo tre giorni, usando metadati del post, segnali iniziali di engagement e caratteristiche dell'influencer."
year: "2023-2024"
order: 660
status:
  en: "Completed"
  it: "Completato"
role:
  en: "Bachelor’s thesis"
  it: "Progetto di tesi triennale"
technologies: ["Python", "Pandas", "NumPy", "scikit-learn", "Keras", "TensorFlow", "Machine Learning"]
spotlight:
  order: 4
  title:
    it: "Dal Post al Like"
    en: "From Post to Like"
  caption:
    it: "Tesi sul machine learning"
    en: "Machine learning thesis"
  description:
    it: "Per la tesi triennale ho confrontato tre modelli per prevedere i like di un post Instagram. Ho separato gli autori nei dati di addestramento e di test per verificare come si comportassero i modelli su profili nuovi."
    en: "For my bachelor’s thesis, I compared three models for predicting Instagram likes. I held out entire accounts for testing to see how the models handled creators they’d never seen."
cover: "/assets/projects/copertina-tesi.png"
sections:
  - title:
      en: "Context"
      it: "Contesto"
    body:
      en: "Could I predict a fashion influencer’s three-day like count using the first day of engagement? I started with 1,602 records and 22 fields from 39 influencers. After filtering, 592 records and 18 fields were suitable for prediction."
      it: "La tesi ha esplorato se il machine learning potesse stimare l'engagement dei post Instagram, concentrandosi sulla previsione dei like dopo tre giorni. Il lavoro ha usato un dataset di post di fashion influencer: il CSV iniziale conteneva 1.602 righe e 22 colonne su 39 influencer, mentre il dataset finale valido per la previsione conteneva 592 righe e 18 colonne."
  - title:
      en: "What I built"
      it: "Cosa ho fatto"
    body:
      en: |-
        I compared linear regression, random forest regression and a neural network. Inputs included follower count, hashtags, mentions, day of the week and likes after one day. I split the data by influencer so every test prediction was for a new account. I also built a small interface to enter a post’s details and get a prediction on the spot.

        Adding an influencer’s posting history barely changed the neural network’s score (R² of 0.930 versus 0.946) and hurt the simpler models. Data augmentation also made predictions worse. The values I used to simulate missing data were too far from what the model would encounter in practice.
      it: |-
        Ho preparato il dataset, selezionato le feature predittive (numero di follower, hashtag, mention, giorno della settimana, like dopo un giorno) e confrontato Linear Regression, Random Forest Regression e una rete neurale (due layer nascosti da 1024 e 512 nodi, dropout 0.2, ottimizzatore Adam). Una scelta metodologica chiave è stata dividere train e test set per influencer e non per singolo post: una divisione casuale avrebbe fatto sì che il modello "conoscesse" già lo stile di alcuni influencer presenti sia in training che in test. Dividendo per influencer, invece, ogni previsione nel test set riguarda un autore mai visto, una simulazione più realistica dell'uso reale dello strumento. Ho infine costruito una piccola interfaccia grafica che permette di inserire i dati di un post (follower, hashtag, giorno, like dopo un giorno) e ottenere subito la previsione del modello.

        Ho anche testato un'ipotesi che si è rivelata più sottile del previsto: integrare il "contesto storico" dei post precedenti dello stesso influencer come feature aggiuntive. Il risultato è stato controintuitivo, con la rete neurale le performance sono rimaste quasi invariate (R² 0.93 contro 0.946), mentre sui modelli più semplici sono peggiorate sensibilmente. Un secondo esperimento, con data augmentation, ha invece danneggiato chiaramente le performance: ho documentato il perché, introdurre valori segnaposto non realistici per simulare dati mancanti confondeva il modello più di quanto lo aiutasse.
  - title:
      en: "Results"
      it: "Risultati"
    body:
      en: "The best model explained about 95% of the variance in three-day like counts. It had an R² of 0.946, an MAE of 197.25 likes, an RMSE of 366.07 and an MSE of 134,005.57."
      it: "Nel miglior esperimento, senza dati di contesto aggiuntivi, la rete neurale ha ottenuto MSE 134005.57, RMSE 366.07, MAE 197.25 e R² 0.946, il modello spiega circa il 95% della varianza nei like ricevuti dopo tre giorni, con un errore medio di circa 197 like."
  - title:
      en: "What I learned"
      it: "Apprendimento"
    body:
      en: "The experiments showed me how much feature design and the choice of test set can affect a result. They also made me think about the trade-off for creators. A useful prediction can guide a decision, but chasing engagement can come at the expense of spontaneity and an individual voice."
      it: "Il progetto ha collegato ragionamento statistico, feature engineering, metriche di regressione e sperimentazione con reti neurali. Mi ha anche mostrato che un risultato negativo è comunque un risultato: capire perché un'idea non funziona, il contesto storico, la data augmentation, è parte del lavoro tanto quanto trovare quella che funziona. Lavorare su dati reali di engagement mi ha anche fatto riflettere su un lato meno tecnico del problema: uno strumento predittivo come questo può aiutare un creator a migliorare i propri contenuti, ma può anche spingere verso un'ottimizzazione che sacrifica autenticità e spontaneità a favore della performance, un trade-off che ho cercato di tenere presente nell'inquadrare obiettivi e limiti del progetto."
---
