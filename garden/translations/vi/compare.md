# Tổng số có thể che khuất điều gì?

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/conditions/cross-check.md) · [🌐 15](../README.md)

↪ [Đổi chỗ hai dòng có làm thay đổi phần phân bổ của dự án nào không?](replay.md)

[繁體中文](../../research/conditions/總數少說了什麼.md) · [Phép so sánh đầu tiên](recount.md) · [Nguồn tài liệu của nghiên cứu](catalog.md)

**Ít hơn một vấn đề nhưng tổng tiền lại nhiều hơn. Thiếu một dòng có thể giải thích cả hai chênh lệch không?**

## 1 · Đếm riêng số vấn đề và số lần treo thưởng

Cột tiền cộng các khoản treo thưởng. “Đã trả” là nhãn nhóm nghiên cứu gắn cho một phiếu công việc. Bảng này không có biên nhận thanh toán.

| Bản ghi trên Bountysource | Phiếu công việc | Khoản treo thưởng | Số tiền treo thưởng, USD |
| --- | ---: | ---: | ---: |
| Đã đóng và đã trả thưởng | 1 508 | 2 402 | 218 624 |
| Còn mở tại thời điểm kiểm tra | 1 308 | 2 125 | 146 435 |
| Đã đóng và chưa trả thưởng | 692 | ? | 41 856 |
| Tổng của ba nhóm | 3 508 | ? | 406 915 |
| Bài báo, bảng 2 | 3 509 | 5 445 | 406 425 |

<details>
<summary>Có thể làm cho cả hai số tổng khớp nhau không?</summary>

Chúng tôi đếm các phiếu công việc không trùng nhau trong [tệp dữ liệu](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) bằng cách nhóm `I_B_cnt` và `I_B_total_value` theo `Label`. Phần này chỉ bao gồm hai dòng đầu. Dòng thứ ba lấy từ [hình 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) và [mục 8.1](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12).

So với [bảng 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5), ba nhóm cộng lại có **ít hơn một phiếu công việc nhưng nhiều hơn 490 đô la**. Thêm một phiếu có giá trị bằng không hoặc dương thì không thể làm cho cả hai số tổng cùng khớp. Chúng tôi thiếu dữ liệu từng dòng của nhóm còn thiếu và bảng đối chiếu giữa các phiên bản. Cùng một phiếu công việc có thể có thêm khoản treo thưởng thứ hai.

</details>

## 2 · Có thể do làm tròn mà dư 0,04 không?

[303 đề xuất được hiển thị](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) có tổng cộng 500 000,04 OP. [Ngân sách](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79) là 500 000 OP. Có 220 khoản bằng không, 8 khoản chạm mức trần 25 000 và 75 khoản dương khác. Theo mặc định, [công cụ phân bổ](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78) làm tròn từng dòng đến hai chữ số thập phân. [Đoạn mã gọi công cụ](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89) giữ nguyên thiết lập đó.

🟡 Hãy hình dung ba danh sách khác nhau ngay trước khi làm tròn. Bắt đầu từ số tiền đang hiển thị. Trong 75 khoản trên, chỉ thay đổi vài khoản đầu tiên theo thứ tự trong tệp. Mỗi danh sách giả định đều có tổng là 500 000 trước khi làm tròn.

| Trừ bao nhiêu? | Sau khi làm tròn | Số dòng khác với số liệu hiển thị |
| --- | ---: | ---: |
| Trừ 0,001 ở mỗi dòng trong 40 dòng | 500 000,04 | 0 |
| Trừ 0,004 ở mỗi dòng trong 10 dòng | 500 000,04 | 0 |
| Trừ 0,01 ở mỗi dòng trong 4 dòng | 500 000,00 | 4 |

Sau khi làm tròn, hai danh sách giả định cho kết quả khớp với từng dòng đang hiển thị. Đó là một cách giải thích có thể xảy ra. Chỉ dựa vào [các tệp hiển thị kết quả](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241) thì chưa biết số tiền trước đó, chính xác lần chạy nào đã tạo ra kết quả này hay ai thực nhận bao nhiêu.

