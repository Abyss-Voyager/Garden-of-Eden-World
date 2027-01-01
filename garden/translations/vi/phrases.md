# Đoàn tàu “chạy” như một chương trình

[📚 Hướng dẫn đọc](guide.md) · [English](../../integrations/word-check.md) · [🌐 15](../README.md)

↪ [Hai cách sửa, một đoàn tàu](two.md)

**🟡 Thử một thay đổi** · [繁體中文](../../integrations/火車和程式.md) · [Cách đóng góp](CONTRIBUTING.md)

> Khi dịch câu “the train runs” (đoàn tàu chạy), một công cụ lại dùng từ chỉ việc thực thi lệnh. Hãy sửa cách dịch khi nói về đoàn tàu. Sau khi sửa, ta còn có thể nói “chạy một chương trình” không?

[Bản vá công khai của OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) sửa một bảng cụm từ dùng để chuyển đổi văn bản tiếng Trung. Trong chiều chuyển đổi này, chỉ cần thêm một mục là có thể giữ nguyên cụm từ nói về đoàn tàu. Hãy thử hàng đầu tiên và đoán xem hàng cuối sẽ ra sao.

| Đầu vào | Trước | Khi thêm mục mới |
| --- | --- | --- |
| 列车运行 · đoàn tàu đang chạy | 列車執行 | 列車運行 |
| 列车运行图 · biểu đồ chạy tàu | 列車執行圖 | 列車運行圖 |
| 列车执行任务 · đoàn tàu thực hiện nhiệm vụ | 列車執行任務 | 列車執行任務 |
| 运行程序 · chạy một chương trình | 執行程式 | 執行程式 |

**Điều gì đã thay đổi?** Hãy đọc [từ điển cũ](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786-L787), rồi xem [mục mới](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/data/dictionary/TWPhrases.txt#L134). Bảng cũ cho phép công cụ tìm thấy một cụm ngắn nằm bên trong cụm từ nói về đoàn tàu. Khi thêm mục mới, công cụ ưu tiên cụm dài hơn. Nếu thay đồng loạt mọi chỗ thì hàng thứ ba cũng bị đổi.

## Một phép thử, mười ba phần

Trong cả ba lần chạy, chúng tôi giữ nguyên [dữ liệu đầu vào và văn bản dự kiến](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202). Hãy so sánh mười ba phần ngăn cách bằng dấu cách.

| Bảng nào? | Số phần khớp | Kết quả cả dòng |
| --- | ---: | --- |
| Phiên bản ngay trước khi sửa | 11 trên 13 | Không đạt |
| Phiên bản đã sửa | 13 trên 13 | Đạt |
| Vẫn bản đã sửa nhưng tắt riêng mục mới trong bộ nhớ | 11 trên 13 | Không đạt |

Hai phần đầu đã thay đổi. Khi chạy OpenCC 1.1.7 trên máy với các bước chuyển đổi thông thường và bảng cụm từ Đài Loan ở dạng văn bản, chúng tôi thu được cùng kiểu kết quả cho cả dòng lẫn từng phần. [Trình đọc nhỏ](../../integrations/word-check.ts) chỉ kiểm tra nhóm từ này theo đúng chiều chuyển đổi này. Với mẫu này, trình đọc chuyển đổi mười ký tự, chọn cụm dài nhất khớp với văn bản và dùng giá trị đầu tiên trong danh sách.

Phép thử này chỉ kiểm tra tác dụng của một mục cụ thể trong một trường hợp. Thay đổi ở từ điển dùng cho chiều ngược lại, các cụm từ và phiên bản khác, mức độ áp dụng thực tế và giá trị phần thưởng là những vấn đề cần xét riêng. Mười ba phần trong một phép thử không tạo thành mười ba thành tích riêng.

<details>
<summary>Chạy trình đọc nhỏ</summary>

Hãy dùng Bun để chạy các lệnh sau từ thư mục gốc của dự án. Không cần cài thêm gói nào. Hai lệnh đầu chạy ngoại tuyến.

```sh
bun run integrations/word-check.ts
bun test ./integrations/word-check.test.ts
```

Lệnh tùy chọn sau chỉ đọc hai phiên bản tương ứng của bảng công khai và một tệp kiểm thử. Lệnh kiểm tra mã nhận dạng nội dung của các tệp trước khi đọc dữ liệu và không chạy mã tải về. Nếu thiếu tệp, dữ liệu thay đổi hoặc kết quả khác dự kiến, quá trình kiểm tra sẽ dừng lại.

```sh
bun run integrations/word-check.ts --fetch
```

</details>

❓ Trong tiếng của bạn, có từ nào dùng cho máy móc thì hợp nhưng dùng cho đoàn tàu lại nghe lạ không? Hãy đặt câu làm ví dụ. Giữ lại một câu cần sửa và một câu phải giữ nguyên.

## Ai xác định đáp án?

[Phiếu vấn đề #1313](https://github.com/BYVoid/OpenCC/issues/1313) được mở ngày 2026-06-14. Nội dung hiện tại phản đối việc đổi `列車運行` thành `列車執行`. Lần cập nhật được ghi nhận ngày 2026-11-12 có trước [đề xuất sửa](https://github.com/BYVoid/OpenCC/pull/1550) ngày 2026-12-18. Hai tài khoản khác nhau. Điều này chưa cho biết ai kiểm soát các tài khoản đó hay câu này được viết vào ngày nào. [Đường sắt Đài Loan, tháng Ba năm 2024, mục 3604](https://tip.railway.gov.tw/tra-tip-web/tip/file/bea9bea6-4196-4fda-b04f-60012c32a06f#page=34) cũng dùng cụm từ này. Đó là bằng chứng về cách dùng trong một bối cảnh cụ thể.

| Trước đó đã ghi nhận những gì? | Trước | Sau |
| --- | ---: | ---: |
| [Mười phần ban đầu](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json#L2196-L2202) | 10/10 | 10/10 |
| Phần mới thứ nhất, cách diễn đạt về đoàn tàu đã được nêu từ trước | 0/1 | 1/1 |
| Hai phần mới khác được gửi kèm bản sửa | 1/2 | 2/2 |

Phép kiểm thử cũ bỏ sót trường hợp đoàn tàu. Báo cáo đã chỉ ra vấn đề, còn ba cặp đầu vào và đáp án mới chỉ xuất hiện cùng bản sửa. Nếu tắt mục mới rồi tính lại kết quả của bản cũ thì cũng chỉ lặp lại phép so sánh ấy. Kết quả kiểm thử có thể khớp với đáp án ngay cả khi cả hai đều sai. [So sánh cả hai tệp kiểm thử](../../integrations/key-history.ts) bằng `bun run integrations/key-history.ts --fetch`. Công cụ này đọc hai bảng và hai tệp kiểm thử dưới dạng dữ liệu để kiểm tra.
