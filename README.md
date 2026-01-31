# Pickle Jar Games

## Stack

- Next.js 16.1.6
- Module CSS
- Styled-components
- GSAP
- ScrollTrigger
- Lucide-React (for additional icons)

## Duration for complete task

- January 28 - January 31

## Core Logic

1. Drew the background icons by hand, maintaining precise positions and color combinations. I chose this option to get animation.
2. The landing page is fully responsive.
3. The maximum width is 1920px so that the elements do not expand and maintain their appearance.
4. I have done my best to provide the correct file system and architecture.
5. The main animations are
   - Background icons
   - Hero section Title
   - During card animation and hover, when we hover over it with the mouse, the cursor creates a spotlight along the border that follows the mouse movement.
   - A digital counter animation has been implemented that smoothly increases from 1 to 200.
   - Shuffle Cards Animation - I implemented it using Timeline and ScrollTrigger. All cards are initially outside the viewport. Arbitrary coordinates with X and Y axes (e.g. -1000px, 1200px) and different rotations were used, which creates a "chaotic" scattering effect. When scrolling, the cards begin to move simultaneously towards their final coordinates, which are defined in the CSS. This creates the impression that the shuffled cards are "collecting" into a single overall composition.
   - Implemented FAQ accordion (open/close behavior)

## Key Challenge

1. I was having a hard time choosing background icons to draw because I had several options. 1 - Using **mixed-blend-mode** but it did not provide the desired color combination. 2 - Just as a background image and finally the version i used.

2. Ensuring stable screen fixation **pin** when dynamically changing the window width without reloading the page.

## Getting Started

First, run the development server:

```bash

# Install dependencies
npm install

# Run the development server
npm run dev

```