🟡 **Nếu tổng tiền trước khi làm tròn khác đi thì sao?** Ba lần thử đầu chủ ý trừ đi tổng cộng 0,04. Bây giờ, cho phép mỗi khoản trong 75 khoản tăng hoặc giảm tối đa 0,004, mỗi lần một phần nghìn. Giữ nguyên các dòng còn lại. Cùng một bảng hiển thị có thể tương ứng với **601 số tổng khác nhau**, từ 499 999,740 đến 500 000,340. Ví dụ, cộng 0,004 vào mỗi khoản trong 10 khoản chọn từ 75 khoản đó sẽ cho tổng 500 000,08 trước khi làm tròn. Chúng tôi đã kiểm tra mọi số tổng trong phạm vi giới hạn này. Vẫn chưa biết quy trình phân bổ thực sự có thể tạo ra những danh sách nào.

## 3 · Có phải cùng một hộ đã đáp ứng cả ba tiêu chí?

🟡 Một vườn cây khác kiểm tra xem nước có tới nơi, có tới đúng lúc và có đạt chất lượng hay không. Phía đông và phía tây có số thửa đất bằng nhau.

| Địa điểm | Có nước | Đúng lúc | Chất lượng | Giá trị thấp nhất trong dòng |
| --- | ---: | ---: | ---: | ---: |
| Phía đông | 90% | 60% | 90% | 60% |
| Phía tây | 60% | 90% | 90% | 60% |
| Tính trung bình mỗi cột trước | 75% | 75% | 90% | 75% |

Lấy số thấp nhất trên mỗi dòng rồi tính trung bình hai số đó, bạn được **60%**. Tính trung bình từng cột trước rồi lấy kết quả thấp nhất, bạn được **75%**. Cả hai kết quả đều không cho biết thửa đất nào đạt đủ ba tiêu chí.

Theo [bảng 2 của một nghiên cứu riêng về nước uống](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/), có 25 trong 27 cuộc khảo sát báo cáo đủ ba tiêu chí. Hai cuộc không báo cáo việc có nước khi cần. Trong cả 25 dòng đó, giá trị thấp nhất trong các tỷ lệ toàn quốc đều cao hơn tỷ lệ ước tính theo từng hộ. Mức chênh giữa các số liệu ước tính đã công bố dao động từ 0,9 đến 20 điểm phần trăm. Ở 9 dòng, ngay cả cỡ mẫu dùng cho hai ước tính cũng khác nhau.

Chúng tôi đối chiếu các con số đã công bố. [Nghiên cứu](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/) dùng trọng số khảo sát. Chúng tôi không tính lại các ước tính gộp, không kiểm định ý nghĩa thống kê và cũng không suy đoán hộ nào có nước trong [cuộc khảo sát riêng ở Ấn Độ](recount.md).

## Tự thử các phép kiểm tra

Đọc mã của công cụ phân bổ giúp ta biết bước làm tròn nằm ở đâu. Phép kiểm tra dữ liệu công khai dưới đây dùng các kết quả và thiết lập đã công bố, không chạy công cụ phân bổ. Các phép thử ngoại tuyến dùng các dòng giả định và số liệu chép từ bài báo.

Từ thư mục gốc của dự án, chạy `bun test ./research/conditions/cross-check.test.ts` để thử [các ví dụ ngoại tuyến](../../research/conditions/cross-check.test.ts). Nếu chọn [kiểm tra dữ liệu công khai](../../research/conditions/cross-check.ts), chương trình sẽ đọc bốn tệp qua mạng, kiểm tra ba đầu vào đã ấn định phiên bản và một số giá trị được chọn từ bảng khảo sát. Các con số trích từ bài báo về treo thưởng vẫn cần được đối chiếu trực tiếp trên trang báo.

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ Nếu được xin thêm một bản ghi, bạn muốn có danh sách phiếu công việc, số tiền trước khi làm tròn hay số liệu quan sát từng thửa đất? Bản ghi đó sẽ giúp trả lời dứt điểm câu hỏi nào?
