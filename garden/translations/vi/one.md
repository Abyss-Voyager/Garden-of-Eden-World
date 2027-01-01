# Một công cụ đã giải quyết được bao nhiêu vấn đề?

[🌱 Khu ủ phân · Chờ chủ vườn xem xét](../../compost/README.md) · [🔴 C · Thiếu trường hợp đối chiếu](../../compost/inbox/2026-12-31/review.md#c)

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/outcomes/one.md) · [🌐 15](../README.md)

↪ [Chỉ thiếu một trang có thể làm thay đổi câu trả lời không?](missing.md)

🟡 [Thử sức với thử thách có thưởng](bounty.md) · [Sáu cái cây](matrix.md) · [Kiểm tra bản nháp](contract.md)

**Ba báo cáo cùng mô tả một bản sửa lỗi. Có người gửi đi gửi lại bản sửa lỗi đó. Bạn chứng minh được bao nhiêu kết quả?**

<details>
<summary>Kiểm tra đáp án</summary>

Chỉ nhìn số báo cáo thì chưa thể biết. Nếu xác nhận được bản sửa đã giải quyết một vấn đề, hãy ghi **1** kết quả. Gửi lại cùng bằng chứng chỉ thêm **0** kết quả.

</details>

✏️ Để lại một dòng cho ngày mai. Mình đã đoán ＿＿. Mình thấy ＿＿. Manh mối khiến mình đổi ý là ＿＿.

[Lưu ghi chú](note.md) · [Bạn có thể tiêu hết 70 xu không?](reserved.md) · [🧭 Quay lại phần hướng dẫn](guide.md)

## Hai câu hỏi đã thống nhất từ trước

💰 **Ai nhận sai số tiền?** [Hai khoản tiền đã hứa](../../governance/developer-rewards/ledger/entries.csv) lần lượt là 30 và 100. Khoản nào đã trả đúng thì cứ để nguyên. Nếu hai người nhận được 60 và 70, hãy chỉ ra cả hai chỗ chênh lệch. Người đầu nhận thừa 30, người sau nhận thiếu 30. Tổng số tiền đã hứa và tổng số tiền đã trả đều là 130.

🧾 **Cùng một biên lai có được ghi hai lần cho cùng một phần được chia không?** Hãy làm theo [các ví dụ trên giấy](receipts.md). Đánh dấu M và Q để xem xét lại. Chấp nhận C vì việc chia nhỏ đã được cho phép. Chấp nhận E và F vì đó là những lần chuyển tiền riêng biệt dùng chung mã giao dịch.

## Tìm xem kết quả nào đã mất

| Lần thử | 💰 | 🧾 | Kết quả đã được chứng minh |
| --- | --- | --- | ---: |
| T | ❌ | ❌ | 0 |
| P | ✅ | ❌ | 1 |
| S | ✅ | ❌ | 1 |
| R | ❌ | ✅ | 1 |
| B | ✅ | ✅ | 2 |

T chỉ kiểm tra tổng số tiền. P còn kiểm tra số tiền từng người nhận được. S cứ gặp mã giao dịch lặp lại là cảnh báo nên báo động nhầm ở C, E và F. R phát hiện biên lai bị ghi hai lần cho cùng một phần được chia, nhưng khi kiểm tra tiền thì chỉ xem tổng số. B vượt qua cả hai nhóm bài kiểm tra.

**Bạn thay P bằng R. Bạn có giữ được kết quả đầu tiên không?**

<details>
<summary>Lật xem đáp án</summary>

P và R mỗi bên chứng minh được một kết quả. R có thêm khả năng kiểm tra biên lai nhưng mất khả năng kiểm tra số tiền của từng người. Gộp báo cáo từ hai lần thử không chứng minh được rằng một phiên bản có thể làm cả hai việc. Khi chuyển từ P sang B, chỉ có phần kiểm tra biên lai là mới.

</details>

## Lặp lại cùng một bản sửa lỗi

Hãy ghi rằng một báo cáo được lặp lại 100 lần. P vẫn chỉ chứng minh được một kết quả, còn T vẫn là không. Chúng tôi chỉ thay đổi số lần lặp trong một bài kiểm tra. Chúng tôi không gửi gì cả.

Che kết quả của một ví dụ bắt buộc trong B. Câu hỏi tương ứng vẫn chưa có kết luận. Nếu bạn đưa ra những quan sát trái ngược nhau về ví dụ đó trong cùng một lần thử, câu trả lời vẫn còn gây tranh cãi dù số lần lặp có lớn đến đâu. Hãy để kết quả còn lại hiển thị.

[Thử kiểm tra](../../research/outcomes/ledger.test.ts) · [Xem cách đếm](../../research/outcomes/one-result.ts)

Các ví dụ này giả định rằng người xét duyệt đã đối chiếu từng báo cáo với câu hỏi, phiên bản và bài kiểm tra tương ứng. Phạm vi chỉ gồm bảy phép kiểm tra này. ❓ Ai sẽ cùng xác nhận rằng một câu hỏi mới thực sự khác với những câu hỏi trước? Nhiều người có thể cùng góp sức tạo nên một kết quả. Các con số này không quyết định phần công lao của từng người và không làm phát sinh khoản thanh toán nào.

```sh
bun test ./research/outcomes/ledger.test.ts
```

## Thử đổi câu hỏi

Giả sử cùng một người lần lượt xét duyệt P, R rồi B. Ở mỗi bước, hãy đếm số câu hỏi khác nhau đã vượt qua bài kiểm tra ít nhất một lần tính đến lúc đó. Kết quả lần lượt là 1, 2 rồi 2. Với B, chức năng kiểm tra số tiền của từng người đã trở lại. Một giai đoạn thiếu bằng chứng có ý nghĩa khác với một lần kiểm tra không đạt.

Bây giờ hãy thử một thỏa thuận khác trên giấy. Yêu cầu phát cảnh báo mỗi khi mã giao dịch lặp lại. Giữ nguyên đầu ra của T, P, S, R và B. Điểm của các phiên bản này lần lượt trở thành 0, 1, 2, 0 và 1. S kiểm tra số tiền của từng người giống như P. Chỉ riêng việc cảnh báo về biên lai mới hoàn toàn dựa vào mã giao dịch.

**Chính bài kiểm tra của chúng tôi cũng có một cái bẫy.** Cả năm ví dụ về biên lai đều có mã lặp lại. Với câu hỏi mới, ngay cả một chuông báo kêu liên tục cũng sẽ vượt qua bài kiểm tra. Hãy thử [ví dụ I](../../governance/bounties/examples/matches.csv). Ở đây có hai mã khác nhau. Chuông báo phải im lặng.

Quay lại câu hỏi ban đầu. Trong Q, hãy thử đổi hai khoản cùng bằng 5 thành một khoản 6 và một khoản 4. Tổng vẫn là 10. Lúc này, công cụ chỉ tìm các dòng giống hệt nhau sẽ bỏ sót cặp này. Cùng một biên lai vẫn được ghi hai lần cho cùng một phần được chia. Hãy tìm hiểu nguyên nhân trước khi kết luận. Nếu cả hai khoản đều là 6, tổng còn vượt quá mức 10 đã thỏa thuận.
