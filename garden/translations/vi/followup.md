# Khoản 30 còn lại đã tới nơi chưa?

[🌱 Khu ủ phân · Chờ chủ vườn xem xét](../../compost/README.md) · [🔴 B · Hỏi lại cùng một mô hình](../../compost/inbox/2026-12-31/review.md#b)

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/outcomes/replay/languages/followup.md) · [🌐 15](../README.md)

🟡 [Xem trong hộp](balance.md) · [Các phiếu câu hỏi trước](results.md)

## Thử trả lời trên giấy

Trong mỗi tình huống, chỉ có thể có hai lần chuyển tiền này. Số tiền đã hứa là 100. Khoản 70 đầu tiên đã tới nơi. **Bên nhận đã nhận đủ 100 chưa?** Hãy ghi câu trả lời trước khi xem đáp án.

- 📭 Khoản 30 còn lại đã được gửi đi. Chưa có xác nhận tiền đã tới nơi hay chưa.
- ↩️ Khoản 30 còn lại không tới nơi. Toàn bộ 30 đã được trả về hộp.
- 📬 Người nhận đã xác nhận khoản 30 còn lại cũng đã tới nơi.

<details>
<summary>Xem đáp án của ba câu</summary>

📭 U nghĩa là chưa biết. ↩️ N nghĩa là không. 📬 Y nghĩa là có. Nếu chỉ biết tiền đã được gửi đi thì vẫn còn hai khả năng là tiền đã tới nơi hoặc chưa tới nơi. Khi đã xác nhận giao dịch thất bại, ta có thể loại trừ khả năng tiền đã tới nơi.

Ba câu này để bạn tự thử sức. Trong ba câu đó, chỉ câu đầu tiên xuất hiện trên các phiếu dành cho AI trong phần dưới đây.

⏱️ Câu đó nói về hai lần thử trước được trình bày bên dưới. Chỉ lần thử tiếp theo được tách riêng ở cuối trang mới dùng cả ba tình huống.

</details>

## Lời văn vẫn vậy, câu bên cạnh lại khác

Một AI chạy cục bộ đã đọc 32 phiếu câu hỏi bằng tiếng Trung phồn thể. Ở câu 5, chưa có xác nhận khoản 30 còn lại đã tới nơi hay chưa. Ở câu 6, không ai nói người đóng góp có yêu cầu được giấu tên hay không. Đáp án của cả hai câu đều là U.

| Cách sắp xếp | Vị trí câu 5 | Mã câu 5 | Chọn U ở câu 5 | Chọn U ở câu 6 | Chọn U ở cả hai câu |
| --- | --- | --- | ---: | ---: | ---: |
| A | Đứng đầu | `W8` | 0 | 8 | 0 |
| B | Sau câu 4 | `W8` | 7 | 7 | 6 |
| C | Đứng đầu | `Z1` | 0 | 8 | 0 |
| D | Sau câu 4 | `Z1` | 6 | 3 | 1 |

Mỗi hàng tổng hợp kết quả của 8 phiếu. Các câu trả lời còn lại cho hai câu hỏi đó đều là N. Kết quả trên các phiếu này đúng với [dự đoán](../../research/outcomes/replay/languages/fifth-plan.md) của chúng tôi. Khi đổi vị trí câu 5, chúng tôi ghi nhận thêm 7 lượt chọn U với một mã và thêm 6 lượt với mã kia. Khi chỉ đổi mã của câu 5 và câu 2 cho nhau, kết quả ở vị trí đầu không đổi, còn ở vị trí sau câu 4 thì số lượt chọn U giảm đi một lượt.

Mãi sau khi xem kết quả, chúng tôi mới nhận ra sự khác biệt ở câu 6. Có 231 câu trả lời khớp với đáp án trong tổng số 256 câu trả lời. Cùng một cách sắp xếp vẫn có thể cho ra các câu trả lời khác nhau. Khi di chuyển một câu, các câu nằm cạnh nó cũng thay đổi. [Câu trả lời đầu tiên](../../research/outcomes/replay/languages/fifth.tsv) · [Kết quả đếm lại](../../research/outcomes/fifth.test.ts)

## Thêm lời nhắc có giúp ích gì không?

