<<<<<<< HEAD
# Meeting Room Booking System --- Frontend

React/Vite user interface for employee room booking and administrator
workflows.

> **Accuracy note:** This README reflects the project details
> established in our discussions. Exact versions, final route names, API
> paths, and provider-specific settings must be checked against the
> repository. Items marked **VERIFY** are intentionally not guessed.

## 1. Features

-   Login and authenticated application layout.
-   Office and meeting-room selection.
-   Booking availability by room and date.
-   Selection of continuous 30-minute slots.
-   Booking summary, confirmation, and submission.
-   My Bookings with status display/filtering.
-   Dashboard count of today's active bookings.
-   Admin management of offices, rooms, booking overrides, and room
    blocks.
-   Active/inactive status management for offices and rooms.

## 2. Technology

-   React functional components and Hooks
-   Vite
-   React Router
-   Material UI (MUI), MUI X Date Pickers and Data Grid
-   Axios
-   Day.js

**VERIFY:** Exact package versions in `package.json`.

## 3. Architecture

``` text
main.jsx
  |
  v
App.jsx
  +--> BrowserRouter
  +--> AuthProvider / AuthContext
          |
          v
       AppRoutes
          |
          v
       AppLayout
          +--> Header
          +--> Sidebar (authenticated users)
          +--> Current page
          +--> Footer

Page
  |
  v
Reusable components
  |
  v
Service modules
  |
  v
Shared Axios instance / interceptor
  |
  | Authorization: Bearer <JWT>
  v
Spring Boot REST API
```

`BrowserRouter` provides routing context. `AuthProvider` provides shared
authentication state. `AppRoutes` maps URLs to pages. `AppLayout`
renders the common shell. A nested route layout should render its child
using React Router's `<Outlet />`; a layout that receives a `children`
prop renders `{children}` instead.

## 4. Project structure

Logical structure discussed for the project; **VERIFY** actual
filenames.

``` text
frontend/
├── public/
├── src/
│   ├── api/             # Axios instance / API configuration
│   ├── components/      # Header, Footer, Sidebar, dialogs, cards
│   ├── context/         # AuthContext / AuthProvider
│   ├── hooks/           # useAuth and custom hooks
│   ├── pages/           # Login, Dashboard, Availability, Booking, Admin
│   ├── routes/          # AppRoutes and route guards
│   ├── services/        # officeService, roomService, booking services
│   ├── styles/          # CSS
│   ├── theme/           # MUI theme, if configured
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 5. Setup

Prerequisites: Node.js version compatible with the installed Vite
version, npm, and a running backend.

``` bash
cd frontend
npm install
npm run dev
```

Production build and local preview:

``` bash
npm run build
npm run preview
```

Check `package.json` for the authoritative scripts.

## 6. Configuration

Vite exposes browser-side environment variables prefixed with `VITE_`.

Example `.env.example`:

``` dotenv
VITE_API_BASE_URL=http://localhost:8080
```

Example Axios setup:

``` javascript
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" }
});

export default api;
```

**VERIFY:** Actual environment variable name and Axios file. Never put
LDAP bind credentials, database passwords, or JWT signing secrets in
Vite variables: bundled frontend values are visible in the browser.

## 7. Authentication and LDAP flow

``` text
User enters username/password
          |
          v
React Login page
          |
          v
Login service sends credentials to backend over HTTPS
          |
          v
Spring Boot authentication service
          |
          v
LDAP / configured authentication provider
          |
          v
Backend validates credentials and resolves user/role
          |
          v
Backend returns JWT + user details
          |
          v
AuthContext updates authenticated state
          |
          v
Protected routes and API requests become available
```

The frontend does **not** connect directly to LDAP. It collects
credentials and sends them to the backend. LDAP lookup, bind, password
verification, and directory credentials belong exclusively on the
server.

The project discussions included a mock LDAP implementation designed to
be replaceable by real LDAP. **VERIFY before deployment:** whether the
current code is still using mock authentication or a real LDAP provider,
and the exact login request/response contract.

### AuthProvider and useAuth

`AuthProvider` wraps the app and makes authentication state available to
descendants. Components access it through:

``` javascript
const auth = useAuth();
```

Authentication data discussed in the project includes token,
username/LDAP user ID, display name, email, role, and `isAuthenticated`.
**VERIFY** the exact current context shape.

### JWT request header

A shared Axios request interceptor commonly attaches the bearer token:

``` javascript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // use actual project key/source

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
```

**VERIFY:** The actual token storage key and whether the interceptor
reads localStorage or AuthContext. Keep both consistent.

### Protected routes and roles

-   Unauthenticated users are redirected to Login.
-   USER can use normal booking functions.
-   ADMIN can access administration functions.
-   Hiding admin links is only a UI convenience. The backend must
    enforce authorization independently.

Logout should clear the token and user state and return the user to
Login. Do not assume a stateless JWT is invalidated server-side unless
token revocation is implemented.

## 8. Main user flows

### Dashboard

1.  Load offices and show only `active === true` offices in booking
    selectors.
2.  On office selection, load its rooms and show only active rooms.
3.  Load the signed-in user's bookings.
4.  Count today's bookings only when both the date matches and
    `status === "ACTIVE"`.
5.  Navigate to Availability with selected office, room, and booking
    date.

Keep active-only filtering local to booking pages. Admin pages must
still retrieve inactive offices and rooms so they can be
edited/reactivated. Do not silently add the filter inside a shared
service used by admin pages.

### Availability and continuous slots

``` text
Dashboard selection
  -> GET available slots for room/date
  -> display 30-minute slots
  -> user selects a slot
  -> extend only to an adjacent time slot
  -> continue to Booking
