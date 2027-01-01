# 🌳 Mỗi người một thẻ, mỗi vòng sinh trưởng một dấu thời gian

[🌐 15](README.md#languages) · [English](README.md) · [繁體中文](zh-Hant.md) · [🌱](../../../README.md)

🟡 Bản thảo để thảo luận. Chưa phát hành thẻ, ghi lên chuỗi hay thanh toán. Giống như mở kỷ yếu, ai cũng có thể tìm lại trang của mình.

![100 mục ghi nhận công lao, một quyển sổ đã ký và một dấu thời gian](stamp.png)

👣 Người giữ quyền trượng quyết định chu kỳ. Bằng chứng được lưu trên GitHub. Đến ngày tổng kết, thuật toán đối chiếu kết quả, người làm vườn tìm chỗ bỏ sót, người giữ quyền trượng giải thích lựa chọn và ký sổ.

🕰️ Chỉ gửi dấu vân tay số của sổ đã ký. Dịch vụ dùng chung miễn phí hiện tại của [OpenTimestamps](https://opentimestamps.org/) giúp khu vườn trả 0 phí giao dịch. Sau khi Bitcoin xác nhận, kiểm tra rồi sao lưu bằng chứng .ots hoàn chỉnh cùng bản gốc đã ký.

🌳 Ghi riêng từng mục cần 100 giao dịch. Nếu cần hợp đồng thông minh để kiểm tra từng mục, hãy thử trên mạng thử nghiệm trước. Mỗi vòng chỉ cần 1 giao dịch để ghi gốc cây [Merkle](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md). Mỗi người giữ mục của mình và đường dẫn chứng minh. Việc xác minh có thể phát sinh thêm phí.

🪪 Cùng một thẻ gắn với tài khoản (SBT) có thể liên kết nhiều vòng. Khóa chuyển nhượng không bảo đảm mỗi người chỉ có một thẻ. Dùng mã giả định, giữ dữ liệu cá nhân và khóa bí mật ngoài Git và chuỗi công khai.

🍎 Ghi công không tự động dẫn đến thanh toán. Chỉ bàn chuyện phân chia khi đã hết chu kỳ, thấy tác động xã hội, đạt yêu cầu về năng suất và xác nhận lợi ích thực tế.

**[A1 · A2 · A3](../contribution-ledger/pr-ledger.md#actions) · A1 phát hiện rò rỉ, A2 sửa van và A3 kiểm tra kết quả. Nếu sổ thiếu A1, dấu thời gian vẫn có thể hợp lệ không?**

<details>
<summary>🔍 Xem đáp án</summary>

Có. Dấu thời gian cho thấy bản đó đã tồn tại vào lúc ấy. Cần kiểm tra riêng tính đầy đủ và công bằng. Nếu xác nhận đã bỏ sót, đề xuất bổ sung A1 ở vòng sau, dẫn về báo cáo ban đầu và giữ nguyên sổ cũ. Gửi lại cùng một báo cáo 100 lần vẫn chỉ có một kết quả.

Nếu sổ gốc có A1 và dòng này bị xóa sau khi đóng dấu, tệp đã sửa sẽ không còn khớp với dấu ban đầu.

</details>

[💬 Ghi nhận công lao · Mỗi vòng sinh trưởng một dấu thời gian](https://github.com/Abyss-Voyager/Garden-of-Eden-World/issues) · [📖 English](README.md#proof) · [📖 繁體中文](zh-Hant.md#proof)
