# Travel Unbounded

A travel company website for **Travel Unbounded**, built with **Next.js (App Router)** and **Tailwind CSS**, with a booking-enquiry API backed by **MongoDB**.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Backend:** Next.js API Routes (`app/api/enquiry/route.js`)
- **Database:** MongoDB (native `mongodb` driver) — works with MongoDB Atlas free tier
- **Icons:** lucide-react
- **Deployment target:** Vercel

## Project Structure

```
travel-unbounded/
├── app/
│   ├── layout.js            # Root layout (Navbar/Footer wrapper), global metadata
│   ├── page.js               # Home page (hero, India/Intl destinations, why-choose-us)
│   ├── about/page.js         # About page (company story, offices)
│   ├── contact/page.js       # Contact/Enquiry page
│   └── api/enquiry/route.js  # POST (create) + GET (list, bonus) enquiry API
├── components/
│   ├── Navbar.js, Footer.js
│   ├── Hero.js
│   ├── DestinationCard.js, DestinationsSection.js
│   ├── WhyChooseUs.js
│   └── BookingForm.js        # Client form with validation + submit states
├── data/destinations.js      # Dummy/static destination data
├── lib/mongodb.js            # MongoDB connection helper
└── .env.example
```

## Setup & Installation (from scratch)

1. **Install Node.js** (v18.18 or newer recommended) if you don't already have it.

2. **Clone / unzip the project**, then install dependencies:

   ```bash
   cd travel-unbounded
   npm install
   ```

3. **Set up MongoDB Atlas (free tier)**:
   - Create a free cluster at https://www.mongodb.com/cloud/atlas
   - Create a database user and allow network access (or `0.0.0.0/0` for testing)
   - Copy your connection string (looks like `mongodb+srv://user:pass@cluster.mongodb.net/`)

4. **Configure environment variables**. Copy the example file and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   `.env.local`:
   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster-url>/
   MONGODB_DB=travel_unbounded
   ```

   `.env.local` is git-ignored — never commit real credentials.

5. **Run the dev server**:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000

6. **Production build** (sanity check before deploying):

   ```bash
   npm run build
   npm start
   ```

## Environment Variables

| Variable       | Description                                  |
| -------------- | --------------------------------------------- |
| `MONGODB_URI`  | MongoDB connection string (Atlas or self-hosted) |
| `MONGODB_DB`   | Database name (defaults to `travel_unbounded`)   |

## API

### `POST /api/enquiry`
Accepts a booking enquiry, validates it **server-side**, and stores it with a `createdAt` timestamp.

Request body:
```json
{
  "fullName": "Jane Doe",
  "countryCode": "+91",
  "contactNumber": "9876543210",
  "email": "jane@example.com",
  "dateOfTravel": "2026-12-01",
  "numberOfPeople": 2,
  "hotelCategory": "Deluxe",
  "numberOfChildren": 0,
  "destinationInterest": "Kerala"
}
```

Responses:
- `201` — `{ success: true, message, id }`
- `400` — `{ success: false, message, errors: { field: message } }`
- `500` — `{ success: false, message }`

### `GET /api/enquiry` (bonus)
Returns the most recent 200 stored enquiries as JSON — could power a simple `/admin` view later.

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Add the environment variables (`MONGODB_URI`, `MONGODB_DB`) in the Vercel project settings.
4. Deploy. Vercel auto-detects Next.js — no extra build config needed.
5. Verify the live enquiry form actually writes to your Atlas cluster (check the `enquiries` collection).

## Assumptions & Notes

- All destination and pricing data is dummy/static, stored in `data/destinations.js`, per the assignment notes.
- Destination images are hotlinked from Unsplash for placeholder purposes.
- The country-code selector on the booking form is a plain dropdown (6 common codes) rather than a third-party phone-input library, to keep the client bundle small — this satisfies the "dropdown" option called out in the spec.
- The contact number is validated as digits-only (6–14 digits) combined with the separately-selected country code, both client-side and server-side.
- No authentication/admin UI was built for `GET /api/enquiry` since it was explicitly listed as an optional bonus — it's a plain JSON endpoint for now.
- Chose the **App Router** (not Pages Router).
