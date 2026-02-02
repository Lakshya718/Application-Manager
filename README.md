# Job Manager Application

A full-stack web application to manage job applications and company registrations with color-coded status tracking.

## Features

- **Company Registration Form**: Register companies with application dates
- **Dashboard**: View all registered companies in a grid layout
- **Color-Coded Status**:
  - 🔴 Red: Applications from current week
  - 🔵 Blue: Applications from last 2 weeks
  - 🟢 Green: Applications older than 3 weeks
- **MongoDB Integration**: Persistent data storage
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
Job-Manager/
├── server/
│   ├── models/
│   │   └── Company.js (MongoDB schema)
│   ├── routes/
│   │   └── companies.js (API endpoints)
│   ├── index.js (Express server)
│   ├── .env (Environment variables)
│   └── package.json
└── client/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard.js
    │   │   ├── CompanyBox.js
    │   │   └── CompanyForm.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Server Setup

1. Navigate to the server directory:

   ```bash
   cd server
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure `.env` file:

   ```
   MONGODB_URI=mongodb://localhost:27017/job-manager
   PORT=5000
   ```

4. Start the server:

   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Client Setup

1. Navigate to the client directory:

   ```bash
   cd client
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the React app:

   ```bash
   npm start
   ```

   The app will open in your browser at `http://localhost:3000`

## Usage

1. **Register a Company**:
   - Fill in the company name
   - Select the application date
   - Click "Register Company"

2. **View Dashboard**:
   - See all registered companies in a grid
   - Each box shows the company name, application date, and status color
   - Boxes are color-coded based on how long ago the company was registered

3. **Delete a Company**:
   - Click the "×" button on any company box to remove it

## API Endpoints

- `GET /api/companies` - Get all companies with color status
- `POST /api/companies` - Register a new company
- `DELETE /api/companies/:id` - Delete a company
- `GET /api/health` - Health check

## Technologies Used

- **Frontend**: React, Axios, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose
- **Other**: CORS, dotenv

## Color Status Rules

- **Red**: ≤ 7 days (Current week)
- **Blue**: 8-14 days (Last 2 weeks)
- **Green**: > 14 days (3+ weeks)

## Notes

- Make sure MongoDB is running before starting the server
- The application uses a proxy in development mode, so API calls to `/api/*` are forwarded to the server
- Dates are calculated automatically from the server's current date
