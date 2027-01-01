# Nguồn lực

[📚 Hướng dẫn đọc](guide.md) · [English](../../trees/resources/README.md) · [🌐 15](../README.md)

[Vườn Địa Đàng](README.md) · [繁體中文](../zh-Hant/README.md) · [Triết học](causes.md)

## Điều gì có thể làm thay đổi một kết quả?

🟡 Trong một vườn cây giả định, nước phải tới đầu ra đã đánh dấu chậm nhất vào lúc bình minh. Giả sử máy bơm cần điện để hoạt động. Một bồn đầy nước đặt trên cao có thể tự cấp nước cho đầu ra đó. Cả hai đường cấp nước dùng chung một van. Đồng hồ đo chính xác hoặc người quan sát độc lập có thể cho biết nước có về trong khoảng thời gian quy định hay không.

Mỗi hàng là một lần thử riêng. Trong mô hình này, kênh quan sát nào đang hoạt động thì theo dõi trọn khoảng thời gian quy định. Trong từng lần thử, chỉ thay đổi yếu tố ở cột giữa.

| Điều kiện giữ nguyên | Thay đổi | Chúng ta có thể kiểm tra được gì? |
| --- | --- | --- |
| Bồn rỗng, van mở, có điện, chỉ có đồng hồ đo | Bật máy bơm | Từ không có nước chuyển sang có nước. |
| Bồn đầy, van mở, có điện, chỉ có đồng hồ đo | Bật máy bơm | Cả hai lần đều có nước. |
| Bồn rỗng, van mở, không có điện, chỉ có đồng hồ đo | Bật máy bơm | Cả hai lần đều không có nước. |
| Bồn đầy, máy bơm được cấp điện và đang chạy, chỉ có đồng hồ đo | Đóng van chung | Từ có nước chuyển sang không có nước. |
| Bồn rỗng, van mở, máy bơm được cấp điện và đang chạy, không có người quan sát | Tháo đồng hồ đo | Lúc đầu biết có nước, sau đó không còn xác định được nước có về hay không. |
| Bồn rỗng, van mở, máy bơm được cấp điện và đang chạy, không có đồng hồ đo | Thêm người quan sát | Từ chưa rõ chuyển sang xác nhận có nước, dù dòng chảy không thay đổi. |

**Kiểm tra riêng bằng chứng.** Ngoài mô hình, nếu chỉ thấy đầu ra không có nước trong chốc lát thì vẫn chưa biết nước có về hay không. Một ghi nhận đáng tin cậy cho thấy có nước trong khoảng quy định là đủ để xác nhận nước đã về ít nhất một lần. Nếu báo cáo khác nói suốt cùng khoảng thời gian đó không hề có nước thì hai báo cáo mâu thuẫn nhau. Các ví dụ trong [bộ kiểm thử](../../research/outcomes/orchard.test.ts) vẫn chỉ rõ mâu thuẫn này. Trường hợp bổ sung này nằm ngoài 64 cấu hình của mô hình.

🟡 [Thêm mốc thời gian](evidence.md) để xem khi nào hai khoảng quan sát không thấy nước có thể bao quát cả đêm.

## Tái hiện thí nghiệm tư duy

[Mô hình](../../research/outcomes/orchard.ts) xét đủ 64 cách bật tắt sáu công tắc. Mô hình ghép cặp các trường hợp chỉ khác nhau ở một công tắc, tạo ra 32 phép so sánh cho mỗi công tắc. Kết quả được suy ra từ các giả định. Ta vẫn chưa biết trong vườn cây thực, mỗi tình huống xảy ra thường xuyên đến mức nào.

Dùng Bun để chạy các lệnh sau từ thư mục gốc của dự án. Các lệnh này đọc ví dụ có sẵn trên máy, không cần gói bên ngoài.

```sh
bun run research/outcomes/orchard.ts
bun test ./research/outcomes ./integrations
```

[Ví dụ về phần mềm](software.md) dùng hai nguồn lực khác nhau. Danh sách đóng góp cho ta biết những vai trò nào đã được ghi nhận. Đồ thị phụ thuộc cho ta biết các gói liên kết với nhau ra sao. Muốn biết cách phần mềm hoạt động có thay đổi không, ta cần chạy thử chức năng liên quan trong những điều kiện tương đương.

❓ Cả hai đường cấp nước trong mô hình này đều phụ thuộc vào cùng một van. Quan sát nào cho thấy chỉ cần một bộ phận hỏng là cả đường chính lẫn đường tưởng như có thể dự phòng đều ngừng hoạt động?

[Thế nào được tính là một kết quả?](outcomes.md) · [繁中原稿](../../六棵樹/資源樹/README.md)