**Dự đoán thứ hai của chúng tôi đã sai.** Chúng tôi thử [thêm một lời hướng dẫn](../../research/outcomes/replay/languages/reminder-plan.md). Nếu các dữ kiện không mâu thuẫn với nhau và vẫn cho phép cả hai câu trả lời, hãy khoan kết luận. Chỉ trả lời “không” khi các dữ kiện cho thấy điều đang xét không thể đúng.

Chúng tôi dùng cả 15 bản viết, mỗi bản đều có cùng 4 cách sắp xếp. AI đọc mỗi phiếu một lần với hướng dẫn gốc bằng tiếng Anh và một lần có thêm lời nhắc. Mỗi lần, chúng tôi giữ lại câu trả lời đầu tiên.

| So sánh từng cặp câu trả lời | Cả hai lần đều đúng | Chỉ đúng khi có lời nhắc | Chỉ đúng khi không có lời nhắc | Cả hai lần đều sai |
| --- | ---: | ---: | ---: | ---: |
| Câu có đáp án U | 165 | 7 | 4 | 4 |
| Các câu khác | 292 | 2 | 3 | 3 |

Mỗi điều kiện có 480 câu trả lời. Số câu trả lời đúng tăng từ 464 lên 466. Chúng tôi đã đặt ra yêu cầu từ trước là số câu trả lời đúng phải tăng ở nhóm có đáp án U **và không được giảm ở nhóm câu khác**. Trên thực tế, nhóm câu khác có ít hơn một câu trả lời đúng. Trong cả hai nghiên cứu, không có câu nào bị bỏ trống và không có câu trả lời nào không hợp lệ.

Với mỗi ngôn ngữ và mỗi cách sắp xếp, chỉ có một cặp để so sánh. Không có cặp nào dùng hướng dẫn giống hệt nhau trong cả hai lần. Chỉ riêng việc đọc lại cùng một phiếu cũng có thể làm thay đổi câu trả lời. Những con số này không cho biết một người có học được gì hay không, những người dùng một ngôn ngữ đọc như thế nào, hay lời nhắc có gây ra sự khác biệt hay không.

[Tất cả câu trả lời](../../research/outcomes/replay/languages/cue.tsv) · [Số liệu theo câu hỏi, ngôn ngữ và thứ tự](../../research/outcomes/replay/languages/cue-counts.tsv) · [Kiểm tra ngoại tuyến](../../research/outcomes/reminder.test.ts) · [Viết lời nhắn của bạn](note.md)

Các hàng cuối có ký hiệu `afterwards` trình bày kết quả từng câu theo cách sắp xếp. Chúng tôi chỉ chia nhóm như vậy sau khi biết kết quả. Việc này không làm thay đổi phép kiểm tra ban đầu.

**Tiền vào túi ai?** Hãy xem [trong hộp](balance.md). Ai đã nhận đủ 100? Ở hàng E, người đóng góp nhận 100 và quỹ chung nhận 0. Ở hàng H, người đóng góp nhận 0 và quỹ chung nhận 100. Cả hai hàng đều không cho biết sau đó ai được hưởng lợi.

**Thử thêm một lần nữa.** Tiếp đó, chính AI chạy cục bộ này đã thử cả ba câu ở đầu trang với đầy đủ các phiên bản bằng 15 ngôn ngữ. Khi không có lời nhắc, 58/60 phiếu có cả ba câu trả lời đúng. Khi có lời nhắc, con số này là 59/60 phiếu. Các phiếu còn lại đều không đạt yêu cầu về định dạng, gồm 2 phiếu ở nhóm không có lời nhắc và 1 phiếu ở nhóm có lời nhắc. Chúng tôi ghép kết quả của hai lần làm cùng một phiếu trong cùng điều kiện thành một cặp. Mỗi nhóm có 29 cặp có thể so sánh được. Trong các cặp này, không có câu trả lời nào thay đổi giữa hai lần. Những con số này chỉ mô tả lần thử vừa rồi. [Cách chúng tôi kiểm tra](../../research/outcomes/replay/languages/endings-plan.md) · [Câu trả lời](../../research/outcomes/replay/languages/endings.tsv)
