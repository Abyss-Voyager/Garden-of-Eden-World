# Một biên nhận có đủ chứng minh đã trả cả hai khoản như cam kết không?

[📚 Hướng dẫn đọc](guide.md) · [English](../../governance/bounties/receipt-check.md) · [🌐 15](../README.md)

↪ [Hai bài tập chỉ cần giấy bút](desk.md)

**🟡 Bài tập đối chiếu** · [繁體中文](../../社區規則/一張收據兩本帳.md) · [Treo thưởng](balance.md) · [Sổ cái dự án](ledger.md)

> Một người vẽ bản đồ được hưởng 30 từ dự án và 30 nữa từ một khoản treo thưởng. Cả hai sổ đều đã đánh dấu tích. Người vẽ bản đồ chỉ có một biên nhận ghi 30. **Vậy 30 còn lại ở đâu?**

Hãy đọc ba bảng nhỏ. Các ví dụ này dùng một đơn vị giả định mới. Sổ cái dự án và khoản treo thưởng ở hai liên kết trên là hai bài tập riêng. Ở đây không có khoản thanh toán hay danh tính thật nào.

| Xem bảng | Câu hỏi |
| --- | --- |
| [Cam kết](../../governance/bounties/examples/obligations.csv) | Thuộc sổ nào, phần chia nào? Các bên đã thống nhất dùng quỹ nào, trên mạng nào, trả bằng tài sản gì, trả cho ai và bao nhiêu? |
| [Các khoản chuyển](../../governance/bounties/examples/transfers.csv) | Khoản nào đã thực sự đến tay người nhận? Trong ví dụ này, ta xác định từng khoản chuyển dựa vào mạng, mã giao dịch và vị trí của khoản chuyển trong giao dịch. |
| [Các cặp đối chiếu đề xuất](../../governance/bounties/examples/matches.csv) | Mỗi sổ ghi nhận bao nhiêu từ mỗi khoản chuyển? Hãy kiểm tra cùng lúc tất cả các hàng có cùng ký hiệu chữ cái. |

## 🟡 Bắt đầu với B, rồi thử C

| Trường hợp | Nội dung hai bút toán | Biên nhận chứng minh được gì? |
| --- | --- | --- |
| A | Dự án và quỹ treo thưởng mỗi bên trả 30 | Có hai khoản chuyển, mỗi khoản đều xuất phát từ đúng quỹ. Tổng cộng 60. |
| B | Cả hai sổ đều ghi nhận cùng một khoản 30 | Cả hai cùng dẫn đến một khoản 30 duy nhất từ số tiền treo thưởng đã khóa. Không sổ nào có chứng từ cho thấy dự án đã trả tiền. |
| C | Hai nhiệm vụ của dự án lần lượt dùng 10 và 20 từ cùng một khoản 30 | Tổng số khớp. Cả hai phần chia đều được phép dùng cùng một quỹ và có cùng người nhận. Ví dụ này giả định việc chia khoản tiền đã được phê duyệt. |
| D | Cả hai bút toán đều ghi 30, nhưng người nhận của hai khoản bị đổi chỗ cho nhau | Tổng số vẫn khớp, kể cả tổng số từng người nhận được. Tuy nhiên, cả hai mã tham chiếu thanh toán đều dẫn đến sai người nhận. |
| Q | Cùng một khoản 5 được ghi hai lần cho một phần chia trị giá 10 | Tổng số khớp. Vẫn phải kiểm tra vì cùng một khoản đã được tính hai lần. |

Trên tất cả các sổ, mỗi khoản chuyển chỉ được tính một lần. So sánh tổng số đã phân bổ với số thực nhận trên biên nhận, rồi so sánh số đã phân bổ cho từng phần chia với số đã thỏa thuận. Trong bài tập này, với mỗi cặp gồm một khoản chuyển và một phần chia, hãy gộp số đã phân bổ vào một bút toán duy nhất. Nếu mới trả một phần, hãy ghi rõ. Phân biệt loại tài sản, mạng, quỹ xuất tiền, người nhận theo thỏa thuận và người thực nhận. Số tiền khớp chưa chứng minh được việc chi trả đã được phê duyệt.

