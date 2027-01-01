# Cùng một câu hỏi, hai câu trả lời

[🌱 Khu ủ phân · Chờ chủ vườn xem xét](../../compost/README.md) · [🔴 B · Hỏi lại cùng một mô hình](../../compost/inbox/2026-12-31/review.md#b)

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/outcomes/replay/languages/results.md) · [🌐 15](../README.md)

↪ [Khoản 30 còn lại đã tới nơi chưa?](followup.md)

**🟡 Thử nghiệm đọc hiểu với mô hình chạy tại chỗ** · [Thử tám tình huống trước](quiz.md) · [繁體中文](../../research/outcomes/replay/languages/結果.md)

Khoản 30 cuối cùng đã được gửi đi. Chưa ai xác nhận tiền đã đến nơi. Người nhận đã nhận đủ 100 chưa?

Ở phiếu 154, mô hình trả lời **U** (chưa rõ). Ở phiếu 158, mô hình trả lời **N** (không). Hai phiếu tiếng Trung phồn thể này giống hệt nhau, kể cả mã câu và thứ tự câu hỏi. Với bằng chứng hiện có, đáp án vẫn là **U**. Không có tiền thật nào được chuyển.

## Điều gì lặp lại?

Trong [lần thử đầu](sheets.md), 117 trong 120 câu trả lời khớp đáp án. Chúng tôi chọn ba phiếu có câu trả lời khác đáp án và thử lại mỗi phiếu tám lần. Chúng tôi cũng dùng bản tiếng Anh để đối chiếu trong các lần dịch vòng dưới đây. Kết quả lần thử đầu được tính riêng.

| Phiếu gốc giữ nguyên | Câu hỏi | Đáp án | Câu trả lời đầu tiên | Số lần trả lời lại giống lần đầu |
| --- | ---: | --- | --- | ---: |
| Tiếng Trung phồn thể | 5 | U | N | 8/8 |
| Tiếng Đức | 4 | N | Y | 8/8 |
| Tiếng Thái | 5 | U | N | 8/8 |

Khi thử lại các phiếu gốc, ba câu hỏi đó có tổng cộng 24 lần trả lời khác đáp án. Năm lần khác đáp án nữa rơi vào các câu khác trên những phiếu ấy. Trả lời nhất quán vẫn có thể trái với bằng chứng.

## Điều gì đã thay đổi?

Trước khi thu thập câu trả lời cho đợt thử tiếp theo, chúng tôi đã lưu [kế hoạch](order.md), [thứ tự các phiếu](../../research/outcomes/replay/languages/design.ts) và [cách đếm](../../research/outcomes/replay/languages/analysis.ts). Mỗi đợt dịch vòng dùng bốn bản bài đọc và tám câu hỏi. Với mỗi bản, chúng tôi so sánh tám cách đổi vị trí câu hỏi kèm theo mã câu với tám cách chỉ đổi mã câu. Hai cách thử được thực hiện xen kẽ như đã nêu trong kế hoạch.

| Đợt | Phiếu | Khớp đáp án | Khác đáp án | Thiếu | Không hợp lệ |
| --- | ---: | ---: | ---: | ---: | ---: |
| Thử lại các phiếu gốc | 24 | 163 | 29 | 0 | 0 |
| Đợt dịch vòng 1 | 64 | 478 | 34 | 0 | 0 |
| Đợt dịch vòng 2 | 64 | 484 | 28 | 0 | 0 |
| Đợt dịch vòng 3 | 64 | 486 | 26 | 0 | 0 |
| Tất cả các phiếu mới | 216 | 1 611 | 117 | 0 | 0 |

Mỗi câu hỏi được trả lời 216 lần. Số lần trả lời khác đáp án ở các câu từ 1 đến 8 lần lượt là **0, 1, 0, 51, 56, 9, 0, 0**. Câu 4 kiểm tra xem ai nhận được bao nhiêu. Câu 5 hỏi về một khoản chuyển chưa rõ đã đến nơi hay chưa. Câu 6 hỏi người đó có tự chọn ẩn danh hay không.

| So sánh các lần trả lời cùng một câu trong cùng một bản | Số nhóm có từ hai câu trả lời khác nhau trở lên | Nội dung so sánh |
| --- | ---: | --- |
| Toàn bộ yêu cầu giống hệt nhau | 29/504 | Có 63 yêu cầu khác nhau, mỗi yêu cầu gồm 8 câu |
| Cùng một phiếu làm mốc trong một đợt | 1/96 | Mỗi câu ở từng bản trong từng đợt có hai bản sao |
| Dịch vòng thứ tự câu hỏi | 10/96 | Mỗi câu ở từng bản trong từng đợt lần lượt nằm ở tám vị trí |
| Dịch vòng mã câu | 12/96 | Mỗi câu ở từng bản trong từng đợt lần lượt mang tám mã |

Các nhóm này có phần trùng nhau và số cơ hội để câu trả lời thay đổi ở mỗi nhóm cũng khác nhau. Đừng cộng các dòng hay dựa vào tỷ lệ của chúng để xếp hạng nguyên nhân. Con số 29 nhóm có thay đổi và con số 29 lần trả lời khác đáp án khi thử lại các phiếu gốc đếm hai hiện tượng khác nhau.

Dự đoán rằng câu trả lời sẽ giữ nguyên đã sai. Với cùng một nhãn mô hình chạy tại chỗ là Qwen3.8 Flash Next, câu trả lời vẫn khác nhau ngay cả khi phiếu không thay đổi. Chưa rõ thiết lập lấy mẫu, cách dùng bộ nhớ đệm hay các lần trả lời có độc lập với nhau hay không. Những quan sát này không cho biết vì sao câu trả lời thay đổi, người đọc sẽ hiểu câu hỏi thế nào hay ai nên được thưởng.

[Toàn bộ 1 728 nhãn đã ghi nhận](../../research/outcomes/replay/languages/repeated.tsv) · [Câu hỏi](../../research/outcomes/replay/languages/questions.tsv) · [Đáp án](../../research/outcomes/replay/languages/key.tsv) · [Các phép kiểm tra](../../research/outcomes/repeated.test.ts)
