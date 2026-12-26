# 🔐 PassOG — Password Manager

PassOG is a simple, responsive password manager web application built with **React + Vite**. It allows users to save, view, edit, and delete website credentials with full **CRUD** support, masked passwords, and one-click copy-to-clipboard functionality.

🌐 **Live Demo (Local Storage version):** [https://pass-og.vercel.app/](https://pass-og.vercel.app/)

---

## ✨ Features

- **Full CRUD Support:** Create, read, update, and delete saved website URLs, usernames, and passwords.
- **Masked Passwords:** Saved passwords are hidden using star (`*`) notation by default.
- **One-Click Copy:** Copy usernames, URLs, or passwords straight to your clipboard with instant toast notifications.
- **Responsive Design:** Built to work smoothly across desktop, tablet, and mobile screens.
- **Animated UI:** Enhanced with Lordicon animated icons and clean Tailwind CSS styling.
- **Quick Repo Access:** Includes a GitHub icon in the navbar that opens the repository in a new tab for contributions.

---

## 🌿 Branch Architecture

This repository is organized into two branches to separate client-side and backend storage:

| Branch | Storage Type | Description |
| :--- | :--- | :--- |
| **`main`** (default) | **Browser Local Storage** | Powers the live Vercel deployment. No backend required. |
| **`withBackend` branch** | **Express.js + MongoDB** | Stores credentials persistently in a MongoDB database via an Express.js API. |

---

## 🛠️ Tech Stack

### Live Version (`main` branch)
- **Framework:** React + Vite (JavaScript)
- **Styling:** Tailwind CSS
- **Unique IDs:** `uuid`
- **Notifications:** React Toastify
- **Icons:** Lordicon (animated icons)

### Backend Branch
- **Server:** Express.js
- **Database:** MongoDB

---

