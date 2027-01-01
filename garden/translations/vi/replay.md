# Đổi chỗ hai dòng có làm thay đổi phần phân bổ của dự án nào không?

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [Câu hỏi trước về việc làm tròn](compare.md) · [Để lại ghi chú](note.md)

Các dự án, tháng được ghi lại và thao tác thực hiện đều giữ nguyên. Chỉ có hai dòng đổi chỗ cho nhau. Trước khi mở đáp án, hãy ghi lại dự đoán của bạn. **Trong 303 mức phân bổ, có bao nhiêu mức sẽ thay đổi?**

<details>
<summary>Kiểm tra dự đoán của bạn</summary>

**75 mức phân bổ đã thay đổi.** Trong lần thử này, 2 mức tăng và 73 mức giảm. Mức thay đổi lớn nhất là 21,63 OP. Chúng tôi chỉ đổi chỗ hai bản ghi liên quan đến cùng một nhà phát triển và cùng một công cụ. Hai bản ghi thuộc hai tháng khác nhau.

Hãy lưu cả dự đoán lẫn kết quả bạn quan sát được. Nếu chỉ ghi lại kết quả, người khác sẽ không biết bạn có đổi ý hay không.

Số tiền thay đổi bao nhiêu? Sau khi làm tròn, trong 75 khoản thay đổi, tổng phần tăng là 21,93 OP và tổng phần giảm là 21,99 OP. Đảo ngược toàn bộ tệp hoạt động cũng làm thay đổi 75 khoản, tổng phần tăng là 3 117,33 OP và tổng phần giảm là 3 117,39 OP. Trong cả hai lần so sánh, 220 khoản bằng không và 8 khoản đã chạm trần vẫn giữ nguyên.

Hai dòng chỉ khác nhau ở cột tháng. Đổi chỗ hai giá trị tháng cho ra tệp giống hệt khi đổi chỗ cả hai dòng. Chỉ tính đây là một lần quan sát. Chúng tôi đã đọc mã nguồn của dự án gốc và dùng [chương trình thứ hai tự viết](../../research/conditions/second-approach.ts) để tính lại theo thứ tự ban đầu và theo thứ tự đảo ngược hoàn toàn.

</details>

## Vì sao tổng lại dư ra 0,04?

Trong ví dụ này, đơn vị tính là token OP. Chúng tôi chọn một đợt Optimism tài trợ cho các công cụ phát triển phần mềm và dùng [năm bảng dữ liệu đầu vào](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data) cùng [các thiết lập](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml) của đợt đó. Khi đối chiếu kết quả tự tính với [các mức phân bổ hiển thị](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) theo ID dự án, chúng tôi thấy **303 trên 303** dự án đều khớp, kể cả 220 dự án có mức phân bổ bằng không. Trước khi làm tròn, tổng là 500 000 OP với sai số nhỏ hơn một phần triệu OP. Làm tròn từng dòng đến hai chữ số thập phân khiến 44 mức tăng và 31 mức giảm. Tổng khi đó là 500 000,04 OP.

Chúng tôi đã tái hiện được khoản chênh lệch này trong phép tính của mình. [Tệp đã công bố](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217) chỉ dùng để hiển thị kết quả. Tệp này không thể chứng minh lần chạy nào đã tạo ra nó hay có ai thực sự được thanh toán hay không.

## Cùng bản ghi, khác thứ tự

| Lần thử | Tăng | Giảm | Không đổi | Tổng tính bằng OP |
| --- | ---: | ---: | ---: | ---: |
| Thứ tự ban đầu | 0 | 0 | 303 | 500 000,04 |
| Chỉ đổi chỗ hai bản ghi nêu trên | 2 | 73 | 228 | 499 999,98 |
| Đảo ngược thứ tự tất cả các dòng hoạt động | 39 | 36 | 228 | 499 999,98 |
| Sắp xếp theo tháng, tháng sớm nhất trước | 42 | 33 | 228 | 500 000,02 |
| Chỉ đảo thứ tự trong từng đoạn gồm các dòng liên tiếp thuộc cùng một tháng | 0 | 0 | 303 | 500 000,04 |
| Chỉ đảo thứ tự các dòng về gói phần mềm | 0 | 0 | 303 | 500 000,04 |

