# Chức năng: Creative motion UI guardrails

- Người thực hiện: Huynh Tan Loc
- Branch: feat/huynh-tan-loc/creative-motion-ui
- Trạng thái: đã commit local; chờ remote/PR
- Bắt đầu: 2026-08-07T11:05:46+07:00
- Kết thúc: 2026-08-07T11:08:08+07:00
- Cập nhật gần nhất: 2026-08-07T11:08:08+07:00
- Context budget: vừa ≤12 source files

## Mục tiêu và giá trị người dùng

Giúp Codex tạo UI đẹp, sống động, có bản sắc riêng theo từng chủ đề; đầy đủ chức năng và không mang vẻ template/AI-generated, đồng thời giữ hiệu năng, accessibility và asset integrity.

## Phạm vi / ngoài phạm vi

- Concept/layout/token/motion riêng theo sản phẩm và khác nhau giữa page.
- Cho phép chọn thư viện animation/3D phù hợp, không giới hạn máy móc.
- Page transition, loading, scroll, micro-interaction và component states đầy đủ.
- Kiểm tra image/icon/font/form/button đến chi tiết nhỏ.
- Performance budgets, reduced-motion, low-end và 2D fallback.
- Không bắt mọi web dùng 3D; không cài nhiều thư viện trùng nhiệm vụ; không dùng hiệu ứng che chức năng.

## Tiêu chí chấp nhận

- [x] Project mới có DESIGN chỉ được load cho UI task.
- [x] Có anti-generic/anti-template rules và page composition riêng.
- [x] Có semantic tokens và motion language đồng nhất.
- [x] Có library decision cho CSS/Motion/GSAP/Three/R3F/Rive/Lottie.
- [x] Có asset/component state integrity checklist.
- [x] Có performance/accessibility/reduced-motion/2D fallback.
- [x] Full verification pass.

## Context plan

- Memory: INDEX, CURRENT, TASKS, feature này, UX/DESIGN.
- Source: templates, CLI doctor, Codex/project skill, experience-design reference, test.
- Lý do vượt budget: không.

## Flow chức năng

```mermaid
flowchart TD
    A[Nhận UI task] --> B[Hiểu sản phẩm và user journey]
    B --> C[Chọn visual metaphor và layout archetype]
    C --> D[Định nghĩa semantic tokens và motion language]
    D --> E{Motion đơn giản hay immersive?}
    E -- Đơn giản --> F[CSS/Web Animations hoặc Motion]
    E -- Timeline phức tạp --> G[GSAP có lý do]
    E -- 3D thật --> H[Three/R3F lazy-load + 2D fallback]
    F --> I[Implement component/page states]
    G --> I
    H --> I
    I --> J[Kiểm tra asset, responsive, accessibility]
    J --> K[Đo performance trên máy yếu/mạng chậm]
    K --> L{Đạt budget và đủ chức năng?}
    L -- Không --> M[Giảm hiệu ứng/tối ưu/fallback]
    M --> J
    L -- Có --> N[Ghi evidence và bàn giao]
```

## Thiết kế và contract

- Input: chủ đề, brand, audience, content hierarchy, framework và performance constraints.
- Output: UI system có concept riêng, functional states, motion và evidence QA.
- Invariant: đẹp không được làm mất chức năng, readability, keyboard/touch hoặc responsiveness.
- Edge cases: reduced motion, GPU yếu, slow network, missing asset, nội dung dài, back/forward/deep link.
- Bảo mật: asset/library đáng tin cậy, không nhúng key vào client, không log dữ liệu nhạy cảm.

## Thuật toán và độ phức tạp

- Phương án: progressive enhancement theo capability/performance tier.
- Lý do: giữ trải nghiệm giàu hình ảnh trên máy mạnh nhưng vẫn ổn định trên máy yếu.
- Time/space: phụ thuộc scene; phải đo frame time, bundle và memory, không giả định.
- Ngưỡng: scene vượt JS/media/frame budget phải lazy-load, giảm DPR/particle hoặc chuyển 2D fallback.

## Kế hoạch kiểm thử

- Installer sinh DESIGN đúng contract.
- Regression test toàn bộ CLI/scanner/adapter.
- Syntax, sync, doctor và package dry-run.

## Nhật ký thực hiện

| Thời điểm | Người | Task | Trạng thái | Thay đổi/contract | Test/evidence | Quyết định và bước tiếp theo |
|---|---|---|---|---|---|---|
| 2026-08-07T11:05:46+07:00 | Huynh Tan Loc | creative-motion-ui | bắt đầu | Thêm DESIGN, UI library/asset/motion/performance contract | chưa chạy | Chạy full verification |
| 2026-08-07T11:07:47+07:00 | Huynh Tan Loc | creative-motion-ui | hoàn tất | DESIGN và Codex UI workflow đã được nhúng vào installer | 3/3 test; syntax, sync, doctor, pack pass | Commit code cùng memory |
| 2026-08-07T11:08:08+07:00 | Huynh Tan Loc | creative-motion-ui | đã commit | Code và memory được commit cùng nhau | `592cf54` | Cấu hình remote, push branch và mở PR vào develop |
