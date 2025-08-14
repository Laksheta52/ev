# EV Telemetry Backend Setup

This guide will help you set up and run the EV Telemetry Backend with your React frontend.

## Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

## Backend Setup

### 1. Install Python Dependencies

Navigate to the backend directory and install the required packages:

```bash
cd backend
pip install -r requirements.txt
```

### 2. Run the Backend

Start the Flask backend server:

```bash
python app.py
```

Or use the run script:

```bash
python run.py
```

The backend will start on `http://127.0.0.1:5000`

## Frontend Setup

### 1. Install Node Dependencies

In a new terminal, navigate to the project root and install dependencies:

```bash
npm install
```

### 2. Run the Frontend

Start the React development server:

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

The backend provides the following endpoints:

- `GET /` - API information
- `GET /data` - Latest EV telemetry data
- `GET /health` - Health check
- `GET /data/history` - Historical data (last 100 points)

## Data Structure

The backend simulates realistic EV telemetry data including:

- **Battery Metrics**: SOC, SOH, voltage, current, temperature
- **Vehicle Metrics**: Speed, acceleration, altitude
- **Location Data**: GPS coordinates
- **Environmental Data**: Ambient temperature
- **Trip Information**: Distance, time, efficiency
- **Charging Status**: Real-time charging information

## Real-time Updates

- Frontend fetches data every 3 seconds
- Backend simulates realistic data changes over time
- Connection status is displayed in the dashboard header

## Troubleshooting

### Backend Issues
- Ensure Python 3.8+ is installed
- Check if port 5000 is available
- Verify all dependencies are installed

### Frontend Issues
- Ensure backend is running on port 5000
- Check browser console for CORS errors
- Verify the API base URL in `src/lib/api.ts`

### Connection Issues
- Backend must be running before starting frontend
- Check firewall settings
- Ensure both services are on the same localhost

## Next Steps

Once the basic setup is working:

1. Replace simulated data with real ML model output
2. Add database persistence
3. Implement real-time WebSocket connections
4. Add authentication and security
5. Deploy to production environment 