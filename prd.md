# PRD — URL2Code

## 1. Overview

### Project Name

URL2Code

### Tagline

Paste a URL. Get the Code.

### Description

URL2Code adalah platform berbasis AI yang memungkinkan pengguna mengubah tampilan website menjadi kode frontend yang dapat diedit dan digunakan kembali.

Pengguna cukup memasukkan URL website, kemudian sistem akan mengambil screenshot halaman, menganalisis struktur visual menggunakan AI, dan menghasilkan kode frontend yang semirip mungkin dengan tampilan website tersebut.

Tujuan utama aplikasi adalah membantu developer, UI engineer, freelancer, mahasiswa, dan designer mempelajari implementasi website modern serta mempercepat proses pembuatan landing page.

---

## Problem Statement

Saat ini banyak developer menemukan desain website menarik di internet tetapi kesulitan untuk:

- Memahami struktur layout.
- Mengetahui implementasi frontend.
- Mereplikasi tampilan secara cepat.
- Mengubah desain menjadi kode yang siap digunakan.

Proses manual biasanya memerlukan inspeksi elemen satu per satu yang memakan waktu.

URL2Code menyederhanakan proses tersebut menjadi:

URL → Screenshot → AI Analysis → Code → Preview

---

## Goals

### Business Goals

- Membangun AI SaaS yang dapat digunakan developer.
- Menjadi project portfolio AI + Fullstack.
- Menunjukkan kemampuan integrasi AI, Playwright, dan Next.js.

### User Goals

- Mengubah URL menjadi kode frontend.
- Mendapatkan inspirasi desain.
- Mempercepat proses pembuatan landing page.
- Belajar implementasi website modern.

---

## Target Users

### Primary Users

- Frontend Developer
- Fullstack Developer
- Freelancer
- Mahasiswa Informatika
- UI Engineer

### Secondary Users

- UI Designer
- Startup Founder
- Product Designer

---
testing aja ini 

# 2. Requirements

## Accessibility

Aplikasi dapat diakses melalui browser desktop dan mobile.

## Authentication

Pengguna wajib login untuk menggunakan fitur generate.

## Input Source

Pengguna dapat memasukkan:

- URL Website
- URL Landing Page
- URL Portfolio
- URL SaaS Product

## AI Processing

Sistem harus mampu:

- Mengambil screenshot website.
- Membaca struktur layout.
- Mengidentifikasi section.
- Mengidentifikasi warna dominan.
- Mengidentifikasi typography.
- Menghasilkan kode frontend.

## Output

Sistem menghasilkan:

- Screenshot Website
- Preview Hasil Generate
- Source Code
- Similarity Score

---

# 3. Core Features

## 1. Authentication

### Register

User membuat akun menggunakan:

- Name
- Email
- Password

### Login

User login menggunakan:

- Email
- Password

---

## 2. URL Analyzer

Pengguna memasukkan URL.

Contoh:

https://querix.vercel.app

Sistem melakukan validasi:

- URL valid
- Website dapat diakses
- Tidak mengandung malware

---

## 3. Website Screenshot Engine

Sistem mengambil screenshot menggunakan Playwright.

Data yang dihasilkan:

- Full Page Screenshot
- Page Title
- Meta Description
- Favicon
- Viewport Preview

---

## 4. AI Layout Analysis

AI menganalisis:

### Layout

- Navbar
- Hero
- Features
- Pricing
- Testimonials
- Footer

### Visual Style

- Primary Color
- Secondary Color
- Typography
- Button Style
- Card Style
- Grid Layout

### Components

- Header
- Hero
- CTA
- Forms
- Cards
- Pricing Tables

---

## 5. Code Generator

AI menghasilkan kode:

### Framework

- Next.js 15
- React
- TypeScript
- Tailwind CSS

### Generated Files

- page.tsx
- components/\*
- styles
- assets reference

### Features

- Responsive
- Clean Code
- Reusable Components

---

## 6. Live Preview

User dapat melihat:

- Original Website
- Generated Website

