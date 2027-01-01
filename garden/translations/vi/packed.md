# Bảng giờ tàu hỏa và chương trình máy tính

[📚 Hướng dẫn đọc](guide.md) · [English](../../integrations/packed.md) · [🌐 15](../README.md)

🟡 [Ba mục từ C, D và E](other.md) · [Tám kết quả quan sát đã lưu](../../integrations/engine-words.csv)

Nên viết phần cuối của `运行时间` như thế nào? [Một tài liệu đường sắt](https://tip.railway.gov.tw/tra-tip-web/tip/file/2047d45a-bc59-4ae4-b30a-2e6c99e1811c#page=1) dùng `運行時間` khi nói về một chuyến tàu chạy theo lịch. [Một giáo trình lập trình](https://jmj.cmgsh.tp.edu.tw/files/AP325_v1.4.pdf#page=19) dùng `執行時間` để chỉ thời gian chạy một chương trình. Đây là những ví dụ về cách dùng từ. Chúng không phải là những lá phiếu bầu cho một cuốn từ điển.

## Đổi một đáp án, giữ nguyên mọi kết quả

Ở phần 14, chúng ta không có cả câu để biết cụm từ xuất hiện trong ngữ cảnh nào. Trong cột bên phải, chúng tôi thử dùng cách diễn đạt trong tài liệu đường sắt thay cho đáp án của OpenCC. Đó là cách chúng tôi tự soạn bộ đáp án mẫu thứ hai.

| Mục từ hiển thị | OpenCC | Cách diễn đạt trong tài liệu đường sắt cho phần 14 |
| --- | ---: | ---: |
| — | 14 | 13 |
| C | 24 | 23 |
| D | 14 | 15 |
| CD | 23 | 24 |
| E | 13 | 13 |
| CE | 23 | 23 |
| DE | 14 | 15 |
| CDE | 23 | 24 |

Hãy đọc hai cột từ trên xuống. Ở cột bên trái, khi chỉ hiện C, kết quả của cả 24 phần đều khớp với đáp án mẫu. Ở cột bên phải, dù chọn CD hay CDE thì cả 24 phần đều khớp. Chương trình cho ra văn bản giống hệt nhau ở hai cột. Chúng tôi chỉ thay đổi câu hỏi đặt ra về văn bản đó.

Tiếp theo, chúng tôi chỉnh lại các ví dụ trên để thử thêm hai đoạn văn bản đầu vào, `列车在同区间排定之运行时间` và `程式的运行时间`. Chúng tôi chỉ kiểm tra phần cuối. Trong tám cách thiết lập, bốn cách cho kết quả khớp với tài liệu đường sắt và hai cách cho kết quả khớp với giáo trình lập trình. Không cách nào khớp với cả hai. Hai lần kiểm tra này không tính vào 24 phần trước đó.

## Chúng tôi đã kiểm tra bản nào?

Chúng tôi lần theo mã từ [hàm khởi tạo mặc định](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/opencc.rs#L109-L116) đến [đoạn mã nạp dữ liệu](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/dictionary_lib/dictionary_maxlength.rs#L188-L225). Trong bảng cụm từ dùng ở Đài Loan đi kèm chương trình, cả 1 277 khóa tra cứu và phương án chuyển đổi đầu tiên của từng khóa đều khớp với tệp văn bản. [Một phép thử khác](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_dictionay_maxlength_roundtrip.rs#L106-L111) chỉ tới một tệp khác có cùng tên. Bảng trong tệp đó có 849 khóa và không có mục nào trong ba mục từ trên.

❓ Chúng tôi đã tìm các ví dụ về tàu hỏa hoặc thời gian trong 11 tệp Rust nằm ngay trong thư mục [tests](https://github.com/laisuk/opencc-fmmseg/tree/7c1af3cafd3092a27328337191ae475e012b2824/tests). Chúng tôi không tìm thấy chuỗi ký tự nào trùng khớp hoàn toàn với `車運行` hoặc `運行時間`, dù viết bằng chữ Hán giản thể hay phồn thể. [Hai phép thử trong thư mục đó](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_opencc_fmmseg.rs#L63-L79) kiểm tra những từ khác. Chúng tôi có thể xác nhận phiên bản mã nguồn này có kèm những mục từ nào. Việc một độc giả cụ thể có dùng các mục từ đó hay thấy chúng hữu ích hay không vẫn còn bỏ ngỏ.

[Các dòng đã lưu](../../integrations/engine-words.csv) là kết quả chạy OpenCC `1.1.7+ds1-1ubuntu0.1` trên máy của chúng tôi. Chúng tôi chỉ thay bảng cụm từ dùng ở Đài Loan trong `s2twp`. Các phần vẫn theo thứ tự ban đầu và mỗi chữ Y đánh dấu một kết quả khớp với đáp án mẫu. Chúng tôi chuyển đổi riêng phần đầu của từng đoạn. Hai cột cuối giữ lại phần đuôi đứng sau phần đầu đã chuyển đổi. [Các phép thử ngoại tuyến](../../integrations/packed.test.ts) đọc những kết quả quan sát này. [Phép so sánh tùy chọn](../../integrations/packed.ts) đọc bốn tệp dữ liệu công khai đã ấn định trước và kiểm tra 24 phần bằng chương trình đối chiếu nhỏ do chúng tôi viết. Cả hai lệnh đều không chạy lại công cụ chuyển đổi trên máy hay phần mềm của dự án kia.

```sh
bun test ./integrations/packed.test.ts
bun integrations/packed.ts --fetch
```
