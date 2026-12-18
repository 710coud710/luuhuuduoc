# Feature Specification: Personal CV & Portfolio Website (Baseline)

**Feature ID**: `000-baseline`
**Branch**: `master`
**Created**: 2026-12-18
**Status**: Draft. Dựng ngược (reverse-engineered) từ mã nguồn hiện có ở commit `a59ed68`.
**Input**: "Phân tích tổng thể kiến trúc trang web và mô tả lại thành spec theo Spec-Driven Development."

> Tài liệu này mô tả **cái gì** và **tại sao**, không mô tả công nghệ. Chi tiết kỹ thuật nằm ở `plan.md`.
> Nguyên tắc bắt buộc nằm ở `constitution.md`.

---

## Tổng quan

**aaaprofire** là website CV và portfolio cá nhân của một Software Developer. Mục tiêu:

1. Cho nhà tuyển dụng xem nhanh hồ sơ, kinh nghiệm, kỹ năng và học vấn dưới dạng **CV trực tuyến**.
2. Cho xem các **dự án kèm link mã nguồn** để đánh giá năng lực thực tế.
3. Cung cấp **kênh liên hệ** rõ ràng.
4. Cho phép **in hoặc lưu CV thành PDF** trực tiếp từ trình duyệt.

**Người dùng mục tiêu:** nhà tuyển dụng / HR, technical lead đánh giá ứng viên, đối tác tiềm năng. Nội dung hiển thị bằng tiếng Anh.

### Sơ đồ trang (Sitemap)

| Đường dẫn   | Tên        | Nội dung chính                                                                            |
| ----------- | ---------- | ----------------------------------------------------------------------------------------- |
| `/`         | Home       | Ảnh đại diện, họ tên, vai trò, 3 thẻ điều hướng (About, Projects, Contact), nút đổi theme |
| `/about`    | About (CV) | Thông tin cá nhân, giới thiệu, kinh nghiệm, kỹ năng, học vấn                              |
| `/projects` | Projects   | Danh sách thẻ dự án, link GitHub và demo                                                  |
| `/contact`  | Contact    | Thẻ liên hệ: GitHub, LinkedIn, Email                                                      |

Thành phần dùng chung:

- **Thanh điều hướng:** hiện ở mọi trang **trừ Home**. Gồm menu, đổi theme, link GitHub, nút "Print CV", và menu thu gọn trên mobile.
- **Footer:** hiện ở mọi trang. Gồm link mạng xã hội và dòng bản quyền có năm hiện tại.

---

## User Scenarios & Testing _(mandatory)_

### User Story 1: Nhà tuyển dụng xem CV trực tuyến (Priority: P1)

Nhà tuyển dụng mở trang About để đọc toàn bộ hồ sơ: thông tin cá nhân, mục tiêu nghề nghiệp, lịch sử làm việc, kỹ năng và học vấn.

**Why this priority:** đây là giá trị cốt lõi của website. Thiếu nó, site không còn là CV.

**Independent Test:** truy cập `/about` và đọc được đầy đủ 5 khối thông tin mà không cần trang nào khác.

**Acceptance Scenarios:**

1. **Given** khách truy cập `/about`, **When** trang tải xong, **Then** thấy lần lượt: khối thông tin cá nhân (ảnh, họ tên, biệt danh, vai trò, địa điểm, email, số điện thoại, ngày sinh), khối giới thiệu, kinh nghiệm, kỹ năng, học vấn.
2. **Given** một mục kinh nghiệm, **When** hiển thị, **Then** có vị trí, công ty, địa điểm, thời gian, mô tả, danh sách thành tựu và các công nghệ đã dùng.
3. **Given** một mục học vấn không có phần chi tiết, **When** hiển thị, **Then** phần chi tiết bị ẩn và không để lại khoảng trống thừa.

---

### User Story 2: Khách định hướng từ trang chủ (Priority: P1)

