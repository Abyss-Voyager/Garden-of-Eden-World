# Nếu kết quả đầu tiên không đạt khi kiểm tra lại

[📚 Hướng dẫn đọc](guide.md) · [English](../../governance/bounties/balance-check.md) · [🌐 15](../README.md)

↪ [Chúng ta đã cam kết điều gì?](promise.md)

**🟡 Bài tập trên giấy · 0.2** · [繁體中文](../../社區規則/尾款反例試算.md) · [Dự thảo gốc](contract.md) · [Sáu mục cần kiểm tra](matrix.md)

[Thử đối chiếu biên nhận](receipts.md) · Chỉ nhìn vào các tổng số dưới đây, ta không thể phát hiện việc đổi người nhận hay việc dùng cùng một biên nhận ở sổ khác.

> **Trong hộp còn 30. Có người đưa ra lời giải tốt hơn. Ta có thể hứa trả thêm 100 không?** Vẫn thiếu 70. Tìm được lời giải tốt hơn cũng không làm tiền quay về hộp.

Trang này làm rõ phạm vi áp dụng của hai nhận định trong bản 0.1. Phép tính số dư đơn giản giả định mọi khoản chuyển đều đã rõ kết quả. Ví dụ hoàn tiền giả định trước đó chưa chi trả khoản nào. Cả hai ví dụ đều để ngỏ cách xử lý khi một khiếu nại được chấp nhận. Bài tập này không thực hiện giao dịch chuyển tiền nào.

## 🟡 Lần theo dòng tiền

Mỗi hàng cho thấy tình trạng của **cùng một khoản 100** ở một thời điểm, với một loại tài sản và một khoản thưởng duy nhất. Giả sử không có phí và cũng không thu hồi khoản nào. Hãy bắt đầu từ hàng đã trả 70 rồi thử riêng từng phương án. Đừng cộng các hàng với nhau.

| Trường hợp | Số còn giữ trong hộp | Số đã chuyển nhưng chưa rõ kết quả | Số các cá nhân đã nhận | Số quỹ chung đã nhận | Số đã hoàn cho người góp quỹ |
| --- | ---: | ---: | ---: | ---: | ---: |
| A · Đã nhận hai khoản 80 và 20 | 100 | 0 | 0 | 0 | 0 |
| B · Người giải đã nhận 70 | 30 | 0 | 70 | 0 | 0 |
| C · Đã gửi 30 cuối cùng, chưa rõ kết quả | 0 | 30 | 70 | 0 | 0 |
| D · Đã xác nhận chuyển tiền thất bại và ghi nhận lại 30 trong hộp | 30 | 0 | 70 | 0 | 0 |
| E · Đã xác nhận 30 cuối cùng đến tay người nhận | 0 | 0 | 100 | 0 | 0 |
| F · Sau B, kết quả trước đó bị bác bỏ | 30 | 0 | 70 | 0 | 0 |
| G · Từ A, đến lúc kết thúc vẫn không ai đủ điều kiện và không còn việc gì chờ xử lý | 0 | 0 | 0 | 0 | 100 |
| H · Từ A, phần chia đã được duyệt thuộc về người đóng góp được xác nhận là không có thẻ. Quỹ chung đã nhận phần đó | 0 | 0 | 0 | 100 | 0 |

Cộng năm cột trong từng hàng. Mỗi đơn vị chỉ được ghi vào đúng một cột. Ở C, số không có nghĩa là không còn khoản tiền **nào khác** để phân bổ. Ta không thể dựa vào đó để biết ví đang hiển thị số dư bao nhiêu. Hãy chờ bằng chứng trước khi thử chuyển lại hoặc hoàn tiền. Chỉ riêng việc thiếu biên nhận không chứng minh được giao dịch đã thất bại hay thành công. D và E là hai kết quả có thể xảy ra sau C.

Đối chiếu riêng theo từng khoản thưởng, mạng và loại tài sản. Dù cùng ví còn giữ 70 dành cho một khoản thưởng khác, ta cũng không thể dùng số đó để bù phần thiếu này. Đối chiếu cả số tiền lẫn nơi nhận của từng khoản chuyển. Nếu sau này thu hồi được tiền, hãy xác minh rồi ghi riêng thành một khoản thu và liên kết với khoản chi ban đầu.

## 🟡 Số tiền như nhau, quyền lợi khác nhau

