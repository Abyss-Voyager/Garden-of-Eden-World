# Tài nguyên

[Vườn Địa Đàng](README.md) · [Sáu cây](garden.md) · [Sách trắng](preface.md) · [Mọi ngôn ngữ](../README.md)

![Tài nguyên · Tài nguyên blockchain · Có giấy chứng nhận thì chắc chắn máy bơm sẽ chạy sao? · Ví dụ · Tài nguyên · Còn 2 giờ dùng máy bơm · Quyền sử dụng · Ai được bật máy bơm? · Kết quả · Mấy vườn đã nhận nước? · Biên nhận cho biết lượng tài nguyên tính toán đã dùng. Điều gì chứng minh có đóng góp?](assets/res.png)

## Tài nguyên blockchain

Tài nguyên có thể là năng lực sẵn có, dữ liệu, quyền hoặc tài sản. Hãy kiểm tra riêng những gì được ghi trên chuỗi, những gì thực sự được cung cấp và kết quả cuối cùng. Cách gọi có thể khác nhau tùy mạng. Cộng đồng có thể bắt đầu từ các ví dụ phổ biến dưới đây.

🟡 Bạn được mượn máy tính trong hai giờ nhưng chỉ dùng một giờ. Muốn nói công cụ đã giúp ba vườn cây, hãy kiểm tra xem từng vườn đã xác nhận điều gì. Ghi riêng thời gian được dùng, thời gian thực dùng và kết quả.

<details>
<summary>Tính toán và dung lượng</summary>

- **Năng lực tính toán**　Bộ xử lý thực hiện các phép tính. CPU và GPU có thể chạy tác vụ ngoài chuỗi. Số giờ máy chạy cho biết thời gian đã bỏ ra. Trong cùng khoảng thời gian, các thiết bị khác nhau có thể hoàn thành khối lượng công việc khác nhau.
- **Dung lượng khối**　Mỗi khối chỉ chứa được một số giao dịch và một lượng dữ liệu nhất định. Người dùng trả phí để sử dụng mạng.
- **Cách đo**　Ethereum đo khối lượng tính toán bằng gas, còn Solana dùng đơn vị tính toán (CU). TRON dùng băng thông để đo số byte của giao dịch và năng lượng để đo khối lượng tính toán của hợp đồng. Quyền biểu quyết được ghi nhận riêng.
- **Trạng thái và lưu trữ**　Trạng thái trên chuỗi lưu dữ liệu hiện tại. Có thể lưu tệp lớn ngoài chuỗi. Địa chỉ nội dung IPFS dùng để nhận diện dữ liệu. Để dữ liệu luôn truy cập được, vẫn cần có người lưu một bản sao.

