# Implementation Plan: _(chưa có feature)_

**Branch**: _TBD_ | **Date**: _TBD_ | **Spec**: [spec.md](spec.md) | **Constitution**: [constitution.md](constitution.md)

> Chưa có feature mới nào được lên kế hoạch. Các mục **Summary**, **Phases** và **Complexity Tracking** để trống, điền khi bắt đầu feature đầu tiên.
> Phần **Technical Context**, **Kiến trúc hiện tại** và **Project Structure** ghi lại hiện trạng (baseline, commit `a59ed68`) để mọi plan sau dùng làm điểm xuất phát.

---

## Summary

_Trống._

---

## Technical Context

| Mục                   | Giá trị hiện tại                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------- |
| **Language/Version**  | TypeScript 6 (strict), Svelte 5.59 (runes mode bắt buộc)                                          |
| **Framework**         | SvelteKit 3.4 (cấu hình trong `vite.config.ts`, không có `svelte.config.js`)                      |
| **Styling**           | Tailwind CSS 4.3 qua `@tailwindcss/vite`; plugin `@tailwindcss/typography` đã cài nhưng chưa dùng |
| **Build**             | Vite 8                                                                                            |
| **Runtime**           | Node 26                                                                                           |
| **Adapter**           | `@sveltejs/adapter-auto`, chưa chốt nền tảng triển khai                                           |
| **Rendering**         | SSR lúc runtime + hydrate. Chưa bật `prerender`                                                   |
| **Storage**           | Không có. Dữ liệu tĩnh trong `src/lib/data/profile.ts`. Theme lưu trong `localStorage['theme']`   |
| **Testing**           | Chưa có (không có Vitest/Playwright)                                                              |
| **Lint/Format**       | ESLint 10 (flat config, type-checked) + Prettier 3 (plugin svelte, tailwindcss)                   |
| **Target Platform**   | Trình duyệt hiện đại, desktop và mobile, có hỗ trợ in                                             |
| **Project Type**      | Web app tĩnh một project (không tách frontend/backend)                                            |
| **Performance Goals** | _Chưa định nghĩa_                                                                                 |
| **Constraints**       | Không backend, không fetch runtime, không thư viện UI ngoài (Constitution V)                      |
| **Scale/Scope**       | 4 route, 13 component, 1 file dữ liệu, 1 store                                                    |

---

## Kiến trúc hiện tại (Baseline)

### Sơ đồ tầng

```
┌──────────────────────────────────────────────────────────────────┐
│ src/app.html   shell HTML + inline script chống nháy theme        │
└──────────────────────────────────────────────────────────────────┘
                               │
┌──────────────────────────────────────────────────────────────────┐
│ routes/+layout.svelte                                             │
│   layout.css · favicon · <title>/<meta> mặc định · nền trang trí  │
│   Navbar (ẩn ở "/")  ·  <main>{children}</main>  ·  Footer        │
│   $effect → theme.init()                                          │
└──────────────────────────────────────────────────────────────────┘
        │              │                 │                 │
   routes/+page   about/+page      projects/+page     contact/+page
   (Home: avatar,  Hero, About,     ProjectsSection    ContactSection
   3 route cards,  Experience,
   ThemeToggle)    Skills, Education
        │              │                 │                 │
        └──────────────┴────────┬────────┴─────────────────┘
                                ▼
            components/sections/*  ·  components/layout/*
                                │
                ┌───────────────┼──────────────────┐
                ▼               ▼                  ▼
        components/ui/*    data/profile.ts    stores/theme.svelte.ts
        Badge, Icon,            │
        SectionHeader,          ▼
        ThemeToggle       types/portfolio.ts
```

### Luồng dữ liệu

1. `profile.ts` export các hằng số có kiểu: `profile`, `navItems`, `skillGroups`, `experiences`, `projects`, `education`.
2. Section, layout và route **import trực tiếp** các hằng số này (static import, được bundle lúc build). Không có `load()` function và không có `+page.ts`/`+server.ts`.
3. Primitive trong `ui/` chỉ nhận props (`variant`, `name`, `title`...) và không biết tới dữ liệu.

### Luồng theme

1. **Trước khi render body:** script inline trong `app.html` đọc `localStorage['theme']`. Nếu chưa có thì đọc `prefers-color-scheme`, rồi gắn class `dark` lên `<html>`.
2. **Sau hydrate:** `+layout.svelte` gọi `theme.init()` trong `$effect` để đồng bộ `$state` với class đang có.
3. **Khi toggle:** `ThemeState.toggle()` đổi `$state`, bật/tắt class `dark`, ghi `localStorage` (có `try/catch`).
4. **Styling:** `@custom-variant dark (&:where(.dark, .dark *))` trong `layout.css` cho phép dùng `dark:` của Tailwind.

### Luồng in CV

- Nút "Print CV" trong `Navbar.svelte` gọi `window.print()`.
- Variant `print:` ẩn Navbar, Footer, ThemeToggle, nền trang trí và thu gọn padding section. `@media print` trong `layout.css` ép nền trắng.

### Điều hướng

- Link nội bộ dùng thẻ `<a>` thường (SvelteKit client-side routing). `<body data-sveltekit-preload-data="hover">` tải trước dữ liệu khi hover.
- Rule `svelte/no-navigation-without-resolve` đang bị tắt bằng comment trong các file có link, vì chưa dùng `resolve()` từ `$app/paths`.
- Import nội bộ dùng **Node subpath imports** `#lib/*` (trong `package.json`) thay cho `$lib`, kèm đuôi file `.ts`/`.svelte`.

