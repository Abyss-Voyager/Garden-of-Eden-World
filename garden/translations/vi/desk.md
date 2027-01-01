# Hai bài tập chỉ cần giấy bút

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/outcomes/desk.md) · [🌐 15](../README.md)

↪ [Chỉ thiếu một trang có thể làm thay đổi câu trả lời không?](missing.md) · [Một vườn cây ăn quả khác, một cụm từ ngắn](other.md)

🟡 Tình huống giả định · [繁體中文](../../research/outcomes/核對兩張紙.md) · [Để lại ghi chú](note.md)

## 1. Che danh sách B

Trong [12 quả](harvest.md), phần của người mang nước đến là 4 quả. Danh sách A không có thông tin về thẻ của người này. Chưa ai kiểm tra danh sách B. **Đã có thể chuyển 4 quả ấy vào phần dùng chung chưa?**

<details>
<summary>Mở danh sách B</summary>

| Danh sách B ghi gì cho cùng ngày đó? | Ta biết được gì từ các bản ghi? |
| --- | --- |
| Có thẻ hợp lệ, đúng người | Danh sách A đã bỏ sót thẻ này. |
| Không có mục nào | Cả hai danh sách đều không có tên người này. Liệu còn danh sách thứ ba? |
| Không có hồi âm | Ta vẫn chỉ có danh sách A. |

Nếu A và B là hai nguồn duy nhất, đều đầy đủ và cập nhật, việc cả hai không có thông tin sẽ đủ để xác nhận hôm đó người này không có thẻ. Khi chưa chắc chắn như vậy, trong bài tập này hãy giữ lại 4 quả chờ kiểm tra. Theo dự thảo, khi đã xác nhận người này không có thẻ thì 4 quả thuộc về phần dùng chung. Hồ sơ không cho biết người này có muốn ẩn danh hay không.

❓ Ai có thể xác nhận hai danh sách này bao gồm những ai và áp dụng cho ngày nào mà không công khai thông tin cá nhân?

</details>

## 2. Đổi chỗ hai tên

Trong [sổ mẫu](ledger.md), hai khoản đã hứa lần lượt là 30 và 100. Hai khoản ghi là đã trả là 30 và 70. Giả sử chỉ đổi chỗ tên người nhận trên hai dòng thanh toán, giữ nguyên thẻ. **Ai vẫn chưa nhận đủ?**

<details>
<summary>So sánh hai cách đọc</summary>

| Căn cứ đối chiếu | Người phát hiện vấn đề | Người cải thiện bản đồ |
| --- | --- | --- |
| Thẻ và phần được chia | Vừa đủ | Thiếu 30 |
| Tên sau khi đổi chỗ | Thừa 40 | Thiếu 70 |

Dù đối chiếu theo cách nào, sau khi bù trừ các khoản thừa và thiếu, sổ vẫn cho thấy còn thiếu 30. Tên người nhận không khớp với số thẻ. Hãy xin xác nhận từ một nguồn độc lập trước khi quyết định tin vào bản ghi nào.

Trong [bảng tính 0.2](../../governance/developer-rewards/伊甸園項目帳本.xlsx), hãy đối chiếu `F29` và `F31` với `X29` và `X31`. Công thức kiểm tra xem ô tên đã được điền chưa và thẻ có khớp với phần đã hứa không. Nếu chỉ đổi chỗ hai thẻ thì phép kiểm tra này sẽ không đạt. Chúng tôi đọc công thức và mô phỏng việc đổi chỗ trong bộ nhớ máy tính. Chúng tôi không chạy Excel hay chuyển tiền.

</details>

[Các tình huống về thẻ](../../research/outcomes/harvest.test.ts) · [Kiểm tra bảng tính](../../research/outcomes/workbook.test.ts) · [Cách đối chiếu biên nhận](receipts.md)

[Tài liệu nhập môn của W3C](https://www.w3.org/TR/owl2-primer/) giải thích vì sao một điều chưa được ghi lại vẫn có thể đúng. [Mô hình thông tin xác thực](https://www.w3.org/TR/vc-data-model-2.0/) phân biệt việc kiểm tra chứng nhận với việc kiểm tra tính đúng đắn của nội dung được chứng nhận. [Đặc tả danh sách trạng thái](https://www.w3.org/TR/vc-bitstring-status-list/) ghi nhận riêng lỗi truy xuất dữ liệu. Các tài liệu này đều không quyết định điều kiện nhận thưởng của Vườn Địa Đàng.

## Tìm lại công việc của bạn

🔖 Lưu liên kết tới [sổ gốc](../../governance/developer-rewards/ledger/逐筆帳.csv) ghi ngày 2026-12-31 theo giờ Đài Bắc. Tìm `A16`. [Bài kiểm tra sau đó](../../research/outcomes/workbook.test.ts#L35-L45) đọc chính tệp ấy và đối chiếu cả 19 dòng. Chúng tôi đã chạy bài kiểm tra này ở đây. Nếu không có công cụ `unzip`, hệ thống sẽ bỏ qua bài kiểm tra.

Bây giờ hãy đổi chỗ hai tên trong cả phần cam kết lẫn phần thanh toán. Hai cột lại khớp, nhưng số tiền còn thiếu 30 đã gắn với một tên khác. Chỉ dựa vào sổ thì không thể biết ai thực sự nhận tiền hay ai đã sửa.

Khi vẫn còn quyền truy cập, bạn có thể trở lại bằng [liên kết tới phiên bản đó](https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files) để xem công việc của mình đã được dùng vào việc gì ở đây. Liên kết này không chứng minh danh tính của bạn và cũng không bảo đảm mười năm nữa bạn vẫn mở được.
