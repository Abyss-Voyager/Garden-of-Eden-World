# Mười hai quả và một cái tên có thể bị lãng quên

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/outcomes/harvest.md) · [🌐 15](../README.md)

↪ [Hai bài tập chỉ cần giấy bút](desk.md)

**🟡 Bài tập trên giấy** · [繁體中文](../../research/outcomes/十二顆果實.md) · [Đọc lời tựa](preface.md) · [Toán học](mathematics.md) · [Kinh tế](economy.md)

🟡 [Nếu ta chỉ thấy sản lượng khi cả nhóm cùng làm thì sao?](evidence.md) Hãy để ngỏ những cách kết hợp chưa thử.

> Mười năm nữa, ta vẫn có thể chỉ ra chỗ đã sửa. Liệu ta có tìm được người đã sửa chỗ ấy không?

## Hãy bắt đầu từ nước

Trong ví dụ đầu tiên, ai cũng có thẻ. Ba người chia nhau ba việc, một người trồng cây, một người dẫn nước bằng ống và một người gánh nước. Dù kết hợp thế nào cũng phải có người trồng cây. Ta muốn biết mỗi cách kết hợp có thể cho bao nhiêu quả. Mỗi phương án đều xét cùng một vụ thu hoạch 12 quả.

| Cách cấp nước sau khi trồng cây | Trồng cây | Dẫn nước | Gánh nước |
| --- | ---: | ---: | ---: |
| Chỉ có cách dẫn nước bằng ống là hiệu quả | 6 | 6 | 0 |
| Dùng riêng cách nào trong hai cách cũng đủ tưới cả vườn | 8 | 2 | 2 |
| Phải dùng cả hai cách thì cây mới cho quả | 4 | 4 | 4 |
| Chỉ dẫn nước bằng ống là đủ. Nếu chỉ gánh nước thì thu được 6 quả. | 7 | 4 | 1 |

Chúng tôi thử cả sáu thứ tự thực hiện ba công việc rồi tính trung bình số quả tăng thêm nhờ từng việc. Ở hàng cuối, chỉ có một thứ tự mà việc gánh nước giúp thu thêm 6 quả. Đó là trồng cây trước, gánh nước sau rồi mới dẫn nước bằng ống. Tính trung bình, việc gánh nước góp 1 quả. [Bài tập về giá trị Shapley](mathematics.md) này giả định các phương án thực sự khả thi. Có thêm tài khoản hay chi nhiều tiền hơn cho việc tính toán cũng không chứng minh được rằng còn một phương án khả thi khác.

❓ Ở hàng thứ hai, người gánh nước với vai trò dự phòng được chia 2 quả. Chỉ cần người trồng cây và người dẫn nước cùng làm là có thể thu đủ 12 quả. Liệu hai người đó cũng có quyền mang cả vụ thu hoạch đi nơi khác không? Làm ra quả và có quyền nhận quả là hai chuyện khác nhau.

## Giờ hãy dùng hai khoảnh đất khác nhau

Trên khoảnh thứ nhất, nhờ mưa mà người trồng cây thu được 4 quả. Ở đó chỉ người trồng cây được ghi công. Trên khoảnh thứ hai, người trồng cây và người dẫn nước cùng làm ra 8 quả rồi chia đều. Nước gánh về rò rỉ hết. Vì đây là hai khoảnh đất riêng nên có thể cộng sản lượng lại. Tính cả hai khoảnh, người trồng cây được 8 quả, người dẫn nước được 4 và người gánh nước được 0.

| Những dữ kiện nào có thể kiểm chứng được? | Phần chia cá nhân | Quỹ chung | Chưa rõ tình trạng thẻ | Chưa xác định được người có công |
| --- | ---: | ---: | ---: | ---: |
| Đã xác định người có công ở cả hai khoảnh, cả hai người đều đủ điều kiện | 12 | 0 | 0 | 0 |
| Đã xác nhận người dẫn nước không có thẻ | 8 | 4 | 0 | 0 |
| Đã xác định người dẫn nước, chưa rõ tình trạng thẻ | 8 | 0 | 4 | 0 |
| Chỉ xác định được người có công ở khoảnh nhờ nước mưa | 4 | 0 | 0 | 8 |

Ở mọi hàng, người trồng cây trên khoảnh nhờ nước mưa đều đã được xác nhận có thẻ. Mỗi hàng có tổng là 12. **Đây mới là đề xuất về nơi nhận từng phần.** Nếu các cá nhân đã nhận 8 quả còn 4 quả của quỹ chung vẫn đang được chuyển đi, thì phần dành cho quỹ chung là 4, số đã xác nhận về quỹ là 0 và số đang chờ xác nhận là 4. Mỗi quả chỉ được tính một lần. Hãy so sánh [ba trường hợp giao nhận](../../research/outcomes/fruit-receipts.csv). Nếu 4 quả còn lại được giao tận tay người trồng cây, tổng vẫn là 12. Người trồng cây nhận thừa 4 quả và quỹ chung nhận thiếu 4 quả. [Lần theo biên nhận](receipts.md).

## Mười năm sau

| Còn lưu lại những gì? | Vẫn có thể chứng minh được điều gì? |
| --- | --- |
| Kết quả kiểm thử có ghi ngày và thông tin dẫn đến một phiên bản sửa đổi cụ thể | Có thể biết việc sửa chữa có tác dụng gì trong những điều kiện đó. Còn việc sử dụng về sau thì phải kiểm tra riêng. |
| Chỉ còn tên công việc và một ghi chú cho biết người thực hiện không có thẻ | Ta có thể tìm lại công việc đã làm. Chỉ dựa vào đó thì chưa thể xác định người thực hiện hay kết luận rằng họ đã chọn ẩn danh. |
| Sau này có người nhận mình là tác giả | Ghi lại lời nhận đó. Kiểm tra xem có bằng chứng độc lập nào và người đóng góp muốn công khai những gì. |

Khi đã xác nhận người đóng góp không có thẻ, Vườn Địa Đàng tính phần chia của họ là khoản đóng góp vào quỹ chung. Điều này chỉ cho biết phần ấy được chuyển đi đâu. Muốn kết luận người đó chủ động từ chối được ghi công thì cần bằng chứng riêng. Nếu không tìm thấy tài khoản hoặc người đó mất ví, vẫn còn những điều chưa thể kết luận. Việc sau này có người nhận mình là tác giả không tự động cho phép lấy phần đã chuyển vào quỹ chung ra.

🟡 Hãy thử lưu công khai thông tin dẫn đến công việc và phép kiểm thử tương ứng, không kèm thông tin liên hệ cá nhân hay biên nhận riêng tư. Nếu chưa xác định được người có công, hãy ghi rõ. Nếu liên kết có thể làm lộ danh tính của người muốn giữ kín, đừng đưa liên kết đó vào phần công khai. Giữ lại thông tin tham chiếu không bảo đảm sau này vẫn tìm được bằng chứng gốc.

❓ Làm sao để mười năm sau, một người có thể tự nguyện quay lại và chứng minh phần mình đã làm mà vẫn không phải xuất hiện trên bảng xếp hạng công khai? Có nên giao cho ai lưu giữ bằng chứng cần thiết không? Nếu có thì giao cho ai?

[Thử tính lại](../../research/outcomes/harvest.test.ts) · [Thế nào được tính là một kết quả?](outcomes.md)

```sh
bun test ./research/outcomes/harvest.test.ts
```
