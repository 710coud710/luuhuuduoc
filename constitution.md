# aaaprofire Constitution

> Bộ nguyên tắc nền tảng cho dự án **aaaprofire**, website CV & portfolio cá nhân.
> Mọi `spec.md`, `plan.md` và mã nguồn phải tuân thủ tài liệu này. Khi có xung đột, constitution được ưu tiên.

---

## Core Principles

### I. Single Source of Truth cho nội dung

- Toàn bộ **dữ liệu cá nhân** (hồ sơ, kinh nghiệm, kỹ năng, dự án, học vấn, liên kết mạng xã hội, menu điều hướng) nằm duy nhất trong `src/lib/data/profile.ts`.
- Mọi cấu trúc dữ liệu phải có `interface` tương ứng trong `src/lib/types/portfolio.ts`.
- Component **không** hard-code dữ liệu cá nhân (tên, email, số điện thoại, URL GitHub...). Chỉ được viết trực tiếp trong component **UI copy** cố định (tiêu đề section, nhãn nút).
- Cập nhật nội dung CV = sửa file dữ liệu, **không** sửa component.

**Lý do:** chủ sở hữu cập nhật CV thường xuyên. Tách dữ liệu khỏi giao diện giúp việc đó an toàn và nhanh.

### II. Component-Based Architecture phân tầng

Mã nguồn chia thành các tầng với hướng phụ thuộc một chiều:

```
routes/ ──► components/layout/  ──┐
   │                              ├──► components/ui/ ──► stores/
   └──────► components/sections/ ─┘

routes/, layout/, sections/ ──► data/ ──► types/
```

| Tầng                   | Trách nhiệm                                                         | Được phép import               |
| ---------------------- | ------------------------------------------------------------------- | ------------------------------ |
| `routes/`              | Ghép section thành trang, khai báo `<svelte:head>` (title, meta)    | sections, layout, data, stores |
| `components/layout/`   | Khung trang dùng chung (Navbar, Footer)                             | ui, data, stores               |
| `components/sections/` | Khối nội dung theo nghiệp vụ (Hero, About, Experience...)           | ui, data                       |
| `components/ui/`       | Primitive thuần trình bày (Badge, Icon, SectionHeader, ThemeToggle) | ui khác, stores, types         |
| `data/`                | Nội dung tĩnh có kiểu                                               | types, assets                  |
| `stores/`              | Trạng thái toàn cục phía client                                     | —                              |
| `types/`               | Định nghĩa kiểu                                                     | —                              |

- `ui/` **không** import `data/`: primitive nhận mọi thứ qua props.
- Không có import ngược tầng (ví dụ `ui/` import `sections/`).
- Mỗi component một trách nhiệm. Khi một khối giao diện lặp lại từ 2 lần trở lên ở các section khác nhau thì tách thành `ui/`.

### III. Type Safety tuyệt đối

- TypeScript `strict: true`; không dùng `any` nếu không có comment giải thích.
- Mỗi component khai báo `interface Props` và nhận props qua `$props()`.
- Biến thể (variant) và tên icon dùng **union type** (ví dụ `IconName`, `Badge.variant`) để lỗi bị bắt ở compile-time.
- `npm run check` (svelte-check) phải **0 errors, 0 warnings**.

### IV. Svelte 5 Runes là chuẩn duy nhất

- Dự án ép runes mode (`vite.config.ts`). Dùng `$props`, `$state`, `$derived`, `$effect`, `{@render}` + `Snippet`.
- **Cấm** cú pháp legacy: `export let`, `$:`, `<slot>`, `createEventDispatcher`, `svelte/store` cho state mới.
- State toàn cục viết dưới dạng **class có field `$state`** trong file `*.svelte.ts` (mẫu: `src/lib/stores/theme.svelte.ts`) và export một singleton.
- Truy cập `window`/`document`/`localStorage` phải có guard SSR (`typeof document === 'undefined'`) và `try/catch` với storage.

### V. Static-first & Simplicity (YAGNI)

- Website là nội dung tĩnh: **không** backend, **không** database, **không** fetch dữ liệu lúc runtime.
- Không thêm thư viện UI, icon pack hay CSS framework thứ hai. Icon là inline SVG trong `Icon.svelte`; style dùng Tailwind utility.
- Mỗi dependency mới phải ghi lý do trong `plan.md` (mục Complexity Tracking).
- Ưu tiên giải pháp nhỏ nhất giải quyết trọn vấn đề. Xóa code chết thay vì comment-out lâu dài.

### VI. Trải nghiệm nhất quán: Theme, Print, Responsive, Accessibility

Mọi thành phần giao diện mới **bắt buộc**:

