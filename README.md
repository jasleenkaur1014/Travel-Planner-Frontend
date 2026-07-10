# travelGo — Frontend

React frontend for **travelGo**, a fast, intuitive single-page app for planning AI-powered travel itineraries. Built with React and Vite.

**Live demo:** [travel-planner-frontend-sand.vercel.app](https://travel-planner-frontend-sand.vercel.app)
**Backend repo:** [Travel-Planner-Backend](https://github.com/jasleenkaur1014/Travel-Planner-Backend)

## What it does

- User registration and login (JWT-based auth against the travelGo API)
- Dashboard to view all your saved trips
- Create a new trip and get a personalized AI-generated itinerary (powered by Google Gemini on the backend)
- View, update, and manage individual trip details

## Tech Stack

- **React 19** + **Vite** — UI and build tooling
- **React Router 7** — client-side routing
- **CSS Modules** — component-scoped styling

## Pages

| Route          | Description         |
|----------------|----------------------|
| `/`            | Landing page         |
| `/login`       | Login                |
| `/register`    | Register             |
| `/dashboard`   | User dashboard       |
| `/create-trip` | Create an AI trip    |
| `/trip/:id`    | Trip details         |

## Setup

1. Clone the repo
   ```bash
   git clone https://github.com/jasleenkaur1014/Travel-Planner-Frontend.git
   cd Travel-Planner-Frontend
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```
   VITE_API_URL=http://localhost:5000
   ```
4. Run the dev server
   ```bash
   npm run dev
   ```

## Deployment

Deployed on [Vercel](https://travel-planner-frontend-sand.vercel.app), connected to the travelGo backend API.
