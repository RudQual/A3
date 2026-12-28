# EcoFuture

A demo website for a fictional environmental charity, built with React and Vite.

**[Open the site](https://rudqual.github.io/A3/)**

## Features

- Four pages with client-side routing: home, about, services and contact
- A contact form that checks its fields, shows errors next to them and reports whether the message was really sent
- Works with a keyboard and a screen reader, on phones, and with reduced motion
- A shared colour and spacing system in CSS variables

The charity, its figures and its contact details are made up.

## Run it

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm test` | Tests the form checks and sending |
| `npm run lint` | Checks the code style |
| `npm run build` | Makes the production build |
| `npm run deploy` | Publishes the build to GitHub Pages |

## Receiving messages

GitHub Pages can't receive form data, so the form needs a service that accepts JSON, such as Formspree.
Copy `.env.example` to `.env`, set `VITE_CONTACT_ENDPOINT`, then build and deploy.
Without it, the form tells visitors that this is a demo and nothing was sent.

## Built with

React 19 · React Router · Vite · Lucide icons · plain CSS

[steps/STEPS.md](steps/STEPS.md) describes how the site was built, step by step.