1. **Dark mode:** có class `dark:` tương ứng cho màu nền, chữ và viền. Dark mode dựa trên class `.dark` ở `<html>` (`@custom-variant dark` trong `layout.css`).
2. **Print:** hiển thị đúng khi in CV. Phần tử trang trí/điều hướng dùng `print:hidden`; nền dùng `print:bg-white`.
3. **Responsive:** mobile-first, breakpoint `sm`/`md`/`lg` của Tailwind; container chuẩn `mx-auto max-w-5xl px-4 sm:px-6 lg:px-8`.
4. **Accessibility:**
   - SVG trang trí có `aria-hidden="true"`; nút chỉ có icon phải có `aria-label`.
   - Trạng thái toggle có `aria-expanded` hoặc nhãn động.
   - `<nav>` có `aria-label`; ảnh có `alt` mô tả.
5. **Liên kết:** link ngoài dùng `target="_blank" rel="noopener noreferrer"`; `mailto:` và link nội bộ mở cùng tab.
6. **Không nháy theme (FOUC):** script inline trong `src/app.html` áp theme trước khi render. Không được gỡ bỏ hoặc làm nó chạy sau hydrate.

### VII. Quality Gates trước khi commit

Một thay đổi chỉ được coi là xong khi:

- `npm run check`: 0 errors, 0 warnings.
- `npm run lint` (Prettier + ESLint) pass.
- Kiểm tra thủ công trên các route bị ảnh hưởng ở cả light/dark, mobile/desktop, và print preview nếu chạm vào trang CV.

Quy ước code (do Prettier áp dụng): tab, single quote, không trailing comma, `printWidth: 100`, class Tailwind được sắp xếp tự động.

---

## Technology Constraints

| Hạng mục                  | Lựa chọn bắt buộc                                                                               |
| ------------------------- | ----------------------------------------------------------------------------------------------- |
| Framework                 | SvelteKit 3 + Svelte 5 (runes)                                                                  |
| Ngôn ngữ                  | TypeScript (strict)                                                                             |
| Styling                   | Tailwind CSS v4 qua `@tailwindcss/vite`; CSS tùy biến chỉ đặt trong `src/routes/layout.css`     |
| Build tool                | Vite                                                                                            |
| Lint/Format               | ESLint (flat config, `typescript-eslint` type-checked, `eslint-plugin-svelte`) + Prettier       |
| Import alias              | Node subpath imports `#lib/*` (khai báo trong `package.json`), ghi rõ đuôi file `.ts`/`.svelte` |
| Ngôn ngữ nội dung website | Tiếng Anh (`<html lang="en">`)                                                                  |
| Ngôn ngữ tài liệu SDD     | Tiếng Việt, giữ thuật ngữ kỹ thuật tiếng Anh                                                    |

Thay đổi bất kỳ dòng nào trong bảng trên cần sửa constitution (xem Governance).

---

## Development Workflow (Spec-Driven Development)

1. **Constitution** (`constitution.md`): nguyên tắc bất biến, ít thay đổi.
2. **Specify** (`spec.md`): mô tả _cái gì_ và _tại sao_ bằng user story, functional requirement và success criteria. Không nói về công nghệ. Điểm chưa rõ đánh dấu `[NEEDS CLARIFICATION]`.
3. **Clarify:** giải quyết hết `[NEEDS CLARIFICATION]` trước khi lập plan.
4. **Plan** (`plan.md`): mô tả _làm thế nào_: technical context, Constitution Check, cấu trúc file, data model.
5. **Tasks:** chia plan thành các task nhỏ, có thứ tự, kiểm chứng được.
6. **Implement:** code theo task, qua Quality Gates (Nguyên tắc VII).

Quy ước Git:

- Nhánh tính năng: `###-ten-tinh-nang` (ví dụ `002-project-filter`), merge vào `master`.
- Commit message ngắn gọn, thì hiện tại, mô tả thay đổi.

---

## Governance

- Constitution có hiệu lực cao hơn mọi tài liệu và thói quen khác trong dự án.
- **Sửa đổi:** ghi rõ nguyên tắc bị thay đổi, lý do, và ảnh hưởng tới code hiện có. Cập nhật `spec.md`/`plan.md` liên quan trong cùng thay đổi.
- **Versioning (SemVer):**
  - MAJOR: xóa hoặc định nghĩa lại một nguyên tắc theo cách không tương thích.
  - MINOR: thêm nguyên tắc hoặc mở rộng đáng kể một mục.
  - PATCH: sửa câu chữ, làm rõ, không đổi ý nghĩa.
- Mỗi `plan.md` phải có mục **Constitution Check**. Vi phạm chỉ được chấp nhận khi có ghi lý do trong **Complexity Tracking**.

**Version**: 1.0.0 | **Ratified**: 2026-12-18 | **Last Amended**: 2026-12-18
