# Plan AI Brain

> Bộ nhớ dự án local, tiết kiệm token cho Codex, Claude, Gemini, GitHub Copilot và các coding agent đọc được `AGENTS.md`.

[![npm version](https://img.shields.io/npm/v/plan-ai-brain.svg)](https://www.npmjs.com/package/plan-ai-brain)
[![license](https://img.shields.io/npm/l/plan-ai-brain.svg)](LICENSE)

Plan AI Brain giúp AI hiểu một web project, lập kế hoạch và tiếp tục công việc qua nhiều phiên mà không phải đọc lại toàn bộ source. Nó tạo một bản đồ code có giới hạn, lưu quyết định và tiến độ bằng Markdown local, rồi chỉ dẫn AI mở đúng phần liên quan đến task hiện tại.

## Cài và chạy

Yêu cầu Node.js 20 trở lên. Chạy lệnh này ngay trong thư mục project:

```bash
npm install --save-dev plan-ai-brain
```

Sau đó mở Codex, Claude, Gemini, GitHub Copilot hoặc AI bạn đang dùng tại đúng thư mục project và gửi **trong khung chat của AI**:

```text
1
```

`1` không phải lệnh terminal. AI sẽ kích hoạt Project Brain, hỏi AI/model đang dùng nếu chưa cấu hình và chỉ cài adapter tương ứng.

## AI sẽ làm gì?

| Trạng thái project | Hành vi |
|---|---|
| Project trống | Hỏi ý tưởng hoặc đề xuất ba hướng sản phẩm khác biệt; chưa tạo feature branch khi ý tưởng chưa được chốt |
| Project đã có code | Tạo bản đồ source có giới hạn, nhận diện frontend/backend/full-stack và lập plan bám theo code hiện tại |
| Project đã có memory | Tiếp tục feature gần nhất từ dấu vết local thay vì đọc lại toàn bộ repository |
| Repo nguồn Plan AI Brain | Tiếp tục phát triển package/skill; không coi thiếu Git remote là blocker của công việc local |

Trong quá trình làm việc, AI ghi delta của ý tưởng, scope, quyết định, feature flow, test evidence và điểm tiếp tục vào file Markdown phù hợp. Memory được đọc theo nhu cầu; không nạp mọi file vào context của từng task.

## Điểm chính

- Bounded code discovery: ưu tiên manifest, route/entry, dependency trực tiếp và test liên quan.
- Task context budget: task lớn phải chia thành lát dọc thay vì đọc source lan man.
- Dẫn dắt project mới từ ý tưởng, người dùng, quy mô, công nghệ đến acceptance criteria.
- Hỗ trợ frontend, backend và full-stack bằng reading lane riêng.
- Web động admin-first cho nội dung nghiệp vụ cần vận hành; không biến admin thành nơi chạy code tùy ý.
- Guardrail cho secret, API authorization, validation, query, test, UI responsive, deploy và rollback.
- Feature log bằng Tiếng Việt, có branch, owner, timestamp, Mermaid flow và evidence phù hợp báo cáo.
- Git flow đề xuất: work branch → `develop` → release PR → `main`.

Đây là workflow và guardrail cho coding AI, không phải cam kết rằng mọi output tự động an toàn hoặc đúng tuyệt đối. Production vẫn cần review và test theo rủi ro thực tế.

## Privacy mặc định

Plan AI Brain giữ memory và provider instruction ở máy local. Khi khởi tạo, package quản lý các block trong `.gitignore` và `.dockerignore` để loại:

- `.ai-brain/`
- skill/adapter của Codex, Claude, Gemini và Copilot
- `AGENTS.md`, provider instruction
- `.env*` thật, log, dependency/cache và artifact không cần thiết

Nếu project cũ đã track các file này, chạy:

```bash
npx plan-ai-brain privacy --untrack
```

Lệnh trên chỉ bỏ file private khỏi Git index, không xóa bản local. `.env.example` an toàn vẫn được phép commit. Không nhập API key, npm token, OTP hoặc secret vào chat/Markdown.

## Các lệnh

```bash
npx plan-ai-brain init
npx plan-ai-brain configure --ai codex --model "your-model"
npx plan-ai-brain upgrade
npx plan-ai-brain sync
npx plan-ai-brain status
npx plan-ai-brain doctor
npx plan-ai-brain privacy --untrack
```

| Lệnh | Công dụng |
|---|---|
| `init` | Khởi tạo hoặc bổ sung những file memory còn thiếu |
| `configure` | Chọn `codex`, `claude`, `gemini`, `copilot` hoặc `other`; chỉ cài adapter đã chọn |
| `upgrade` | Cập nhật runtime/adapter do package quản lý, giữ nguyên memory và adapter người dùng đã chỉnh |
| `sync` | Làm mới bản đồ code sau thay đổi cấu trúc đáng kể |
| `status` | Hiển thị feature, branch và bước tiếp tục hiện tại |
| `doctor` | Kiểm tra memory bắt buộc và độ mới của code map |
| `privacy --untrack` | Giữ file local nhưng loại chúng khỏi Git index |

Nếu npm lifecycle script bị tắt, chạy thủ công:

```bash
npx plan-ai-brain init
```

Thiết lập không tương tác:

```bash
npx plan-ai-brain init --yes --name "your-name" --role developer
npx plan-ai-brain configure --ai codex --model "your-model" --language vi
```

## Cập nhật

Người dùng cập nhật bản mới nhất bằng:

```bash
npm install --save-dev plan-ai-brain@latest
npx plan-ai-brain upgrade
npx plan-ai-brain sync
npx plan-ai-brain doctor
```

Memory hiện có được giữ nguyên; package không xóa lịch sử project. Maintainer phải tăng version trước mỗi lần publish vì version npm đã phát hành là bất biến:

```bash
npm version patch
npm publish --access public
```

Trước publish, `prepublishOnly` tự chạy `npm run release:check`: test source, kiểm tra tarball thật, cài vào project sạch, xác minh CLI/adapter/privacy và yêu cầu `doctor` đạt.

## Phát triển local

```bash
npm test
npm run check
npm run release:check
```

Package npm: [plan-ai-brain](https://www.npmjs.com/package/plan-ai-brain) · License: [MIT](LICENSE)
