<a id="readme-top"></a>

<div align="center">

<a href="https://github.com/syedtaj7/admissions.app"><img src="docs/readme/hero.svg" width="100%" alt="Admissions App: From choosing a course to getting the visa, in one place"></a>

<img src="https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React">&nbsp;<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">&nbsp;<img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">

A one-stop platform for students applying abroad, plus admin dashboards for the team running it.

[**Features**](#-features) · [**How it works**](#-how-it-works) · [**Quick start**](#-quick-start)

</div>

<img src="docs/readme/divider.svg" width="100%" alt="">

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🎓 Course finder
Search programs that match your profile.

</td>
<td width="50%" valign="top">

### 💰 Scholarships
A scholarship finder backed by a Supabase table.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🛂 Visa and language prep
Visa information and language test preparation pages.

</td>
<td width="50%" valign="top">

### 📍 Application tracker
Keep track of where each application stands.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🏢 Agencies and buddies
A directory of agencies and a buddy system to pair students up.

</td>
<td width="50%" valign="top">

### 🤖 AI chatbot
A Gemini chatbot that answers admission questions; blog and knowledge hub too.

</td>
</tr>
</table>

<img src="docs/readme/divider.svg" width="100%" alt="">

## 🧭 How it works

```mermaid
flowchart LR
  S[Student]:::a --> CF[Course finder]:::b
  S --> SC[Scholarships]:::b
  S --> AT[Application tracker]:::b
  S --> CB[AI chatbot]:::b
  CF & SC & AT --> DB[(Supabase)]:::a
  AD[Admin / super admin]:::a --> DB
  classDef a fill:#2563eb22,stroke:#2563eb
  classDef b fill:#f59e0b22,stroke:#f59e0b
```

<img src="docs/readme/divider.svg" width="100%" alt="">

## 🚀 Quick start

```bash
git clone https://github.com/syedtaj7/admissions.app
cd admissions.app
npm install
npm run dev
```

Run the `.sql` files in the repo root on your Supabase project to create the scholarship and blog tables.

<details>
<summary><b>🔐 Environment variables</b></summary>

<br>

| Variable | What it's for |
|---|---|
| `VITE_SUPABASE_URL` | your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | your Supabase anon (public) key |

</details>

<details>
<summary><b>📁 Project structure</b></summary>

<br>

```text
.bolt/
public/                                  # static assets
src/                                     # pages, admin dashboards, chatbot
supabase/
create_scholarships_table_migration.sql
fix_scholarship_permissions.sql
index.html
package.json
setup_blog_posts_table.sql
setup_blog_tabs.sql
setup_guides_table.sql
tailwind.config.js
tsconfig.json
vite.config.ts
vite_netlify.config.ts
```

</details>

<details>
<summary><b>🧱 Tech stack</b></summary>

<br>

<p align="center">
<img src="https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
<img src="https://img.shields.io/badge/Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini">
<img src="https://img.shields.io/badge/styled----components-DB7093?style=for-the-badge&logo=styledcomponents&logoColor=white" alt="styled--components">
</p>

</details>


<img src="docs/readme/divider.svg" width="100%" alt="">

<div align="center">
<sub>Made by <a href="https://github.com/syedtaj7">@syedtaj7</a> · <a href="#readme-top">Back to top ↑</a></sub>
</div>
