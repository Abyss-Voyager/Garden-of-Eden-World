# Một hợp đồng thông minh cốt lõi cho Vườn Địa Đàng

[📚 Hướng dẫn đọc](guide.md) · [English](../../governance/core-contract.md) · [🌐 15](../README.md)

↪ [Chúng ta đã cam kết điều gì?](promise.md) · [Đã đặt hai giờ. Bạn thực sự có thể dùng được bao lâu?](compute.md) · [Một công cụ đã giải quyết được bao nhiêu vấn đề?](one.md)

[🟡 Công thức ngắn giả định mọi giao dịch chuyển tiền đều đã rõ kết quả. Xem ví dụ riêng về khoản tiền đang chuyển.](balance.md)

**🟡 Dự thảo để thảo luận 0.1** · [繁體中文](../../社區規則/伊甸園核心智能合約草案.md) · [Treo thưởng](bounty.md) · [Sáu cây](matrix.md) · [Sổ cái](ledger.md)

> **Một người đã nhận 70 trong số 100 token. Lần tiếp theo có thể trả bao nhiêu?** Tối đa 30. Nếu phần còn lại đang bị tranh chấp, không trả thêm cho tới khi giải quyết xong.

Hãy hình dung một chiếc hộp có khóa và một cuốn sổ biên nhận. Chiếc hộp đếm được những gì bên trong, nhưng vẫn cần người kiểm tra xem nước đã tới vườn cây chưa. Tài liệu này mô tả một phương án thiết kế. Chưa kích hoạt hợp đồng, ví hay token nào và cũng chưa thực hiện khoản thanh toán nào.

## Ai làm việc gì?

| Ở đâu | Trách nhiệm | Những việc tự chúng chưa đủ để chi trả |
| --- | --- | --- |
| GitHub | Nêu rõ vấn đề, công bố các phép thử nghiệm thu và lưu phiên bản mã đã nộp. | Mở phiếu công việc, đẩy thay đổi lên kho hoặc gộp mã. |
| Cộng đồng và AI | Trước khi bắt đầu công việc, cộng đồng xác định mức bằng chứng cần có, cách đo lợi ích và phương pháp phân chia. AI giúp so sánh kết quả và nhận diện các ý kiến phản đối từ cả sáu cây. | Một cuộc bỏ phiếu, điểm do AI chấm, sự chấp thuận của người đứng đầu hoặc một chữ ký thiếu bằng chứng đi kèm. |
| Hợp đồng cốt lõi | Kiểm tra các điều khoản đã thỏa thuận, việc ủy quyền, số tiền hiện có, điều kiện nhận thưởng và các phần chưa trả. Ghi lại các khoản tiền thực sự đã chuyển. | Một lời cam kết, bản sao thứ hai của biên nhận hoặc đồng hồ đếm ngược về không. |