---

## Constitution Check (baseline)

| Nguyên tắc                   | Trạng thái  | Ghi chú                                                                                                                                                       |
| ---------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| I. Single Source of Truth    | ✅ Đạt      | Toàn bộ dữ liệu cá nhân nằm trong `profile.ts`                                                                                                                |
| II. Component phân tầng      | ✅ Đạt      | `ui/` không import `data/`; không có import ngược tầng                                                                                                        |
| III. Type Safety             | ✅ Đạt      | `npm run check`: 0 errors, 0 warnings                                                                                                                         |
| IV. Svelte 5 Runes           | ✅ Đạt      | Không còn cú pháp legacy                                                                                                                                      |
| V. Static-first & Simplicity | ⚠️ Một phần | Còn code comment-out ở `+page.svelte`, `HeroSection.svelte`, `about/+page.svelte`, `profile.ts`, `layout.css`; `@tailwindcss/typography` cài nhưng không dùng |
| VI. Theme/Print/A11y         | ⚠️ Một phần | Xem spec G-01 → G-06                                                                                                                                          |
| VII. Quality Gates           | ❌ Chưa đạt | `prettier --check` lỗi ở `HeroSection.svelte`, `Icon.svelte`, `skills-lock.json`. ESLint pass                                                                 |

---

## Ghi nhận kỹ thuật (đầu vào cho các plan sau)

Đây không phải kế hoạch, chỉ là danh sách để chọn khi lập feature:

- **TD-01**: `npm run lint` đang fail (Prettier, 3 file). `skills-lock.json` ở root chưa được ignore trong `.prettierignore`.
- **TD-02**: `.npmrc` đặt `engine-strict=true` nhưng `package.json` không có trường `engines`, nên cài đặt này không có tác dụng.
- **TD-03**: Subpath `#lib` trỏ tới `./src/lib/index.js` (file thật là `index.ts`). Barrel `src/lib/index.ts` không được import ở đâu.
- **TD-04**: Nội dung hoàn toàn tĩnh nhưng chưa bật `prerender` và chưa chọn adapter cụ thể. Phụ thuộc vào spec Q8.
- **TD-05**: `README.md` vẫn là template mặc định của `sv`.
- **TD-06**: Chưa có test tự động nào.
- **TD-07**: Ảnh đại diện chưa khai báo `width`/`height`, có nguy cơ layout shift (CLS).

---

## Project Structure

### Documentation

```
constitution.md     # Nguyên tắc dự án
spec.md             # Đặc tả (what/why)
plan.md             # File này (how)
tasks.md            # (chưa có) sinh từ plan khi bắt đầu feature
```

### Source Code (hiện tại)

```
src/
├── app.html                     # Shell HTML + script chống nháy theme
├── app.d.ts                     # Khai báo kiểu App namespace (trống)
├── lib/
│   ├── index.ts                 # Barrel re-export types + data (chưa dùng)
│   ├── assets/
│   │   ├── favicon.svg
│   │   └── langdu.jpg           # Ảnh đại diện
│   ├── types/
│   │   └── portfolio.ts         # Profile, SocialLink, SkillGroup, ExperienceItem,
│   │                            # ProjectItem, EducationItem, NavItem
│   ├── data/
│   │   └── profile.ts           # Nguồn dữ liệu duy nhất
│   ├── stores/
│   │   └── theme.svelte.ts      # ThemeState ($state) + singleton `theme`
│   └── components/
│       ├── ui/                  # Primitive, chỉ nhận props
│       │   ├── Badge.svelte         # variant: neutral | accent | success
│       │   ├── Icon.svelte          # Inline SVG, IconName union
│       │   ├── SectionHeader.svelte # eyebrow / title / subtitle
│       │   └── ThemeToggle.svelte   # showLabel?
│       ├── layout/
│       │   ├── Navbar.svelte        # Menu desktop + mobile, GitHub, Print CV
│       │   └── Footer.svelte        # Social links + copyright
│       └── sections/            # Đọc dữ liệu từ data/
│           ├── HeroSection.svelte       # #top
│           ├── AboutSection.svelte      # #about
│           ├── ExperienceSection.svelte # #experience
│           ├── SkillsSection.svelte     # #skills
│           ├── EducationSection.svelte  # #education
│           ├── ProjectsSection.svelte   # #projects
│           └── ContactSection.svelte    # #contact
└── routes/
    ├── layout.css               # Tailwind entry, dark variant, grid pattern, print
    ├── +layout.svelte           # Khung chung
    ├── +page.svelte             # /
    ├── about/+page.svelte       # /about
    ├── projects/+page.svelte    # /projects
    └── contact/+page.svelte     # /contact
static/
└── robots.txt                   # Allow all
```

### Source Code (thay đổi theo feature)

_Trống. Liệt kê file thêm/sửa/xóa khi có feature._

---

## Phase 0: Research

_Trống._

## Phase 1: Design & Contracts

_Trống. Data model thay đổi (nếu có) ghi tại đây, đối chiếu với `types/portfolio.ts`._

## Phase 2: Task Planning

_Trống. Sinh `tasks.md` từ plan này._

---

## Complexity Tracking

> Chỉ điền khi Constitution Check có vi phạm cần chấp nhận.

| Vi phạm | Lý do cần thiết | Phương án đơn giản hơn đã bị loại vì |
| ------- | --------------- | ------------------------------------ |
| _—_     | _—_             | _—_                                  |
