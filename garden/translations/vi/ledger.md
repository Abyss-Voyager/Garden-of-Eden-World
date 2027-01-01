# 👑 Sự hào phóng của người đứng đầu bắt đầu từ việc công khai sổ sách

[📚 Hướng dẫn đọc](guide.md) · [English](../../governance/developer-rewards/ledger/README.md) · [🌐 15](../README.md)

↪ [Chúng ta đã cam kết điều gì?](promise.md)

[🟡 Khi nào một biên nhận có thể dùng cho hai bút toán?](receipts.md)

[繁體中文](../../governance/developer-rewards/ledger/帳本.md) · [Xem các bút toán](../../governance/developer-rewards/ledger/entries.csv) · [Dùng thử bảng tính bằng tiếng Trung phồn thể](../../governance/developer-rewards/伊甸園項目帳本.xlsx) · [Dự thảo về phần thưởng cho nhà phát triển](work.md)

Người đứng đầu dự án quản lý ví và tự nguyện công khai tiền đã đi đâu. Cùng một trang cho thấy cả số tiền người đứng đầu đã lấy và số tiền người đóng góp vẫn đang chờ nhận.

**🟡 Ví dụ minh họa · Sơ đồ dành cho người mới · Tháng Mười Một năm 2026** · Dùng đơn vị giả định. Số dư đầu kỳ bằng không.

| Thực thu | Thực chi | Số dư ví | Còn phải trả cho người đóng góp |
| ---: | ---: | ---: | ---: |
| **1 000** | **400** | **600** | **30** |

## Khoản 1 000 đã đi đâu?

Một nhà tài trợ đã chuyển 600 (L01) và công việc bảo trì mang về 400 (L08). Khoản 300 (L02) được cam kết thêm vẫn chưa về ví.

| Tiền đi đâu | Số tiền | Bút toán |
| --- | ---: | --- |
| 🍎 Hai người đã tìm ra và khắc phục vấn đề | 30 + 70 | L11, L12 |
| 👑 Người đứng đầu dự án | 40 | L16 |
| 🌳 Quỹ chung | 120 | L14 |
| 🛠️ Kiểm thử cho bản phát hành tiếp theo | 50 | L13 |
| Dịch vụ kiểm thử và phí thanh toán | 80 + 10 | L07, L09 |
| Vẫn còn trong ví | **600** | Lợi nhuận vẫn chưa rõ |

## Vì sao số dư trên sổ vẫn khớp với ví dù còn nợ một người 30?

Mở [các bút toán](../../governance/developer-rewards/ledger/entries.csv) rồi nhập `A16` vào [ô tìm kiếm phía trên bảng](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files#searching-data). Chỉ còn hai dòng. Một dòng ghi thỏa thuận, dòng kia ghi khoản đã thanh toán.

| Đóng góp | Phần chia đã thỏa thuận | Số đã trả theo sổ | Còn phải trả |
| --- | ---: | ---: | ---: |
| Tìm ra vấn đề | 30 (A15) | 30 (L11) | 0 |
| Cải thiện sơ đồ | 100 (A16) | 70 (L12) | **30** |

Sổ cái chưa cho biết vì sao có chênh lệch. Không thể dùng 120 đã chuyển vào quỹ chung để bù 30 còn thiếu. Nếu người đứng đầu tự nguyện chia cho người khác khoản tiền mình có quyền giữ lại, hãy ghi riêng khoản tặng đó. Trong tháng được lấy làm ví dụ, không có khoản tặng nào như vậy.

**Ai đã hưởng lợi từ quỹ chung?** L15 cho thấy một nhóm thử nghiệm đã sử dụng một bộ tài liệu dùng chung. Chưa có đủ bằng chứng để kết luận rằng khoản 120 ở L14 đã được dùng để trả cho bộ tài liệu đó.

## 🟡 Blockchain có thể giúp gì?

Hãy thử kiểm tra cùng một khoản thanh toán 70 ở L12 từ ba góc nhìn.

| Ai kiểm tra? | Họ có thể xác minh điều gì? |
| --- | --- |
| 📖 Một người đọc | A16 ghi nhận thỏa thuận trả 100 cho việc cải thiện sơ đồ. L12 ghi nhận đã trả 70 theo thỏa thuận đó. |
| 🔗 Một người quan sát mạng | Với khoản thanh toán trên chuỗi, hãy dùng thông tin mạng và mã giao dịch để kiểm tra [trạng thái chuyển tiền](https://ethereum.org/developers/docs/data-and-analytics/block-explorers/), loại tài sản, số lượng và địa chỉ nhận. Nếu một giao dịch gồm nhiều khoản chuyển, hãy xác định đúng khoản cần kiểm tra. |
| 🙋 Người nhận | Người nhận tự xác nhận khoản 70 thuộc thỏa thuận này hoặc báo lại nếu có sai lệch. Trong khi chờ họ phản hồi, hãy để trạng thái là chờ xác nhận. |

Dù xuất hiện trong cả ba bản ghi, khoản thanh toán này chỉ được tính một lần. Có thể đối chiếu khoản thanh toán ngoài chuỗi với biên nhận. Chỉ riêng một khoản chuyển không thể chứng minh việc phân chia là công bằng hay cho biết toàn bộ thu nhập chưa khai báo.

🟡 Nếu sau này có trang công khai, hãy bắt đầu với các số tổng và thông tin tham chiếu đã được phép công bố. Lưu riêng dữ liệu cá nhân, biên nhận gốc và bảng đối chiếu danh tính bên ngoài kho mã nguồn. Khi sửa sai, hãy thêm bút toán điều chỉnh có dẫn chiếu đến bút toán gốc.

❓ Chi tiết nào mọi người đều có thể xem? Chi tiết nào chỉ nên để các bên liên quan kiểm tra?

Trang này và bảng dữ liệu tóm tắt 19 bút toán giả định trong bảng tính phiên bản 0.2. Chỉnh sửa bản đã tải về không làm thay đổi trang này. Không có ví nào được kết nối, không có dữ liệu nào được ghi lên blockchain và cũng không có khoản nào được thanh toán.
