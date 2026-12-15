# DishDiary (Frontend)

A personal recipe diary and weekly meal planner. Save your own recipes, plan breakfast, lunch, and dinner for the week, and get a shopping list generated automatically from your meal plan.

This is the **frontend** of DishDiary. It talks to the FastAPI backend here: [backend link](https://github.com/haleema-404/Dish-Diary-BE)

Built as a self-directed project during my Software Engineering internship at FiveRivers Technologies.

## Features

- Register and log in (JWT authentication)
- Add and manage personal recipes, including ingredients and instructions
- Plan meals for the week (breakfast, lunch, dinner)
- Automatically generated shopping list based on the weekly meal plan

## Tech Stack

- React with TypeScript
- Joy UI (component library)
- VIte

## Screenshots

<!-- yet to be pasted -->


## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or newer)
- The DishDiary backend running locally (see the backend repo's README)

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/haleema-404/Dish-Diary-FE
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Set the backend address

   Create a `.env` file in the project root:

   ```
   [VITE_API_URL=http://127.0.0.1:8000]
   ```

   Use the variable name your code actually reads, and make sure the URL matches where the backend is running.

4. Start the development server

   ```bash
   [npm run dev]
   ```

   Then open the local address shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
[src/
  API/          auth and tokens
  components/   reusable UI pieces
  Images/       images used in the application
  pages/        app pages (login, recipes, planner, shopping list)
  ...]
```

## Author

Haleema Waheed, [GitHub profile link](https://github.com/haleema-404)
