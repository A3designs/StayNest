# StayNest

Find apartments, villas and rooms for rent in Kochi, Kerala — browse
listings, filter by locality/rent/type, view details, send an enquiry,
and pay an advance to lock in a home.

> **Current stage: Redux UI with a local JSON Server.** Shared
> state (properties, wishlist, enquiries, payments, current user)
> lives in Redux, with one file per slice in `src/store/`. JSON Server
> reads and writes `db.json` through `src/api/jsonServer.js`. The database starts
> **empty** — there is no demo or seed data, so every record is created
> through the app. To connect a real backend later, change the
> `baseURL` and endpoint calls in `src/api/jsonServer.js`.

## Run

```bash
npm install
npm run dev:full
npm run dev
npm run server
npm run build
npm run lint
```

`dev:full` runs JSON Server (port 3001) with Vite, `dev` runs Vite
only (lists stay empty), `server` runs JSON Server only, and `build`
and `lint` check the app.

JSON Server writes every change back into `db.json`. To start over,
stop the server and empty the `properties`, `users`, `enquiries` and
`payments` arrays in `db.json` by hand.

## Manual test workflow

Nothing exists until you create it. `/owner/*` is restricted to **owner**
accounts, so you need one owner account (to publish and accept) and one
tenant account (to save, enquire and pay). With `npm run dev:full` running:

1. **Create an owner** — `/register`, fill in your details and choose
   “I want to list a home”. You land on the owner dashboard. Log out via
   the avatar → `/profile` → **Log out**.
2. **Create a tenant** — `/register`, choose “I am looking for a home”.
   Tenants are sent to the home page, and `/owner` bounces them back
   home. Log out again.
3. **Publish a property** — log in as the owner → **Add property**. Add
   one or more photo URLs (“Add another photo”; Photo 1 is the cover)
   and submit. The listing shows on `/`, `/properties` and
   `/owner/properties`, with all photos in the property gallery.
4. **Save to wishlist** — log in as the tenant and tap the heart on a
   property card. The ids are stored on your user record in `db.json`
   and survive a refresh.
5. **Send an enquiry** — open the property and submit the enquiry form.
   It appears under `/my-enquiries`.
6. **Accept the enquiry** — log in as the owner → `/owner/enquiries` →
   open the enquiry → **Accept enquiry**.
7. **Pay the advance** — log in as the tenant → `/my-enquiries` → **Pay
   advance** → pay with UPI or card → confirmation page. **Download
   invoice** opens the print dialog to save the invoice as a PDF; the
   invoice is not shown on screen.
8. **Check `db.json`** — `users`, `properties`, `enquiries` and
   `payments` should each hold the rows you just created.

**Route guards:** logged-out visits to `/wishlist`, `/my-enquiries*`,
`/checkout/*`, `/payment-success`, `/profile` or `/owner/*` redirect to
`/login`, then return to the requested page after logging in. Tenant
accounts are redirected to `/` from `/owner/*`.

Stack: React 19 + Vite + React Router + Tailwind CSS 4 + Lucide icons
+ Redux Toolkit + Axios + JSON Server.

## Routes

| Route | Page |
|---|---|
| `/` | Home (hero search + featured homes) |
| `/properties` | All homes — search, filters, sort, pagination (all in URL params) |
| `/properties/:id` | Property details + enquiry form |
| `/wishlist` | Saved homes |
| `/my-enquiries`, `/my-enquiries/:id` | Enquiries list + details |
| `/checkout/:enquiryId` | Advance payment (login required) |
| `/payment-success` | Payment confirmation + invoice download (login required) |
| `/profile` | Profile, stats and logout (login required) |
| `/login`, `/register` | Login and registration |
| `/owner/*` | Owner dashboard, property CRUD, enquiries (owner accounts only) |

## Code conventions (please follow these)

**Where things live** (one file per purpose — start here when reading the code)

- `src/Pages/` — one file per route/screen (`Customer/`, `Auth/`, `Owner/`)
- `src/Components/Common/` — app-wide pieces (Header, Footer, Preloader,
  and `RouteGuards.jsx` with `RequireLogin` + `RequireOwner`)
- `src/Components/UI/` — shared building blocks (Button, Modal, Select,
  FormField, Badge, StatusBadge, EmptyState, Pagination,
  RatingStars, ConfirmationModal). **New shared patterns go here**, not
  copied into pages.
- `src/Components/{Home,Property,Enquiry,Invoice,Owner}/` — feature
  components used across pages (Hero, PropertyCard, EnquiryForm…)
