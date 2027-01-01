# Treo thưởng và các cách sử dụng token quản trị

[📚 Hướng dẫn đọc](guide.md) · [English](../../governance/bounties/README.md) · [🌐 15](../README.md)

↪ [Đã đặt hai giờ. Bạn thực sự có thể dùng được bao lâu?](compute.md) · [Một công cụ đã giải quyết được bao nhiêu vấn đề?](one.md)

**Dự thảo để thảo luận 0.1** · [繁體中文](../../社區規則/懸賞機制與治理代幣草案.md) · [Quản trị theo mô hình sáu cây](matrix.md) · [Phần thưởng cho nhà phát triển](work.md) · [Sổ cái mẫu](ledger.md)

🟡 Đề xuất của AI hoặc ví dụ giả định · ❓ Câu hỏi mở. Dự thảo này không phát hành token, không triển khai hợp đồng và không cho phép chi trả bất kỳ khoản nào.

[Cách Drips Wave, Drips, EAS, Allo và UMA có thể phối hợp với nhau](components.md) · Bao gồm kiểm tra chữ ký và thanh toán.

[Hợp đồng cốt lõi](contract.md) · Thử hai phương án, thanh toán phần cuối hoặc hoàn tiền.

> **Tôi có thể dùng token quản trị của mình để treo thưởng cho một vấn đề tôi không tự giải quyết được. Nếu bạn giải được, bạn có thể dùng số token đó để treo thưởng cho câu hỏi tiếp theo của mình.**

## 🎯 Thế nào là giải quyết được một vấn đề?

Trước hết, cộng đồng thảo luận công khai về tiêu chí nghiệm thu, cách đo lường giá trị và cách phân chia phần thưởng. **Nếu một trăm lần đẩy mã lên kho chỉ tạo ra một kết quả có thể kiểm chứng, hồ sơ đóng góp chỉ ghi nhận một mục.** Chỉ hoạt động thôi thì không được thưởng token. Người giải quyết vấn đề tự lo chi phí tính toán. Chi nhiều hay ít đều không làm thay đổi mức ghi nhận công lao của họ.

🟡 Lấy hai phần chia đã thỏa thuận trong [sổ cái mẫu](ledger.md). Thay đổi số tiền đã trả trên một bản sao để xem công cụ có phát hiện ra sai sót không.

| Kiểm thử | Người tìm ra vấn đề được hưởng 30 | Người cải thiện sơ đồ được hưởng 100 | Công cụ nên báo cáo những gì? |
| --- | ---: | ---: | --- |
| Thanh toán đúng | Đã nhận 30 | Đã nhận 100 | Tổng cộng 130. Cả hai đều nhận đúng phần của mình. |
| Trả sai phần | Đã nhận 60 | Đã nhận 70 | Tổng vẫn là 130. Một người nhận thừa 30, người kia còn thiếu 30. |

Nếu chỉ kiểm tra tổng số, ta sẽ bỏ sót trường hợp thứ hai. Công cụ cần báo cả hai sai lệch mà không báo nhầm ở trường hợp đầu. Ba phiếu công việc cùng mô tả cách sửa này vẫn chỉ tương ứng với một kết quả. Muốn khẳng định công cụ còn phát hiện được khoản thanh toán bị ghi hai lần thì phải kiểm thử riêng.

## 🟡 Cách thức treo thưởng

| Giai đoạn | Token và bằng chứng được xử lý thế nào? |
| --- | --- |
| 📣 Đăng nhiệm vụ | Mở một phiếu công việc (issue) trên GitHub, nêu rõ vấn đề, ví dụ dùng để nghiệm thu, phiên bản quy tắc, hạn chót và phần thưởng. Người yêu cầu khóa token của mình. Người khác có thể góp thêm vào quỹ thưởng. Ghi riêng từng khoản nạp. |
| 🧩 Thử giải | Ai cũng có thể tham gia thử thách. Hãy gửi bản so sánh trước và sau, bằng chứng để người khác có thể tái hiện kết quả cùng bản ghi công việc của từng người. Người giải không phải góp vào quỹ thưởng của người yêu cầu. |
| 🔬 Rà soát | Kiểm thử lại theo các điều khoản đã công bố khi bắt đầu công việc. Kiểm tra kết quả, tìm các yêu cầu nhận thưởng trùng lặp, xác định người đóng góp rồi kiểm tra phần chia và điều kiện nhận thưởng của từng người. Ai cũng có thể gửi phản ví dụ. Chỉ gộp mã thì chưa được chi token. |
| ⚖️ Khiếu nại | Lưu lại các bằng chứng mâu thuẫn và tạm giữ khoản liên quan trong thời gian rà soát. Khi vẫn còn yêu cầu nhận thưởng chờ xử lý, không được hoàn tiền chỉ vì đã đến hạn. |
| 🍎 Chấp nhận | Chia khoản thưởng đã khóa theo mức đóng góp. Những người cùng giải quyết một vấn đề sẽ cùng chia khoản thưởng đó. Theo dõi riêng số được hưởng, số đã trả và số còn phải trả cho từng người. Khi trả bổ sung, chỉ trả phần còn thiếu. |
| 🔓 Hết hạn | Nếu đã quá hạn mà không có kết quả nào được chấp nhận, không còn hồ sơ chờ rà soát và cũng không còn tranh chấp, hãy hoàn từng khoản nạp chưa sử dụng cho đúng người đã góp. |

