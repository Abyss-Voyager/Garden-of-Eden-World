# Chỉ thiếu một trang có thể làm thay đổi câu trả lời không?

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/outcomes/missing.md) · [🌐 15](../README.md)

🟡 Trò chơi trên giấy · [Hai danh sách](desk.md) · [Hai nhiệm vụ](one.md)

## 4 quả này thuộc về ai?

Tiền công của người mang nước đến là 4 quả trái cây. Danh sách A không có tên người này. Mỗi khi được hỏi có thể đưa 4 quả đó vào phần chung không, một người chơi luôn trả lời “**không**”. Trả lời như vậy thì đúng mấy lần?

Trước khi lật thẻ, hãy ghi dự đoán ra giấy và giữ lại cùng câu trả lời sau khi lật. Chỉ nhìn đáp án đúng, người khác không biết bạn đã học được gì.

<details>
<summary>Lật các thẻ lên</summary>

| Những điều ta biết về cùng một người trong cùng một ngày | Phần riêng | Tạm giữ | Phần chung |
| --- | ---: | ---: | ---: |
| Theo B, người này có thẻ còn hiệu lực. | 4 | 0 | 0 |
| B cũng không có tên người này. Có thể còn danh sách khác. | 0 | 4 | 0 |
| B không trả lời. | 0 | 4 | 0 |
| B cũng không có tên người này. Chỉ có hai danh sách là A và B. Cả hai đều đầy đủ và đã được cập nhật đến hiện tại. | 0 | 0 | 4 |

Trả lời “**không**” là đúng với cả 3 dòng đầu. Trong số đó, chỉ có 2 dòng mà “**tạm giữ**” là đáp án đúng. Hãy thử đưa tình huống ở dòng cuối vào một bài kiểm tra mà người khác cũng dùng được. So với dòng thứ hai, chỉ có một giả định thay đổi.

</details>

## B có giải quyết được vấn đề gì mới không?

Lấy một tờ giấy khác. Lần này, mỗi chữ cái chỉ một phiên bản của cùng một công cụ. P đạt yêu cầu khi kiểm tra số tiền. R đạt yêu cầu khi kiểm tra biên nhận. B đạt cả hai. Giữ nguyên B và che các trang trước lại.

| Các trang nhìn thấy được | Các mục kiểm tra mà B đạt yêu cầu | Nếu chỉ nhìn những trang này, mục nào đến B mới thấy ghi là đạt? |
| --- | ---: | ---: |
| P → R → B | 2 | 0 |
| R → B | 2 | 1 |
| B | 2 | 2 |

Giả sử có một danh sách riêng ghi thứ tự dự kiến là P, R rồi B. Nếu thiếu trang P, ta vẫn biết mục kiểm tra biên nhận đã đạt từ R. Còn lần đầu đạt yêu cầu khi kiểm tra số tiền là lúc nào thì **chưa rõ**. Chính danh sách đó cũng có thể bị thiếu mục.

❓ Loại bằng chứng nào sẽ khiến bạn thay đổi câu trả lời? Hãy [để lại lời nhắn](note.md) ghi rõ câu hỏi, trang bạn đã che và một tình huống làm thay đổi kết quả.

[Tình huống về thẻ](../../research/outcomes/harvest.test.ts) · [Tình huống về phiên bản](../../research/outcomes/ledger.test.ts) · [Cách kiểm tra danh sách](../../research/outcomes/one-result.ts)

Hãy thử đổi thứ tự. Trong thử nghiệm, đổi chỗ 2 tờ bất kỳ trong 21 tờ ghi chép đều cho cùng kết quả ở cả 210 cách đổi. Bây giờ hãy hoán đổi ngày ghi trên P và B. B vẫn trả lời đúng cả hai câu hỏi. Theo ngày đã ghi, lần trả lời đúng sớm nhất cho câu hỏi về số tiền giờ thuộc về B thay vì P.

Dù đủ trang, chỉ một dòng bị thiếu cũng có thể che mất ý kiến trái chiều. Hãy đối chiếu từng tờ với bản sao cũ đã lưu riêng. Nếu cùng một dòng bị thiếu ở cả hai bản, cách kiểm tra này sẽ không phát hiện được.
