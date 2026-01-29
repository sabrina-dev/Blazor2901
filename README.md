# Book Your Move - Ticket Booking Application

A ticket booking application with Blazor Server frontend and Node.js Express backend.

## Features

- **Adult Tickets**: €10 each, maximum 4 tickets
- **Child Tickets**: €5 each, maximum 5 tickets (requires at least 1 adult)
- **Family Tickets**: €30 each (includes 2 adults + 3 children)
- Real-time price calculation
- Backend validation via REST API

## Running the Application

### 1. Start the Backend (Node.js Express)

```bash
cd server
npm start
```

The backend API will run on `http://localhost:3000`

### 2. Start the Frontend (Blazor Server)

Open a new terminal:

```bash
cd Blazor2901
dotnet run
```

The Blazor app will run on `https://localhost:5001` (or similar port shown in terminal)

### 3. Access the Application

1. Open your browser to the Blazor app URL
2. Click "Book Your Move" in the navigation menu
3. Select your tickets and click "Confirm Selection"

## Project Structure

```
Blazor2901/
├── server/                          # Node.js Express backend
│   ├── index.js                     # API endpoints
│   └── package.json
├── Blazor2901/                      # Blazor Server frontend
│   ├── Components/
│   │   ├── Pages/
│   │   │   └── Tickets.razor        # Main ticket booking page
│   │   └── Layout/
│   │       └── NavMenu.razor        # Navigation menu
│   └── Program.cs                   # App configuration
```

## API Endpoint

**POST** `/api/tickets/quote`

Request body:
```json
{
  "adults": 2,
  "children": 1,
  "families": 0
}
```

Response:
```json
{
  "adultTotal": 20,
  "childTotal": 5,
  "familyTotal": 0,
  "total": 25,
  "errors": []
}
```
