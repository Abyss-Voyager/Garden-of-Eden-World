# Một vườn cây ăn quả khác, một cụm từ ngắn

[📚 Hướng dẫn đọc](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [Bảng giờ tàu hỏa và chương trình máy tính](packed.md)

🟡 [Hai mục từ về tàu hỏa](two.md) · [Tìm bản ghi gốc](desk.md)

Một cụm từ ngắn mà chúng tôi từng dùng thử để thay cho mục từ cũ trong một cuốn từ điển lại có thật trong [một cuốn từ điển khác](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). Liệu ta có thể lần theo những thay đổi trong câu mà người đọc nhìn thấy không?

## Hãy dùng ngón tay che hai dòng

Mỗi lần thử, hãy dùng cùng [24 phần trong một bài kiểm tra của OpenCC](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202). Trong bản sao của cuốn từ điển kia, ta chỉ thay đổi việc ẩn hay hiện từng mục trong ba mục từ. C giữ nguyên [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199). D giữ nguyên `運行時間`. E đổi `運行時` thành `執行時期`. [Hai mục từ cuối có phần trùng nhau](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128).

| Mục từ hiển thị | Số phần khớp với đáp án mẫu trong tổng số 24 phần | Kết quả của phần 14 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

Bắt đầu với CDE. Chỉ che D. Số phần khớp với đáp án mẫu vẫn là 23, nhưng kết quả hiển thị đã thay đổi. Quay lại từ đầu và chỉ che E. Kết quả hiển thị vẫn như cũ. Khi che cả hai, kết quả của phần 14 khớp với đáp án mẫu `執行時間`. Điểm số đạt 24.

Bây giờ, hãy che cả ba mục từ rồi chỉ để lộ D. Phần 5 nói về tàu hỏa, `火车运行时间`, bắt đầu khớp với đáp án mẫu. Phần 14, `运行时间`, lại không còn khớp nữa. Tổng số phần khớp vẫn là 14. Người đọc cần câu nào?

## Ta có thể lần ra điều gì?

Tất cả các ngày dưới đây đều thuộc tháng Mười Hai năm 2026, tính theo giờ UTC. Ngày 20, mục từ `列車運行` xuất hiện trong [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde), sau đó là trong [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170). Ngày 26, có người gửi [một đề xuất về tàu hỏa](https://github.com/BYVoid/OpenCC/pull/1564) lên OpenCC. Sau đó, cũng trong ngày hôm ấy, [opencc-fmmseg thay mục từ dài hơn](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824) bằng C và thêm D. Ngày 27, OpenCC [đã hợp nhất một mục từ khác](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536) là `火車運行`.

Chỉ dựa vào ngày tháng, ta không thể biết ai đã mượn ý tưởng của ai. [Lần kiểm tra lại sổ ghi chép](desk.md) cho thấy một trường hợp sử dụng ở đây. Để chứng minh một nhóm khác được lợi, cần tìm hiểu họ muốn làm việc gì, kết quả trước và sau khi thay đổi ra sao và còn những gì khác đã thay đổi. ❓ Với những độc giả này, ta vẫn thiếu bằng chứng đó.

[Phép so sánh nhỏ của chúng tôi](../../integrations/other-garden.ts) và lần kiểm tra bằng OpenCC 1.1.7 trên máy của chúng tôi cho kết quả giống nhau ở cả tám dòng. Khi kiểm tra trên máy, chúng tôi giữ nguyên thiết lập `s2twp` đã cài đặt và chỉ thay bảng cụm từ dùng ở Đài Loan. Chúng tôi không chạy phần mềm của dự án kia. Bài kiểm tra này đo mức độ khớp với một bộ đáp án mẫu. Nếu dùng bộ đáp án khác, kết quả so sánh có thể đảo ngược.

[Ví dụ có thể xem ngoại tuyến](../../integrations/other-garden.test.ts) · [Kiểm tra hai tệp dữ liệu công khai](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