Dalam tampilan split screen.

---

## 7. Code Viewer

Menggunakan Monaco Editor.

Tab:

- TSX
- Tailwind
- Components

Fitur:

- Syntax Highlight
- Copy Code
- Download Code

---

## 8. Similarity Score

Sistem menampilkan:

- Layout Similarity
- Color Similarity
- Component Similarity

Contoh:

85% Match

---

## 9. History

Semua hasil generate disimpan.

Informasi:

- URL
- Screenshot
- Generated Code
- Similarity Score
- Created Date

---

## 10. Dashboard

Menampilkan:

### Overview

- Total Generations
- Total URLs Processed
- Average Similarity Score

### Recent Activities

- Last Generated Projects

---

# 4. User Flow

## Generate Website

1. User Login
2. User membuka Dashboard
3. User memasukkan URL
4. User klik Generate
5. Playwright mengambil screenshot
6. AI menganalisis tampilan
7. AI menghasilkan kode
8. Sistem menyimpan hasil ke database
9. User melihat preview
10. User copy atau download code

---

## View History

1. User membuka History
2. Sistem menampilkan semua project
3. User memilih project
4. User melihat hasil generate sebelumnya

---

# 5. Architecture

```mermaid
sequenceDiagram

participant User
participant Frontend
participant API
participant Playwright
participant Gemini
participant Neon

User->>Frontend: Paste URL
Frontend->>API: Generate Request

API->>Playwright: Capture Screenshot
Playwright-->>API: Screenshot

API->>Gemini: Analyze Screenshot
Gemini-->>API: Generated Code

API->>Neon: Save Project
Neon-->>API: Success

API-->>Frontend: Return Result

Frontend-->>User: Preview + Code
```

---

# 6. Database Schema

```mermaid
erDiagram

users {
 uuid id PK
 string name
 string email
 string password
 datetime created_at
}

projects {
 uuid id PK
 uuid user_id FK
 string title
 string url
 string screenshot_url
 float similarity_score
 string status
 datetime created_at
}

analyses {
 uuid id PK
 uuid project_id FK
 json layout_data
 json style_data
 json component_data
 datetime created_at
}

generated_codes {
 uuid id PK
 uuid project_id FK
 text generated_code
 text prompt
 datetime created_at
}

users ||--o{ projects : owns
projects ||--o{ analyses : has
projects ||--o{ generated_codes : has
```

---

# 7. Pages

## Public

### Landing Page

Sections:

- Hero
- Features
- How It Works
- Pricing
- FAQ
- CTA
- Footer

---

### Login

/login

### Register

/register

---

## Protected

### Dashboard

/dashboard

---

### Generate

/generate

---

### History

/history

---

### Project Detail

/project/[id]

---

### Settings

/settings

---

# 8. Tech Stack

## Frontend

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

## Backend

- Next.js Server Actions
- API Routes

## Database

- Neon PostgreSQL

## ORM

- Drizzle ORM

## Authentication

- Better Auth

## AI

- Gemini 2.5 Flash

## Screenshot Engine

- Playwright

## Code Editor

- Monaco Editor

## Hosting

- Vercel

---

# 9. Environment Variables

```env
DATABASE_URL=

BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

GOOGLE_GENERATIVE_AI_API_KEY=

NEXT_PUBLIC_APP_URL=
```

---

# 10. MVP Scope

Version 1 hanya mencakup:

✅ Authentication

✅ URL Input

✅ Screenshot Website

✅ AI Analysis

✅ Generate Next.js Code

✅ Live Preview

✅ Code Viewer

✅ Copy Code

✅ History

✅ Dashboard

---

# 11. Future Features

### V2

- Export ZIP
- Multi Page Support
- AI Redesign Mode
- Component Extraction
- Dark Mode Detection
- Mobile Screenshot Analysis
- Tailwind Component Export

### V3

- Figma Export
- React Export
- Vue Export
- Nuxt Export
- Full Website Clone Workspace
- Team Collaboration
- Public Templates Marketplace

---

