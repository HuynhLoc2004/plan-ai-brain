# Sổ đăng ký task

| Task | Feature MD | Người thực hiện | Branch | Context budget | Bắt đầu | Kết thúc | Trạng thái | Test/evidence |
|---|---|---|---|---|---|---|---|---|
| token-task-reporting | features/token-task-reporting.md | Huynh Tan Loc | feat/huynh-tan-loc/token-task-reporting | vừa: ≤12 source files | 2026-08-07T10:59:35+07:00 | 2026-08-07T11:00:47+07:00 | committed | `f844dfb`; 3/3 test; syntax, sync, doctor, pack pass |
| creative-motion-ui | features/creative-motion-ui.md | Huynh Tan Loc | feat/huynh-tan-loc/creative-motion-ui | vừa: ≤12 source files | 2026-08-07T11:05:46+07:00 | 2026-08-07T11:08:08+07:00 | committed | `592cf54`; 3/3 test; syntax, sync, doctor, pack pass |

## Quy tắc tiết kiệm token

- Task nhỏ: tối đa 5 source files; task vừa: tối đa 12; task lớn phải tách thành lát dọc có acceptance criteria riêng.
- Đọc INDEX → CURRENT → feature MD → entry/route → dependency trực tiếp → test. Không đọc toàn bộ thư mục hoặc file memory không liên quan.
- Ghi lý do và đường dẫn trước khi vượt budget.
- Chỉ lưu contract, quyết định, evidence và đường dẫn; không sao chép source.
- Cập nhật khi bắt đầu/kết thúc task, có quyết định quan trọng hoặc bàn giao; không log từng edit nhỏ.
