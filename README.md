# 🎵 TikTok Profile Checker & Inspector API

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18%2B-green.svg" alt="Node.js">
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License">
  <img src="https://img.shields.io/badge/UI-TailwindCSS%20Glassmorphism-pink.svg" alt="UI">
  <img src="https://img.shields.io/badge/Maintained%20by-Refat%20Rahman-cyan.svg" alt="Maintainer">
</p>

A fast, lightweight, and modern **TikTok Profile Inspector & REST API** built with Node.js and Tailwind CSS. It extracts complete public account information, statistics, and numeric IDs with intelligent anti-bot WAF fallback support.

---

## ✨ Features

- 👤 **Full Profile Metadata:** Username, Nickname, HD Avatar URL, Bio, Account Creation Date, and Region.
- 🔒 **Account Security Status:** Real-time indicator for Verified badge and Public vs Private accounts.
- 📈 **Real-Time Analytics:** Follower count, Following count, Total Likes/Hearts, and Video count.
- 🛡️ **Anti-Bot WAF Bypass Engine:** Dual-layer scraper that falls back to OpenGraph meta-crawling if TikTok blocks the standard SSR hydration scripts.
- 💎 **Modern Glassmorphism UI:** Dark theme with ambient TikTok glow effects, instant copy buttons for User ID and URLs, and responsive design.
- 🚀 **REST API Support:** Ready for serverless deployment (Vercel) or standalone Node.js server.

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/refatbd/info-tiktok-user.git
cd info-tiktok-user
```

### 2. Start the local server
```bash
npm start
```
*Or directly with Node:*
```bash
node server.js
```

### 3. Open in Browser
Visit **[http://localhost:3000](http://localhost:3000)** to access the web interface.

---

## 📡 API Reference

### Endpoint
```http
GET /tiktok?input={username_or_url_or_id}
```

### Parameters
| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `input` | `string` | **Yes** | TikTok username (`refatbd` or `@refatbd`), full profile URL, or numeric ID. |

### Example Request
```http
GET http://localhost:3000/tiktok?input=refatbd
```

### Example JSON Response (HTTP 200)
```json
{
  "success": true,
  "data": {
    "userInfo": {
      "user": {
        "id": "6861901583945909254",
        "uniqueId": "refatbd",
        "nickname": "Refat Rahman",
        "avatarLarger": "https://p16-common-sign.tiktokcdn.com/...",
        "signature": "Facebook: Fb.com/rjrefat",
        "createTime": "11:29:37 || 18/09/2020",
        "verified": false,
        "privateAccount": false,
        "language": "en"
      },
      "stats": {
        "followerCount": 380,
        "followingCount": 9861,
        "heart": 2187,
        "heartCount": 2187,
        "videoCount": 21,
        "friendCount": 144
      }
    },
    "shareMeta": {
      "title": "Refat Rahman on TikTok",
      "desc": "@refatbd 380 Followers, 9861 Following, 2187 Likes"
    },
    "statusCode": 0
  }
}
```

---

## ☁️ Deployment (Vercel)

This repository includes a `vercel.json` configuration file and is 100% compatible with Vercel Serverless Functions out of the box.

1. Push your repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Deploy! The API route `/tiktok` and frontend `index.html` will be configured automatically.

---

## 👨‍💻 Developer Information

- **Developer:** Refat Rahman
- **Website:** [refat.ovh](https://refat.ovh)
- **Facebook Profile:** [facebook.com/rjrefat](https://www.facebook.com/rjrefat/)
- **Facebook Page:** [facebook.com/fb.refat.ovh](https://www.facebook.com/fb.refat.ovh)
- **GitHub:** [github.com/refatbd](https://github.com/refatbd)
- **Instagram:** [instagram.com/refat_official](https://www.instagram.com/refat_official)
- **Telegram:** [t.me/refatbd](https://t.me/refatbd)
- **WhatsApp:** [+8801747032300](https://wa.me/8801747032300)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
