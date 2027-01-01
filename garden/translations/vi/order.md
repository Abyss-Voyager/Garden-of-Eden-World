# Khi thứ tự câu hỏi hoặc mã câu thay đổi

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/outcomes/replay/languages/order-plan.md) · [🌐 15](../README.md)

↪ [Cùng một câu hỏi, hai câu trả lời](results.md)

**🟡 Phép thử tiếp theo được chọn sau [lần thử đầu](sheets.md)** · [Phiếu câu hỏi](../../research/outcomes/replay/languages/questions.tsv)

Trong lần thử đầu, câu trả lời của mô hình không khớp đáp án ở cùng hai dạng câu hỏi trên ba bản bài đọc. Cách diễn đạt, mã câu, vị trí và các câu hỏi xung quanh cùng thay đổi. Hãy tách riêng hai yếu tố để xem xét. Cách này chưa thể xác định riêng ảnh hưởng của cả một ngôn ngữ.

## Chốt cách thử trước khi thu thập câu trả lời cho đợt này

Giữ nguyên tám câu hỏi của từng bản, dùng cùng hướng dẫn bằng tiếng Anh dưới đây và cùng nhãn mô hình chạy tại chỗ là Qwen3.8 Flash Next. Ba bản có câu trả lời khác đáp án được chọn sau khi đã thấy những khác biệt đó. Dùng bản tiếng Anh để đối chiếu. Thực hiện theo thứ tự en, zh-Hant, de, th. Không gộp bất kỳ câu trả lời nào của đợt này với lần thử đầu.

> Chỉ dựa vào bằng chứng được nêu trong từng câu hỏi giả định để phân loại. Xét riêng từng trường hợp. Trả lời Y nếu bằng chứng ủng hộ nhận định trong câu hỏi, N nếu bằng chứng trái với nhận định, U nếu chưa đủ bằng chứng để biết chuyện gì đã xảy ra, C nếu các bản ghi mâu thuẫn nhau về cùng một sự việc. Không tự giả định bất cứ dữ kiện nào chưa được nêu. Chỉ trả về một đối tượng JSON, dùng mã câu làm khóa và nhãn gồm một chữ cái làm giá trị dạng chuỗi. Không thêm lời giải thích hay khối mã.

1. Gán cho các câu từ 1 đến 8 lần lượt các mã `B4 G2 W8 D5 Z1 K7 P9 S3`. Ghép mã với nội dung của từng câu hỏi thành một cặp. Khi chưa dịch vòng, ta có bản dùng làm mốc so sánh.
2. **Chỉ đổi thứ tự câu hỏi**. Dịch vòng tám cặp sang trái từ 0 đến 7 vị trí. Mỗi câu giữ nguyên mã và lần lượt xuất hiện ở mọi vị trí.
3. **Chỉ đổi mã câu**. Giữ nguyên thứ tự câu hỏi. Dịch vòng danh sách mã sang trái từ 0 đến 7 vị trí. Mỗi câu lần lượt nhận đủ các mã và luôn ở nguyên vị trí.
4. Với mỗi mức dịch vòng, thử đổi thứ tự câu hỏi trước, sau đó thử đổi mã câu. Ở mỗi bước, lần lượt thử cả bốn bản. Hai lượt không dịch vòng được chủ ý sắp xếp để mỗi bản nhận lại đúng cùng một yêu cầu thêm một lần. Nếu có khác biệt ở đây thì ngay cả khi giữ nguyên cả hai yếu tố, kết quả vẫn có thể thay đổi. Tổng cộng có 64 yêu cầu và 512 nhãn. Với mỗi bản, hai lượt làm mốc được tính là hai lần quan sát nhưng chỉ là một đầu vào duy nhất.
5. Mỗi phiếu dùng một yêu cầu gồm hướng dẫn, một dấu xuống dòng và một đối tượng JSON viết gọn với các khóa theo đúng thứ tự quy định. Không đưa tệp, nhãn đáp án hay câu trả lời trước đó vào yêu cầu. Giữ phản hồi đầu tiên cho từng yêu cầu. Thiếu nhãn thì ghi là thiếu. Phản hồi không đọc được theo cấu trúc quy định hoặc nhãn sai định dạng thì giữ lại và ghi là không hợp lệ. Hiển thị cả những lượt chưa hoàn tất. Không được lấy kết quả thử lại để thay thế.