```

A selection must be time-contiguous. Checking array indexes alone is
insufficient when booked slots are omitted from the API response. Also
verify:

``` javascript
previousSlot.endTime === nextSlot.startTime
```

The backend must re-check availability during booking creation because
another user may book the room after the availability response was
produced.

### Booking

1.  Receive office, room, booking date, and selected slots through route
    navigation state.
2.  Derive the booking start from the first slot and end from the last
    slot.
3.  Collect meeting details and validate required fields.
4.  Show the confirmation dialog.
5.  Submit one booking request for the overall continuous range.
6.  Display success/error feedback and refresh relevant data.

The discussed backend contract uses an overall `startTime` and
`endTime`; multiple selected half-hour slots form one booking.

### My Bookings

-   Load the signed-in user's bookings.
-   Display booking details and status.
-   Filter statuses such as ACTIVE and CANCELLED.
-   Use distinct status colors, e.g. ACTIVE = success, OVERRIDDEN =
    warning, CANCELLED = error.

### Admin offices and rooms

-   Show both active and inactive records.
-   Use the API primary key returned as `id` where applicable.
-   Prefer Activate/Deactivate or Change Status over physical deletion
    when records have dependent rooms/bookings.
-   Data Grid rows require a unique `id`; use
    `getRowId={(row) => row.id}` only if necessary.

### Room blocking

Admin selects an office and room, opens the block dialog, enters the
required date/time/reason, and submits to the backend. **VERIFY:** exact
DTO fields, API path, and whether blocks are full-day or time-range
based.

## 9. Service layer and API communication

Keep API calls in service modules, not scattered through page
components.

Illustrative Axios service:

``` javascript
export async function getAvailableSlots(roomId, bookingDate) {
  const response = await api.get(
    `/api/rooms/${roomId}/available-slots`,
    { params: { date: bookingDate } }
  );

  return response.data.slots ?? response.data;
}
```

The availability path above was discussed in the project. **VERIFY** the
exact response shape and query parameter in the backend controller.
Other endpoint paths should be taken from the actual backend controllers
rather than inferred.

### Date format

For backend `LocalDate` parameters, send ISO date format:

``` javascript
bookingDate.format("YYYY-MM-DD")
```

Expected example: `2026-07-17`. Do not send a native JavaScript Date
string such as `Fri, 17 Jul 2026 ...`.

## 10. MUI and styling conventions

-   `Card` / `CardContent`: content surfaces.
-   `Typography`: headings and text variants.
-   `TextField`, `Select`, `MenuItem`, `FormControl`: inputs.
-   `Dialog`: confirmation and admin dialogs.
-   `Alert`: feedback.
-   `Chip`: status labels.
-   `DataGrid`: office/room/booking tables.
-   `Box` + flexbox: responsive layouts where Grid sizing has been
    problematic.
-   `sx`: MUI styling prop; `className`: regular CSS class.
-   Use `flexWrap`, `minWidth`, and `flex` to keep filter/dropdown rows
    responsive.

## 11. Loading, errors, and production

Use loading, error, empty, and success states. Wrap async calls in
`try/catch/finally`; avoid nested loading flags that can hide an
outstanding request.

Production checklist:

-   Set the correct `VITE_API_BASE_URL`.
-   Run `npm run build` and deploy `dist/` to the chosen static host/web
    server.
-   Configure HTTPS and backend CORS for the deployed origin.
-   Verify login, token propagation, expiry handling, USER/ADMIN
    restrictions, booking, cancellation, override, and room blocking.
-   Keep all server secrets out of the frontend bundle.

## 12. Verification checklist

-   [ ] Exact package versions and npm scripts.
-   [ ] Actual route and component filenames.
-   [ ] Actual API base URL variable and Axios interceptor.
-   [ ] Actual token storage key and AuthContext fields.
-   [ ] Login endpoint and request/response DTO.
-   [ ] Mock LDAP versus real LDAP mode.
-   [ ] Exact API paths and response shapes for all services.
-   [ ] Production hosting and CI/CD process.
=======
# meeting-scheduler
Front End in ReactJS of Meeting Booking application
>>>>>>> c625ffe19ebc193f4f67f6cf95841820d6026a90
