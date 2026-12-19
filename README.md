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
npm run lint     # ESLint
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
  FormField, Badge, StatusBadge, EmptyState, Pagination,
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
  Use canonical Tailwind v4 class forms — if the editor suggests one
  (e.g. `min-h-17` instead of `min-h-[68px]`, `rounded-4xl` instead of
  `rounded-[2rem]`, `z-70`, `transition-shadow`), take the suggestion.

**Demo data → JSON Server later**

`dummyProperties` will be replaced by `GET /properties`, demo
enquiries by `GET/POST /enquiries`, etc. Keep new page code reading
from `src/data/` so the swap touches one layer, and keep comments to
`TODO(team)` handoff points only — no narration comments elsewhere.

## Hooks we use

- `useState` — local UI only (form values, gallery index, toggles, open/closed)
- `useEffect` — timers and listeners only (preloader, Escape key,
  scroll-to-top, modal focus trap). Never use it to
  copy props/URL params into state; use a `key` to remount a component
  instead (see the gallery in `PropertyView.jsx` and the filter panel
  in `AllProperties.jsx`)
- `useSearchParams` — list/filter state on All Properties and My
  Enquiries (the URL is the source of truth, so links are shareable)
- **Loading:** there are no per-page loading/skeleton states. The only
  loading UI is the app-start `Preloader` in `App.jsx`; pages render
  demo data immediately. When JSON Server fetching lands, add its
  loading state in the data layer at the existing `TODO(team)` points
  — don't reintroduce fake timers or skeleton components.

## Future logic boundaries (for the logic team)

Shared/server state does not exist yet, by design. When auth, the
wishlist/enquiry store, and JSON Server fetching land, keep them in
one data/store layer consumed through hooks at the existing
`TODO(team)` points (`src/data/`, form submits, checkout) — don't
scatter fetch calls or storage keys across pages. List filter and
pagination state stays in the URL regardless.