Khách vào trang chủ, nhận ra ngay đây là ai và làm nghề gì, rồi chọn đi tới About, Projects hoặc Contact.

**Why this priority:** trang chủ là điểm vào mặc định. Điều hướng sai làm mất người xem ngay từ đầu.

**Independent Test:** từ `/`, click lần lượt 3 thẻ và tới đúng trang.

**Acceptance Scenarios:**

1. **Given** khách mở `/`, **When** trang hiển thị, **Then** thấy ảnh đại diện, họ tên, vai trò và 3 thẻ About / Projects / Contact. Không có thanh điều hướng trên cùng.
2. **Given** khách ở trang con bất kỳ, **When** dùng thanh điều hướng, **Then** đi được tới Home, About, Projects, Contact.
3. **Given** màn hình mobile, **When** bấm nút menu, **Then** menu mở ra, nút đổi nhãn thành "Close menu". **When** chọn một mục, **Then** menu tự đóng.

---

### User Story 3: Xem dự án và mã nguồn (Priority: P2)

Technical lead xem các dự án tiêu biểu và mở repository GitHub để đánh giá code.

**Why this priority:** chứng minh năng lực thực tế, nhưng chỉ có giá trị sau khi người xem đã quan tâm tới CV.

**Independent Test:** truy cập `/projects`, mỗi thẻ có link GitHub mở được.

**Acceptance Scenarios:**

1. **Given** khách mở `/projects`, **When** trang hiển thị, **Then** mỗi dự án có tên, vai trò, mô tả, các công nghệ và link "Source GitHub".
2. **Given** dự án được đánh dấu nổi bật, **When** hiển thị, **Then** có nhãn "Featured".
3. **Given** dự án có link demo, **When** hiển thị, **Then** có link "Live Demo". Nếu không có link demo thì không hiện link này.
4. **Given** khách bấm "Source GitHub", **When** link mở, **Then** mở trong tab mới và không làm mất trang hiện tại.

---

### User Story 4: Liên hệ (Priority: P2)

Nhà tuyển dụng muốn liên lạc qua email, LinkedIn hoặc GitHub.

**Why this priority:** chuyển sự quan tâm thành hành động. Thông tin liên hệ cũng đã có ở About và Footer nên đây là kênh bổ sung.

**Independent Test:** truy cập `/contact`, bấm từng thẻ và tới đúng đích.

**Acceptance Scenarios:**

1. **Given** khách mở `/contact`, **When** trang hiển thị, **Then** thấy một thẻ cho mỗi kênh, gồm tên kênh và username (hoặc URL nếu không có username).
2. **Given** khách bấm thẻ Email, **When** hành động xảy ra, **Then** ứng dụng email mặc định mở ra, và trình duyệt **không** mở tab mới.
3. **Given** khách bấm thẻ GitHub hoặc LinkedIn, **When** hành động xảy ra, **Then** trang đích mở trong tab mới.

---

### User Story 5: In hoặc lưu CV thành PDF (Priority: P3)

Nhà tuyển dụng muốn lưu CV thành PDF để chuyển cho người khác.

**Why this priority:** tiện ích bổ sung. Người xem vẫn đọc được CV mà không cần in.

**Independent Test:** ở `/about`, bấm "Print CV" và xem bản xem trước khi in.

**Acceptance Scenarios:**

1. **Given** khách ở trang có thanh điều hướng, **When** bấm "Print CV" (desktop hoặc trong menu mobile), **Then** hộp thoại in của trình duyệt mở ra.
2. **Given** bản in, **When** xem trước, **Then** không có thanh điều hướng, footer, nút bấm hay hình nền trang trí. Nền trắng, chữ tối, kể cả khi đang ở dark mode.

---

### User Story 6: Đổi giao diện sáng/tối (Priority: P3)

Khách muốn xem ở chế độ sáng hoặc tối theo sở thích.

**Why this priority:** cải thiện trải nghiệm, nhưng không ảnh hưởng tới nội dung.

