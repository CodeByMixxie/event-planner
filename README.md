# Soirée Studio ✦

An AI-powered event planner: describe your event, get a plan that fits your budget, then pick a planning package.

**Live demo:** https://event-planner-orcin-six.vercel.app

## Features

- **AI planner chat:** takes event type, date, city, guests and budget, then suggests a venue, banquet menu, run of show, performers and a cost breakdown
- **Grounded suggestions:** the AI is instructed to use only the venues and performers in the project's catalog
- **Packages page:** Silver, Gold and Royal plans with Razorpay checkout in test mode
- **Server-side checks:** API keys stay on the server, package prices are set there, and payment signatures are verified

## Tech stack

React, Vite, Tailwind CSS, React Router, Vercel serverless functions, Gemini API, Razorpay

## Run locally

```bash
git clone https://github.com/CodeByMixxie/event-planner.git
cd event-planner
npm install
```

Create `.env.local` in the project root:

```
GEMINI_API_KEY=your_key
RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
```

Then start the app:

```bash
npm run dev
```

## Project structure

```
api/       Vercel serverless functions
server/    Planner and payment logic
src/data/  Venue, performer and package data
src/pages/ Planner and Packages pages
```

## Good to know

- All venues, performers and prices are **made-up sample data**
- Payments run in **test mode**, so no real money moves
- Date availability is not checked, and AI-generated totals should be double-checked