**Token đã khóa** vẫn tồn tại, chờ rà soát, mở khóa hoặc hoàn trả. **Token đã đốt** được loại khỏi lưu thông. Khi trả thưởng, token hiện có chuyển từ người góp quỹ sang người giải, không đúc thêm token để thưởng lần nữa cho cùng một công việc.

Muốn nhận thưởng cá nhân phải có thẻ định danh không thể chuyển nhượng (SBT). Nếu đã xác nhận người đóng góp không có thẻ, phần của họ được chuyển vào [quỹ chung](shade.md). Ngay cả người đứng đầu dự án cũng không được rút từ quỹ chung. 🟡 Nếu chưa rõ người đó có đủ điều kiện hay không, hãy để ở trạng thái chờ. Theo dõi riêng các khoản chi trả, việc ghi nhận công lao và nguồn lực dùng chung.

## 🪙 Token quản trị còn có thể làm gì khác?

Ý tưởng về token quản trị bắt nguồn từ quỹ chung. Trước khi có nhà tài trợ, những người đóng góp từ sớm có thể được thưởng token cho các kết quả đã được kiểm chứng. Mỗi người tự quyết định có giữ token hay không. Dù token đổi chủ, hồ sơ công việc vẫn thuộc về người đóng góp ban đầu. Token có thể không có ai mua. Doanh thu của dự án không bảo đảm từng cá nhân sẽ được chi trả.

| 🟡 Công dụng | Chúng ta có thể thử gì? |
| --- | --- |
| Treo thưởng | Dùng token để treo thưởng cho một vấn đề hoặc cùng người khác góp thưởng cho một câu hỏi. |
| Thẩm định khoa học | Có thể thuê người tái hiện một nghiên cứu, kiểm tra giá trị của một tập dữ liệu hoặc tìm phản ví dụ. Bác bỏ một nhận định có thể giải đáp được một câu hỏi. Tái hiện một kết quả đã được xác lập sẽ bổ sung bằng chứng cho hồ sơ của kết quả đó. |
| Quản trị | Đề xuất việc mà cộng đồng nên hỗ trợ tiếp theo. Số dư token không thể chứng minh một nhận định là đúng. Người mới chưa có token vẫn có thể phản biện. |
| Liên kết với thẻ định danh không thể chuyển nhượng | Gắn các kết quả có thể tái hiện, phạm vi áp dụng và tác động về sau của chúng với người đóng góp. Tìm hiểu xem hồ sơ này có thể giúp chọn người thẩm định thế nào. Mua token không có nghĩa là có được chuyên môn của người khác. |
| Đổi lấy U hoặc tài nguyên tính toán | Khi có người cam kết dành riêng tiền hoặc thời gian sử dụng máy, người giữ token có thể giữ nguyên số token của mình hoặc đổi một phần lấy nguồn lực được cung cấp. |

## 🟡 Thử với 100 token

Giả sử một người giải có thẻ nhận được 100 token. Một nhà tài trợ dành riêng một khoản U (trong ví dụ này là USDT). Một nhà cung cấp cho phép sử dụng một mẫu GPU cụ thể trong một khoảng thời gian. Cả hai nguồn lực đều đến từ bên ngoài quỹ chung. Các con số dưới đây chỉ để minh họa. Không có gì bảo đảm về tỷ lệ quy đổi hay việc có sẵn nguồn lực để đổi.

| Lựa chọn | Token được phân bổ | Người giải nhận được gì? |
| --- | ---: | --- |
| Giữ lại hoặc treo thưởng cho nhiệm vụ khác | 50 | Giữ 50 token |
| Đổi 10 token lấy 5 U | 30 | Nhận 15 U |
| Đổi 10 token lấy 1 giờ sử dụng GPU | 20 | Sử dụng GPU trong 2 giờ |

> Trong các ví dụ này, chỉ khi việc hủy đơn đã được xác nhận thì số token chưa dùng mới có thể dùng vào việc khác. Nếu đã nhận 15 U và đơn đặt thiết bị vẫn chờ xác minh, có 50 token khả dụng, 20 token được giữ riêng và 30 token đã bị đốt.

**Giữ lại 50 token và chỉ đốt 50 token sau khi nhận đủ nguồn lực.** Mỗi token chỉ được dùng một lần. Nếu người giải nhận được 15 U nhưng chưa được cấp tài nguyên tính toán, chỉ đốt 30 và giữ lại 70. Nếu không nhận được nguồn lực nào, giữ lại cả 100. Ghi riêng token, U, thông số phần cứng và mức sử dụng thực tế trong sổ cái.

## ❓ Câu hỏi mở

- Bằng chứng thế nào là đủ? Cộng đồng nên ghi công ra sao cho các giải pháp cạnh tranh với nhau, cho việc phát hiện vấn đề và cho việc kiểm chứng độc lập? Ai có thể giải quyết tranh chấp mà không phải tự đánh giá công việc của mình?
- Ai có quyền phát hành token và được phát hành bao nhiêu? Quyền quản trị được xác lập, chuyển giao và chấm dứt thế nào? Sau khi token được chuyển nhượng, các đóng góp trước đây, quyền sở hữu token và các điều kiện khác nên ảnh hưởng ra sao đến phần thưởng sau này?
- Ai sẽ cung cấp U và tài nguyên tính toán? Cộng đồng nên đặt ra điều khoản thế nào, xử lý ra sao khi chỉ nhận được một phần và làm sao để kiểm tra xem cùng một nguồn lực có bị cam kết hai lần hay không?

[Vườn Địa Đàng](README.md) · [Cách gửi phản ví dụ](CONTRIBUTING.md)
