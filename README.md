# Smile Arc Dental Clinic — Website

A premium, responsive marketing website for Smile Arc Dental Clinic, built with React,
TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/   Individual page sections (Hero, About, Services, ...)
  data/         Content: services, dentists, testimonials, gallery, FAQs
  App.tsx       Assembles the full page
  index.css     Design tokens, base styles, custom utilities
tailwind.config.js  Colour palette, fonts, and custom animation keyframes
```

## Notes

- Replace the placeholder Unsplash images in `src/data/data.ts` and the section
  components with real photography of the clinic, team, and patients (with consent)
  before launch.
- The Google Map embed in `src/components/Contact.tsx` uses a text query for the
  address. Swap it for an exact `place_id` embed once you have one from Google
  Business Profile for a pinpoint-accurate marker.
- The appointment form currently confirms locally in the UI. Connect the `handleSubmit`
  function in `src/components/AppointmentForm.tsx` to your booking backend, CRM, or
  an email service (e.g. Formspree, EmailJS, or a custom API route).
- Colors, fonts, and spacing are defined as design tokens in `tailwind.config.js` and
  `src/index.css` so the whole site can be re-themed from one place.
