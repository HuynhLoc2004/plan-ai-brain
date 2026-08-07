# Chức năng: Tối ưu token và nhật ký task báo cáo

- Người thực hiện: Huynh Tan Loc
- Branch: feat/huynh-tan-loc/token-task-reporting
- Trạng thái: đã commit local; chờ remote/PR
- Bắt đầu: 2026-08-07T10:59:35+07:00
- Kết thúc: 2026-08-07T11:00:47+07:00
- Cập nhật gần nhất: 2026-08-07T11:00:47+07:00
- Context budget: vừa ≤12 source files

## Mục tiêu và giá trị người dùng

Giảm context/token cho từng task nhưng vẫn giữ chất lượng thuật toán, đồng thời tạo log tiếng Việt và sơ đồ đủ rõ để báo cáo tiến độ theo chức năng/branch.

## Phạm vi / ngoài phạm vi

- Thêm context budget theo kích thước task.
- Chuẩn hóa feature log tiếng Việt, timestamp, branch, evidence và bước tiếp theo.
- Bắt buộc mô tả chất lượng thuật toán khi logic không hiển nhiên.
- Dùng Mermaid cho flow nhiều bước/trạng thái/nhánh.
- Không log từng edit nhỏ, không copy source vào MD và không tự bịa thời gian.

## Tiêu chí chấp nhận

- [x] Project mới có TASKS registry và feature template tiếng Việt.
- [x] Task nhỏ/vừa có giới hạn file; task lớn phải tách.
- [x] Template có Mermaid flow và giải thích ngắn.
- [x] Template ghi input/output/invariant/edge case/time-space complexity.
- [x] Log chứa thời gian, người, branch, thay đổi, test, quyết định và bước tiếp theo.
- [x] Test, syntax, sync, doctor và package dry-run pass.

## Context plan

- Memory: INDEX, CURRENT, feature này, TASKS.
- Source: `lib/templates.mjs`, `lib/cli.mjs`, hai skill Codex/project và test.
- Test: `test/cli.test.mjs`.
- Lý do vượt budget: không; tổng source nằm trong budget vừa.

## Flow chức năng

```mermaid
flowchart TD
    A[Nhận task] --> B[Đọc INDEX và CURRENT]
    B --> C[Đăng ký TASKS và context budget]
    C --> D[Đọc đúng feature và source liên quan]
    D --> E[Thiết kế thuật toán và flow]
    E --> F[Implement và test]
    F --> G{Đạt acceptance criteria?}
    G -- Không --> H[Ghi evidence và sửa đúng phạm vi]
    H --> F
    G -- Có --> I[Cập nhật log tiếng Việt và CURRENT]
    I --> J[Commit code cùng memory]
```

Giải thích: task được giới hạn context trước khi đọc source; chất lượng được kiểm chứng trước khi ghi báo cáo và commit.

## Thiết kế và contract

- Input: yêu cầu task, state hiện tại, feature liên quan.
- Output: thay đổi đã test cùng log/report cô đọng.
- Module ảnh hưởng: templates, CLI doctor, Codex/project skill và tests.
- Invariant: không đọc file ngoài context plan nếu chưa ghi lý do; không đánh đổi correctness để giải thích ngắn.
- Edge cases: task vượt budget, flow một bước không cần sơ đồ, timestamp không xác định, task chưa test.
- Bảo mật: log không chứa secret, token, request body hoặc dữ liệu nhạy cảm.

## Thuật toán và độ phức tạp

- Phương án: progressive disclosure theo registry/feature và giới hạn file mềm có audit.
- Lý do: giảm context tuyến tính theo phạm vi task nhưng cho phép mở rộng có lý do khi correctness yêu cầu.
- Phương án cân nhắc: giới hạn cứng; loại vì có thể làm thiếu bằng chứng và hạ chất lượng.
- Time complexity: O(R + S), với R là memory liên quan và S là source đã khai báo, không phải toàn repository.
- Space complexity: O(R + S) context đang dùng.
- Ngưỡng scale: task cần >12 source files phải tách hoặc ghi lý do kiến trúc cụ thể.

## Kế hoạch kiểm thử

- Unit/integration: init fixture sinh TASKS và template đúng contract.
- Regression: scanner lớn vẫn giới hạn context; adapter/language/state tests tiếp tục pass.
- Manual: Mermaid hợp lệ và log dùng Tiếng Việt.

## Nhật ký thực hiện

| Thời điểm | Người | Task | Trạng thái | Thay đổi/contract | Test/evidence | Quyết định và bước tiếp theo |
|---|---|---|---|---|---|---|
| 2026-08-07T10:59:35+07:00 | Huynh Tan Loc | token-task-reporting | bắt đầu | Thêm TASKS, template/log/flow và algorithm contract | chưa chạy | Chạy full verification sau implementation |
| 2026-08-07T11:00:26+07:00 | Huynh Tan Loc | token-task-reporting | hoàn tất | Installer sinh task budget, template tiếng Việt, Mermaid và algorithm contract | 3/3 test; syntax, sync, doctor, npm pack pass | Commit code cùng memory; sau đó chờ remote để PR vào develop |
| 2026-08-07T11:00:47+07:00 | Huynh Tan Loc | token-task-reporting | đã commit | Code và memory được commit cùng nhau | `f844dfb` | Cấu hình remote, push branch và mở PR vào develop |
