# 🔥 JavaScript Habit Tracker

A small, dark-themed **habit tracker** that runs entirely in the browser. ✅ Add the habits you want to build, tick them off when they are done, and find them still there the next time you open the page.

Plain **HTML, CSS and JavaScript**. No build step, no dependencies, no account, no tracking. ⚡

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-%23F7DF1C.svg?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Storage-localStorage-0EA5E9.svg?style=for-the-badge" alt="localStorage">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="MIT License">
</p>

## 📚 Table of Contents

- [✨ Features](#-features)
- [📸 Screenshots](#-screenshots)
- [🕹 How to Use](#-how-to-use)
- [🚀 Getting Started](#-getting-started)
- [💾 How Data Is Stored](#-how-data-is-stored)
- [🗂 Structure](#-structure)
- [🛠 Tech Stack](#-tech-stack)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [📬 Connect with Me](#-connect-with-me)

## ✨ Features

- 📝 **Add habits** with the **Add** button or the **Enter** key (up to 80 characters).
- ✔️ **Mark a habit as done** and **undo** it again with one click.
- 🗑 **Delete a habit** with the **✕** button.
- 📊 **Progress bar** on every habit, plus a live **"2 of 5 done"** counter.
- 🪶 **Done habits fade out** and their name is struck through, so open ones stand out.
- ⚠️ **Friendly hint** when you press Add with an empty field, and a message when the list is empty.
- 🔒 **Safe rendering:** habit names are shown as plain text, never run as HTML.
- 💾 **Saved in `localStorage`**: your list survives a reload, and broken saved data can't stop the app from starting.
- 🎨 **Glassmorphism card** on a dark gradient, with Inter font and smooth hover effects.
- 📱 **Responsive layout**: long names wrap inside the card, down to a 390 px phone screen.

## 📸 Screenshots

### 💻 Desktop

| Empty list | Habits added |
| :---: | :---: |
| ![Empty list](./screenshots/desktop-empty.webp) | ![Habits added](./screenshots/desktop-habits.webp) |

| Two habits done | Empty field hint |
| :---: | :---: |
| ![Two habits done](./screenshots/desktop-done.webp) | ![Empty field hint](./screenshots/desktop-empty-submit.webp) |

| A long name, shown as plain text | After deleting a habit |
| :---: | :---: |
| ![Long name](./screenshots/desktop-long-name.webp) | ![After deleting a habit](./screenshots/desktop-deleted.webp) |

### 📱 Mobile (390 px)

| Empty list | Two habits done | Empty field hint | Long name wraps |
| :---: | :---: | :---: | :---: |
| <img src="./screenshots/mobile-empty.webp" alt="Mobile empty list" width="200"> | <img src="./screenshots/mobile-done.webp" alt="Mobile habits done" width="200"> | <img src="./screenshots/mobile-empty-submit.webp" alt="Mobile empty field hint" width="200"> | <img src="./screenshots/mobile-long-name.webp" alt="Mobile long name" width="200"> |

## 🕹 How to Use

1. ✍️ Type a habit into **Enter new habit...**, for example `Read 20 pages`.
2. ➕ Press **Add** or **Enter**. The habit appears in the list with an empty progress bar.
3. ✅ Press **Done** when you have done it today. The bar fills up and the habit is struck through.
4. ↩️ Changed your mind? Press **Undo** to open it again.
5. 🗑 Don't need a habit any more? Press **✕** to delete it.
6. 🔁 Close the tab and come back later: the list is still there.

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Iqbolshoh/javascript-habit-tracker.git
cd javascript-habit-tracker
```

### 2️⃣ Run it

Open `index.html` in a browser. It works straight from disk.

Or serve the folder with any static web server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

It runs as is on GitHub Pages or any static host. The Inter font comes from Google Fonts and falls back to the system font offline.

## 💾 How Data Is Stored

Everything stays in your browser under the `localStorage` key `habits`, as a JSON array:

```json
[
  { "id": 1767225600000, "name": "Read 20 pages", "done": true, "progress": 100 }
]
```

Nothing is sent to a server. If the saved value is ever broken, the app starts with an empty list instead of crashing. To start over, delete your habits or clear the site data in your browser.

## 🗂 Structure

```text
javascript-habit-tracker/
├── index.html      # page layout: header, input, habit list
├── style.css       # dark glassmorphism theme and responsive rules
├── script.js       # add / toggle / delete / render logic and localStorage saving
├── screenshots/    # README images (WebP)
├── LICENSE
└── README.md
```

## 🛠 Tech Stack

- 🧱 **HTML5** for the page structure
- 🎨 **CSS3**: Flexbox, gradients, `backdrop-filter` glass effect, transitions
- ⚙️ **Vanilla JavaScript**: DOM rendering and event handling
- 💾 **Web Storage API** (`localStorage`) for saving habits

## 🤝 Contributing

Contributions are welcome! 💡 A few ideas:

- 🔥 a streak counter for each habit;
- 📅 a daily reset, so habits open again every morning;
- ✏️ editing a habit's name;
- 🌓 a light theme toggle.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit, push and open a pull request.

## 📄 License

[MIT](LICENSE) © 2026 Iqbolshoh Ilhomjonov.

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
