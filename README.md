# CRUD User Management App

[![Next.js](https://img.shields.io/badge/Next.js-16.0.1-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC)](https://tailwindcss.com/)

แอปพลิเคชันจัดการผู้ใช้แบบครบครัน (CRUD) ที่พัฒนาด้วย Next.js และ Tailwind CSS ใช้ API จาก [ReqRes.in](https://reqres.in/)

## 🚀 เริ่มใช้งาน

### ข้อกำหนดเบื้องต้น

- Node.js 18+
- npm หรือ yarn หรือ pnpm

### การติดตั้ง

1. **โคลนโปรเจค**
```bash
git clone <repository-url>
cd crud_users
```

2. **ติดตั้ง Dependencies**
```bash
npm install
```

3. **รัน Development Server**
```bash
npm run dev
```

4. **เปิดเบราว์เซอร์**
```
http://localhost:3000
```

## 📋 API Endpoints ที่ใช้

แอปพลิเคชันนี้ใช้ [ReqRes.in API](https://reqres.in/) ซึ่งเป็น Mock API สำหรับการพัฒนา

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/login` | เข้าสู่ระบบ |
| `POST` | `/api/register` | สมัครสมาชิก |
| `GET` | `/api/users` | ดูรายชื่อผู้ใช้ |
| `GET` | `/api/users/{id}` | ดูข้อมูลผู้ใช้คนเดียว |
| `PUT` | `/api/users/{id}` | แก้ไขข้อมูลผู้ใช้ |
| `DELETE` | `/api/users/{id}` | ลบผู้ใช้ |

### Test Credentials

```
Email: eve.holt@reqres.in
Password: pistol
```

## 🗂️ โครงสร้างโปรเจค

```
crud_users/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page (redirects to login)
│   ├── login/
│   │   └── page.tsx         # Login page
│   ├── register/
│   │   └── page.tsx         # Registration page
│   └── users/
│       ├── page.tsx         # Users list page
│       └── [id]/
│           ├── edit/
│           │   └── page.tsx # Edit user page
│           └── delete/
│               └── page.tsx # Delete user page
├── components/              # Reusable components
├── public/                  # Static assets
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS config
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies
```

## 🎯 วิธีใช้งาน

### 1. เข้าสู่ระบบ
- ไปที่หน้า Login
- ใช้ Email/Password: `eve.holt@reqres.in` / `pistol`
- หรือสมัครสมาชิกใหม่ (จำลอง)

### 2. จัดการผู้ใช้
- **ดูผู้ใช้**: หน้าหลักแสดงรายชื่อผู้ใช้พร้อมรูปภาพ
- **แก้ไขผู้ใช้**: คลิกปุ่ม "Edit" ในแต่ละแถว
- **ลบผู้ใช้**: คลิกปุ่ม "Delete" พร้อมหน้ายืนยัน

## 🛠️ เทคโนโลยีที่ใช้

- **Framework**: [Next.js 16](https://nextjs.org/) - React framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type safety
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS
- **API**: [ReqRes.in](https://reqres.in/) - Mock REST API
- **Font**: [Geist](https://vercel.com/font) - Modern font family

## 📦 Scripts

```bash
# Development
npm run dev          # Start development server

```

## 🔧 การตั้งค่า

### Next.js Configuration

```typescript
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'reqres.in',
        pathname: '/img/faces/**',
      },
    ],
  },
};
```