**Independent Test:** bấm nút theme, tải lại trang, và kiểm tra theme được giữ nguyên.

**Acceptance Scenarios:**

1. **Given** khách lần đầu vào và hệ điều hành đang ở dark mode, **When** trang tải, **Then** hiển thị dark mode ngay từ khung hình đầu tiên, không nháy sáng.
2. **Given** khách bấm nút đổi theme, **When** bấm, **Then** toàn bộ giao diện đổi theme và nhãn hoặc icon của nút cập nhật theo.
3. **Given** khách đã chọn theme, **When** quay lại site sau đó, **Then** theme đã chọn được giữ, ưu tiên hơn cài đặt hệ điều hành.
4. **Given** trình duyệt chặn lưu trữ cục bộ, **When** đổi theme, **Then** vẫn đổi được trong phiên hiện tại và không phát sinh lỗi.

---

### Edge Cases

- **Thiếu dữ liệu tùy chọn:** không có ảnh đại diện, số điện thoại, link demo, chi tiết học vấn hoặc username mạng xã hội. Giao diện phải ẩn phần tương ứng, không hiện ảnh vỡ hay dòng trống. _(Hiện tại số điện thoại và ảnh đại diện chưa xử lý trường hợp thiếu, xem mục Gap.)_
- **JavaScript bị tắt:** nội dung vẫn đọc được. Đổi theme, menu mobile và nút in không hoạt động, nên trên mobile không có cách điều hướng ngoài Footer.
- **Bấm "Print CV" ở `/projects` hoặc `/contact`:** trình duyệt sẽ in trang hiện tại, không phải CV. Xem câu hỏi Q5.
- **Nhiều dự án hoặc kỹ năng:** lưới thẻ và nhãn tự xuống dòng, không tràn ngang.
- **Màn hình hẹp (360px):** không xuất hiện thanh cuộn ngang.

---

## Requirements _(mandatory)_

### Functional Requirements

**Điều hướng và bố cục**

- **FR-001**: Hệ thống PHẢI có 4 trang: Home, About, Projects, Contact.
- **FR-002**: Trang Home PHẢI hiển thị ảnh đại diện, họ tên, vai trò và 3 lối vào About / Projects / Contact. Trang Home KHÔNG hiển thị thanh điều hướng.
- **FR-003**: Các trang con PHẢI có thanh điều hướng cố định ở đầu trang, gồm menu, nút đổi theme, link GitHub và nút in CV.
- **FR-004**: Trên mobile, menu PHẢI thu gọn thành nút mở/đóng. Menu tự đóng sau khi chọn mục.
- **FR-005**: Mọi trang PHẢI có footer gồm link mạng xã hội và dòng bản quyền có năm hiện tại.

**Nội dung CV**

- **FR-006**: Trang About PHẢI hiển thị theo thứ tự: thông tin cá nhân → giới thiệu → kinh nghiệm → kỹ năng → học vấn.
- **FR-007**: Kỹ năng PHẢI được nhóm theo danh mục, ví dụ Frontend & UI, Backend & API, Tools & Workflow.
- **FR-008**: Trang Projects PHẢI hiển thị mỗi dự án kèm link mã nguồn. Nhãn "Featured" và link demo chỉ hiện khi có dữ liệu.
- **FR-009**: Trang Contact PHẢI hiển thị mỗi kênh liên hệ thành một thẻ có thể bấm.
- **FR-010**: Mọi nội dung cá nhân PHẢI lấy từ một nguồn dữ liệu duy nhất. Cập nhật CV không cần sửa giao diện.

**Liên kết**

- **FR-011**: Link ra site bên ngoài PHẢI mở tab mới một cách an toàn, không cho trang đích truy cập trang gốc. Link email và link nội bộ mở cùng tab.

**Theme**

- **FR-012**: Hệ thống PHẢI hỗ trợ theme sáng và tối. Mặc định theo cài đặt hệ điều hành nếu người dùng chưa chọn.
- **FR-013**: Lựa chọn theme PHẢI được lưu giữa các lần truy cập và áp dụng trước khi trang hiển thị, không nháy.

