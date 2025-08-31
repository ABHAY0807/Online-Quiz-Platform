# QuizMaster - Online Quiz Platform with Gamification and Leaderboard

## Description
QuizMaster is a full-stack online quiz platform designed to provide an engaging and interactive learning experience. It features gamification elements such as scoring, leaderboards, and timed quizzes to motivate users and enhance their knowledge retention. The platform supports user authentication, quiz creation, quiz attempts, and real-time score tracking.

## Features
- User registration and login with secure authentication
- Create, edit, and manage quizzes with multiple-choice questions
- Timed quiz attempts with automatic question skipping on timeout
- Real-time scoring and result submission
- Gamification with leaderboards to track top performers
- Responsive and modern React frontend powered by Vite
- RESTful API backend built with Node.js, Express, and MongoDB

## Technologies Used
- Frontend: React, Vite, React Router, Tailwind CSS
- Backend: Node.js, Express, MongoDB, Mongoose
- Authentication: JWT, bcryptjs
- State Management: React Context API
- HTTP Client: Axios

## Getting Started
### Prerequisites
- Node.js and npm installed
- MongoDB instance (local or cloud)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Backend setup:
   ```
   cd Abhay/QuizPlateform/server
   npm install
   ```
   Create a `.env` file with your MongoDB connection string:
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```
   Start the backend server:
   ```
   npm start
   ```
3. Frontend setup:
   ```
   cd ../client
   npm install
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173` to use the app.

## Usage
- Register a new user or login with existing credentials
- Create quizzes or attempt available quizzes
- View your scores and compare with others on the leaderboard

## License
This project is licensed under the MIT License.

## Author
Your Name
