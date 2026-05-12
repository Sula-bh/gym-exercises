# Gym Exercises

A modern web application for discovering and learning about different exercise routines. Built with React and Vite, this application provides a user-friendly interface to search, filter, and view detailed information about various gym exercises with instructional videos.

## Features

- **Exercise Search**: Search for exercises by name or body part
- **Body Part Filtering**: Filter exercises by targeted muscle groups
- **Exercise Details**: View detailed information about each exercise including instructions, difficulty levels, and related exercises
- **Video Tutorials**: Watch instructional videos for proper exercise form
- **Responsive Design**: Fully responsive UI that works on desktop and mobile devices
- **Fast Performance**: Built with Vite for rapid development and optimized production builds

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **UI Components**: Material-UI (MUI)
- **Routing**: React Router DOM v6
- **Styling**: Emotion (CSS-in-JS)
- **Code Quality**: ESLint
- **Utilities**: React Loader Spinner, React Horizontal Scrolling Menu

## Project Structure

```
src/
├── assets/              # Images and icons
├── components/          # Reusable React components
│   ├── BodyPart.jsx
│   ├── Detail.jsx
│   ├── ExerciseCard.jsx
│   ├── Exercises.jsx
│   ├── ExerciseVideos.jsx
│   ├── Footer.jsx
│   ├── HeroBanner.jsx
│   ├── HorizontalScrollbar.jsx
│   ├── Loader.jsx
│   ├── Navbar.jsx
│   ├── SearchExercises.jsx
│   └── SimilarExercises.jsx
├── pages/               # Page components
│   ├── ExerciseDetail.jsx
│   └── Home.jsx
├── utils/               # Helper functions and utilities
│   └── fetchData.js
├── App.jsx              # Main app component
├── main.jsx             # React entry point
├── App.css              # App styles
└── index.css            # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gym-exercises
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server with hot module replacement (HMR):

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building

Create an optimized production build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Linting

Check code quality with ESLint:

```bash
npm run lint
```

## Available Routes

- `/` - Home page with exercise search and filtering
- `/exercise/:id` - Detailed view of a specific exercise

## Component Overview

### Pages
- **Home**: Main landing page with exercise search, filtering by body parts, and exercise listings
- **ExerciseDetail**: Detailed view of selected exercise with videos and similar exercises

### Components
- **Navbar**: Navigation bar with branding
- **HeroBanner**: Hero section on the home page
- **SearchExercises**: Search input component for finding exercises
- **ExerciseCard**: Display card for individual exercises
- **BodyPart**: Button/filter for body part selection
- **Exercises**: Grid view of exercise cards
- **ExerciseVideos**: Video player for exercise tutorials
- **SimilarExercises**: Display related exercises
- **Detail**: Exercise information and metadata
- **HorizontalScrollbar**: Scrollable list component
- **Loader**: Loading spinner component
- **Footer**: Application footer

## API Integration

The application uses `fetchData.js` utility to fetch exercise data. Ensure your API endpoints are configured correctly in this file.

## Performance Optimization

- Vite provides fast development server and optimized production builds
- React Router enables code splitting for faster page loads
- Material-UI components are optimized for performance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

