<div align="center">

# 🍋 Little Lemon — React Restaurant Website and Meta Front-End Capstone

### A responsive restaurant experience built with React

**Meta Front-End Developer Professional Certificate · Capstone Project**

A portfolio project exploring component-based frontend development, responsive layouts, intuitive navigation, and a table reservation interface for a fictional Mediterranean restaurant in Chicago.

[Explore the code](https://github.com/ChristophKomenda/final_project/tree/main/src) · [View the booking form](https://github.com/ChristophKomenda/final_project/blob/main/src/components/BookingForm.jsx) · [Connect with me](https://github.com/ChristophKomenda)

![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=flat-square&logo=css3&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white)

![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-339933?style=flat-square&logo=node.js&logoColor=white)
![CI](https://github.com/ChristophKomenda/final_project/actions/workflows/ci.yml/badge.svg)

</div>

---

<!-- ux-guided-entry -->
## Explore the project by goal

- **Recruiters and designers:** [User experience and design decisions](#user-experience--design-decisions).
- **Frontend developers:** [Project structure](#project-structure) and [tech stack](#tech-stack).
- **Try it locally:** [Getting started](#getting-started), then explore the reservation form.

This capstone demonstrates frontend implementation and interaction design, not a live reservation backend. See [current limitations and next steps](#current-limitations--next-steps).

## Overview

**Little Lemon** is a React-based restaurant website developed as the final capstone project for the **Meta Front-End Developer Professional Certificate**.

The project brings together the core skills practiced throughout the program: building reusable components, structuring a single-page application, applying responsive CSS, and creating an interactive reservation form.

> **Project scope:** This repository is a frontend learning project, not a production-ready restaurant booking or online ordering system.

## At a glance

| | |
| --- | --- |
| **Project** | Restaurant website and reservation form |
| **Context** | Meta Front-End Developer capstone |
| **My role** | Frontend implementation |
| **Core stack** | React 19, JavaScript, CSS3, React Router 7 |
| **Pages** | Home (`/`) and Booking (`/booking`) |
| **Focus** | Reusable UI, responsive design, user flow |

## Features

| Feature | What it does |
| --- | --- |
| 🍋 **Restaurant landing page** | Introduces Little Lemon and puts the reservation action in the hero section. |
| 📱 **Responsive navigation** | Switches between desktop links and a collapsible mobile menu. |
| 🍽️ **Featured menu** | Renders dish cards from a structured JavaScript data array. |
| 📅 **Reservation form** | Collects date, time, guest count, and occasion selections. |
| 🧩 **Reusable components** | Separates header, navigation, page content, menu, form, and footer. |
| 🧭 **Client-side routing** | Uses React Router to connect the home and booking views. |

## User experience & design decisions

This project is structured around a simple restaurant visitor journey:

**Discover the restaurant → Explore featured dishes → Choose to reserve → Enter booking details**

The implementation uses several foundational UX patterns:

- **Clear primary action:** A prominent “Reserve a table” button in the hero links directly to the booking page.
- **Visual hierarchy:** The restaurant name, location, introductory copy, and imagery establish the page's main message.
- **Responsive layout:** CSS media queries adapt the presentation to smaller screens and desktop widths.
- **Content consistency:** Menu cards are populated from a single data source rather than repeating hard-coded markup.
- **Form labels and native controls:** The booking interface uses labeled HTML inputs and selects, including required fields.

These are **implementation choices**, not claims of measured conversion improvements or completed usability testing.

## Tech stack

| Technology | Purpose |
| --- | --- |
| **React 19** | Component-based UI rendering and local component state |
| **JavaScript (ES6+)** | Interface logic and menu data |
| **React Router 7** | Navigation between the home and booking routes |
| **CSS3** | Layout, styling, and responsive breakpoints |
| **Vite** | Development scripts and production build |
| **React Testing Library / Vitest** | Automated functional regression tests |

## Engineering quality & sustainability

The original capstone has been modernized while preserving
its educational purpose and visual identity.

| Quality dimension | Implementation |
| --- | --- |
| **Modern architecture** | React 19, React Router 7 and Vite |
| **Functional reliability** | Eight regression tests with Vitest |
| **Security maintenance** | npm audit for all dependencies |
| **Reproducibility** | Locked dependencies and npm ci |
| **Continuous integration** | Automated tests, build and security checks |
| **Supply-chain security** | GitHub Actions pinned to commit SHAs |
| **Dependency maintenance** | Grouped weekly Dependabot updates |
| **Inclusive interaction** | Keyboard navigation, focus states and reduced motion |

### December 2026 modernization

The legacy Create React App dependency tree was replaced
with a modern Vite-based architecture.

- **110 to zero reported npm audit vulnerabilities**
  during local migration validation.
- Replaced the obsolete starter test with meaningful
  functional regression tests.
- Restored the reservation form as an explicitly
  non-production demonstration.
- Introduced automated quality and security checks.

These results describe the validated modernization
snapshot, not a guarantee of permanent security.

## Getting started

**Requirements:** Node.js and npm cied locally.

```bash
# Clone the repository
git clone https://github.com/ChristophKomenda/final_project.git

# Open the project
cd final_project

# Install dependencies
npm ci

# Start the development server
npm start
```

Open **http://localhost:3000** in your browser.

### Useful commands

```bash
npm start       # Start the local development server
npm run build   # Create an optimized production build
npm test        # Run automated regression tests
```

**Testing:** Eight automated regression tests cover routing, form validation, reservation previews and navigation interactions.

## Project structure

```text
final_project/
├── public/                 # Public assets and HTML shell
├── src/
│   ├── components/
│   │   ├── Banner.jsx       # Restaurant introduction and reservation CTA
│   │   ├── BookingForm.jsx  # Reservation form fields
│   │   ├── BookingPage.jsx  # Booking route view
│   │   ├── Footer.jsx       # Footer and supporting links
│   │   ├── Header.jsx       # Brand header
│   │   ├── Main.jsx         # Route configuration
│   │   ├── Menu.jsx         # Featured dish cards
│   │   └── Nav.jsx          # Responsive navigation
│   ├── images/             # Project image assets
│   ├── recipes.js          # Menu item data
│   ├── App.jsx              # Main application composition
│   ├── App.css             # Component and responsive styles
│   ├── App.test.jsx         # Functional regression tests
│   └── index.jsx            # App entry point and BrowserRouter
├── package.json
└── README.md
```

## Current limitations & next steps

This is an educational capstone, and some elements are intentionally **not presented as production functionality**:

- **Booking submission:** A local reservation preview is available. No booking API or persistent reservation storage is connected.
- **Booking form behavior:** Available times are static and do not represent live availability.
- **Navigation and ordering:** Several navigation links and ordering buttons are placeholders rather than complete user journeys.
- **Accessibility:** Keyboard-operable navigation, visible focus indicators and reduced-motion support are implemented. A comprehensive accessibility audit remains future work.
- **Automated tests:** Functional regression tests are implemented. Browser-level and visual regression tests remain future work.

These would be the natural priorities for a future iteration of the project.

## What I learned

Building Little Lemon provided practical experience in:

- Designing a React application as a set of focused, reusable components.
- Managing form values and UI interactions using React state.
- Routing between views without full-page navigation.
- Rendering repeatable UI from structured JavaScript data.
- Translating a visual restaurant experience into responsive frontend code.
- Recognizing the distinction between a working frontend prototype and a production-ready booking system.

## About the developer

Built by **[Christoph Komenda](https://github.com/ChristophKomenda)** as part of the Meta Front-End Developer Professional Certificate.

I work at the intersection of **frontend development, UX/UI design, and user-centered digital experiences**.

**[Explore more of my work →](https://github.com/ChristophKomenda)**

---

<div align="center">

*An educational capstone project. Little Lemon is the fictional restaurant concept used for the learning experience.*

</div>

<!-- github-seo:begin -->

## Related projects

- [Developer portfolio](https://github.com/ChristophKomenda/ChristophKomenda)

## Frequently asked questions — quick answers

### What is the Little Lemon React project?

A fictional restaurant website built as a Meta Front-End Developer Professional Certificate capstone, demonstrating responsive UI and an interactive reservation form.

### Is this a production restaurant booking system?

No. This is a frontend portfolio and learning project, not a production booking or ordering service.

<!-- github-seo:end -->

<!-- github-sponsors:begin -->

## Support open-source development

[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/ChristophKomenda)

If you find this project useful, consider supporting its continued development, testing, documentation and maintenance.

[Become a GitHub Sponsor](https://github.com/sponsors/ChristophKomenda)

Sponsorship is voluntary and helps support sustainable,
local-first open-source development.

<!-- github-sponsors:end -->
