# Chức năng: <tên>

- Người thực hiện: TBD
- Branch: TBD
- Trạng thái: đề xuất
- Bắt đầu: TBD (ISO 8601 + timezone)
- Kết thúc: TBD
- Cập nhật gần nhất: TBD
- Context budget: nhỏ ≤5 / vừa ≤12 / lớn=tách task

## Mục tiêu và giá trị người dùng

TBD

## Phạm vi / ngoài phạm vi

TBD

## Tiêu chí chấp nhận

- [ ] TBD

## Context plan

- Memory cần đọc: INDEX, CURRENT, file này
- Source dự kiến: TBD
- Test dự kiến: TBD
- Lý do nếu vượt budget: không

## Flow chức năng

```mermaid
flowchart TD
    A[Người dùng bắt đầu] --> B[Hệ thống xử lý]
    B --> C{Hợp lệ?}
    C -- Có --> D[Hoàn tất]
    C -- Không --> E[Hiển thị lỗi an toàn]
```

Giải thích ngắn: TBD. Cập nhật theo flow thật, không vẽ kiến trúc giả.

## Thiết kế và contract

- Input: TBD
- Output: TBD
- API/data/module bị ảnh hưởng: TBD
- Invariant: TBD
- Edge cases: TBD
- Bảo mật/quyền hạn: TBD

## Thuật toán và độ phức tạp

- Phương án chọn: TBD
- Lý do: TBD
- Phương án đã cân nhắc: TBD
- Time complexity: TBD
- Space complexity: TBD
- Ngưỡng scale/điểm cần đo: TBD

Không chọn thuật toán kém chỉ để giải thích dễ. Ưu tiên đúng, đơn giản vừa đủ, đo được và phù hợp dữ liệu thực tế.

## Kế hoạch kiểm thử

- Unit: TBD
- Integration: TBD
- E2E/manual: TBD
- Performance/security/accessibility: TBD

## Nhật ký thực hiện

| Thời điểm | Người | Task | Trạng thái | Thay đổi/contract | Test/evidence | Quyết định và bước tiếp theo |
|---|---|---|---|---|---|---|
| TBD | TBD | TBD | bắt đầu | TBD | chưa chạy | TBD |

Chỉ log khi bắt đầu/kết thúc task, có quyết định quan trọng, thay đổi contract hoặc bàn giao. Không log từng lần sửa nhỏ và không tự bịa thời gian.