**Nguồn**　[Gas trên Ethereum](https://ethereum.org/en/developers/docs/gas/) · [Tính toán ngoài chuỗi](https://docs.iex.ec/protocol/proof-of-contribution) · [Khối](https://ethereum.org/en/developers/docs/blocks/) · [Phí Solana](https://solana.com/docs/core/fees) · [Tài nguyên TRON](https://developers.tron.network/docs/resource-model) · [Lưu giữ tệp lâu dài](https://docs.ipfs.tech/concepts/persistence/)

</details>

<details>
<summary>Mạng và kiểm chứng</summary>

- **Nút mạng và đồng thuận**　Các nút mạng chuyển tiếp và kiểm tra dữ liệu. Mạng dùng những cơ chế như bằng chứng công việc hoặc bằng chứng cổ phần để thống nhất một sổ cái chung.
- **Giao dịch và xác nhận**　Một giao dịch yêu cầu thay đổi trạng thái. Gửi giao dịch, đưa vào khối và xác nhận cuối cùng là các bước tách biệt. Giao dịch đã được đưa vào khối vẫn có thể thất bại. Hãy kiểm tra kết quả thực thi.
- **Tính sẵn có của dữ liệu**　Người xác minh có lấy được dữ liệu cần thiết để kiểm tra kết quả không? Cần có phương án riêng để lưu giữ dữ liệu lâu dài.
- **Mở rộng quy mô và bằng chứng**　Mạng lớp 2 có thể gom nhiều giao dịch thành một lô. Kết quả được kiểm tra theo giao thức bằng các bằng chứng hoặc cơ chế giải quyết tranh chấp.

**Nguồn**　[Nút mạng](https://ethereum.org/en/developers/docs/nodes-and-clients/) · [Bằng chứng cổ phần](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/) · [Bằng chứng công việc](https://ethereum.org/en/developers/docs/consensus-mechanisms/pow/) · [Kết quả giao dịch](https://solana.com/docs/core/transactions) · [Tính sẵn có của dữ liệu](https://ethereum.org/en/developers/docs/data-availability/) · [Mở rộng quy mô](https://ethereum.org/en/developers/docs/scaling/)

</details>

<details>
<summary>Dữ liệu và kết nối</summary>

- **Truy vấn và lập chỉ mục**　Lệnh gọi thủ tục từ xa (RPC) cho phép ứng dụng truy vấn các nút mạng. Chỉ mục giúp sắp xếp dữ liệu để dễ tìm kiếm.
- **Tên và địa chỉ**　Một tên dễ đọc có thể trỏ tới một địa chỉ. Chỉ riêng cái tên không đủ xác định danh tính thật.
- **Oracle**　Oracle chuyển thông tin bên ngoài, như giá cả hoặc thời tiết, vào các chương trình trên chuỗi. Nguồn cung cấp có thể sai.
- **Cầu nối và thông điệp**　Cầu nối chuyển dữ liệu hoặc dạng đại diện của tài sản giữa các mạng. Hãy kiểm tra xem cơ chế này đòi hỏi tin cậy ai và điều gì. Tránh tính cả tài sản gốc lẫn dạng đại diện của nó.

**Nguồn**　[Truy vấn nút mạng](https://ethereum.org/en/developers/docs/apis/json-rpc/) · [Lập chỉ mục dữ liệu](https://thegraph.com/docs/en/subgraphs/developing/creating/subgraph-manifest/) · [Dịch vụ tên](https://docs.ens.domains/learn/what-is-ens/) · [Oracle](https://ethereum.org/en/developers/docs/oracles/) · [Cầu nối](https://ethereum.org/en/developers/docs/bridges/)

</details>

<details>
<summary>Danh tính và quyền</summary>

- **Tài khoản và ví**　Ví giúp quản lý quyền ký. Một chuỗi có thể ghi nhận tài sản dưới dạng số dư tài khoản hoặc đầu ra giao dịch chưa sử dụng.
- **Hợp đồng thông minh và quyền hạn**　Hợp đồng thực thi mã lệnh. Vai trò, hạn mức và yêu cầu về nhiều chữ ký có thể quy định ai được làm gì. Hãy kiểm tra ai có thể sửa quyền, thu hồi quyền truy cập hoặc nâng cấp mã.
- **Chứng thực và thẻ định danh gắn với linh hồn**　Chữ ký giúp xác minh nguồn gốc của một tuyên bố. Nội dung tuyên bố vẫn cần được kiểm tra. Token gắn với linh hồn (SBT) không thể chuyển nhượng, nhưng một chiếc thẻ không đủ để chứng minh mỗi người chỉ có một thẻ.
- **Quản trị**　Những người khác nhau có thể nắm quyền đề xuất, bỏ phiếu và thực thi. Hãy kiểm tra riêng xem một quyết định đã được triển khai hay chưa.

**Nguồn**　[Giao dịch Bitcoin](https://developer.bitcoin.org/devguide/transactions.html) · [Tài khoản](https://ethereum.org/en/developers/docs/accounts/) · [Kiểm soát truy cập](https://docs.openzeppelin.com/contracts/5.x/access-control) · [Đa chữ ký](https://docs.safe.global/advanced/smart-account-concepts) · [Tham chiếu đến bản chứng thực](https://docs.attest.org/docs/tutorials/referenced-attestations) · [Tiêu chuẩn token gắn với linh hồn](https://eips.ethereum.org/EIPS/eip-5484) · [Thông tin xác thực có thể kiểm chứng](https://www.w3.org/TR/vc-data-model-2.0/) · [Tổ chức phi tập trung](https://ethereum.org/en/dao/)

</details>

<details>
<summary>Tài sản và của chung</summary>

- **Đồng tiền gốc của mạng và token**　Có thể dùng đồng tiền gốc của mạng để trả phí giao dịch. ERC-20 theo dõi các đơn vị có thể thay thế cho nhau, ERC-721 phân biệt từng vật phẩm và ERC-1155 quản lý nhiều loại token.
- **Stablecoin và tính thanh khoản**　Stablecoin được thiết kế để bám theo một giá trị tham chiếu. Tính thanh khoản cho biết người ta có thể giao dịch dễ dàng đến đâu ở mức giá chấp nhận được.
- **Khoản vay và phần sở hữu**　Vay có thế chấp đi kèm rủi ro bị thanh lý tài sản và chịu thua lỗ. Mỗi phần sở hữu trong kho tài sản đại diện cho quyền lợi đối với số tài sản được gộp chung. Khi tính tổng, tránh tính cả phần sở hữu lẫn tài sản cơ sở.
- **Ngân quỹ, tài trợ và hàng hóa công**　Ngân quỹ có thể nắm giữ tài sản. Khoản tài trợ có thể được dành riêng cho một mục đích. Ở Vườn Địa Đàng, chỉ khi đã xác nhận người đóng góp không có thẻ thì phần của họ mới trở thành của chung. Ngay cả nhà vua cũng không được động đến. Đây là nguyên tắc của cộng đồng. Vườn Địa Đàng hiện chưa vận hành cơ chế quản lý quỹ trên chuỗi.

**Nguồn**　[Tiêu chuẩn token](https://ethereum.org/en/developers/docs/standards/tokens/) · [Stablecoin](https://ethereum.org/en/stablecoins/) · [Tài chính phi tập trung](https://ethereum.org/en/defi/) · [Thanh lý](https://aave.com/help/borrowing/liquidations) · [Phần sở hữu trong kho tài sản](https://eips.ethereum.org/EIPS/eip-4626) · [Tài trợ mã nguồn mở](https://www.drips.network/solutions/dependency-funding)

</details>

## Lá tiếp theo

❓ Hai dự án được quyền dùng cùng một máy tính vào các khung giờ trùng nhau. Làm sao biết thực tế còn bao nhiêu công suất có thể sử dụng?

🟡 Hãy thử với một tài nguyên. Chỉ dùng thông tin công khai. Tuyệt đối không đưa vào dữ liệu cá nhân hay thông tin xác thực riêng tư.

- Tên, mạng và cách cung cấp ＿＿＿＿
- Số lượng, đơn vị và khung giờ có sẵn ＿＿＿＿
- Ai được sử dụng? Ai có thể thu hồi quyền truy cập? ＿＿＿＿
- Mức dùng thực tế và bằng chứng ＿＿＿＿
- Kết quả và cách kiểm chứng ＿＿＿＿
- Có mục nào khác khiến tài nguyên này bị tính hai lần không? ＿＿＿＿

[Triết học](philosophy.md) · [Toán học](mathematics.md) · [Kinh tế](economy.md) · [Lương tâm](conscience.md) · [Tài nguyên](resources.md) · [Nghiệp](karma.md)

[Cách đóng góp](CONTRIBUTING.md)
