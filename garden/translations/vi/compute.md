# Đã đặt hai giờ. Bạn thực sự có thể dùng được bao lâu?

[📚 Hướng dẫn đọc](guide.md) · [English](../../governance/bounties/compute.md) · [🌐 15](../README.md)

**🟡 Bài tập trên giấy** · [繁體中文](../../社區規則/算力借到了嗎.md) · [Treo thưởng](bounty.md) · [Dự thảo chính](contract.md)

> Trong các ví dụ này, chỉ khi việc hủy đơn đã được xác nhận thì số token chưa dùng mới có thể dùng vào việc khác. Nếu đã nhận 15 U và đơn đặt thiết bị vẫn chờ xác minh, có 50 token khả dụng, 20 token được giữ riêng và 30 token đã bị đốt.

Người giải đã nhận 100 token cho một kết quả được kiểm chứng. Bài tập này bắt đầu sau lần chi trả đó. Giữ lại 50 token. Dành riêng 30 token để đổi lấy 15 U và 20 token để đổi lấy 120 phút sử dụng một GPU đã chỉ định. Ở đây U là USDT. Nhà cung cấp và nhà tài trợ mỗi bên đề nghị cung cấp một loại nguồn lực riêng. Cả hai nguồn lực đều đến từ bên ngoài quỹ chung được bảo vệ. Bài tập này không tạo token, đặt đơn, định giá hay đưa ra bất kỳ bảo đảm nào.

## Cùng số dư, khác lựa chọn

| Trường hợp | Chuyện gì đã xảy ra? | Có thể dùng ngay | Đang giữ riêng | Đã đốt |
| --- | --- | ---: | ---: | ---: |
| A | Cả hai đơn đều đã hoàn tất | 50 | 0 | 50 |
| B | Đã nhận U. Đơn đặt GPU đã được hủy. | 70 | 0 | 30 |
| C | Đã nhận U. Đơn đặt GPU vẫn chờ xác minh. | 50 | 20 | 30 |
| D | Đã nhận U. Với đơn này, chỉ có dữ liệu quan sát cho 60 trong tổng số 120 phút đã đặt. | 50 | 20 | 30 |
| E | Đã nhận U. Trong hai giờ đặt riêng, giờ đầu đã được xác nhận bàn giao. Giờ thứ hai vẫn chờ xác minh. | 50 | 10 | 40 |
| F | Như E, nhưng đơn đặt giờ thứ hai đã được hủy | 60 | 0 | 40 |
| G | Cả hai đơn đều đã được hủy | 100 | 0 | 0 |
| H | Cả hai đơn đều chờ xác minh | 50 | 50 | 0 |
| I | Đã nhận U. Thời lượng 120 phút được báo cáo vẫn chờ kiểm tra. | 50 | 20 | 30 |

**Bạn có thể treo thưởng 70 token cho một vấn đề mới không?** Hãy so sánh B và C. Cả hai trường hợp đều còn 70 token. Ở C, nếu dùng cả 70 thì cùng 20 token sẽ được cam kết hai lần.

🟡 Đọc [hồ sơ các đơn đặt trước](../../governance/bounties/examples/resource-orders.csv) theo từng chữ cái. D và E có cách đặt khác nhau ngay từ đầu. D dùng một đơn cho 120 phút. E và F dùng hai đơn độc lập, mỗi đơn 60 phút. Trong ví dụ này, đơn còn chờ xác minh vẫn giữ riêng toàn bộ số token đã dành cho đơn đó. Đơn đã hủy nghĩa là đã có xác nhận rằng chưa bàn giao gì theo đơn đó và số token giữ riêng đã có thể dùng lại. Trong bài tập này, xác nhận đã bàn giao cũng có nghĩa là đã đốt xong số token tương ứng.

Trong [các phép kiểm tra ngoại tuyến](../../research/outcomes/resource-orders.test.ts), 100 token luôn bằng tổng số token khả dụng, đang giữ riêng và đã đốt. Dấu hỏi cho biết không có số liệu quan sát. Dấu gạch ngang cho biết không có biên nhận. Mỗi trường hợp được xét riêng. Các phép kiểm tra giả định mỗi đơn hoàn tất có một biên nhận. Chúng không xác minh mức sử dụng thực tế hay xác định ai có quyền xác nhận việc bàn giao.

## Công việc là gì?

🟡 **Hãy nhìn cả lúc bắt đầu lẫn lúc kết thúc một giờ đó.** Một người mới không thể bắt đầu bài thực hành vì thiếu thiết bị. Giờ nhật ký thiết bị ghi 60 phút. Hãy che cột cuối và thử phân biệt ba trường hợp.

| Nhật ký thiết bị | Đã cam kết điều gì? | Hồ sơ của người học cho thấy gì? |
| --- | --- | --- |
| 60 phút | Hoàn thành bài tập đầu tiên | Giờ người học hoàn thành được chính bài tập đó và kết quả đạt yêu cầu kiểm tra đã thỏa thuận. |
| 60 phút | Hoàn thành bài tập đầu tiên | Bài tập vẫn bị dừng ở đúng bước cũ. |
| 60 phút | Hoàn thành bài tập đầu tiên | Không có kết quả nào được ghi lại. |

Ba bản ghi cho phép rút ra những kết luận khác nhau về bài tập. Trong cả ba trường hợp, nhà cung cấp thiết bị đều có thể đã thực hiện đúng cam kết riêng về việc cho phép sử dụng thiết bị. Hãy liên kết hai bản ghi và giữ kín thông tin của người học. Một bài tập hoàn thành đạt yêu cầu chỉ tính một lần.

| Cam kết | Cần gì để kiểm chứng? |
| --- | --- |
| Giải quyết một vấn đề | Lặp lại phép thử từng không đạt yêu cầu. Dùng máy lâu hơn không được ghi công thêm. |
| Dành riêng thiết bị cho một người trong một giờ | Kiểm tra thiết bị, thời gian, quyền sử dụng và các lượt đặt khác. Nếu có thêm một lượt đặt dùng riêng cùng thiết bị trong cùng giờ thì hai lượt đặt xung đột với nhau. |
| Hoàn thành công việc đã thỏa thuận | Kiểm tra kết quả đầu ra đã quy định. Chỉ nhìn thời lượng thì chưa thể kết luận. |

Mọi người cũng có thể thỏa thuận dùng chung một thiết bị. Hai nhãn trên cùng thiết bị không chứng minh đã có hai giờ sử dụng riêng. [NVIDIA](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html) giải thích vì sao yêu cầu thêm phần thời gian dùng chung không bảo đảm năng lực tính toán sẽ tăng tương ứng. [Slurm](https://slurm.schedmd.com/gres.html) mô tả một cấu hình không ghi lại mức sử dụng GPU trên các thiết bị MIG. Khi thiếu số liệu, có thể ta chưa biết thiết bị đã được dùng bao nhiêu. [Akash](https://akash.network/docs/learn/core-concepts/deployments/) tách việc thuê tài nguyên khỏi việc gửi thông tin mô tả tác vụ và khởi động các môi trường chạy riêng (container). Bài tập này không kết nối với bất kỳ dịch vụ nào kể trên.

❓ Cam kết là được quyền sử dụng, có sử dụng thực tế hay hoàn thành công việc? Nếu công việc dừng giữa chừng thì sẽ tính phần nào? Ai có thể giải tỏa phần giữ riêng và vào lúc nào? [Thử bài tập về xưởng dùng chung.](access.md)
