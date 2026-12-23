# Ausbildung Application Tracker

A lightweight, client-side web app built to track Internships(Ausbildung) applications

## Live Demo
- **App:** https://unrealvampire.github.io/Applications-Tracker/

## Features
- **Add applications** with company name, city, contact person/link, and initial status
- **Inline status updates** (`Applied`, `Interview`, `Offer`, `Rejected`) right from each row
- **Delete entries** using unique timestamp IDs (`Date.now()`) and `.filter()`
- **Status filtering** to view all applications or focus on a specific stage
- **Live counters** showing total applications and counts per status
- **Persistent storage** using `localStorage` with `JSON.stringify` / `JSON.parse`

## Tech Stack
- HTML5
- CSS3
- Vanilla JavaScript (ES6)

## What I Learned
- DOM manipulation and dynamic element creation (`createElement`, `appendChild`)
- Event listeners (`submit`, `change`, `click`) and `event.preventDefault()`
- Managing state in memory with arrays/objects and `.filter()` / `.forEach()`
- Persisting client-side data with `localStorage` and JSON
- Debugging scope/initialization order