**In ấn**

- **FR-014**: Người dùng PHẢI in hoặc lưu được CV thành PDF bằng một nút bấm.
- **FR-015**: Bản in PHẢI loại bỏ điều hướng, footer, nút bấm và nền trang trí, và luôn dùng nền trắng.

**SEO và metadata**

- **FR-016**: Mỗi trang PHẢI có tiêu đề riêng theo mẫu `<Trang> — <Họ tên>`. Trang chủ dùng `<Họ tên> (<Tên hiển thị>) — Portfolio`.
- **FR-017**: Site PHẢI có meta description và cho phép công cụ tìm kiếm thu thập toàn bộ nội dung.

**Accessibility**

- **FR-018**: Mọi nút chỉ có icon PHẢI có nhãn cho trình đọc màn hình. Icon trang trí PHẢI bị ẩn khỏi trình đọc màn hình. Ảnh PHẢI có mô tả thay thế.

### Key Entities

| Entity             | Ý nghĩa                     | Thuộc tính chính                                                                                                                                                                |
| ------------------ | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Profile**        | Hồ sơ chủ sở hữu (duy nhất) | họ tên, biệt danh, tên hiển thị, vai trò, địa điểm, ngày sinh, số điện thoại*, ảnh đại diện*, link CV*, trạng thái tìm việc, đoạn giới thiệu (nhiều đoạn), danh sách SocialLink |
| **SocialLink**     | Một kênh liên hệ            | nhãn, URL, loại icon (github / linkedin / mail / globe), username*                                                                                                              |
| **SkillGroup**     | Nhóm kỹ năng                | tên danh mục, danh sách kỹ năng                                                                                                                                                 |
| **ExperienceItem** | Một vị trí công việc        | vị trí, công ty, thời gian, địa điểm, mô tả, thành tựu[], công nghệ[]                                                                                                           |
| **ProjectItem**    | Một dự án                   | tên, mô tả, vai trò, công nghệ[], link GitHub, link demo*, nổi bật*                                                                                                             |
| **EducationItem**  | Một mục học vấn             | trường, bằng cấp, thời gian, chi tiết*                                                                                                                                          |
| **NavItem**        | Một mục điều hướng          | nhãn, đường dẫn                                                                                                                                                                 |

\* = không bắt buộc

---

## Success Criteria _(mandatory)_

### Measurable Outcomes

> Các chỉ số dưới đây là **mục tiêu**. Những chỉ số ghi "chưa đo" cần được kiểm chứng.

- **SC-001**: Từ trang chủ, khách tới được About, Projects hoặc Contact trong **1 click**, và tới thông tin liên hệ trong **≤ 2 click**.
- **SC-002**: Nhà tuyển dụng lưu được CV thành PDF trong **≤ 3 thao tác** (bấm Print CV → chọn "Save as PDF" → Lưu). Bản in không chứa phần tử điều hướng hay trang trí.
- **SC-003**: Tải lại trang khi đã chọn dark mode: **0 lần nháy** theme sáng.
- **SC-004**: Ở mọi độ rộng từ **360px đến 1440px**, cả 4 trang không xuất hiện thanh cuộn ngang.
- **SC-005**: Cập nhật bất kỳ thông tin CV nào chỉ cần sửa **1 file dữ liệu** và **0 component**.
- **SC-006**: Điểm Lighthouse Accessibility **≥ 95** trên cả 4 trang _(chưa đo)_.
- **SC-007**: **100%** link ra ngoài mở tab mới với `rel` an toàn.

---

## Assumptions