**Dự đoán.** Với từng câu, hãy đối chiếu câu trả lời với đáp án có sẵn và so sánh các lần trả lời với nhau. Đánh dấu từng câu khác đáp án, nhãn bị thiếu hoặc không hợp lệ, mọi thay đổi khi chỉ dịch vòng thứ tự câu hỏi hoặc mã câu và mọi khác biệt giữa các lần lặp lại bản làm mốc. Nếu những chi tiết này không ảnh hưởng đến kết quả, ta dự đoán câu trả lời sẽ giữ nguyên qua các lần dịch vòng. Có thay đổi thì cần xem xét. Nếu không có khác biệt, vẫn cần để ngỏ khả năng cách diễn đạt hoặc yếu tố chưa thử khác có ảnh hưởng. Tám câu hỏi và một mô hình không đủ để xếp hạng các ngôn ngữ hay quyết định ai xứng đáng được thưởng.

## Nội dung bổ sung trước khi có bất kỳ câu trả lời nào của đợt thử tiếp theo

15 bản đầu tiên có tám cách sắp xếp khác nhau. Cùng một câu ở cùng vị trí và mang cùng mã trong hai bản vẫn có thể nhận được câu trả lời khác nhau. Trước hết, chúng tôi sẽ gửi lại nguyên văn các phiếu ban đầu có câu trả lời khác đáp án. Sau đó, chúng tôi sẽ thực hiện phép so sánh 64 phiếu tổng cộng ba lần. Giữ nguyên kế hoạch ban đầu và báo cáo riêng kết quả đợt đầu.

| Đợt | Phiếu | Nhãn | Điều gì được giữ nguyên? |
| --- | ---: | ---: | --- |
| Yêu cầu gốc, tám vòng theo thứ tự zh-Hant, de, th | 24 | 192 | Nội dung, hướng dẫn, mã và vị trí của từng câu hỏi gốc |
| Lần so sánh đầu với 64 phiếu nêu trên | 64 | 512 | Mỗi lần chỉ thay đổi một yếu tố |
| Lặp lại phép so sánh đó thêm hai lần | 128 | 1 024 | Các yêu cầu giống hệt đợt đầu |

[Thứ tự và nhãn cụ thể](../../research/outcomes/replay/languages/design.ts) xác định 216 yêu cầu mới với 1 728 ô trả lời. Phản hồi để trống được tính là thiếu. Nếu JSON sai định dạng hoặc có khóa trùng nhau thì cả phiếu không hợp lệ. Trong phiếu đúng cấu trúc, không có mã câu thì ghi là thiếu, nhãn sai định dạng thì ghi là không hợp lệ. Báo cáo riêng từng loại. Chỉ nhãn đọc được mới có thể tính là khác đáp án. Trong từng bản, so sánh các lần trả lời cùng một câu, tính cả hai lượt làm mốc. Ghi riêng sự thay đổi giữa các lần gửi yêu cầu giống hệt nhau và sự thay đổi giữa các yêu cầu khác nhau. Không coi các đầu vào giống hệt nhau hay các lần gọi lặp lại cùng một mô hình là những người trả lời độc lập.

Giao diện trên máy cho biết nhãn mô hình. Chúng tôi chưa xác minh được tham số nhiệt độ lấy mẫu, giá trị khởi tạo ngẫu nhiên, cách dùng bộ nhớ đệm hay việc các lần trả lời có độc lập với nhau hay không. Câu trả lời thay đổi sau khi dịch vòng chưa chứng minh được chính việc dịch vòng đã gây ra thay đổi. Hãy báo cáo mọi khác biệt, kể cả khi chúng bác bỏ dự đoán. Giữ nguyên ba chỗ khác đáp án ban đầu. Không dùng kết quả để quyết định việc liên quan đến con người hay tiền bạc.

**“Đầu tiên” có nghĩa gì?** Lần thử ban đầu ghi nhận một lần trả lời của mô hình tại chỗ cho mỗi phiếu trong số 15 phiếu. Chúng tôi lưu JSON do giao diện trên máy trả về. Không còn phần văn bản nằm ngoài đoạn JSON đã trích xuất. Trong phép so sánh mới, chỉ chấp nhận đúng nhãn của bộ xử lý yêu cầu đó và chỉ cho thử một lần. Nếu giao diện gặp lỗi và không trả được câu trả lời, hãy ghi riêng lỗi này. Phản hồi không đọc được thì tính là không hợp lệ, phản hồi trống mà không có báo lỗi thì tính là thiếu. Nếu phải dừng giữa chừng, hãy giữ tất cả các phiếu đã có.
