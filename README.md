# Admin Dashboard

A responsive admin dashboard built with React, Tailwind CSS, and Express.js.

## Features

- **Dashboard Overview**: Key metrics, charts, and recent activity
- **User Management**: View, search, and manage users
- **Analytics**: Traffic data, conversion rates, and performance metrics
- **Settings**: Profile, notifications, security, and preferences
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean interface with Tailwind CSS and Lucide icons

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- Recharts (for charts)
- Lucide React (icons)

### Backend
- Express.js
- CORS
- Node.js

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
cd admin-dashboard
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

## Running the Application

### Start the Backend
```bash
cd backend
npm start
```
The backend will run on `http://localhost:5000`

### Start the Frontend (in a new terminal)
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000`

## API Endpoints

- `GET /api/stats` - Dashboard statistics
- `GET /api/monthly-data` - Monthly revenue and user data
- `GET /api/users` - User list
- `GET /api/traffic` - Traffic analytics
- `GET /api/conversion` - Conversion rate data
- `GET /api/health` - Health check

## Project Structure

```
admin-dashboard/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   │   ├── Header.js
│   │   │   └── Sidebar.js
│   │   ├── pages/        # Page components
│   │   │   ├── Analytics.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Settings.js
│   │   │   └── Users.js
│   │   ├── services/     # API services
│   │   │   └── api.js
│   │   ├── App.js        # Main app component
│   │   ├── index.css     # Global styles
│   │   └── index.js      # Entry point
│   ├── package.json      # Frontend dependencies
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Use the sidebar to navigate between different sections:
   - **Dashboard**: View key metrics and charts
   - **Users**: Manage user accounts
   - **Analytics**: View traffic and conversion data
   - **Settings**: Configure your account preferences

## Customization

### Adding New Pages
1. Create a new component in `frontend/src/pages/`
2. Add the page to the menu items in `Sidebar.js`
3. Add a case in `App.js` to render the new page

### Modifying API Endpoints
Edit `backend/server.js` to add or modify API endpoints.

### Styling
Modify `frontend/src/index.css` and Tailwind classes in components to customize the styling.

## License

ISC