| Điều gì đã thay đổi sau B? | Chúng ta có thể kết luận gì? | Điều gì còn bỏ ngỏ? |
| --- | --- | --- |
| Người giải vẫn đủ điều kiện và kết quả vẫn được công nhận | Vẫn còn phải trả 30. Trước khi cho phép chi trả, hãy kiểm tra xem có khoản chuyển nào chưa rõ kết quả không. | Ai có quyền cho chi khoản này? |
| Bằng chứng cho kết quả đầu tiên không còn đủ sức thuyết phục | Khoản 70 đã đến tay người nhận. Hãy liên kết bản đính chính với phát hiện ban đầu. Tạm giữ 30 còn lại để xem xét. | Có ai được hưởng 30 này không? Nếu có thì là ai? |
| Một lời giải khác đạt yêu cầu | Nếu có yêu cầu mới thanh toán 100, với 30 đang giữ thì ta còn thiếu 70. Hãy ghi riêng yêu cầu mới này với những khoản thưởng đã có tiền để chi trả. | Vẫn cần quyết định cách áp dụng các điều khoản cũ, có thể thu hồi tiền hay không, ai chịu tổn thất và có bổ sung kinh phí hay không. |
| Người nhận bị mất ví | Chỉ riêng việc mất quyền truy cập không chứng minh được người đó không có thẻ. Nếu chưa rõ người đó có được hưởng phần chia hay không, hãy để phần đó ở trạng thái chờ. | Căn cứ vào ngày nào để xét điều kiện nhận thưởng? Làm sao khôi phục quyền truy cập? |

**Cần phân biệt số tiền thực có, yêu cầu thanh toán và thẩm quyền quyết định.** Khoản 70 vẫn được giữ nguyên trong sổ dù lời giải đầu tiên không còn được công nhận. Yêu cầu thanh toán có thể chính đáng ngay cả khi quỹ thiếu tiền. Bài tập này không hủy yêu cầu nào, không cho phép trả lần thứ hai, không buộc ai trả lại tiền và cũng không chia 30 còn lại cho những người góp quỹ. Quỹ chung được bảo vệ vẫn nguyên vẹn.

## 🟡 Mọi ý kiến phản đối đều ảnh hưởng đến khoản chi này sao?

Hãy hình dung một nhiệm vụ khác cũng còn 30 chưa trả. Tiêu chí nghiệm thu là phải có nước chậm nhất vào lúc bình minh **nếu có điện**. Ai cũng có thể đưa ra bằng chứng, kể cả người mới chưa có token.

| Bằng chứng | Ảnh hưởng đến việc nghiệm thu | Số tiền tạm giữ thêm do báo cáo này |
| --- | --- | ---: |
| Suốt đêm không có nước dù có điện và các điều kiện đã thỏa thuận đều được đáp ứng | Kiểm tra lại việc cấp nước. Tiếp tục tạm giữ phần chưa trả để xem xét. | 30 |
| Không có nước trong lúc mất điện, ngoài các điều kiện đã thỏa thuận | Ghi nhận vấn đề cần tìm hiểu về khả năng cấp nước khi có sự cố. Trường hợp này không mâu thuẫn với cam kết vốn chỉ áp dụng khi có điện. | 0 |
| Bản sao của báo cáo đã được trả lời, không có bằng chứng mới | Liên kết báo cáo với quyết định trước đó. Kiểm tra lại nếu điều kiện hoặc kết quả quan sát thay đổi. | 0 |

Dù không tạm giữ thêm tiền, ta cũng chưa được phép chi. Các khoản đã tạm giữ vẫn giữ nguyên. Nếu chưa rõ báo cáo có liên quan hay không, hãy chỉ ra nhận định đang bị phản bác và đề nghị xem xét. Ghi rõ ai đang chờ, chờ từ khi nào, còn thiếu bằng chứng gì và khi nào sẽ xem xét tiếp. Chờ đủ lâu cũng không thể thay cho việc đánh giá bằng chứng.

❓ Ai quyết định báo cáo có liên quan hay không? Ai có thể phản đối quyết định đó và hạn trả lời là khi nào? Người không có nguồn lực có thể tham gia thế nào trong lúc chờ? Rủi ro nào do nhà tài trợ, người giải hay một bên khác tự nguyện gánh chịu? Những câu hỏi này vẫn còn bỏ ngỏ.

[Kiểm tra các con số](../../governance/bounties/settlement-examples.csv) · [Đóng góp thêm một trường hợp](CONTRIBUTING.md)
