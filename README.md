# Event Management Backend
## 📂 Project Structure
event-management-backend/
│
├── package.json
├── package-lock.json
├── server.js                # Entry point of the application
│
├── config/                  # Configuration files
│   ├── jwt.js                # JWT secret & token config
│   ├── email.js              # Email service config (e.g., nodemailer)
│
├── controllers/             # Handle request/response logic
│   ├── authController.js     # User registration & login
│   ├── eventController.js    # Event CRUD operations
│   ├── participantController.js # Event registration by attendees
│
├── middleware/              # Middleware functions
│   ├── authMiddleware.js     # JWT authentication check
│   ├── roleMiddleware.js     # Organizer vs attendee authorization
│
├── models/                  # In-memory data models
│   ├── userModel.js          # Stores users in-memory
│   ├── eventModel.js         # Stores events in-memory
│
├── routes/                  # Route definitions
│   ├── authRoutes.js         # /register, /login
│   ├── eventRoutes.js        # Event CRUD
│   ├── participantRoutes.js  # Event registration endpoint
│
├── services/                 # External services
│   ├── emailService.js       # Sending confirmation emails
│
├── utils/                    # Utility/helper functions
│   ├── validators.js         # Input validation helpers
│   ├── errorHandler.js       # Centralized error handling
│
└── README.md



=========================================================================================================
# Event Management Backend

A Node.js + Express.js backend for a virtual event management platform.  
Supports:
- User registration and login (JWT authentication, bcrypt password hashing)
- Event creation, update, deletion (organizers only)
- Event registration for attendees
- Participant list viewing (organizers only)
- Email notifications for new registrations and event sign-ups
- In-memory storage (easily replaceable with a database later)

---

## 🚀 Features
- **Authentication**: JWT-based, bcrypt password hashing
- **Role-based Access Control**: Organizers vs. Attendees
- **Event Management**: CRUD operations for events
- **Participant Management**: Attendees can register for events, organizers can view participants
- **Email Notifications**: Sent on user registration and event registration
- **Validation**: Using `express-validator`

---


========================================================================================================

📬 API Endpoints

Auth

POST /api/auth/register → Register new user (attendee/organizer)

POST /api/auth/login → Login and get JWT token
---------------------------------------------------------------------------------------------------------
Events

POST /api/events → Create event (organizer only)

GET /api/events → List all events (any logged-in user)

PUT /api/events/:id → Update event (organizer only)

DELETE /api/events/:id → Delete event (organizer only)
---------------------------------------------------------------------------------------------------------
Participants

POST /api/participants/:id/register → Register for event (attendee only)

GET /api/participants/:id/participants → View participants (organizer only)

----------------------------------------------------------------------------------------------------------
Testing with Postman

A Postman Collection is provided in event-management-collection.json.

🔹 Steps to Import & Use

Open Postman

Click Import → select the file event-management-collection.json

The collection will appear as Event Management API

Start with Auth → Register User (Organizer) and Register User (Attendee)

Then use Auth → Login to get a JWT token

Copy the token from login response → go to Postman Variables tab → paste into {{token}}

Now test event creation, update, deletion, and participant registration