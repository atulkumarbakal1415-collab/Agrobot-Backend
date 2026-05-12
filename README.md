# AGROBOT IoT Backend

This is the backend API for the AGROBOT IoT agriculture system. It receives moisture data from an ESP8266 node and stores it in a MongoDB database.

## Technologies Used

* Node.js
* Express.js
* MongoDB & Mongoose
* dotenv, cors, morgan, express-validator

## Folder Structure

* `config/`: Database connection
* `controllers/`: Logic for API endpoints
* `middleware/`: Error handling and request validation
* `models/`: Mongoose schemas
* `routes/`: API endpoint definitions

## Prerequisites

* Node.js (v14 or higher)
* MongoDB (local instance or MongoDB Atlas)

## Installation & Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root of the `backend` directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/agrobot
   NODE_ENV=development
   ```

4. **Run the server:**
   * **Development Mode (with auto-reload):**
     ```bash
     npm run dev
     ```
   * **Production Mode:**
     ```bash
     npm start
     ```

## API Documentation

### 1. Add Moisture Reading
* **Endpoint:** `POST /api/moisture`
* **Description:** Add a new reading from the ESP8266.
* **Payload:**
  ```json
  {
    "moisturePercentage": 65,
    "deviceId": "ESP8266_01"
  }
  ```
* **Success Response:** `201 Created`
  ```json
  {
    "success": true,
    "data": {
      "moisturePercentage": 65,
      "deviceId": "ESP8266_01",
      "_id": "60d5ecb8b3b3a30015a9b2c1",
      "timestamp": "2023-10-25T10:30:00.000Z",
      "__v": 0
    }
  }
  ```

### 2. Get Latest Reading
* **Endpoint:** `GET /api/moisture/latest`
* **Description:** Get the most recent moisture reading.
* **Success Response:** `200 OK`
  ```json
  {
    "success": true,
    "data": {
      "_id": "60d5ecb8b3b3a30015a9b2c1",
      "moisturePercentage": 65,
      "deviceId": "ESP8266_01",
      "timestamp": "2023-10-25T10:30:00.000Z"
    }
  }
  ```

### 3. Get Weekly Trend
* **Endpoint:** `GET /api/moisture/weekly`
* **Description:** Get the average moisture percentage per day for the last 7 days.
* **Success Response:** `200 OK`
  ```json
  {
    "success": true,
    "data": [
      {
        "_id": "2023-10-24",
        "averageMoisture": 62.5,
        "count": 24
      },
      {
        "_id": "2023-10-25",
        "averageMoisture": 66.1,
        "count": 18
      }
    ]
  }
  ```

## Postman Testing

1. Open Postman.
2. Ensure the backend server is running on `http://localhost:5000`.
3. To POST data: Set the method to POST, URL to `http://localhost:5000/api/moisture`, go to the "Body" tab, select "raw" and "JSON", paste the example payload, and hit Send.
4. To GET data: Set the method to GET, URL to `http://localhost:5000/api/moisture/latest` or `http://localhost:5000/api/moisture/weekly` and hit Send.

## Deployment Guide (Render / Railway)

1. **MongoDB Atlas:** First, ensure you have a remote MongoDB database setup (e.g., using MongoDB Atlas) and get your connection string.
2. **Push to GitHub:** Commit this code and push it to a GitHub repository.
3. **Connect to Render/Railway:**
   * Go to Render or Railway dashboard.
   * Create a new Web Service.
   * Connect your GitHub repository.
   * **Root Directory:** Set this to `backend` (if you deploy the whole repo) or leave empty if the repo is just the backend.
   * **Build Command:** `npm install`
   * **Start Command:** `npm start`
4. **Environment Variables:** In the Render/Railway dashboard, set your Environment Variables:
   * `NODE_ENV`: production
   * `MONGO_URI`: (Your MongoDB Atlas connection string)
   * `PORT`: (Usually Render/Railway assigns this automatically, but you can set it if needed).
