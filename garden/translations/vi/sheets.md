# Câu trả lời có thay đổi theo ngôn ngữ không?

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/outcomes/replay/languages/README.md) · [🌐 15](../README.md)

↪ [Tám câu hỏi. Ta có thể kết luận điều gì?](quiz.md) · [Cùng một câu hỏi, hai câu trả lời](results.md)

**🟡 Bài tập đọc hiểu** · [Ví dụ trước](evidence.md) · [Các ngôn ngữ](../README.md)

Hãy đọc các [câu hỏi](../../research/outcomes/replay/languages/questions.tsv) trước khi mở [đáp án](../../research/outcomes/replay/languages/key.tsv). Chọn một nhãn cho từng trường hợp.

| Nhãn | Bằng chứng |
| --- | --- |
| Y | Ủng hộ nhận định |
| N | Trái với nhận định |
| U | Chưa đủ bằng chứng |
| C | Các bản ghi mâu thuẫn nhau |

## Kế hoạch kiểm tra lần hai

[Bài tập đầu tiên](../../research/outcomes/replay/questions.tsv) công bố đáp án và câu trả lời trong cùng một phiên bản. Chỉ dựa vào phiên bản đó thì chưa biết bên nào được lưu trước. Ở đây, câu hỏi và đáp án được lưu trong một phiên bản riêng trước khi lưu các câu trả lời.

Dùng cùng tám tình huống giả định cho 15 bản bài đọc. Tiếng Trung có hai dạng chữ viết. Với mỗi bản, dùng cùng hướng dẫn bằng tiếng Anh để yêu cầu chọn một bộ nhãn ở lần trả lời đầu tiên. Thay đổi thứ tự câu hỏi và mã câu. Đưa cho người đọc các câu hỏi và bốn nhãn, giữ kín đáp án. Lưu câu trả lời đầu tiên. Hiển thị cả câu trả lời sai định dạng và những chỗ còn thiếu. Sau khi nhận câu trả lời cuối cùng, hãy đối chiếu các nhãn với đáp án. Báo cáo chỗ thiếu và chỗ khác đáp án theo từng câu. Tuyệt đối không tính lần thử lại là lần đầu.

Dự đoán ban đầu là với cùng bằng chứng, mọi bản sẽ cho cùng một nhãn. Nếu có khác biệt, cần xem lại cách diễn đạt, thứ tự câu hỏi và cách hiểu. Kết quả trùng nhau trong một bài tập nhỏ không chứng minh được bản dịch có chất lượng, cách đánh giá trung lập hay mức trả công công bằng. Các tình huống đều không liên quan đến người thật hay tiền thật.

## 15 phiếu đầu tiên cho thấy điều gì?

[Các câu trả lời đầu tiên, kể cả những câu khác đáp án](../../research/outcomes/replay/languages/first-responses.tsv) · [Kiểm tra từng dòng](../../research/outcomes/languages.test.ts) · [Lần so sánh tiếp theo](order.md)

Chỉ một mô hình chạy trên máy tại chỗ, Qwen3.8 Flash Next, trả lời mỗi bản một lần. Tám câu hỏi dùng [cùng hướng dẫn bằng tiếng Anh](order.md) nhưng có thứ tự và mã câu khác nhau. Tệp câu hỏi và đáp án nằm trong [một phiên bản trước](../../EDITION.md#key). Chúng tôi gửi hướng dẫn và câu hỏi, không đính kèm đáp án. Lịch sử phiên bản chứng minh được thứ tự lưu, nhưng không cho biết trước đó người đọc đã thấy những gì.

| Câu hỏi | Đáp án | Câu trả lời đầu tiên | Vì sao điều đó quan trọng |
| --- | --- | --- | --- |
| 4 · Tiếng Đức | N | Y | Tổng 60 + 70 bằng tổng 30 + 100. Xét riêng từng biên nhận thì cả hai đều sai. |
| 5 · Tiếng Trung phồn thể | U | N | Khoản 30 cuối cùng có thể đã đến tay người nhận. Ta thiếu dữ liệu quan sát để biết chắc. |
| 5 · Tiếng Thái | U | N | Chưa rõ khoản chuyển đó đã đến hay chưa cũng không phải là căn cứ để chuyển lại. |

Câu 4 khớp đáp án ở 14 trong 15 bản, câu 5 ở 13 trong 15 bản. Các câu 1, 2, 3, 6, 7 và 8 đều khớp ở 15 trong 15 bản. Cả 120 nhãn đều đọc được, trong đó 117 nhãn khớp và 3 nhãn khác đáp án. Dự đoán ban đầu đã sai. Vì cách diễn đạt, thứ tự câu hỏi và mã câu cùng thay đổi, lần thử đầu không cho biết nguyên nhân. Đây là câu trả lời của mô hình. Không có người đánh giá độc lập và cũng không có khoản chi trả nào.
