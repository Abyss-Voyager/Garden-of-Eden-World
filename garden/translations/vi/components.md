# Năm dự án mã nguồn mở có thể cùng hỗ trợ một nhiệm vụ có thưởng thế nào?

[📚 Hướng dẫn đọc](guide.md) · [English](../../governance/bounties/integrations.md) · [🌐 15](../README.md)

[繁體中文](../../社區規則/懸賞整合討論.md) · [Treo thưởng và token quản trị](bounty.md) · [Quản trị theo mô hình sáu cây](matrix.md) · [Sổ cái mẫu](ledger.md)

[Hợp đồng cốt lõi](contract.md) · Mỗi nhiệm vụ chỉ có một bên được quyền chi thưởng.

**🟡 Đề xuất tích hợp 0.1** · Các liên kết dẫn đến những tệp mã nguồn công khai đã được rà soát. Chưa kết nối dịch vụ nào, chưa kích hoạt ví nào và chưa chi trả khoản thưởng nào.

> Người yêu cầu treo thưởng 80 token. Một người ủng hộ góp thêm 20. Dù hệ thống nào cũng ghi nhận khoản nạp đó, tổng số được phân chia vẫn chỉ tối đa là 100 token.

## Giao cho mỗi thành phần một nhiệm vụ

| Thành phần | Thành phần này có thể cung cấp gì? | Vườn Địa Đàng vẫn phải tự xử lý những gì? |
| --- | --- | --- |
| 🎯 [Drips Wave · Nhiệm vụ](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/src/lib/utils/wave/types/issue.ts#L51-L81) | Kho mã nguồn, số phiếu công việc (issue), liên kết đến yêu cầu gộp mã (pull request) và trạng thái hoàn thành | Gắn các phiếu công việc liên quan với cùng một kết quả. Chỉ đóng phiếu hoặc tích điểm trên nền tảng thì chưa được Vườn Địa Đàng ghi công. |
| 💧 [Drips · Tài trợ và phân chia](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L464-L560) | Nguồn đóng góp, loại tài sản, số lượng thực nhận và biên nhận của khoản đóng góp | Lần theo khoản chuyển để xác minh tài sản đã thực sự vào quỹ thưởng. Theo dõi riêng các khoản mới cam kết và các khoản vẫn đang chuyển. |
| 📜 [EAS · Chứng thực](https://github.com/ethereum-attestation-service/eas-contracts/blob/e6e970286ff18bbdfc5d8eff2742c5ece46040e4/contracts/IEAS.sol#L7-L18) | Một tuyên bố có chữ ký về một phiên bản cụ thể, kèm tham chiếu tới các tuyên bố trước đó | Lưu giữ bằng chứng, điều kiện và phản ví dụ. Một chữ ký chỉ xác định người ký. Kết quả vẫn cần được kiểm chứng. |
| ⚖️ [UMA · Phản biện](https://github.com/UMAprotocol/protocol/blob/7e3bf5f39f09148e99a41280e78a6b14938c1a29/packages/core/contracts/optimistic-oracle-v3/interfaces/OptimisticOracleV3Interface.sol#L41-L128) | Một nhận định cụ thể, thời hạn phản biện và kết quả giải quyết | Xác định nhận định nào phù hợp để chuyển cho bên ngoài phân xử. Không ai lên tiếng trong thời hạn phản biện cũng không chứng minh được một nhận định là đúng về mặt khoa học. Hãy duy trì một kênh để cộng đồng gửi bằng chứng trái chiều. |
| 🍎 [Allo · Quỹ tài trợ](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IAllo.sol#L221-L252) | Các khoản nạp, việc đăng ký người nhận, phân bổ và chi trả | Dựa vào [giao diện chiến lược](https://github.com/allo-protocol/allo-v2/blob/d262e7e16cd73d05c81e5a283e5ebbc4c1ea720b/contracts/core/interfaces/IStrategy.sol#L148-L161) để thiết kế cơ chế ký quỹ, hoàn tiền, tạm giữ và kiểm tra chi trả trùng lặp. Trong ví dụ này, chỉ quỹ này mới trả thưởng cho người giải. |

Muốn đưa một kho mã nguồn công khai vào [các chương trình chính thức của Wave](https://docs.drips.network/wave/maintainers/participating-in-a-wave/), cần nộp đơn đăng ký. Các chương trình này có hệ thống điểm và phần thưởng riêng. [Hướng dẫn phát triển](https://github.com/drips-network/app/blob/db527da06beafca932cae8a245c2c04816332062/docs/WAVE_SERVICE_SETUP.md#L106-L125) cũng mô tả một dịch vụ cần được cấp quyền truy cập. Hãy bắt đầu thử nghiệm nội bộ với các phiếu công việc giả định. Sau này, một công cụ được cấp quyền đọc GitHub có thể cung cấp các bản ghi. Muốn kết nối các thành phần, cần xác định rõ cách đối chiếu các trường dữ liệu, quyền truy cập và quy trình đối soát.

**Kiểm tra loại tài sản trước.** [Drips không hỗ trợ các token](https://github.com/drips-network/contracts/blob/7406d29d08ff1b0560b8fb019aaa27d4fc4c6d70/src/Drips.sol#L457-L464) hạn chế việc nắm giữ hoặc chuyển nhượng, thu thuế khi chuyển hoặc tự điều chỉnh số dư. 🟡 Chỉ dùng thẻ định danh không thể chuyển nhượng để kiểm tra điều kiện nhận thưởng. Nếu token quản trị cũng hạn chế chuyển nhượng, chỉ mô phỏng cách tài trợ đó và không dùng Drips để chuyển token.

## 🟡 Xem từng bước xử lý một khoản trả thiếu

1. **Đăng nhiệm vụ.** Nhiệm vụ có thưởng `B-01` áp dụng điều khoản `v1`. Cả hai trường hợp kiểm thử đều có tổng là 130. Công cụ phải phân biệt trường hợp trả đúng với trường hợp một người nhận thừa 30 còn người kia nhận thiếu 30. Con số 130 thuộc dữ liệu kiểm thử. Khoản thưởng là 100 token.
2. **Góp quỹ.** Quỹ nhận 80 token từ người yêu cầu. Drips báo có người góp 20. Hãy chờ đúng loại tài sản đó về quỹ. Liên kết hai biên nhận và chỉ tính khoản 20 một lần. Giả sử không có phí.
3. **Nộp kết quả.** Ba phiếu công việc cùng đề cập đến một bản sửa. Một phép thử có thể lặp lại cung cấp bằng chứng cho một kết quả duy nhất là `O-01`. Ghi phiên bản phép thử, kết quả và người ký vào EAS. Chỉ đổi tiêu đề, đổi tài khoản hoặc thêm chữ ký đều không tạo ra kết quả mới.
4. **Rà soát.** Người rà soát cho biết công cụ đã báo lỗi nhầm ở trường hợp trả đúng. Lưu ý kiến phản đối, tạm giữ phần liên quan và chạy lại phép thử ban đầu. Khi cần, chỉ chuyển cho UMA những tranh chấp có thể phân xử rõ ràng. Nếu vẫn còn mâu thuẫn, hãy để ở trạng thái chờ.
5. **Quyết toán.** Giả sử người duy nhất được duyệt nhận thưởng có thẻ định danh không thể chuyển nhượng hợp lệ và được hưởng 100 token. Khi xác nhận đã trả 70, số còn phải trả là 30. Dù nhận lại chính biên nhận cho khoản 70 đó, số còn phải trả vẫn là 30. Nếu chưa rõ khoản thanh toán đã đến nơi chưa, hãy đối soát trước khi quyết định có chuyển lại hay không.

🟡 Đối chiếu các phiếu công việc với kết quả theo mã nhiệm vụ có thưởng và phiên bản điều khoản. Gắn quyền lợi của mỗi người với một kết quả và một mã phần chia. Đính kèm biên nhận riêng cho từng khoản nạp, chi trả, hoàn trả và quy đổi. Nếu một giao dịch gồm nhiều khoản chuyển, hãy xác định cả mạng và khoản chuyển cụ thể.

## 🟡 Mật mã học có thể giúp gì?

| Giai đoạn | Điều gì có thể xảy ra ngoài ý muốn? | Biện pháp bảo vệ được đề xuất |
| --- | --- | --- |
| Danh tính | Một kẻ mạo danh đòi phần thưởng | Liên kết tài khoản GitHub đã xác thực với một lần [đăng nhập bằng ví](https://eips.ethereum.org/EIPS/eip-4361). Kiểm tra thông điệp thử thách dùng một lần, tên miền và thời hạn hiệu lực. Hỗ trợ [ERC-1271](https://eips.ethereum.org/EIPS/eip-1271) cho ví thông minh. Chỉ riêng quyền kiểm soát ví không thể chứng minh rằng mỗi người chỉ có một thẻ. |
| Đề nghị treo thưởng | Điều khoản thay đổi sau khi công việc bắt đầu | Ấn định mã nhiệm vụ có thưởng, các phép thử, hạn chót, loại tài sản và số lượng cam kết. [Chuẩn hóa định dạng dữ liệu](https://www.rfc-editor.org/rfc/rfc8785), tính dấu vân tay của dữ liệu rồi yêu cầu bên tài trợ ký. Giữ lại thỏa thuận gốc khi công bố phiên bản mới. |
| Nộp kết quả | Thông báo giả mạo hoặc dữ liệu kiểm thử bị thay thế | Xác minh [chữ ký webhook của GitHub](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) và chỉ xử lý mỗi thông báo một lần. Lưu dấu vân tay của phiên bản mã nguồn, dữ liệu đầu vào, quy trình kiểm thử và kết quả đầu ra để người khác có thể lặp lại phép thử. |
| Rà soát và tranh chấp | Bản đánh giá bị làm giả hoặc phản ví dụ bị bỏ sót | Yêu cầu người rà soát ký vào kết luận của chính mình. Gắn bằng chứng mới, thông tin thu hồi và các phản ví dụ với bản ghi gốc. Ngoài chữ ký, cần kiểm tra cả thẩm quyền của người ký, hiệu lực và những tranh chấp chưa giải quyết. |
| Yêu cầu nhận thưởng | Dùng lại cùng một ủy quyền hoặc đánh tráo người nhận | Dùng [chữ ký cho dữ liệu định kiểu theo EIP-712](https://eips.ethereum.org/EIPS/eip-712) để chỉ rõ mạng, hợp đồng, nhiệm vụ có thưởng, kết quả, mã phần chia, người nhận, loại tài sản, số lượng và thời điểm hết hạn. Kiểm tra riêng mã ủy quyền dùng một lần và tổng số đã chi trả lũy kế. Việc ghi nhận đã dùng ủy quyền và việc chi trả phải cùng thành công hoặc cùng bị hủy. |
| Quy đổi | Dùng cùng một token để đổi cả U lẫn tài nguyên tính toán | Liên kết mỗi lần quy đổi với phần đã giữ chỗ, bằng chứng đã cung cấp nguồn lực và bản ghi đốt token. Chỉ quyết toán một lần sau khi xác minh bên nhận đã nhận được nguồn lực. Để xác minh dịch vụ tính toán thực sự đã được cung cấp, vẫn cần bằng chứng sử dụng có thể kiểm tra. |

**Hai kiểu trùng lặp cần hai cách kiểm tra khác nhau.** Mã định danh và sổ cái giúp phát hiện cùng một biên nhận được gửi hai lần. Muốn nhận ra một giải pháp chỉ được đổi tên, cần so sánh vấn đề, cách sửa và tác động. Các dấu vân tay khác nhau vẫn có thể tương ứng với cùng một đóng góp.

Không lưu thông tin cá nhân, bảng đối chiếu danh tính, khóa hoặc biên nhận gốc trong kho mã nguồn hay trên chuỗi công khai. Chỉ cân nhắc công bố dữ liệu đã được phép công khai và không làm lộ danh tính cá nhân.

## ❓ Trước khi kết nối bất cứ thứ gì

- Ai có quyền xác định các kết quả tương đương và phê duyệt chi trả? Nên xử lý xung đột lợi ích và trường hợp mất ví ra sao?
- Những tranh chấp nào phù hợp để chuyển cho UMA? Ai chịu tiền đặt cọc và phí? Người mới chưa có token có thể gửi phản ví dụ bằng cách nào?
- Những mạng, loại tài sản và quyền truy cập nào dùng được giữa các thành phần? Làm sao kiểm tra phiên bản, phí, giấy phép mã nguồn, các khoản hoàn tiền và trường hợp chỉ một phần quy trình gặp lỗi?

## 🟡 Bốn tình huống giả định để thử trước khi kết nối các dịch vụ

| Tình huống | Kết quả mong đợi |
| --- | --- |
| Ai đó đổi `v1` thành `v2` sau khi công việc đã bắt đầu | Chữ ký ban đầu chỉ xác nhận các điều khoản ban đầu. Không thể âm thầm dùng nội dung đã sửa để thay thế thỏa thuận đó. |
| Nhận cùng một biên nhận cho khoản 70 hai lần | Chỉ tính 70 một lần. Số còn phải trả là 30. |
| Một phản ví dụ chưa được giải quyết khi hết hạn | Tạm giữ khoản đang tranh chấp. Không để cùng một khoản vừa được chi trả vừa được hoàn lại. |
| Trong số 100 token, người giải dùng 30 để đổi lấy 15 U nhưng không nhận được tài nguyên tính toán đã đặt trước bằng 20 token | Chỉ đốt 30 token. Người giải giữ lại 70. |