Một [hợp đồng Ethereum](https://ethereum.org/en/developers/docs/smart-contracts/) cần có giao dịch mới chạy được. [Dữ liệu bên ngoài](https://ethereum.org/en/developers/docs/oracles/) phải được đưa vào hợp đồng. Người nộp bản đánh giá đưa ra một nhận định để hợp đồng đối chiếu với các quy tắc của nó. Chữ ký cho biết nguồn gốc nhận định. Những người khác vẫn phải có thể lặp lại phép thử.

**Một trăm lần đẩy mã lên kho tạo ra một kết quả hữu ích đã được kiểm chứng thì chỉ được ghi nhận một kết quả.** Nhiều người có thể cùng đóng góp vào kết quả đó. Chi phí tính toán không làm tăng hay giảm công lao được ghi nhận. Một lần thử thất bại chỉ có thể làm căn cứ cho một phát hiện riêng nếu qua phép thử riêng, nó giải đáp được một câu hỏi khác.

## 🟡 Một khoản thưởng, hai kết cục có thể xảy ra

Người yêu cầu nạp 80 token, một người ủng hộ nạp thêm 20 token cùng loại. Giả sử không có phí. Nhiệm vụ là phát hiện một khoản thanh toán chuyển nhầm người trong [sổ cái thử nghiệm](bounty.md). **130 là dữ liệu kiểm thử. Khoản thưởng là 100.**

| Bước | Điều thay đổi | Số còn tạm giữ |
| --- | --- | ---: |
| Mở `B-01` theo `v1` | Ấn định điều khoản và hạn chót. Quỹ mới thực nhận 80. Ghi riêng khoản 20 đã cam kết. | 80 |
| Nạp thêm | Quỹ đã nhận 20. Đối chiếu cả hai bản ghi chuyển tiền với cùng một khoản nạp đó. | 100 |
| Rà soát | Ba phiếu công việc mô tả cùng một cách sửa. Kiểm thử cả trường hợp trả đúng lẫn trả sai. Lưu các ý kiến phản đối cùng với bằng chứng. | 100 |
| A · Chấp nhận `O-01` | Trong ví dụ này, một người giải đủ điều kiện được hưởng toàn bộ phần thưởng. Ghi nhận số phải trả là 100. | 100 |
| A · Trả một phần | Xác nhận người nhận đã nhận 70. Nếu nhận lại cùng biên nhận thì số liệu vẫn không đổi. | 30 |
| A · Có khiếu nại | Tạm giữ 30 đang tranh chấp, kể cả khi đã quá hạn. Chỉ được trả 30 cuối cùng sau khi đã giải quyết xong khiếu nại và xác định yêu cầu nhận thưởng vẫn còn hiệu lực. | 30 → 0 |
| B · Trường hợp khác, không có kết quả đủ điều kiện | Quay lại bước rà soát. Đến khi quá hạn, không có kết quả nào được chấp nhận, không còn hồ sơ chờ rà soát, không còn khiếu nại và cũng không có khoản thanh toán nào chưa rõ tình trạng. Hoàn 80 cho người yêu cầu và 20 cho người ủng hộ đã góp quỹ ban đầu. | 100 → 0 |

A và B là hai trường hợp loại trừ nhau. Khi một phần thưởng đã được dành riêng cho kết quả được chấp nhận, chỉ riêng việc hết hạn không thể biến phần đó thành khoản hoàn tiền. Khoản chuyển đã xác nhận vẫn được lưu trong hồ sơ ngay cả khi sau này có bằng chứng mới.

## 🟡 Tám việc của cùng một chiếc hộp

| Công việc | Cần kiểm tra gì |
| --- | --- |
| 1 · Khóa | Xác định nhiệm vụ có thưởng, điều khoản, loại tài sản, mạng và những người góp quỹ. Mỗi khoản thực nạp chỉ được tính một lần. Mỗi quỹ chỉ có một bên được quyền chi trả. |
| 2 · Kiểm tra điều kiện nhận thưởng | Muốn nhận thưởng cá nhân phải có thẻ định danh không thể chuyển nhượng (SBT). Khi chưa rõ tình trạng thẻ, hãy tạm giữ phần thưởng. Nếu đã xác nhận người đóng góp không có thẻ, phần của họ được chuyển vào quỹ chung được bảo vệ. Người đứng đầu dự án không được rút khoản đó. |
| 3 · Ghi sổ | Ghi riêng các khoản cam kết, số phải trả, tiền đang chuyển và số đã xác nhận thực nhận. Đối chiếu từng khoản chuyển với nguồn và nơi nhận. |
| 4 · Phân bổ | Áp dụng phương pháp đã công bố cho các đóng góp được chấp nhận. Tổng các phần chia không được vượt quá số tiền trong quỹ. Đổi tên hay thêm bằng chứng mới cho cùng một công việc không tạo thêm phần chia. |
| 5 · Chi trả | Chỉ trả phần còn thiếu đã được phê duyệt và không có tranh chấp, đúng nơi nhận đã thỏa thuận. Nếu chuyển tiền thất bại, khoản đó vẫn phải trả. Nếu chưa chắc người nhận đã nhận được tiền, hãy giữ riêng khoản đó và đối soát trước khi thử chuyển lại. |
| 6 · Ngăn yêu cầu nhận thưởng trùng lặp | Kiểm tra số còn phải trả của từng phần chia và ủy quyền dùng một lần. Việc chi trả và ghi sổ phải được thực hiện cùng nhau. Tổng số đúng vẫn có thể che khuất việc trả nhầm người. |
| 7 · Hoàn tiền | Dựa vào bản ghi các khoản nạp ban đầu. Không được dùng cùng một đơn vị tài sản để vừa trả thưởng vừa hoàn tiền. Đối soát riêng từng khoản hoàn trả. |
| 8 · Đốt token khi người giữ chọn quy đổi | Giữ riêng số token được chọn. Với đề nghị quy đổi có nguồn tài trợ riêng, chỉ đốt số token tương ứng với phần đã xác nhận giao cho người nhận. Việc trả thưởng chỉ chuyển token hiện có từ bên này sang bên kia. |

**Với từng khoản thưởng và từng loại tài sản**, số thực nhận bằng số còn giữ cộng với các khoản đã xác nhận chi trả cho cá nhân, các khoản đã chuyển vào quỹ chung và các khoản đã hoàn lại. Các khoản còn phải trả vẫn nằm trong số đang giữ cho tới khi được thanh toán. Kiểm tra từng người nhận và cả tổng số. Không cộng thêm khoản phải trả vào số dư tiền.

<details>
<summary>Người rà soát tiếp theo phải có thể tái hiện những gì?</summary>

Lưu phiên bản mã nguồn, các phép thử, dữ liệu đầu vào, kết quả, phản ví dụ và liên kết giữa những bản nộp tương đương. Gắn bản đánh giá với nhiệm vụ có thưởng, phiên bản và dấu vân tay của điều khoản, kết quả, phần của từng người đóng góp, thẩm quyền rà soát và tình trạng tranh chấp. Kiểm tra xem bản đánh giá còn hiệu lực hay không trước khi quyết toán. Quyết định thay thế phải dẫn chiếu đến quyết định cũ.

Mỗi ủy quyền nêu rõ mạng, hợp đồng, nhiệm vụ có thưởng, điều khoản, kết quả, phần chia, người nhận, loại tài sản, số lượng, thời điểm hết hạn và mã ủy quyền duy nhất. Biên nhận cho biết mạng, giao dịch và khoản chuyển cụ thể. Hai khoản chuyển trong cùng một giao dịch có thể là hai khoản riêng biệt. Hai giải pháp mang tên khác nhau có thể tương đương. Trường hợp sau cần bằng chứng và sự rà soát bên ngoài hợp đồng.

Không đưa bảng đối chiếu danh tính cá nhân, thông tin bí mật và biên nhận riêng tư vào Git hay dữ liệu công khai trên chuỗi. Ở đây, hãy dùng mã định danh giả định. Thiết kế sau này có thể dùng ví thông thường. Chỉ riêng việc sở hữu ví không thể chứng minh chủ ví là người thật và không đăng ký nhiều danh tính khác nhau.

[Năm phương án tích hợp](components.md) mô tả những cách khác để cung cấp bằng chứng hoặc quyết toán khoản thưởng. Nếu chọn quỹ Allo để chi trả, hợp đồng cốt lõi ghi nhận khoản quỹ đó đã chi và không được chuyển lại cùng khoản tiền ấy. Bài tập trên giấy này không bắt buộc phải dùng bất kỳ phương án nào trong số năm phương án đó.

</details>

## 🟡 Điều gì được giữ tách biệt?

- Người đứng đầu có thể quyết định cách sử dụng các khoản tiền của dự án không bị ràng buộc. [Sổ cái dự án](ledger.md) phân biệt khoản tự nguyện cho tặng với số tiền vốn đã phải trả. Người đứng đầu không được lấy khoản thưởng đã khóa hay rút từ quỹ chung.
- Muốn phát hành token quản trị cho những đóng góp ban đầu đã được kiểm chứng thì cần có quyết định riêng. Nếu không có kết quả hữu ích, chỉ bỏ công sức thôi sẽ không được cấp token. Việc có nhà tài trợ đến sau không tự động tạo thêm phần thưởng thứ hai.
- Người giải đã nhận 100 token. Trong một [ví dụ riêng về quy đổi](bounty.md), họ giữ lại 50, đề nghị đổi 30 lấy 15 U và 20 lấy hai giờ sử dụng GPU. Ở đây U là USDT. Nếu chỉ nhận được 15 U và đã xác nhận hủy yêu cầu sử dụng thiết bị, hãy đốt 30 và giữ lại 70. Nếu yêu cầu chưa được giải quyết, số token tương ứng vẫn phải được giữ riêng. Ví dụ này không ấn định giá, không bảo đảm quy đổi và không cho phép rút từ quỹ chung.

## ❓ Những câu hỏi cần giải đáp trước khi xây dựng

Ai có quyền xác nhận kết quả và tình trạng thẻ, khiếu nại quyết định, giải quyết tranh chấp hoặc tạm dừng thanh toán? Có thể tạm giữ tiền trong bao lâu? Nếu mất ví hoặc phát hiện sai sót sau khi thanh toán thì sao? Cộng đồng sẽ chấp nhận chuỗi nào, loại tài sản nào, mức phí, cách làm tròn, hạn mức phát hành, tài sản bảo đảm và quyền nâng cấp ra sao?

[Gửi một phản ví dụ bằng ngôn ngữ của bạn](CONTRIBUTING.md)
