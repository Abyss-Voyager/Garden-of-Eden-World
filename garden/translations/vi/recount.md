# Đã thanh toán đúng chưa? Số dư đã về không chưa?

[🌱 Khu ủ phân · Chờ chủ vườn xem xét](../../compost/README.md) · [🟠 D · Chỉ gồm các trường hợp đã chọn](../../compost/inbox/2026-12-31/review.md#d)

[📚 Hướng dẫn đọc](guide.md) · [English](../../research/conditions/recount.md) · [🌐 15](../README.md)

**🟡 Kiểm tra lại các ví dụ** · [繁體中文](../../research/conditions/重算.md) · [Bài nghiên cứu chính](study.md) · [Nguồn](catalog.md)

Người nhận vừa nhận được 5 trong tổng số 10 đã cam kết. Đợt này đã trả đúng người, đúng số tiền. Vẫn còn 5 chưa trả. Người kiểm tra đang trả lời câu hỏi nào?

## Che hết các cột, chỉ chừa lại một cột

Trong [tám ví dụ nhỏ](../../research/conditions/eight.csv), hãy che hết các cột, chỉ chừa lại cột mã trường hợp và cột giao dịch. Trong từng trường hợp, hãy đánh dấu nhãn giao dịch nào xuất hiện nhiều lần, kể cả khi hai dòng mang nhãn đó ghi hai lần chuyển tiền khác nhau. Mở các cột còn lại ra rồi hãy đánh giá cách kiểm tra nhanh này. Mỗi trường hợp độc lập với các trường hợp khác và chỉ dùng một mạng, một đơn vị tính. Cả hai khoản phân bổ trong S1 đều đã được cho phép. Nếu số tiền trên biên nhận xuất hiện nhiều lần mà cả giao dịch lẫn vị trí đều trùng nhau thì các dòng đó cùng ghi nhận một lần chuyển tiền.

| Ví dụ | Chuyện gì đã xảy ra? | Có nhãn nào lặp lại không? |
| --- | --- | --- |
| S1 | Một người nhận, được phép chia 30 thành 10 và 20 | Có |
| S2 | Hai lần chuyển tiền trong cùng một giao dịch | Có |
| S3 | Hai khoản thanh toán độc lập | Không |
| S4 | Đợt đầu đã nhận 5 trong tổng số 10 | Không |
| S5 | Mỗi sổ đều tính trọn 30 | Có |
| S6 | Cùng một khoản phân bổ 5 được ghi hai lần | Có |
| S7 | Hai người nhận bị ghi đảo cho nhau dưới hai nhãn khác nhau | Không |
| S8 | Nhầm quỹ | Không |

| Câu hỏi được nêu | Số trường hợp bị cảnh báo nhầm trong nhóm đạt yêu cầu | Số trường hợp bị bỏ sót trong nhóm cần xem xét |
| --- | ---: | ---: |
| S1–S8 · Sổ có ghi đúng khoản thanh toán đợt này không? | 2/4 | 2/4 |
| Vẫn những bản ghi đó · Phần chia này còn vấn đề gì cần xem xét không, kể cả việc trả thiếu? | 2/3 | 3/5 |
| [Các trường hợp A–V trước đây](../../governance/bounties/examples/matches.csv) · Dùng kết quả đối chiếu có sẵn | 3/7 | 8/15 |

So sánh hai dòng đầu, chỉ S4 đổi nhóm. Trong [bài kiểm tra trước](../../research/outcomes/ledger.test.ts), phần chia chưa được trả đủ ở L vẫn được xếp vào nhóm cần xử lý. Ở D, hai người nhận bị ghi đảo cho nhau dưới cùng một nhãn, còn ở S7 có hai nhãn. T đạt yêu cầu đối chiếu nhưng trên một biên nhận vẫn còn 20 chưa phân bổ. Hãy kiểm tra riêng các số dư đó. Các ví dụ này được chọn có chủ đích. Không thể dùng tỷ lệ trong đó để ước tính tỷ lệ sai sót thực tế.

## Các con số cho ta biết gì?

| Nội dung kiểm tra | Kết quả | Giới hạn |
| --- | --- | --- |
| Cùng 100 thửa đất, ba phép kiểm tra, mỗi phép có 95 thửa đạt yêu cầu | Có từ 85 đến 95 thửa đạt cả ba yêu cầu. Có nhiều nhất 15 thửa không đạt ít nhất một yêu cầu. | Xem danh sách các thửa không đạt từng yêu cầu sẽ phân biệt được các trường hợp. |
| [Hiệp ước năm 1957, Điều 148(2)](https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=CELEX%3A11957E%2FTXT#page=126) | Với trọng số lần lượt là 2, 4, 4, 4, 1, 2 và ngưỡng thông qua là 12, lá phiếu có trọng số thấp nhất quyết định kết quả trong 0 trên 720 cách sắp xếp thứ tự bỏ phiếu. Nếu còn yêu cầu ít nhất bốn thành viên tán thành, con số này tăng lên 12 trên 720. | Đây là các điều kiện biểu quyết từng được áp dụng trong lịch sử. |
| [Ấn Độ, bảng 6](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=54) | Cả 35 giá trị nhỏ nhất đều khớp với báo cáo. Tính đều đặn của việc cấp nước thấp nhất ở 6 dòng, chất lượng nước ở 19 dòng và lượng nước ở 10 dòng. Không có dòng nào có nhiều tiêu chí cùng đứng thấp nhất. | Có tính cả dòng tổng hợp toàn quốc. [Các số liệu này](https://jaljeevanmission.gov.in/sites/default/files/2025-12/FHTC_National%20Report%202024.pdf#page=52) không cho biết hộ nào đạt cả ba tiêu chí. |
| [Optimism, 303 đề xuất](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json) | Trong nhóm không liên kết với gói phần mềm nào, 37 đề xuất có số tiền lớn hơn không và 210 đề xuất có số tiền bằng không. Trong nhóm có liên kết, các con số tương ứng là 46 và 10. Tổng cộng là 500 000,04 so với [ngân sách 500 000](https://raw.githubusercontent.com/ethereum-optimism/Retro-Funding/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml). | Không có biên nhận. Phần chênh lệch 0,04 chưa được lý giải. |
| [Nhãn treo thưởng](https://raw.githubusercontent.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv) | 1 508 + 1 308 = 2 816 mã định danh (ID) khác nhau. Cộng thêm [692 mã trong hình 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6) thì được 3 508. | [Bảng 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5) ghi 3 509. Chỉ từ chênh lệch này, ta không thể biết nguyên nhân hay mã nào còn thiếu. |

<details>
<summary>Tự đếm lại để kiểm chứng</summary>

Dùng Bun để chạy các lệnh từ thư mục gốc của kho mã nguồn. Lệnh đầu dùng các ví dụ có sẵn trên máy. Lệnh thứ hai kiểm tra xem bản sao của hai tệp Optimism và bảng phiếu công việc có đúng phiên bản đã chọn hay không rồi mới đọc dữ liệu. Lệnh này không chạy mã tải về.

```sh
bun test ./research/conditions ./research/outcomes/ledger.test.ts
bun run research/conditions/recount.ts --fetch
```

Để kiểm tra bảng cấp nước, hãy lưu báo cáo quốc gia trong liên kết với tên `report.pdf` rồi dùng công cụ đọc văn bản của Poppler. Xem trang 54 của tệp PDF, tức trang 38 theo số trang in. [Công cụ đọc](../../research/conditions/recount.ts) kiểm tra bốn cột số theo thứ tự gốc. Nếu bố cục khác đi, hãy đối chiếu với bản gốc.

```sh
pdftotext -f 54 -l 54 -layout report.pdf - | bun run research/conditions/recount.ts --table6
```

</details>

❓ Trong tình huống nào khác ta có thể làm đúng một bước mà vẫn chưa thực hiện trọn cam kết ban đầu?

## Kiểm tra biên nhận trước khi kết luận còn tiền chưa trả

🟡 Trong cả hai ví dụ, số tiền cam kết là 10 và sổ cái ghi đã phân bổ 5. Hãy đối chiếu với bảng thứ hai.

| Số tiền trên biên nhận đã xác nhận | Số tiền cam kết trừ số đã phân bổ | Số tiền trên biên nhận trừ số đã phân bổ |
| ---: | ---: | ---: |
| 5 | 5 | 0 |
| 10 | 5 | 5 |

Sổ cái cho thấy mức chênh lệch như nhau. Trong ví dụ thứ hai, nếu chuyển thêm 5 thì tổng số tiền đã nhận sẽ lên tới 15. Hãy hỏi khoản 5 chưa phân bổ thuộc về yêu cầu thanh toán nào. Chỉ nhìn một dòng ghi nhận thanh toán một phần thì chưa biết cần chuyển bao nhiêu.

[Bảng thứ hai](../../research/conditions/receipts.csv) ghi rõ lần chuyển tiền, tình trạng xác nhận và các mục đích được phép sử dụng tiền cho từng trường hợp trong tám ví dụ. [Các phép kiểm tra](../../research/conditions/receipts.test.ts) đối chiếu hai bảng rồi thay đổi một dữ kiện. Ở S6, nếu tính cả hai dòng giống hệt nhau thì số dư hai bên đều bằng không nhưng vẫn có cảnh báo trùng lặp. Nếu chỉ tính một dòng thì mỗi bên còn dư 5. Cách tính nào cũng còn điểm cần xem xét và chưa cho phép chi trả.

Khi đối chiếu riêng các trường hợp A–V trước đây, ta chưa thể kết luận về G và O vì thiếu xác nhận hoặc biên nhận. Nếu coi khoản trả đợt này ở L là hợp lệ, cùng cách kiểm tra nhanh đó sẽ cảnh báo nhầm 3 trong 8 trường hợp hợp lệ và bỏ sót 5 trong 12 trường hợp cần xem xét. Hai bảng ở đây đều là ví dụ giả định do cùng một người lập. Nếu xóa cùng một dòng ở cả hai bảng, ta có thể mất mọi dấu vết của dòng đó. Khi kiểm tra thực tế, số liệu về khoản thực nhận phải lấy từ một nguồn độc lập có cùng phạm vi.

[Kiểm tra thêm một cột.](compare.md) Liệu thiếu một phiếu công việc có giải thích được cả hai con số tổng cộng? Hai danh sách khác nhau có thể cho cùng kết quả hiển thị không? Có phải cùng một hộ đã đáp ứng mọi điều kiện?
