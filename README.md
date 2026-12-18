# StayNest

Find apartments, villas and rooms for rent in Kochi, Kerala — browse
listings, filter by locality/rent/type, view details, send an enquiry,
and pay an advance to lock in a home.

> **Current stage: UI only.** There is no backend yet. Pages render
> from demo data in `src/data/` (shaped like future JSON Server
> resources) and flows are simulated in the browser. Real API/auth/
> payment wiring is marked with `TODO(team)` comments — search for
> `TODO(team)` to find every handoff point.

## Run

```bash
npm install
npm run dev      # start the app
npm run build    # production build check
npm run lint     # ESLint (known pre-existing warnings in Login.jsx)
```

Stack: React 19 + Vite + React Router + Tailwind CSS 4 + Lucide icons.

## Routes

| Route | Page |
|---|---|
| `/` | Home (hero search + featured homes) |
| `/properties` | All homes — search, filters, sort, pagination (all in URL params) |
| `/properties/:id` | Property details + enquiry form |
| `/wishlist` | Saved homes |
| `/my-enquiries`, `/my-enquiries/:id` | Enquiries list + details |
| `/checkout/:enquiryId` | Advance payment (demo) |
| `/payment-success` | Payment confirmation |
| `/profile` | Demo profile |
| `/login`, `/register` | Auth placeholders (auth teammate) |
| `/owner/*` | Owner placeholders (owner teammate) |

## Code conventions (please follow these)

**Where things live**

- `src/Pages/` — one file per route/screen (`Customer/`, `Auth/`, `Owner/`)
- `src/Components/UI/` — shared building blocks (Button, Modal, Select,
  FormField, Badge, StatusBadge, EmptyState, Skeleton, Pagination,
  RatingStars, ConfirmationModal). **New shared patterns go here**, not
  copied into pages.
- `src/Components/{Common,Home,Property,Enquiry}/` — feature components
  used across pages (Header, Footer, Hero, PropertyCard, EnquiryForm…)
- `src/data/` — demo data only, until JSON Server arrives
- `src/utils/format.js` — `formatINR`, `formatDate`, `formatDateTime`,
  `getToday`. Import these; don't redefine them per file.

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

**Demo data → JSON Server later**

`dummyProperties` will be replaced by `GET /properties`, demo
enquiries by `GET/POST /enquiries`, etc. Keep new page code reading
from `src/data/` so the swap touches one layer, and keep comments to
`TODO(team)` handoff points only — no narration comments elsewhere.
