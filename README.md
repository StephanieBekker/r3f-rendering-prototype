# r3f-rendering-prototype

Prototype comparing continuous and on-demand rendering in React Three Fiber.
Made for my synopsis exam, PBA Web Development, Zealand, December 2026.

## Purpose

The same 3D car scene is built in two versions. The only difference is the
`frameloop` setting on the Canvas:

- `always`: renders every frame
- `demand`: renders only when something changes

Both versions are measured for energy use on a Raspberry Pi.

## Live versions

- A, continuous rendering: https://r3f-rendering-prototype.vercel.app/?frameloop=always
- B, on-demand rendering: https://r3f-rendering-prototype.vercel.app/?frameloop=demand

## Features (in progress)

- Rotate and zoom the car
- Change the paint color
- Open and close the doors

## Tech

- React 19 and Vite 8
- three.js, React Three Fiber and Drei
- JavaScript and ESLint
- GitHub Actions and Vercel

## Run locally

    npm install
    npm run dev

## 3D model

"2021 BMW M4 Competition" (https://skfb.ly/oGTnZ) by Ricy is licensed under
Creative Commons Attribution-NonCommercial
(http://creativecommons.org/licenses/by-nc/4.0/).

Changes: the original animation was removed, new door animations were made in
Blender, and the paint material was renamed.

BMW and M4 are trademarks of BMW AG. This project is not affiliated with BMW.
