# Nearest Neighbor AI App

A full-stack application built with Angular, Node.js, and PostgreSQL that features a custom-built Nearest Neighbor (k-NN) AI model from scratch.

## Features
- **Dynamic Dataset Upload**: Upload any CSV file to train the Nearest Neighbor model. The application dynamically infers features from the CSV columns.
- **Custom AI Model**: A built-from-scratch Euclidean distance calculation to find the nearest neighbors for a given data point.
- **Dynamic Frontend**: The Angular frontend reads the feature names from the backend and generates input fields dynamically.
- **Adjustable `k` Value**: Users can specify the number of neighbors (`k`) to retrieve.
- **PostgreSQL Storage**: Safely stores your dataset metadata and feature data.

## Usage Guide
1. **Start the Database**: Run `docker-compose up -d` to start the PostgreSQL instance.
2. **Start the Backend**:
   - Navigate to the `backend` directory.
   - Run `npm install`
   - Run `node index.js`
3. **Start the Frontend**:
   - Navigate to the `frontend` directory.
   - Run `npm install`
   - Run `npm start`
4. **Using the App**:
   - Open your browser to `http://localhost:4200`.
   - Upload a CSV containing numeric data.
   - Fill in the auto-generated input fields with your target data point.
   - Enter `k` (e.g., `3`) and click "Find Nearest Neighbors".
   - The results will be displayed in a table.

## Technologies Used
- Node.js & Express (Backend)
- PostgreSQL (Database)
- Angular (Frontend)

## Keywords
Nearest Neighbor, k-NN, Machine Learning, AI from scratch, Node.js Backend, Angular Frontend, PostgreSQL, Full Stack AI App, Euclidean Distance.

## License & Copyright
Copyright (c) 2026 Shrikara Kaudambady. All rights reserved.
