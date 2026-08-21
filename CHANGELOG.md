# 📜 Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [v1.3.0] - 2026-08-21

### Added
- **Smart Engagement Analytics:** Added real-time calculation for Engagement Rate (%), Average Likes per Video, Follower-to-Following Ratio, and Friends count.
- **Permissions & Security Inspector:** Added indicators for Duet setting, Stitch setting, Video Download permission, and Comment settings.
- **Commerce & Business Details:** Support for Business account type, Creator Category, and Bio External Links.
- **Profile QR Code Generator:** Interactive modal that creates scannable smartphone QR codes with instant PNG download.
- **HD Avatar Modal:** 1080x1080 high-definition avatar viewer and downloader.
- **Raw JSON Inspector & Exporter:** Collapsible syntax-highlighted JSON viewer with one-click clipboard copy and `.json` file export.

---

## [v1.2.0] - 2026-08-21

### Added
- **Developer Profile & Contacts:** Updated official developer information for **Refat Rahman** with full social links (Website, Facebook, FB Page, GitHub, Instagram, Telegram, WhatsApp).
- **Interactive Developer Card:** Added a dedicated maintainer card in `index.html` with direct social connect buttons.
- **Updated Documentation:** Comprehensive `README.md` with features, setup steps, and REST API documentation.

### Removed
- Cleaned up deprecated scratch files, outdated test scripts, and third-party references.

---

## [v1.1.0] - 2026-08-21

### Added
- **Modern Glassmorphism UI:** Complete frontend overhaul featuring dark mode with TikTok signature neon pink & cyan ambient gradients.
- **One-Click Actions:** Added instant copy buttons for numeric User ID and Profile Link with animated toast notifications.
- **Clickable Profile Link:** Direct external link to the inspected TikTok account.
- **Smart URL Query Parameter:** Added `?input=username` or `?user=username` URL parameter support for instant search on page load.
- **Standalone Node Server (`server.js`):** Zero-dependency local HTTP server for running the application outside Vercel.
- **Dual-Layer Anti-Bot Scraper Engine:** Resilient OpenGraph metadata fallback when TikTok triggers WAF / Slardar anti-scraping challenges.

### Fixed
- Fixed text truncation bug where 19-digit User IDs and long profile names were cut off (`...`).
- Fixed date parsing exceptions for users with custom or missing creation timestamps.
- Fixed profile avatar loading and image error fallbacks.

---

## [v1.0.0] - Initial Release

### Added
- Basic TikTok user info scraper function for Vercel.
- Basic HTML layout and form handler.