# 12. Success Metrics

- User dapat menghasilkan code dalam < 60 detik.
- Similarity Score rata-rata > 90%.
- Screenshot berhasil dibuat > 95%.
- Generate code berhasil > 90%.
- Preview dapat ditampilkan tanpa error.
- Deployment siap digunakan di Vercel.

# 13. Design System & UI Direction

## Design Philosophy

URL2Code harus terasa seperti produk AI premium kelas startup Silicon Valley, bukan dashboard admin biasa.

Visual experience harus memberikan kesan:

- Futuristic
- Premium
- High-tech
- Modern
- AI-first
- Developer-focused

Referensi visual:

- Linear
- Vercel
- Framer
- Raycast
- Cursor
- Lovable
- Bolt.new
- v0
- Replit AI

---

## Design Theme

Theme utama:

Cyberpunk AI SaaS

Visual style:

- Dark Mode First
- Glassmorphism
- Gradient Mesh
- Neon Glow Effects
- Futuristic Interface
- High Contrast

---

## Color Palette

### Background

Primary Background

```css
#050505
```

Secondary Background

```css
#0B0B0F
```

Card Background

```css
#111118
```

---

### Primary Colors

Electric Purple

```css
#8B5CF6
```

Neon Pink

```css
#EC4899
```

Cyber Cyan

```css
#06B6D4
```

---

### Gradients

Primary Gradient

```css
#8B5CF6 → #EC4899
```

Secondary Gradient

```css
#8B5CF6 → #06B6D4
```

Premium Gradient

```css
#EC4899 → #8B5CF6 → #06B6D4
```

---

## Typography

Headings:

- Geist
- Inter
- Satoshi

Heading Style:

- Extra Bold
- Large Scale
- Tight Spacing

Example:

```txt
Paste a URL.
Get the Code.
```

Body:

- Inter
- 16px
- High readability

Code:

- JetBrains Mono

---

## Layout Rules

Maximum Width

```css
1440px
```

Content Width

```css
1280px
```

Section Padding

```css
120px Vertical
```

Card Radius

```css
24px
```

Button Radius

```css
16px
```

---

## Hero Section

Layout:

Two Column

Left:

- Headline
- Description
- CTA Buttons

Right:

Interactive Visualization

Flow:

```txt
Website URL
↓
Screenshot
↓
AI Analysis
↓
Generated Code
```

---

Headline

```txt
Paste a URL.
Get the Code.
```

Subheadline

```txt
Transform any website into editable Next.js and Tailwind code using AI-powered visual analysis.
```

Primary CTA

```txt
Generate Code
```

Secondary CTA

```txt
Watch Demo
```

---

## Hero Visual

Large futuristic panel showing:

Left Window:

Website Preview

Right Window:

Generated Code

Center:

Animated AI Processing Flow

```txt
URL → Screenshot → AI → Code
```

---

## Cards

Style:

- Glassmorphism
- Soft Blur
- Gradient Borders
- Neon Glow

Hover Effects:

- Lift Animation
- Glow Increase
- Border Highlight

---

## Dashboard Design

Sidebar:

- Floating
- Glassmorphism
- Compact

Main Area:

- Statistics Cards
- Recent Generations
- Similarity Analytics
- Generation History

---

## Animations

Required:

- Smooth Fade In
- Blur Reveal
- Gradient Motion
- Hover Glow
- Floating Elements

Avoid:

- Excessive motion
- Heavy particle effects

---

## Landing Page Sections

1. Hero
2. Trusted by Developers
3. How It Works
4. AI Features
5. Live Demo Preview
6. Similarity Analysis
7. Dashboard Showcase
8. Pricing
9. FAQ
10. Final CTA
11. Footer

---

## Overall Experience

When users first open URL2Code, they should immediately think:

"This looks like a premium AI startup product."

The design should feel worthy of:

- Product Hunt Launch
- YC Startup Demo Day
- Vercel Showcase
- Modern AI SaaS Marketplace

Visual quality target:

10/10 modern SaaS aesthetic.
