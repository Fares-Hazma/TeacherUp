# TeacherUp

A web platform that connects students with private teachers. Students search for teachers by
subject, grade and teaching type (online / offline), save their favourite teachers and send
lesson requests. Teachers build a public profile, publish their plans and manage the requests
they receive. An admin dashboard controls the platform commission rate and settings.

**Course:** Web Applications - Team Project

## Team

| # | Name | Role |
|---|------|------|
| 1 | فتحي محمد الباز توفيق | Team leader |
| 2 | محمد الهلالي محمد توفيق | Team member |
| 3 | فارس أحمد أسعد إبراهيم حمزة | Team member |

## Demo Video

The full project walkthrough is included in this repository:

https://github.com/user-attachments/assets/0afee6c4-f3b3-47b1-b4f9-1bd0fd5b7b98

Download: [demo.mp4](demo.mp4)

## Idea

Private tutoring is usually arranged through Facebook groups and WhatsApp: no verified teacher
profiles, no clear pricing, and no way to compare teachers by subject, grade, area or teaching
type. TeacherUp turns that into a single structured marketplace:

- Students get one place to search, compare, save and request lessons.
- Teachers get a public profile and a dashboard to manage their plans and requests.
- The platform takes a configurable commission on every completed lesson.

## Features

**Student side**
- Search and filter teachers by subject, grade, teaching type, price and rating
- Teacher public profile with plans, rating and reviews
- Saved (favourite) teachers
- Send lesson requests and follow their status
- Notifications with an unread badge

**Teacher side**
- Teacher registration and login
- Dashboard with incoming requests and earnings
- Plans management (Free / Pro / Premium)
- Public profile editing

**Admin side**
- Admin login
- Commission management (default 10%, configurable) with commission records
- Platform settings

**General**
- Full Arabic / English interface with a language switcher
- Role-based access guard on protected pages
- Responsive layout for mobile, tablet and desktop

## Tech Stack

- HTML5
- CSS3 (custom properties, per-page stylesheets, responsive layer)
- Vanilla JavaScript (no framework)
- Bootstrap 5.3 (layout and components)
- Font Awesome 6 (icons)
- Google Fonts (Cairo for Arabic, Inter for English)

## Project Structure

```
TeacherUp/
├── index.html                  # Landing page
├── pages/                      # 17 inner pages (auth, dashboards, search, admin...)
├── css/
│   ├── variables.css           # Design tokens
│   ├── main.css                # Global styles

A web platform that connects students with private teachers. Students search for teachers by
subject, grade and teaching type (online / offline), save their favourite teachers and send
lesson requests. Teachers build a public profile, publish their plans and manage the requests
they receive. An admin dashboard controls the platform commission rate and settings.

**Course:** Web Applications - Team Project

## Team

| # | Name | Role |
|---|------|------|
| 1 | فتحي محمد الباز توفيق | Team leader |
| 2 | محمد الهلالي محمد توفيق | Team member |
| 3 | فارس أحمد أسعد إبراهيم حمزة | Team member |

## Demo Video

The full project walkthrough is included in this repository:

https://github.com/user-attachments/assets/0afee6c4-f3b3-47b1-b4f9-1bd0fd5b7b98

Download: [demo.mp4](demo.mp4)

## Idea

Private tutoring is usually arranged through Facebook groups and WhatsApp: no verified teacher
profiles, no clear pricing, and no way to compare teachers by subject, grade, area or teaching
type. TeacherUp turns that into a single structured marketplace:

- Students get one place to search, compare, save and request lessons.
- Teachers get a public profile and a dashboard to manage their plans and requests.
- The platform takes a configurable commission on every completed lesson.

## Features

**Student side**
- Search and filter teachers by subject, grade, teaching type, price and rating
- Teacher public profile with plans, rating and reviews
- Saved (favourite) teachers
- Send lesson requests and follow their status
- Notifications with an unread badge

**Teacher side**
- Teacher registration and login
- Dashboard with incoming requests and earnings
- Plans management (Free / Pro / Premium)
- Public profile editing

**Admin side**
- Admin login
- Commission management (default 10%, configurable) with commission records
- Platform settings

**General**
- Full Arabic / English interface with a language switcher
- Role-based access guard on protected pages
- Responsive layout for mobile, tablet and desktop

## Tech Stack

- HTML5
- CSS3 (custom properties, per-page stylesheets, responsive layer)
- Vanilla JavaScript (no framework)
- Bootstrap 5.3 (layout and components)
- Font Awesome 6 (icons)
- Google Fonts (Cairo for Arabic, Inter for English)

## Project Structure

```
TeacherUp/
├── index.html                  # Landing page
├── pages/                      # 17 inner pages (auth, dashboards, search, admin...)
├── css/
│   ├── variables.css           # Design tokens
│   ├── main.css                # Global styles
│   ├── components/             # Shared components (navbar)
│   ├── pages/                  # One stylesheet per page
│   └── responsive.css          # Media queries
├── js/
│   ├── config.js               # Commission rate + calculation helpers
│   ├── auth-guard.js           # Role-based page protection
│   ├── language.js             # AR / EN translations
│   ├── navbar.js, main.js, search.js
│   ├── data/teachers.js        # Seed teacher data
│   └── pages/                  # One script per page
├── assets/                     # Images, icons, fonts
└── demo.mp4                    # Project demo video
```

## How to Run

The project is a static front-end application and needs no build step or server.

1. Clone the repository:

   ```
   git clone https://github.com/Fares-Hazma/TeacherUp.git
   ```

2. Open `index.html` in a browser, or serve the folder locally:

   ```
   python -m http.server 8000
   ```

   then open `http://localhost:8000`.

## Data & Storage

The current version is front-end only. All state is persisted in the browser's `localStorage`:
student and teacher accounts, lesson requests, saved teachers, notification state, teacher plans
and the admin commission rate. Seed teacher data lives in `js/data/teachers.js`.

## Commission Logic

The platform commission is handled in `js/config.js`:

- `defaultCommissionRate` = 10%
- The admin can change the rate from the settings page (stored in `localStorage`)
- `calculateCommission(price)` and `calculateTeacherEarnings(price)` are used wherever a lesson
  price is displayed

## Next Step

The current version covers the front end. The next step is the backend (PHP + MySQL) to add
authentication, real data persistence and the full lesson lifecycle.
