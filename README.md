# 🔥 CrisisLens

**CrisisLens** is a real-time crisis response simulation platform that visualizes how different decision-making strategies perform during emergencies when resources are limited.

It helps users **understand not just the outcome, but the reasoning behind decisions**, making algorithmic trade-offs intuitive and explainable.

🌐 **Live Demo:**
👉 [https://crisislens.netlify.app/](https://crisislens.netlify.app/)

---

## 🧭 Problem It Solves

During real-world crises such as natural disasters or healthcare overloads, decisions must be made quickly and often without understanding their long-term impact.

Different response strategies may appear effective initially but can lead to drastically different outcomes over time.
CrisisLens bridges this gap by **simulating and comparing decision strategies side-by-side in real time**, making the consequences of each approach clearly visible.

---

## ✨ Key Features

* 🌍 **Multiple Crisis Scenarios**

  * Earthquake
  * Flood
  * Urban Fire
  * Hospital Overload
  * Civil Unrest

* 🧠 **Live Algorithm Race**

  * Watch multiple strategies run in parallel on the same crisis scenario

* 📊 **Explainable Decision Logic**

  * See which zones each strategy prioritizes and why

* 🚨 **Realistic Casualty Modeling**

  * Casualties evolve over time based on severity, neglect, and resource allocation

* 🎥 **Cinematic Background Visuals**

  * Scenario-specific background videos for immersive understanding

* ⚙️ **Fully Self-Contained**

  * No external data sources or hardware dependencies

---

## 🧠 Strategies Simulated

* **Greedy Severity First**
  Prioritizes the most critical zones immediately.

* **Fastest Resolution**
  Focuses on zones that can be stabilized quickly.

* **Risk-Weighted Optimization**
  Balances severity, population, and neglect over time to minimize long-term impact.

* **Random Baseline**
  Acts as a comparison benchmark to highlight inefficiencies.

---

## 🛠 Tech Stack

* **Frontend:** React + Vite
* **Styling:** Tailwind CSS
* **Simulation Engine:** Custom JavaScript logic
* **Deployment:** Netlify

---

## 🚀 Live Deployment

The application is deployed and publicly accessible at:
👉 **[https://crisislens.netlify.app/](https://crisislens.netlify.app/)**

---

## 🖥 How to Run Locally

```bash
npm install
npm run dev
```

Then open:

```
http://localhost:5173
```

---

## 🏁 Hackathon Context

CrisisLens was built as part of the **Sprintfour Hackathon** under strict time constraints, focusing on:

* clarity over complexity
* explainability over black-box results
* practical usefulness over theoretical depth

---

## 📌 Note

This project is intended as a **simulation and learning tool**, not a real emergency response system.

---