- Website có **một chủ sở hữu duy nhất**. Nội dung ít thay đổi và được sửa trực tiếp trong mã nguồn, không cần CMS hay trang quản trị.
- Khách truy cập chủ yếu là nhà tuyển dụng, có thể là người nước ngoài, nên nội dung dùng **tiếng Anh**.
- Khách dùng trình duyệt hiện đại có bật JavaScript. Khi không có JavaScript, site chỉ cần đọc được nội dung.
- Thông tin cá nhân đang hiển thị công khai (email, số điện thoại, ngày sinh) là do chủ sở hữu chủ động chọn. Xem Q4.

---

## Clarifications _(cần chủ sở hữu trả lời)_

- **Q1** `[NEEDS CLARIFICATION]`: Link GitHub của các dự án trỏ tới tài khoản `github.com/luuhuuduoc/...`, còn link GitHub trong hồ sơ là `github.com/710coud710`. Tài khoản nào đúng? 3 dự án hiện có là dự án thật hay dữ liệu mẫu?
- **Q2** `[NEEDS CLARIFICATION]`: Tên trường ở phần học vấn đang là placeholder ("University / College of Information Technology"). Tên chính xác là gì?
- **Q3** `[NEEDS CLARIFICATION]`: Tên công ty trong kinh nghiệm ("Product Development Team", "Independent / Open-Source Projects") đã là bản cuối chưa?
- **Q4** `[NEEDS CLARIFICATION]`: Có giữ công khai **số điện thoại** và **ngày sinh** trên web không? Nếu giữ, ngày sinh nên hiển thị dạng nào (hiện là `2002-10-07`)?
- **Q5** `[NEEDS CLARIFICATION]`: Nút "Print CV" ở `/projects` và `/contact` nên in trang hiện tại, chuyển sang in trang About, hay ẩn đi?
- **Q6** `[NEEDS CLARIFICATION]`: Trường "link CV" (hiện là `#about`) và "trạng thái tìm việc" ("Open to new opportunities") đang có trong dữ liệu nhưng không hiển thị ở đâu. Nên bổ sung tính năng (nút tải CV PDF, badge trạng thái) hay bỏ hai trường này?
- **Q7** `[NEEDS CLARIFICATION]`: Trang chủ có các khối đang bị comment-out (badge trạng thái/địa điểm, nút GitHub/Email). Có khôi phục không?
- **Q8** `[NEEDS CLARIFICATION]`: Site sẽ triển khai ở đâu và dùng tên miền nào? Câu trả lời ảnh hưởng tới SEO (canonical, Open Graph, sitemap).

---

## Gap: Hiện trạng so với spec

Các điểm code hiện tại **chưa đáp ứng** spec, là đầu vào cho các feature tiếp theo:

| Mã   | Mô tả                                                                                                    | Liên quan          |
| ---- | -------------------------------------------------------------------------------------------------------- | ------------------ |
| G-01 | Khối thông tin cá nhân luôn hiện dòng số điện thoại và luôn render ảnh đại diện, kể cả khi thiếu dữ liệu | Edge Cases, FR-006 |
| G-02 | Thanh điều hướng không đánh dấu trang đang xem (thiếu `aria-current`/active state)                       | FR-003, FR-018     |
| G-03 | Icon `phone` và `calendar` thiếu `aria-hidden="true"`                                                    | FR-018             |
| G-04 | Chưa có Open Graph / social preview, sitemap, canonical URL                                              | FR-017, Q8         |
| G-05 | Nút "Print CV" ở các trang không phải CV in sai nội dung                                                 | FR-014, Q5         |
| G-06 | Link "Live Demo" luôn mở cùng tab. Nếu demo là site bên ngoài thì vi phạm quy tắc mở tab mới             | FR-011, SC-007     |
| G-07 | Tiêu đề trang chủ lặp tên ("Luu Huu Duoc (Luu Huu Duoc) — Portfolio") vì họ tên trùng tên hiển thị       | FR-016             |

---

## Out of Scope

- Blog, bài viết, CMS, trang quản trị.
- Form liên hệ có gửi dữ liệu về server, hoặc bất kỳ backend nào.
- Đa ngôn ngữ (VI/EN).
- Analytics và theo dõi người dùng.
