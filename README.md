# Vasanthraj S | Portfolio

A premium dark-mode personal portfolio website for Vasanthraj S, built with React and Vite.

## Overview

This portfolio highlights the candidate's academic background, engineering projects, internship experience, technical skills, coding profile activity, certifications, and contact details.

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- Lucide React icons

## Project Features

- Responsive landing page, about, skills, projects, experience, coding profiles, certifications, education, and contact sections
- Direct PDF resume download from the public assets folder
- LinkedIn, GitHub, LeetCode, and SkillRack profile links
- Premium dark Amazon-inspired visual styling with a Spotify-inspired UI feel
- Client-side theme toggle with light and dark visual modes
- Vercel-ready static single-page application configuration

## Local Installation

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview -- --host 0.0.0.0
```

## Public Asset

The resume is stored in the public assets directory and served as `/24EC180.PDF`.

## Vercel Deployment

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Use the following project settings:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. No environment variables are required for current static portfolio configuration.

## GitHub Preparation

The project is structured as a frontend React + Vite static website with a standard public assets folder, source files, and production build output.

## Important Notes

- No `.env` files are included.
- No API keys, private credentials, passwords, or Firebase account files are required for this website.
