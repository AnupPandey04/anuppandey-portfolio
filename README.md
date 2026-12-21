# Anup Pandey · Portfolio

[Visit the portfolio](https://anuppandey-portfolio.vercel.app/) · [GitHub](https://github.com/AnupPandey04) · [LinkedIn](https://www.linkedin.com/in/anup-pandey-/)

A responsive portfolio for my work in full-stack development, machine learning and DevOps. Built with React 19, Vite 7, Tailwind CSS and React Icons. DM Sans and Space Grotesk ship with the site through Fontsource.

## Featured work

| Project | Focus |
| --- | --- |
| [WanderWise AI](https://github.com/AnupPandey04/WanderWise-AI---chatbot) | AI trip planning, container deployment and infrastructure monitoring |
| [MessWise](https://github.com/AnupPandey04/MessWise) | Food waste analytics and meal forecasting with simulated data |
| [Email Scheduler](https://github.com/AnupPandey04/email-scheduler) | Background jobs, retries and delivery logs |

The project gallery also includes WayWise, Early Student Dropout Prediction, India Health Analytics and Aura. Each project has a details dialog and a link to its source.

## Local development

Use Node.js 22.12 or newer with npm.

```sh
git clone https://github.com/AnupPandey04/anuppandey-portfolio.git
cd anuppandey-portfolio
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before deploying. Use `npm run preview` to check the production build. Vercel serves the generated `dist/` directory.

## Updating content

- Edit `src/constants.js` for project details, profile links, navigation, work experience and education. The first three projects appear as featured cards. Omit the demo field for projects without a public deployment.
- Edit `src/components/Skills/Skills.jsx` for technical skills and coding achievements.
- Add certificate images to `src/assets/certificates/` and their verification links to `src/certificates.js`.
- The contact form uses EmailJS. Its public identifiers are in `src/components/Contact/Contact.jsx`. The email template uses `user_name`, `user_email`, `subject` and `message`. If you fork the site, use your own EmailJS service, template and public key.

## Interface checks

The portfolio opens in dark mode by default. Switch themes with the sun or moon in the header and reload to check that the browser remembers your choice. If local storage is blocked, the switch still works until you reload.

Move the mouse and check that the glow follows it and fades when it stops. Touch scrolling and reduced motion should leave the trail hidden.

Scroll up and down or drag the portrait vertically with a mouse to check the gear animation around the portrait and in the page background. The portrait stays upright, and the gears stay still when reduced motion is enabled.

Check the mobile menu, section links and expanded galleries at phone and desktop widths. Use Tab to reach each project and certificate, Enter to open its details and Escape to return. When testing contact form behaviour, mock the EmailJS request to avoid sending a real message.
