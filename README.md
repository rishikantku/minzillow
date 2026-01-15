# 🏡 MinZillow Plus

A minimal yet polished **single-page real estate search application** built with React.  
Users can browse, sort, paginate, and view property details with modern UI styling, animations, dark mode, and URL routing.

> ⚡ This app is fully static and read-only. Property data is pre-seeded.

---

## ✨ Features

- 🔍 **Search & Browse**
  - Pre-seeded US property listings
  - Responsive grid layout
- 🔄 **Sorting**
  - Sort by price
  - Sort by number of bedrooms
- 📄 **Pagination**
  - Navigate through paginated results
- 🧭 **Routing**
  - Home: `/`
  - Property detail page: `/property/:id`
- 🌙 **Dark / Light Mode**
  - Toggle theme instantly
- 🎨 **Professional UI**
  - Card hover animations
  - Branded header
  - Modern buttons and layout
- 📱 **Responsive Design**
  - Works on desktop, tablet, and mobile

---

## 🧱 Tech Stack

- **React 18**
- **Vite**
- **React Router v6**
- **CSS (custom styling, animations, themes)**

---

## 📁 Project Structure

```
minzillow_plus/
 ├── src/
 │    ├── App.jsx
 │    ├── main.jsx
 │    ├── styles.css
 │
 ├── index.html
 ├── vite.config.js
 ├── package.json
 └── README.md
```

---

## 🚀 Local Setup

### ✅ Prerequisites

- Node.js **v18+ or v20 LTS recommended**
- npm or yarn

Check version:

```bash
node -v
npm -v
```

---

### ▶️ Install & Run

```bash
unzip minzillow_plus.zip
cd minzillow_plus
npm install
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 🌗 Dark Mode

Click the **Dark Mode / Light Mode** button in the header to toggle themes.

---

## 🔗 Routing

| Page | URL |
|------|------|
| Home (Property List) | `/` |
| Property Detail | `/property/:id` |

You can bookmark and directly open property URLs.

---

## 📦 Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Customization Ideas

- Filters (state, price range, bedrooms)
- Real backend API
- Favorites / saved homes
- Map view
- Authentication
- Tailwind / Material UI
- SEO optimization

---

## 📄 License

This project is for educational and demo purposes.
