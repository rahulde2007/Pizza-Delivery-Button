# Pizza Delivery Button

<p align="center">
  <strong>An interactive pizza delivery button with a polished, GSAP-powered tracking animation.</strong>
</p>

<p align="center">
  <a href="https://developer.mozilla.org/docs/Web/HTML">
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  </a>
  <a href="https://developer.mozilla.org/docs/Web/CSS">
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  </a>
  <a href="https://developer.mozilla.org/docs/Web/JavaScript">
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  </a>
  <a href="https://gsap.com/docs/v3/">
    <img src="https://img.shields.io/badge/GSAP_3.12.5-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP 3.12.5">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT">
  </a>
</p>

<div align="center">

### Pizza Delivery Button – Project Preview

![Pizza Delivery Button Preview](assets/Pizza%20Delivery%20Button.jpg)

</div>

## About the Project

**Pizza Delivery Button** is an interactive frontend animation demo that transforms a compact order button into an illustrated delivery tracking card. The interface uses a premium dark theme, green accents, custom SVG artwork, and a GSAP timeline to simulate an order confirmation, scooter arrival, pizza pickup, delivery journey, and final success state.

This project is a visual prototype only. The order details, ETA, tracking progress, and delivery states are simulated in the browser; no real order, payment, backend, database, or GPS tracking service is connected.

## Key Features

- Animated **Place order** button with price display
- Smooth button morphing into an order tracking card
- Custom SVG pizzeria, street, scooter, rider, pizza, and delivery box illustration
- Animated scooter arrival and rider body movement
- Pizza pickup and handoff sequence into the carrier box
- Camera-style street and world movement during the delivery journey
- Route progress indicator with **Confirmed**, **Picked up**, and **On the way** milestones
- Dynamic order status title transitions
- Animated success confirmation with a drawn check and ripple effect
- GSAP-powered timeline animations and easing
- Keyboard-visible focus styling and semantic button markup
- Premium dark interface with cream text and green accents

## Technologies Used

| Technology | Role |
|---|---|
| [HTML5](https://developer.mozilla.org/docs/Web/HTML) | Page structure and interface elements |
| [CSS3](https://developer.mozilla.org/docs/Web/CSS) | Layout, dark-theme styling, responsive sizing, and visual effects |
| [Vanilla JavaScript](https://developer.mozilla.org/docs/Web/JavaScript) | Button interaction and animation timeline control |
| [GSAP 3.12.5](https://gsap.com/docs/v3/) | Timeline sequencing, morphing, easing, and SVG motion |
| [SVG](https://developer.mozilla.org/docs/Web/SVG) | Custom scooter, rider, pizza, pizzeria, street, and tracking illustrations |

## Project Structure

```text
Pizza-Delivery-Button/
├── assets/
│   └── Pizza Delivery Button.jpg
├── index.html
├── style.css
├── script.js
├── README.md
└── LICENSE
```

## Getting Started

### Prerequisites

- A modern web browser
- Optional: Visual Studio Code
- Optional: Python 3 for the local development server

### Clone the Repository

Replace the placeholder with the repository URL for this project:

```bash
git clone https://github.com/<your-username>/Pizza-Delivery-Button.git
cd Pizza-Delivery-Button
```

### Open in VS Code

```bash
code .
```

### Run Locally

#### Using VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already available.
3. Right-click `index.html` and select **Open with Live Server**.

#### Using Python

From the project directory, start a local server:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## How It Works

1. **Initial State** – The interface displays the **Place order** button with a ₹499 price.
2. **Order Confirmation** – Clicking the button morphs it into a tracking card titled **Order confirmed**.
3. **Scooter Arrival** – The scooter enters the scene, rolls toward the pizzeria, brakes, and settles into position.
4. **Pizza Pickup** – The pizzeria door opens, the pizza carrier appears, and the pizza drops into the scooter box.
5. **Delivery Journey** – The status changes to **On the way**, the street scene moves, the scooter travels forward, and the route progress advances.
6. **Order Completed** – The tracking card collapses back into a compact success state: **Order on the way**.
7. **Reset Interaction** – Clicking the completed button resets the state to the original order button so the sequence can be replayed.

The complete sequence is controlled by one GSAP timeline in `script.js`. CSS supplies the initial layout and visual styling, while JavaScript coordinates state, timing, SVG transforms, route progress, and replay behavior.

## Future Improvements

- Build a fully responsive mobile experience for more screen sizes
- Connect a real order management backend
- Add dynamic order information, menu choices, and pricing
- Integrate real-time delivery tracking
- Integrate a payment gateway
- Improve accessibility with additional ARIA announcements and interaction controls
- Add reduced-motion support for users who prefer less animation
- Introduce additional animation and interaction states

<div align="center">

<h2 align="center">Author</h2>

<p align="center"><strong>RAHUL DE</strong></p>

<h2 align="center">License</h2>

<p align="center">
<a href="LICENSE">
<img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT">
</a>
</p>

<p align="center">
Pizza Delivery Button is open source and can be used, modified, and distributed under the terms of the <a href="LICENSE">MIT License</a>.
</p>

<p align="center"><strong>Created with ❤️ by RAHUL DE</strong></p>

</div>