- `src/store/` — Redux split by feature, one file per slice:
  - `user.js` — login, register, profile, logout, saved session
  - `properties.js` — property list, selectors, create/update/remove
  - `wishlist.js` — saved property ids, loaded from and saved to the user
  - `enquiries.js` — enquiries list, status changes
  - `payments.js` — payments, paying the advance
  - `store.js` — the store, `loadServerData`, and the
    `useAppDispatch` / `useAppSelector` hooks
  Each slice file keeps its actions, selectors and helper functions
  together.
- `src/api/jsonServer.js` — the only file that calls the server, using
  axios (`loadFromServer`, `saveToServer`, `updateOnServer`,
  `deleteFromServer`, `saveSafely`)
- `src/utils/helpers.js` — all small shared helpers: `formatINR`,
  `formatDate`, `formatDateTime`, `getToday`, `getInitials`,
  `ENQUIRY_STATUS`, `buildPropertySnapshot`, `normalizeEmail`,
  `validateLoginForm`, `validateRegisterForm`. Import these; don't
  redefine them per file.

**Naming**

- Component files are PascalCase and match the component (`Button.jsx`)
- Handlers: `handleSubmit`, `handleChange` · Toggles: `toggleX`
- Boolean state reads as a sentence: `isOpen`, `isSaved`, `wishlisted`
- Shared class strings live in `UI/uiClasses.js` (`panelClass`,
  `factTileClass`) and `UI/FormField.jsx` (`inputClass`) — reuse them
  instead of copying long Tailwind chains

**Patterns used across the app**

- **Forms:** one state object + one shared handler —
  `const [form, setForm] = useState({…})`, inputs get `name` +
  `value={form.x}` + `onChange={handleChange}`. See `EnquiryForm.jsx`.
- **List state in the URL:** filters/sort/page on All Properties are URL
  search params (shareable, back-button friendly). Changing any filter
  resets `page` to 1 inside `updateParams`.
- **Resetting state on navigation:** use a `key` (e.g.
  `<PropertyGallery key={property.id} …/>`) instead of effects that sync
  state — remounting resets it cleanly.
- **Styling:** theme tokens only — `primary` `#263F35`, `secondary`
  `#527461`, `sage` `#A8B99F`, cream `background` — defined in
  `src/index.css`. Don't add new hex colours or libraries without
  team discussion. Every interactive element needs a visible
  `focus-visible:ring-sage` and a 44px (`min-h-11`) touch target.
  Use canonical Tailwind v4 class forms — if the editor suggests one
  (e.g. `min-h-17` instead of `min-h-[68px]`, `rounded-4xl` instead of
  `rounded-[2rem]`, `z-70`, `transition-shadow`), take the suggestion.

**Data flow (store → server)** — plain functions, no `createAsyncThunk`
or `createSelector`

- Reads: `App.jsx` calls `loadServerData(dispatch)` once on startup.
  It loads properties, enquiries and payments from JSON Server. The
  slices start empty, so the app works without the server (lists simply
  show empty states).
- Writes: pages call one helper from `src/store/` — `createProperty`,
  `updateProperty`, `removeProperty`, `createEnquiry`,
  `changeEnquiryStatus`, `payAdvance`, `saveProfile` or `saveWishlist`.
  Each helper updates Redux first (instant UI), then saves to JSON
  Server; server errors are logged.
- Login/register: `login(dispatch, email, password)` and
  `register(dispatch, form)` in `user.js` throw an `Error` with a
  ready-to-show message. The page catches it and keeps the message in
  local state (`errorMessage`).
- Wishlist: `saveWishlist(dispatch, currentUser, newIds)` updates the
  wishlist and the user record (`savedPropertyIds`), so it survives a
  refresh. `App.jsx` loads it with `loadWishlist` whenever the user
  changes.
- Selectors are plain functions: `selectAllProperties(state)`,
  `selectEnquiryById(state, id)`, and so on.
- Passwords are plain text in `db.json` for this stage — never stored
  in Redux or localStorage. Password hashing is not implemented yet.
- Keep the code free of comments; make names and small functions
  explain themselves.

## Hooks we use

- `useState` — local UI only (form values, gallery index, toggles, open/closed)
- `useEffect` — timers and listeners only (preloader, Escape key,
  modal focus trap). Never use it to
  copy props/URL params into state; use a `key` to remount a component
  instead (see the gallery in `PropertyView.jsx` and the filter panel
  in `AllProperties.jsx`)
- `useSearchParams` — list/filter state on All Properties and My
  Enquiries (the URL is the source of truth, so links are shareable)
- **Loading:** there are no per-page loading/skeleton states. The only
  loading UI is the app-start `Preloader` in `App.jsx`; lists render
  from the store and show an `EmptyState` when they have no rows yet.
  Don't reintroduce fake timers or skeleton components.
