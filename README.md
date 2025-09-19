
# Mini Project: User Cards App

## Overview
This is a modern React + TypeScript web application for managing and displaying user cards. It features searching, sorting, and favoriting users, with a clean UI powered by Tailwind CSS and Vite for fast development.

## Features
- Display user cards with avatar, name, email, and role
- Search users by name or role
- Sort users by name (A-Z, Z-A) or role
- Add new users dynamically
- Mark users as favorites for quick access
- Responsive and visually appealing design

## Tech Stack
- [React](https://react.dev/) (v19)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) (build tool)
- [Tailwind CSS](https://tailwindcss.com/) (styling)

## Getting Started
1. **Install dependencies:**
	```sh
	npm install
	```
2. **Start development server:**
	```sh
	npm run dev
	```
3. **Build for production:**
	```sh
	npm run build
	```
4. **Preview production build:**
	```sh
	npm run preview
	```

## Folder Structure

```
├── public/                # Static assets
│   └── vite.svg
├── src/                   # Source code
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   ├── index.css          # Tailwind CSS imports
│   ├── assets/            # (for images, etc.)
│   ├── components/        # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Dropdown.tsx
│   │   ├── SearchBar.tsx
│   │   └── UserCard.tsx
│   ├── data/              # User data
│   │   └── users.ts
│   ├── Pages/             # Page components
│   │   └── Home.tsx
├── index.html             # Main HTML file
├── package.json           # Project metadata & scripts
├── vite.config.ts         # Vite configuration
├── tsconfig*.json         # TypeScript configs
├── eslint.config.js       # ESLint config
└── README.md              # Project documentation
```

## Usage
Open the app in your browser. Use the search bar to filter users, the dropdown to sort, and the button to add new users. Click "Add to Favourites" to mark users for quick access.

## Contributing
Feel free to fork this repo and submit pull requests for improvements or new features!

## License
This project is for educational/demo purposes.
