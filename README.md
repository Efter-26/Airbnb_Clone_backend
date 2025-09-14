# Airbnb Clone Backend

A backend API for an Airbnb clone built with Node.js/Express.js, MongoDB.

## Features

- RESTful API endpoints for hotel rooms
- MongoDB integration with Mongoose
- Multilingual support (English and Bangla)
- Filtering and pagination
- CORS enabled for frontend integration

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js           # MongoDB connection
│   ├── controllers/
│   │   └── hotelRoomController.js # Hotel room business logic
│   ├── middleware/
│   │   └── errorHandler.js       # Error handling middleware
│   ├── models/
│   │   └── HotelRoom.js          # Hotel room data model
│   ├── routes/
│   │   └── hotelRoomRoutes.js    # Hotel room API routes
│   └── server.js                 # Main server file
├── package.json
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env` file in the root directory:
```
PORT=4000
MONGODB_URI=[put_here_mongodb_connection_string]
```

3. Start the Development server:
```bash
npm run dev
```