<details>
<summary>Thử các trường hợp mang ký hiệu khác</summary>

- E và F giúp phân biệt hai khoản chuyển trong cùng một giao dịch và hai mạng dùng cùng một mã giao dịch.
- G chưa rõ kết quả. H dùng loại tài sản khác. I dùng hai biên nhận riêng cho cùng một phần chia.
- J phân bổ vượt mức được hưởng của một phần chia. K phân bổ vượt số tiền ghi trên biên nhận. L vẫn còn nợ một phần số tiền phải trả.
- M ghi trùng toàn bộ khoản đã phân bổ. N dùng mạng khác. O thiếu biên nhận. P dùng sai quỹ.

- R hoán đổi hai khoản treo thưởng cùng loại tài sản. Tổng số trên từng biên nhận vẫn khớp, nhưng tiền lại lấy từ sai quỹ. S giữ hai quỹ tách biệt.
- T đối chiếu phần chia trị giá 10 với một phần của biên nhận trị giá 30. Phần chia đó khớp. Khi đối chiếu thêm với danh sách biên nhận riêng, ta thấy còn 20 chưa được giải thích.
- U tính tiền của một khoản treo thưởng hai lần, trong khi biên nhận thứ hai chưa được dùng đến. Ở V, xem riêng từng báo cáo thì cả hai đều có vẻ đúng. Đặt cạnh nhau mới thấy cùng một khoản 30 bị tính hai lần.

**Kiểm tra theo cả hai chiều.** Một lượt bắt đầu từ các cam kết, một lượt bắt đầu từ danh sách các khoản chuyển được thu thập độc lập trong cùng phạm vi. Hai lượt có thể cho kết quả khác nhau. Nếu còn dư, cần giải thích vì sao. Không thể dựa vào số dư đó để tự ý cấp thêm phần thưởng.

Kết quả đối chiếu chỉ có giá trị với các hàng đã nộp. Nếu ai đó bỏ sót một sổ hoặc dùng thêm một mã khác để ghi cùng một khoản chuyển, hãy so sánh các hồ sơ độc lập trước khi tin vào kết quả. Khi không có mã định danh đáng tin cậy, hãy để ngỏ kết quả đối chiếu.

</details>

## 🟡 Giờ hãy thử đổi tên hai người nhận trong ví dụ trước

Giữ nguyên [các bút toán gốc](../../governance/developer-rewards/ledger/entries.csv). Hãy hình dung ta chỉ đổi người nhận ở `L11` và `L12` cho nhau.

| Người nhận | Số được hưởng | Khoản thanh toán ban đầu | Sau khi đổi |
| --- | ---: | ---: | --- |
| Người phát hiện vấn đề | 30 | 30 | Đã nhận 70, thừa 40 |
| Người cải thiện bản đồ | 100 | 70 | Đã nhận 30, thiếu 70 |

Chênh lệch ròng vẫn là 30. Giờ một người nhận thiếu 70, người kia nhận thừa 40. Khoản người này nhận thừa không thể bù cho khoản người kia nhận thiếu. Hai bút toán trên ghi nhận tổng cộng 100 đã trả. [Bài kiểm thử công cụ riêng](bounty.md) so sánh hai cách phân bổ, mỗi cách có tổng là 130.

[Các phép kiểm tra ngoại tuyến](../../research/outcomes/ledger.test.ts) đọc những hàng dữ liệu giả định và thử đổi người nhận trong bộ nhớ. Chúng không thể chứng minh một khoản chuyển đã thực sự diễn ra. Các phép kiểm tra này không sử dụng ví, khóa, mạng hay dịch vụ thanh toán.

```sh
bun test ./research/outcomes/ledger.test.ts
```

❓ Có thể dùng hồ sơ độc lập nào để phát hiện một cuốn sổ bị bỏ sót mà vẫn tránh ghi danh tính thật của từng người vào sổ cái chung?
