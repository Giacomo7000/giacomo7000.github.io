---
title:
  en: "A Closer Look at Zero-Shot Forecasting"
  it: "Approfondimento forecasting"
summary:
  en: "How Chronos-2 forecasts time series it hasn’t been trained on individually."
  it: "Una nota tecnica su zero-shot forecasting e Chronos-2, concentrata su come un modello universale possa prevedere serie temporali senza training specifico per ogni task."
date: "2025-12-29"
dateLabel:
  en: "23 October–29 December"
  it: "23 Ottobre - 29 Dicembre"
location: "Research note"
order: 690
contribution:
  order: 4
  title:
    en: "A Closer Look at Zero-Shot Forecasting"
    it: "Approfondimento forecasting"
  context:
    en: "Technical note · Chronos-2"
    it: "Nota tecnica · Chronos-2"
  description:
    en: "I looked at how Chronos-2 makes forecasts without retraining for each task, and how the authors tested its performance."
    it: "Ho approfondito come Chronos-2 prevede serie temporali senza addestramento sul singolo caso. Nella nota riassumo l’architettura, i benchmark e le metriche usate per valutare il modello."
tags: ["Forecasting", "Time series", "Machine learning"]
links:
  - label:
      en: "Read the paper"
      it: "Leggi il paper"
    url: "https://arxiv.org/pdf/2510.15821"
sections:
  - title:
      en: "The question"
      it: "Focus"
    body:
      en: "Can one model forecast an unfamiliar time series without retraining? I looked at how Chronos-2 uses in-context learning and synthetic training data to handle single and multiple series, with or without related variables."
      it: "Ho approfondito il forecasting moderno attraverso l'idea di un modello universale zero-shot: invece di addestrare un modello diverso per ogni dataset, Chronos-2 usa in-context learning e dati sintetici per gestire task univariati, multivariati e con covariate."
  - title:
      en: "Inside the model"
      it: "Note tecniche"
    body:
      en: "I traced how the model represents past values, future variables that are already known and gaps in the data. Its attention layers look for patterns over time and across related series. The output estimates 21 quantiles, giving a range of possible outcomes."
      it: "La pipeline copriva tokenizzazione dei valori passati e delle covariate future note, maschere per dati mancanti, scaling robusto con standardizzazione e arcoseno iperbolico, feature temporali, patch embedding, self-attention, Time Attention con RoPE, Group Attention con ICL e una Quantile Head addestrata con Quantile Loss su 21 quantili."
  - title:
      en: "How the authors tested it"
      it: "Valutazione"
    body:
      en: "The study reports results from 100 tasks on Fev-Bench, 97 long-horizon tasks on Gift-Eval and 27 short-history tasks on the Chronos Benchmark. I looked at forecast errors, the quality of the prediction ranges, speed and checks for data leakage. The reported gains were strongest on single-series tasks and tasks with related variables."
      it: "La valutazione citava Fev-Bench con 100 task, Gift-Eval con 97 task long-term e il Chronos Benchmark con 27 task a storico breve. Le metriche includevano Average Win Rate, Skill Score, Median Runtime, controlli su leakage e failure, WQL e MASE, con i miglioramenti più forti sui task univariati e con covariate."
---
