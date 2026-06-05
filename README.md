# ProjectManager

A Single Page Application (SPA) for managing internal company projects, built with vanilla JavaScript and json-server.

## Technologies

- **Vite** - Development server and build tool
- **Vanilla JavaScript** - No frameworks, pure JS with ES Modules
- **json-server** - Mock REST API for development
- **CSS** - Custom styles with responsive design

## Installation

```bash
npm install
```

## Running the Project

You need two terminals:

**1. Start JSON Server (API):**
```bash
npm run server
```
The API will run at `http://localhost:3000`

**2. Start the App (Vite dev server):**
```bash
npm run dev
```
The app will run at `http://localhost:5173`

## Test Users

| Role          | Email                  | Password |
|---------------|------------------------|----------|
| Manager       | manager@empresa.com    | 123456   |
| Collaborator  | collab@empresa.com     | 123456   |

## Project Structure

```
material-examen/
├── index.html              # HTML entry point
├── package.json            # Dependencies and scripts
├── db.json                 # json-server mock data
├── README.md               # Documentation
└── src/
    ├── main.js             # App bootstrap and router setup
    ├── style.css           # Styles
    ├── router.js           # SPA hash-based router
    ├── services/
    │   ├── api.js          # Fetch API wrapper (GET, POST, PATCH, DELETE)
    │   └── auth.js         # Authentication and session management
    └── views/
        ├── Layout.js       # Header and navigation layout
        ├── LoginPage.js    # Login form view
        ├── DashboardPage.js # Dashboard with stats
        └── ProjectsPage.js # Projects CRUD view
```

## Role Permissions

### MANAGER
- View all projects
- Create projects
- Edit projects
- Delete projects
- View dashboard with global statistics

### COLLABORATOR
- View only assigned projects
- Update project status (dropdown)
- View dashboard with personal statistics
- Cannot create, edit, or delete projects

## Technical Decisions

- **Hash-based routing**: Simple SPA navigation without page reloads using `hashchange` event
- **localStorage**: Session persistence across page refreshes and browser sessions
- **Modular ES modules**: Each file has a single responsibility (API, auth, views, router)
- **Fetch API**: Native browser API for HTTP requests to json-server
- **No frameworks**: Vanilla JS keeps the codebase simple and easy to understand
- **Modal forms**: Create and edit use a modal overlay for a clean UX
- **CSS-only**: No CSS framework dependencies, keeping the project lightweight

## API Endpoints

| Method | Endpoint             | Description        |
|--------|----------------------|--------------------|
| GET    | /projects            | List all projects  |
| GET    | /projects/:id        | Get single project |
| POST   | /projects            | Create a project   |
| PATCH  | /projects/:id        | Update a project   |
| DELETE | /projects/:id        | Delete a project   |
| GET    | /users?email=&pass=  | Find user by auth  |
