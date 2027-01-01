# Chúng ta đã cam kết điều gì?

[📚 Hướng dẫn đọc](guide.md) · [English](../../governance/bounties/promise.md) · [🌐 15](../README.md)

**🟡 Hai bài tập trên giấy** · [繁體中文](../../社區規則/當初答應多少.md) · [Dự thảo chính](contract.md) · [Tám kết quả có thể xảy ra](balance.md)

## Sổ ghi 5. Biên nhận ghi 5.

Mở [dòng gốc](../../research/conditions/eight.csv#L8) của `S4`. Che số tiền phải trả. Biên nhận ghi đã nhận 5. Sổ ghi đã phân bổ 5 cho công việc này. Như vậy đã trả đủ chưa?

| Số tiền ghi trong phiên bản trước | Số phải trả theo bản sao | Số đã nhận và phân bổ | Chênh lệch theo bản sao | Chênh lệch so với phiên bản trước |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 10 | 5 | 5 | 5 |
| 10 | 5 | 5 | 0 | 5 |

Dòng cuối chỉ thay đổi một ô. Biên nhận vẫn khớp với khoản thanh toán. Điều đã thay đổi là số tiền cam kết.

[Mười ba phần chia trước đây](../../research/conditions/agreed-shares.csv) được lấy từ tám ví dụ trong phiên bản đã lưu đó. [Phép đối chiếu](../../research/conditions/receipts.test.ts) kiểm tra danh sách gốc, kể cả những phần chia bị bỏ sót trong cả hai bảng lập về sau. Cách này cũng phát hiện được khi có người đổi người nhận tiền hoặc nguồn tiền trong cả hai bản sao. Bản thân bảng cũ đã là một ví dụ có lời giải. Bản sao sáu cột đầu không thể chứng minh có người đã đồng ý, tiền đã được chuyển hay việc thay đổi đã được cho phép.

## Trong hộp có 30. Ai có quyền yêu cầu nhận khoản đó?

Bắt đầu một bài tập riêng với quỹ có 100. Chọn một chữ cái. Tìm cùng một mã lệnh trong [các chỉ dẫn](../../governance/bounties/examples/orders.csv), [các lần chuyển tiền](../../governance/bounties/examples/movements.csv) và [tình trạng của trường hợp đã chọn](../../governance/bounties/examples/snapshots.csv). Kiểm tra dòng kết quả trong [bảng tổng hợp](../../governance/bounties/settlement-examples.csv). Luôn đọc tình trạng trước khi kết luận rằng tiền chuyển đã đến nơi.

| Trường hợp | Đang giữ | Chưa rõ tiền đã đến nơi chưa | Đã xác nhận người giải nhận được | Còn gì quan trọng nữa? |
| --- | ---: | ---: | ---: | --- |
| B | 30 | 0 | 70 | Không có bản ghi nào cho thấy đã gửi khoản 30 cuối cùng. |
| C | 0 | 30 | 70 | Vẫn cần bản ghi xác nhận tiền đã đến nơi. |
| D | 30 | 0 | 70 | Lần chuyển cuối thất bại. Khoản 30 lại được tính vào số tiền ở đây. |
| F | 30 | 0 | 70 | Quyết định trước đó đã bị hủy bỏ. Biên nhận gốc vẫn có giá trị. |

B, D và F có các số tổng giống nhau. Chỉ [lịch sử từng trường hợp](balance.md) mới cho biết quyết định nào đã thay đổi. Nếu bỏ lần chuyển cuối khỏi hồ sơ một trường hợp đã hoàn tất, ta cũng có thể thu được các con số như ở B.

[Phép kiểm tra trên giấy](../../research/outcomes/box.test.ts) xét cả tám trường hợp. Các mục đối chiếu gồm phiên bản điều khoản, mạng, tài sản, nguồn, nơi nhận, số tiền, thẩm quyền và mã của lần chuyển tiền. Khi hoàn tiền, cần lần ngược từng khoản 80 và 20 về đúng khoản nạp ban đầu. Trong ví dụ này, chỉ quỹ thực hiện việc chi trả. Một bộ phận khác có thể đọc bản ghi thanh toán đó mà không trả tiền lần nữa.

## Còn thiếu gì?

Cả hai bài tập đều dùng các bản ghi giả định được tạo cùng nhau. Bảng mới mô tả các chỉ dẫn có thể được đưa ra. Bảng không có chữ ký hay bằng chứng đồng thuận. Khi đối chiếu thực tế, cần có thỏa thuận ban đầu được lưu trước lúc bắt tay vào việc, các lần sửa đổi và phê duyệt, bản đánh giá có ghi ngày về kết quả và điều kiện được nhận tiền, cùng hồ sơ riêng về mọi lần chuyển tiền trong cùng phạm vi. Không đưa hồ sơ riêng tư vào Git.

❓ Nếu hai phiên bản mâu thuẫn nhau, ai có thể chỉ ra phiên bản nào có hiệu lực vào ngày đó? Trong lúc chưa có câu trả lời, người đang chờ vẫn có thể nhận được hỗ trợ gì? [Thử bài tập về nguồn lực dùng chung.](access.md)

## 🟡 Hai đồng hồ và hai điểm dừng

**Bằng chứng thay đổi khi nào?** Thử đặt cùng một biên nhận lần lượt trước và sau thời điểm xem xét lại. Cuối mỗi dòng, tổng số tiền đã nhận đều là 100.

| Trình tự các sự kiện | Biên nhận chứng minh được gì? | Việc xem xét lại làm thay đổi điều gì? |
| --- | --- | --- |
| Nhận 70, rồi nhận 30, sau đó kết quả bị bác bỏ | Đã nhận 100 | Quyết định thay đổi về sau. Hãy giữ cả hai mốc ngày. |
| Nhận 70, sau đó kết quả bị bác bỏ, rồi nhận 30 | Đã nhận 100 | Trong ví dụ này, khoản 30 cuối cùng vẫn được gửi đi dù quyết định đã thay đổi. Hãy giữ cả biên nhận đó. |

Ở đây ta giả định việc thanh toán và việc nhận biên nhận diễn ra trong cùng một bước. Nếu chỉ có biên nhận đến muộn, cần biết thời điểm phê duyệt và thời điểm gửi tiền trước khi đi đến cùng kết luận. Một ý kiến phản đối nêu ra sau đó không cho biết người gửi đã biết gì từ trước.

**Tiền đã dừng ở đâu?** Một người ủng hộ chuyển 20 cho bên trung gian. Bên trung gian chuyển 20 vào quỹ. Chỉ khoản đến quỹ mới được cộng vào 80 ban đầu. Lúc này quỹ có 100. Để ghi nhận phần đóng góp của người ủng hộ, ta còn cần bằng chứng nối hai lần chuyển tiền với nhau. Trùng số tiền thôi thì chưa đủ.

| Quỹ thực sự ghi nhận được gì? | Tổng số tiền quỹ đã nhận | Cần kiểm tra gì? |
| --- | ---: | --- |
| Sau 80 đầu tiên, chưa xác nhận quỹ nhận thêm khoản nào | 80 | Bên trung gian đã chuyển tiền chưa? |
| Hai bản sao cùng xác nhận một lần nhận 20 | 100 | Chỉ tính lần chuyển đó một lần. |
| Hai lần nhận tiền riêng biệt đã được xác nhận, mỗi lần 20 | 120 | Giữ cả hai bản ghi. Bao nhiêu trong số đó thuộc thỏa thuận này? |

[Các phép kiểm tra bổ sung](../../research/outcomes/box.test.ts) đối chiếu lịch sử xem xét giả định, các giấy phép chỉ được dùng một lần và giới hạn 100 ban đầu với sổ thu chi. Chúng đánh dấu một đề xuất thanh toán dựa trên quyết định đã bị hủy bỏ và một giấy phép bị dùng lại. Hai chặng chuyển tiền được đối chiếu riêng. Các bài tập giả định chỉ có một quỹ, một phần chia và không thu phí. Chúng không thể xác minh nguồn gốc bản ghi, cho biết một dịch vụ thực tế hoạt động ra sao hay quyết định cách xử lý khoản tiền nạp thêm.
