# 🎬 Soundtrack Mood Explorer — Frontend

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Version](https://img.shields.io/badge/version-v2.1.2-blue)
[![Frontend CI](https://github.com/Frantisek82/soundtrack-mood-explorer-frontend/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/Frantisek82/soundtrack-mood-explorer-frontend/actions/workflows/frontend-ci.yml)

Frontend application for Soundtrack Mood Explorer, a full-stack portfolio project for discovering and organizing movie soundtracks by mood.

This application allows users to:

- Discover movie soundtracks
- Filter by mood
- View detailed soundtrack information
- Preview tracks via Spotify
- Register & login securely
- Save and manage favorites
- Create and manage custom soundtrack playlists
- View personal profile statistics
- Contact the developer through a built-in contact form

Built as a modern full-stack portfolio project showcasing secure authentication, responsive UI design, accessibility, and REST API integration.

---

## 🚀 Features

- 🎵 Browse movie soundtracks
- 🔍 Search by title, movie or composer
- 🎭 Filter by mood
- ⭐ Persistent favorites
- 🎼 Custom soundtrack playlists
- 👤 Profile statistics
- 📬 Contact form with email delivery
- 🔐 Secure authentication
- 🎧 Spotify preview integration
- ♿ Accessible UI
- 📱 Responsive design
- 🎨 Consistent Heroicons throughout the UI
- ✨ Smooth card hover animations
- ⏳ Improved loading skeletons

---

## 🚀 Deployment

- Frontend: Vercel
- Backend: Vercel
- Database: MongoDB Atlas
- Email: Resend

Authentication uses secure httpOnly cookies with cross-origin support.

---

## 🌐 Live Demo

- **Frontend:** https://soundtrack-mood-explorer-frontend.vercel.app
- **Backend API:** https://soundtrack-mood-explorer-backend.vercel.app

---

## 🔐 Authentication (v1.4.0)

Authentication is now implemented using **httpOnly cookies**:

- Token is stored securely in a cookie (not accessible via JS)
- All requests use `credentials: "include"`
- Protected pages validate auth via backend (`/api/user/me`)
- Logout clears cookie server-side

👉 This replaces the previous `localStorage`-based approach and aligns with production best practices.

---

## 🌐 Browser Compatibility

Verified during development on:

- Google Chrome (Linux)
- Google Chrome (Windows)
- Safari (iOS)

The application is built using modern web standards and is expected to work in other current Chromium-based browsers, but only the browsers listed above have been verified.

### Note

Safari's Intelligent Tracking Prevention (ITP) applies stricter rules to cross-site authentication cookies. Some Safari configurations may require privacy settings to be adjusted during testing.

---

## ⭐ Favorites

- Add and remove favorites
- Persistent across sessions
- Synced with MongoDB
- Real-time UI updates

---

## 🎼 Custom Playlists (v2.1.0)

Authenticated users can organize soundtracks into personalized collections:

- Create playlists with a name and optional description
- View, rename, and delete playlists
- Add soundtracks from the soundtrack detail page
- Prevent duplicate soundtracks within the same playlist
- View playlist soundtrack counts and details
- Remove soundtracks from playlists
- Preview playlist tracks through Spotify
- Access playlists across authenticated sessions
- Use responsive, keyboard-accessible playlist controls

Playlist data is securely associated with the authenticated user and persisted in MongoDB.

---

## 📸 Screenshots

### Explore Page

![Explore Page](docs/screenshots/explore.png)

### Soundtrack Detail

![Detail Page](docs/screenshots/detail.png)

### Favorites Page

![Favorites Page](docs/screenshots/favorites.png)

### Playlists Page

![Playlists Page](docs/screenshots/playlists.png)

### Playlist Detail

![Playlist Detail](docs/screenshots/playlist-detail.png)

### Profile Page

![Profile Page](docs/screenshots/profile.png)

### Contact Page

![Contact Page](docs/screenshots/contact.png)

---

## 🛠 Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Heroicons
- Jest
- React Testing Library
- GitHub Actions
- REST API communication
- Resend
- Vercel

---

## 🌍 Environment Configuration

Development:

```
Backend: http://localhost:3000
```

```
Frontend: http://localhost:3001
```

Production:

```
Backend: https://soundtrack-mood-explorer-backend.vercel.app
```

```
Frontend: https://soundtrack-mood-explorer-frontend.vercel.app
```

---

## 🌍 API Configuration

Development:

```
http://localhost:3000/api
```

Production:

```
https://soundtrack-mood-explorer-backend.vercel.app/api
```

All authenticated requests include:

```
credentials: "include"
```

---

## ▶️ Running the Frontend

```bash
npm install
npm run dev
```

Open:

```
http://localhost:3001
```

---

## 🧪 Testing

This project uses **Jest** and **React Testing Library** for frontend unit testing.

Run the test suite:

```bash
npm test
```

Run the test suite with code coverage:

```bash
npm run test:coverage
```

The automated test suite currently includes:

- Reusable UI components
- Shared service modules
- Utility functions
- Playlist services and reusable playlist components
- Playlist creation, editing, deletion, and soundtrack interactions
- Normal, loading, empty, error, and duplicate-addition scenarios

The current suite contains **17 test suites and 114 tests**.

Current coverage:

- Statements: **96.57%**
- Branches: **94.66%**
- Functions: **93.44%**
- Lines: **97.22%**

Continuous Integration is configured with **GitHub Actions**, which automatically runs ESLint, the complete test suite, standalone TypeScript validation, and the production build on every push and pull request.

---

## 🔄 Continuous Integration

This project uses **GitHub Actions** for Continuous Integration.

On every push and pull request, the workflow automatically:

- Installs project dependencies using `npm ci`
- Runs ESLint validation with `npm run lint`
- Runs the complete Jest test suite
- Runs standalone TypeScript validation with `npx tsc --noEmit`
- Builds the production application with `npm run build`

This helps ensure that all changes are validated before being merged.

---

## 🌱 Seeding the Database

```js
fetch("http://localhost:3000/api/seed", { method: "POST" })
  .then((res) => res.json())
  .then(console.log);
```

---

## 📁 Project Structure

```
src/
├── app/
├── components/
├── lib/
├── services/
├── types/
└── utils/

docs/
└── screenshots/
```

---

## 🏗 Architecture

```text
User
  │
  ▼
Next.js Frontend
  │
  ▼
REST API
  │
  ▼
Next.js Backend
  │
  ▼
MongoDB Atlas
```

---

## 🏷 Version

Current version:

```text
v2.1.2
```

Release notes: [v2.1.2 – iPhone Layout & Navigation Improvements](https://github.com/Frantisek82/soundtrack-mood-explorer-frontend/releases/tag/v2.1.2)

---

## ✨ v2.1.2 Highlights

- 📱 Improved iPhone layouts and responsive navigation
- 🧭 Improved safe-area handling around Safari browser controls
- 📐 Verified portrait and landscape layouts on iPhone Safari
- 🎧 Retained Spotify embedded preview playback on mobile
- 🎨 Verified light and dark themes
- ♿ Verified larger text, zoom, keyboard navigation, and form interactions
- 🧪 Passed ESLint, TypeScript validation, 17 test suites, and 114 tests
- 🚀 Successfully deployed and verified in production

---

## ✨ v2.1.1 Highlights

- 🎨 Improved soundtrack and playlist card-heading contrast in light mode
- 🧹 Resolved frontend ESLint findings without suppressions
- ✅ Added frontend ESLint validation to GitHub Actions
- 🧪 Validated 17 test suites with 114 passing tests
- 🔎 Added standalone TypeScript validation to the CI workflow
- 🚀 Retained automated production-build validation
- 🔒 Maintenance-only release with no new user-facing features

---

## ✨ v2.1.0 Highlights

- 🎼 Custom playlists with full create, view, rename, and delete functionality
- 🎵 Add and remove soundtracks from persistent playlist collections
- 🔍 Search soundtracks by title, movie, or composer
- 🎭 Combined search and mood filtering
- ⭐ Persistent favorites synchronized with MongoDB
- 👤 Profile statistics dashboard
- 📬 Functional contact form with email delivery
- 📅 Member Since information
- 🎼 Favorite count and most common mood
- 🧩 Reusable StatCard component
- 🔐 Secure authentication using httpOnly cookies
- 🎧 Spotify preview integration
- ♿ Accessible, keyboard-friendly interface
- 📱 Responsive design for desktop and mobile
- 🎨 Consistent Heroicons across reusable UI components
- ✨ Refined soundtrack card hover animations
- ⏳ Improved skeleton loading experience
- ♿ Enhanced accessibility for profile statistics
- 🧪 Automated unit testing for components, services, and utilities
- 🧪 Automated playlist service, component, and interaction testing
- ✅ Continuous Integration with GitHub Actions
- 🚀 Automated production build verification

---

## 🧩 Future Improvements

Future improvements are tracked through GitHub Issues.

Planned enhancements include:

- 🎵 Spotify OAuth integration (currently paused)
- 🤖 AI-powered soundtrack recommendations
- 🎛 Advanced filtering
- 🧪 Expand integration and end-to-end testing

See the GitHub Issues and Milestones for the latest roadmap, planned features, and upcoming releases.

---

## 🗺 Roadmap

### ✅ Completed

- User authentication
- Favorites management
- Responsive navigation
- Soundtrack search
- Mood filtering
- Spotify preview integration
- Reusable EmptyState component
- Improved empty states
- Profile statistics
- Reusable StatCard component
- Contact form
- Email delivery
- Heroicons integration
- Improved card animations
- Enhanced loading skeletons
- Improved statistics accessibility
- Frontend testing infrastructure
- Component unit testing
- Shared service and utility unit testing
- Continuous Integration with GitHub Actions
- Custom playlist creation and management
- Playlist soundtrack organization
- Responsive and accessible playlist interface
- Playlist service, component, and interaction testing
- Playlist documentation and screenshots
- iPhone layout and navigation improvements
- iPhone Safari safe-area handling
- Mobile responsive layout and navigation validation

### 🚧 Planned

- Spotify OAuth integration (currently paused)
- Improve Safari cross-site cookie compatibility
- Advanced filtering
- AI-powered soundtrack recommendations
- Integration testing

See the GitHub Issues tab for the latest roadmap.

---

## 📋 Project Management

Development is managed using GitHub Issues and feature branches.

- Feature requests
- Bug reports
- Roadmap
- Release planning

See the **Issues** tab for current work and future improvements.

---

## 👨‍💻 Author

Frantisek Babinsky,
Full-Stack Developer

Built as a professional portfolio project.
