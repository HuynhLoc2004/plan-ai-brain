# Định hướng UI sáng tạo

Chỉ đọc file này khi task liên quan UI/UX/visual.

## Concept riêng theo sản phẩm

- Ý nghĩa sản phẩm / cảm xúc cần tạo: TBD theo project
- Visual metaphor riêng: TBD
- Layout archetype: editorial / spatial / cinematic / modular / data-dense / playful / custom
- Signature interaction: TBD
- Anti-pattern riêng: centered hero + card grid lặp lại, gradient/glass/glow dùng vô cớ, dashboard template và navigation giống mọi web khác

Mỗi page được phép có composition riêng theo nội dung nhưng phải dùng chung semantic tokens và motion language. Không biến mọi page thành cùng một bố cục thay chữ/hình.

## Design tokens

- Color roles: canvas, surface, text, muted, brand, accent, success, warning, danger
- Typography responsive, spacing, radius, border, shadow và depth scale
- Một icon family thống nhất và quy tắc light/dark/high-contrast

Không dùng một radius cho mọi thứ hoặc để block vuông thô nếu không có chủ ý. Kiểm tra contrast và state color trên toàn bộ page.

## Motion và chiều sâu

- Entry, scroll, page transition, loading/skeleton, hover/focus/press và success/error choreography
- 2D/3D/parallax/scene chỉ dùng khi tăng trải nghiệm hoặc storytelling
- “4D” được hiểu là giao diện phản ứng theo thời gian/state, không phải tuyên bố kỹ thuật giả
- Ưu tiên transform/opacity; không scroll hijacking, chuyển động liên tục gây mệt, layout thrashing hoặc input delay
- Có reduced-motion, static/2D fallback và graceful degradation

## Thư viện

Được cài thư viện project-local nhưng chỉ chọn bộ nhỏ đúng nhu cầu: CSS/Web Animations cho motion nhẹ; Motion/Framer Motion cho component/page transition; GSAP cho timeline phức tạp; Three.js/React Three Fiber cho 3D thật; Rive/Lottie cho vector scene. Không cài tất cả. Trước khi cài phải ghi maintenance, license, bundle cost, SSR compatibility, tree-shaking và lazy-load plan.

## Asset và component integrity

- Dùng SVG/icon family nhất quán; không dùng emoji làm icon giao diện mặc định.
- Kiểm tra mọi image/icon/font path, aspect ratio, alt text, loading/error fallback và theme variant.
- Button, link, form, dialog, navigation và data view phải có normal, hover, focus-visible, active, disabled, loading, success, error và empty states.
- Kiểm tra keyboard order, touch target, clipping/overflow, z-index/portal, focus trap, autofill và nội dung dài/đa ngôn ngữ.
- Không chấp nhận missing image, broken glyph, stretched media, invisible focus, layout shift hoặc control chỉ hoạt động bằng hover.

## Performance budget và QA

- Route JavaScript/media/font budget: đặt theo project
- LCP/CLS/INP target: đặt trước implementation
- Animation: hướng đến 60fps/≤16.7ms khi khả thi
- Heavy scene: lazy-load, pause offscreen/hidden, cap DPR/particles, dispose resource và có 2D fallback
- Test mobile/tablet/desktop/ultrawide, low-end device, slow network, reduced motion, touch/keyboard, page transition, back/forward, refresh/deep link và loading/error/empty/long-content

UI đẹp nhưng thiếu chức năng, lỗi asset, lag hoặc không accessible được xem là fail acceptance criteria.
