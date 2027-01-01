# Bốn thay đổi, bốn kết quả không còn khớp

[🌱 Khu ủ phân · Chờ chủ vườn xem xét](../../compost/README.md) · [🔴 A · Dùng lại cùng một đề](../../compost/inbox/2026-12-31/review.md#a)

[📚 Hướng dẫn đọc](guide.md) · [English](../../integrations/changes.md) · [🌐 15](../README.md)

**🟡 So sánh trên máy tại chỗ** · [繁體中文](../../integrations/答對更多以後.md) · [Ví dụ về tàu hỏa](two.md) · [Đọc từng dòng](../../integrations/examples/changes.csv)

**Trước khi thay đổi có 65 kết quả khớp đáp án. Sau đó có 90 kết quả khớp. Liệu tất cả những kết quả từng khớp có còn khớp không?**

Ở đây, “trước khi thay đổi” chỉ `base`, cấu hình đầu tiên kết hợp dữ liệu từ nhiều phiên bản. Bản cài đặt chưa chỉnh sửa có 31 kết quả khớp. Dưới đây là phần so sánh cả ba điểm xuất phát.

<details>
<summary>Hãy xem các dòng 3, 17, 60 và 113</summary>

Cả bốn kết quả này trước đây đều khớp đáp án, sau đó lại không khớp. Có 29 kết quả thay đổi theo chiều ngược lại. Tổng số kết quả khớp tăng 25. Hãy tìm bốn số dòng đó trong cột đầu tiên, `eligible_row`. Trong phép so sánh này, mỗi dòng là một trường hợp kiểm tra. Không thể dựa vào đó để biết có bao nhiêu người dùng cụm từ ấy.

| Trong 116 trường hợp còn lại | Khớp sau khi thay đổi | Không khớp sau khi thay đổi |
| --- | ---: | ---: |
| Khớp trước khi thay đổi | 61 | 4 |
| Không khớp trước khi thay đổi | 29 | 22 |

Trong 22 trường hợp vẫn không khớp, có năm trường hợp cho ra kết quả khác trước. 17 trường hợp còn lại vẫn cho kết quả như cũ.

</details>

## Cùng một thay đổi có thể vừa có ích vừa gây hại không?

Hãy lấy một câu tiếng Trung. Trước tiên, xác định cách tách câu thành các từ (`S`). Sau đó tra các cụm từ (`P`). Hai bước này dùng cùng một tệp ở hai khâu xử lý khác nhau. Hãy thử thay đổi dữ liệu của từng bước một.

| Số kết quả khớp trong 116 trường hợp | Tra cụm từ bằng dữ liệu cũ | Tra cụm từ bằng dữ liệu mới |
| --- | ---: | ---: |
| Tách từ bằng dữ liệu cũ | 65 | 78 |
| Tách từ bằng dữ liệu mới | 64 | 85 |

Nếu chỉ đổi bước tách từ, ta mất một kết quả khớp. Khi dùng dữ liệu mới để tra cụm từ, đổi bước tách từ lại giúp có thêm bảy kết quả khớp. Hai xu hướng này vẫn giữ nguyên khi thay đổi hai thiết lập còn lại là chuyển đổi ký tự (`C`) và biến thể theo vùng (`V`). Đổi cả bốn thiết lập cho 90 kết quả khớp.

🟡 Hãy thử mọi thứ tự thay đổi bốn thiết lập. Tính trên 24 thứ tự, số kết quả khớp thay đổi trung bình lần lượt là 3, 18, 1,5 và 2,5 theo thứ tự `S P C V`. Nếu chỉ thay tệp dùng chung một lần cho cả hai bước cùng lúc thì có sáu thứ tự. Mức thay đổi trung bình khi đó là 21, 1,5 và 2,5. Ở đây, cả hai cách đều cho tổng mức tăng là 25. Cần phân biệt tệp dữ liệu, bước xử lý và người thực hiện. Những con số này không quyết định mức trả công hay thứ hạng của ai.

## Chúng tôi đã kiểm tra những gì?

Chúng tôi dùng 117 trường hợp có ghi kết quả dự kiến cho `s2twp` trong số 323 trường hợp ở [tệp kiểm tra có phiên bản cố định](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json). Chúng tôi để riêng câu hỏi về tàu hỏa đã dẫn tới phép so sánh này. Câu đó khớp đáp án trong cả 16 tổ hợp. Đó là dòng 88 trong danh sách 117 trường hợp và dòng 268 trong danh sách đầy đủ. Cả hai danh sách đều đánh số từ 1.

[Đếm lại các kết quả quan sát đã lưu](../../integrations/changes.test.ts) bằng `bun test ./integrations/changes.test.ts`. Bước này chỉ kiểm tra các con số. `base` dùng các tệp cũ ở cả bốn vị trí. Các cột tiếp theo ghi rõ những thiết lập đã đổi. Các nhãn cho biết kết quả so với đáp án cho sẵn và so với mốc ban đầu.

| Nhãn | Ý nghĩa |
| --- | --- |
| `pass` | Vẫn khớp |
| `loss` | Trước khớp, nay không khớp |
| `gain` | Trước không khớp, nay khớp |
| `miss` | Văn bản giữ nguyên, vẫn không khớp |
| `other` | Văn bản đã đổi, vẫn không khớp |

<details>
<summary>Chúng tôi thu thập kết quả như thế nào?</summary>

Chúng tôi giữ nguyên công cụ OpenCC 1.1.7 đã cài và [thứ tự chuyển đổi cũ](https://github.com/BYVoid/OpenCC/blob/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/config/s2twp.json). Chúng tôi so sánh các tệp văn bản của [1.1.7](https://github.com/BYVoid/OpenCC/tree/e5d6c5f1b78e28a5797e7ad3ede3513314e544b7/data/dictionary) và [phiên bản mới hơn](https://github.com/BYVoid/OpenCC/tree/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary). Ở cả bước tách từ lẫn bước tra cụm từ, chúng tôi thay đổi `STPhrases`. Ở các vị trí khác, chúng tôi thay đổi `STCharacters` và `TWVariants`. Chúng tôi luôn giữ `TWPhrases` của phiên bản mới hơn, bao gồm cả hai mục từ chỉ tàu hỏa.

Với từng tổ hợp trong số 16 tổ hợp, hãy dùng các dòng từ điển mã hóa UTF-8, bỏ qua dòng trống và dòng chú thích bắt đầu bằng `#`. Chuyển đổi toàn bộ nội dung đầu vào rồi đối chiếu chính xác từng ký tự của kết quả với chuỗi dự kiến. Giữ các trường hợp theo đúng thứ tự trong tệp. [Danh sách đầu vào](../../integrations/examples/dictionary-inputs.csv) ghi phiên bản và mã nhận dạng nội dung từng tệp. Ở lần kiểm tra thứ hai, chúng tôi dùng các từ điển đã cài thay cho các tệp văn bản cũ. Hai cấu hình cho kết quả giống nhau trong cả 1 872 lần đối chiếu đầu ra.

Chúng tôi chủ ý kết hợp nhiều phiên bản. [Cấu hình mới hơn](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/config/s2twp.json) có thêm các từ điển và dùng các bước xử lý khác. Chúng tôi chưa chạy bản phát hành đó hay đánh giá chất lượng ngôn ngữ nói chung. Khớp với văn bản cho sẵn chưa chứng minh cách diễn đạt là đúng.

</details>

❓ Trong bốn trường hợp không còn khớp, trường hợp nào khiến bạn đổi quyết định? Hãy nêu một ví dụ cần giữ cách diễn đạt cũ.

## Điều gì xảy ra khi chúng tôi thêm lại các mục từ cũ?

🟡 **Chúng tôi đã dự đoán sai.** Sau khi thấy bốn kết quả không còn khớp, chúng tôi lưu một [kế hoạch](../../integrations/examples/return-plan.json) trong `615dfee`. Chúng tôi dự đoán sẽ khôi phục được cả bốn mà vẫn giữ đủ 90 kết quả đang khớp. Chúng tôi dùng lại chính các câu hỏi đó.

Bắt đầu từ `SPCV`. Giữ lại mọi mục từ của phiên bản mới hơn. Thêm vào cuối tệp một khóa còn thiếu (`二极管` ở dòng 3) hoặc cả 713 khóa còn thiếu lấy từ tệp `STPhrases` cũ, kèm giá trị cũ tương ứng. Chỉ thay đổi các bước đã chọn. Đối chiếu [sáu lần thử](../../integrations/examples/return-data.csv) với mốc 90 kết quả khớp và vẫn để riêng câu về tàu hỏa như trước. Câu này vẫn khớp trong mọi lần thử.

| Thử nghiệm | Số kết quả khớp trong 116 trường hợp | Các dòng mới khớp | Các dòng không còn khớp |
| --- | ---: | --- | --- |
| `one-S` | 91 | 3 | — |
| `one-P` | 90 | — | — |
| `one-SP` | 91 | 3 | — |
| `all-S` | 92 | 3, 17 | — |
| `all-P` | 89 | 113 | 44, 45 |
| `all-SP` | 91 | 3, 17, 60, 113 | 44, 45, 57 |

Lần thử cuối khôi phục được cả bốn kết quả từng khớp. Tuy nhiên, ba kết quả mới khớp trước đó lại không còn khớp. Chỉ nhìn điểm cuối cùng thì ta thấy tăng thêm một kết quả khớp. Chỉ xem bốn trường hợp đã chọn thì ta bỏ qua cả ba kết quả không còn khớp.

## Thay đổi nào giúp giữ được những kết quả vốn đã đúng?

Trong 16 tổ hợp ban đầu, các dòng 67 và 80 cũng từng không còn khớp ở một số bước trung gian. Cuối cùng cả hai lại khớp. Với cùng 24 thứ tự đó, ta có thể theo dõi riêng hai loại thay đổi. Cột số liệu đầu theo dõi 51 trường hợp ban đầu không khớp. Cột thứ hai theo dõi 65 trường hợp ban đầu khớp. Mỗi con số cho biết số trường hợp thay đổi trung bình bao nhiêu khi áp dụng thêm thiết lập đó.

| Thiết lập được thay đổi | Số kết quả mới khớp | Số kết quả ban đầu khớp nhưng sau đó không còn khớp | Thay đổi ròng |
| --- | ---: | ---: | ---: |
| `S` | 5,5 | 2,5 | 3 |
| `P` | 18,5 | 0,5 | 18 |
| `C` | 2 | 0,5 | 1,5 |
| `V` | 3 | 0,5 | 2,5 |

## Bốn trường hợp đó có bị sai khi dự án gốc kiểm tra không?

Điểm xuất phát rất quan trọng. [Gói 1.1.7 đã cài](../../integrations/examples/installed.csv) dùng bộ từ điển đi kèm cho kết quả khớp với 31 trong 116 đáp án của phiên bản sau. Trong các dòng 3, 17, 60 và 113, chỉ dòng 3 khớp. Câu về tàu hỏa không khớp. Cấu hình kết hợp mà chúng tôi dùng làm mốc với 65 kết quả khớp đã dùng từ điển vùng miền của phiên bản mới hơn.

Với phiên bản mới hơn, [lần kiểm tra của dự án gốc](https://github.com/BYVoid/OpenCC/actions/runs/52046185307/job/160926248541) ghi nhận `CommandLineConvertTest.ConvertFromJson` đạt yêu cầu. [Mã kiểm tra](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/CommandLineConvertTest.cpp#L308-L392) đọc các chuỗi dự kiến theo cấu hình, chạy công cụ chuyển đổi với `--include-tofu-risk-dictionaries`, so sánh từng dòng và kiểm tra số dòng. Tệp có đủ bốn trường hợp. Như vậy có cơ sở để cho rằng cả bốn đều khớp trong lần kiểm tra đó. Chúng tôi chỉ thấy kết quả chung của cả nhóm, không có chuỗi đầu ra của từng trường hợp và chưa chạy lại bản dựng đó trên máy.

[Quá trình tạo bản dựng](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/CMakeLists.txt#L137-L157) tạo thêm một từ điển từ các cụm từ dùng theo vùng. Cấu hình mới dùng từ điển đó ở cả hai bước. Nhiều yếu tố đã thay đổi cùng lúc. Chỉ nhìn kết quả kiểm tra thì chưa biết thay đổi nào giúp một câu cụ thể khớp đáp án.

❓ Nếu một lần thử giữ được nhiều cách dùng cũ hơn, còn lần khác sửa được nhiều ví dụ từng khiến ta muốn kiểm tra hơn, thì những cách dùng nào vẫn cần người đọc cung cấp ví dụ?

## Cùng kết quả cuối, ba điểm xuất phát

Giữ nguyên kết quả của `all-SP` ở mức 91. Che cột đầu tiên rồi thử trả lời câu hỏi “Có bao nhiêu kết quả không còn khớp?”

| Điểm xuất phát | Số mới khớp | Số không còn khớp |
| --- | ---: | ---: |
| Bản đã cài, 31 kết quả khớp | 60 | 0 |
| `base`, 65 kết quả khớp | 26 | 0 |
| `SPCV`, 90 kết quả khớp | 4 | 3 |

Với `all-S`, kết quả cuối là 92. Cấu hình này giữ được cả 31 kết quả khớp của bản đã cài và cả 90 kết quả khớp của `SPCV`. Hai dòng 60 và 113 từng khớp ở `base` thì nay không khớp. Khi kiểm tra, dự án gốc đã chỉ định rõ một tùy chọn. Vẫn cần kiểm tra riêng xem người đọc sẽ thấy gì nếu dùng thiết lập mặc định của một bản cài đặt mới hơn.