Hãy so sánh từng dòng với kết quả theo thứ tự ban đầu. Hai lần thử có cùng tổng là 499 999,98. Khi đảo ngược toàn bộ thứ tự, mức thay đổi lớn nhất là 459,11 OP. Các dự án đủ điều kiện vẫn giữ nguyên trong mọi lần thử.

**Tại sao thứ tự lại quan trọng ở đây?** Hãy hình dung một đường ống chia thành hai nhánh đông và tây. Nhánh phía tây có trọng số 1. Nhánh phía đông có hai giá trị được ghi lần lượt là 1 và 3. Chỉ giữ lại giá trị đọc được sau cùng. Tỉ lệ trọng số giữa nhánh đông và nhánh tây lúc này là 3 trên 1. Nếu đọc cùng những mẩu giấy ghi số đó theo thứ tự ngược lại, tỉ lệ sẽ là 1 trên 1.

[Phép tính](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135) dùng [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563). Khi một liên kết xuất hiện lại với cùng điểm đầu và điểm cuối, [đồ thị](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html) cập nhật trọng số của liên kết đó. Chỉ các liên kết có trọng số dương mới được đưa vào đồ thị. Bản ghi được đọc sau trong tệp có thể ghi lại một sự kiện xảy ra sớm hơn. [Bước phân bổ](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74) chia một khoản ngân sách cố định nên một thay đổi có thể ảnh hưởng đến các dự án khác.

## Điều gì có thể làm thay đổi kết luận?

Sau khi thử đảo ngược toàn bộ thứ tự, chúng tôi thử đổi chỗ một cặp bản ghi. Chúng tôi xét từng cặp nhà phát triển và công cụ theo thứ tự trong tệp. Với mỗi cặp, chúng tôi xem bản ghi đầu tiên và cuối cùng trong số những bản ghi có trọng số dương. Chúng tôi chọn cặp đầu tiên có hai bản ghi đó thuộc hai tháng khác nhau và chỉ đổi chỗ hai bản ghi này. Trong một lần thử riêng, chúng tôi chỉ thay đổi [ngưỡng sai số để dừng tính toán](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html) từ `1e-8` thành `1e-12`. Việc này làm 6 mức phân bổ thay đổi, mỗi mức chênh 0,01 OP.

Hai chương trình được viết riêng cho kết quả trùng khớp với nhau cả khi dùng thứ tự ban đầu lẫn khi đảo ngược thứ tự toàn bộ các dòng hoạt động. Cả hai cùng tham khảo một phương pháp tính gốc. Việc đổi chỗ một cặp bản ghi là lần thử bổ sung sau đó. Các lần thử này không cho biết ý định của bất kỳ ai hay cộng đồng muốn dùng thứ tự nào.

❓ Thứ tự nào có ý nghĩa đối với công việc này? Hãy thử đảo thứ tự các trang trong một cuốn sổ mà vẫn giữ nguyên ngày tháng. Sau đó, hãy thử thay đổi chính các ngày tháng ấy. [Thử xem điều gì xảy ra khi thiếu một trang](missing.md).

[Ví dụ ngoại tuyến](../../research/conditions/replay.test.ts) · [Tính lại nếu muốn](../../research/conditions/replay.ts) · [Điểm số được chuyển đến chương trình phân bổ như thế nào](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

Khi chạy từ thư mục gốc của dự án, `bun test ./research/conditions/replay.test.ts` dùng dữ liệu giả lập. Với Bun 1.3.14, `bun run research/conditions/replay.ts --fetch` tải xuống 7 tệp dữ liệu công khai đã được chọn sẵn, kiểm tra dấu vân tay số của từng tệp rồi in ra các tổng và kết quả đếm. Giá trị trong các trường có tên kết thúc bằng `Cents` được tính theo đơn vị một phần trăm OP.
