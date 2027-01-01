# Bằng chứng về đóng góp và quan hệ phụ thuộc

[📚 Hướng dẫn đọc](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [Lần theo một trường hợp sửa từ có thật](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

Bảng đóng góp có thể cho thấy những công việc bị bỏ sót nếu chỉ đếm đóng góp mã nguồn. Tệp khóa phiên bản có thể cho biết dự án cần những gói nào. Một hàng có thể ghi nhiều vai trò. Chỉ từ liên kết giữa hai gói, ta chưa thể biết điều gì đã xảy ra khi phần mềm chạy.

🟡 [Năm thành phần cho một khoản treo thưởng](components.md) · Đề xuất sử dụng Drips Wave, Drips, EAS, Allo và UMA · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## Một phiên bản, hai kết quả quan sát

Ví dụ đầu tiên đọc ba tệp của [All Contributors CLI tại bản 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349). Tệp khai báo thông tin gói ghi phiên bản **7.2.2**.

| Bằng chứng | Những gì quan sát được ở phiên bản đó |
| --- | --- |
| [Bảng ghi nhận đóng góp](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | Có 106 hàng. Trong đó, 81 hàng có ghi `code` và 25 hàng còn lại không ghi. |
| [Các gói phụ thuộc bắt buộc](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65) và [tệp khóa phiên bản của pnpm](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | Có 6 bản ghi trạng thái gói phụ thuộc trực tiếp và 26 bản ghi trạng thái gói phụ thuộc gián tiếp. Tính cả nút gốc thì đồ thị có 33 nút và 41 cạnh có hướng. |

Lần theo [`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147). Cả [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924) lẫn [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) đều dẫn tới `strip-ansi@7.2.0`. Ví dụ này kiểm tra cả hai đường dẫn và chỉ tính bản ghi trạng thái dùng chung một lần.

## Chạy trên máy của bạn

Dùng Bun để chạy từ thư mục gốc của kho mã (đã thử với phiên bản 1.3.14). Không cần cài thêm gói nào. Dữ liệu mẫu được tạo riêng để kiểm thử. Các phép kiểm thử chạy ngoại tuyến.

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

Thay dữ liệu mẫu bằng tệp trên máy hoặc dùng `-` cho một luồng đầu vào. Mỗi lệnh in ra một báo cáo tổng hợp dạng JSON. Trình đọc trên máy không nhận URL, không ghi tệp và không bao giờ chạy tập lệnh của các gói. Đừng đưa dữ liệu đầu vào riêng tư vào hệ thống quản lý phiên bản. Tùy vào bối cảnh, ngay cả số đếm nhỏ cũng có thể làm lộ thông tin.

- **All Contributors.** Đọc `.all-contributorsrc` dưới dạng JSON. Trong mỗi hàng, chỉ đếm mỗi [từ khóa chuẩn](https://allcontributors.org/en/project/specification/emoji-key/) một lần. Gộp các nhãn tùy chỉnh vào `other` và chỉ tính một lần cho mỗi hàng. Một hàng có thể ghi nhiều vai trò. Nếu thiếu `code`, ta chỉ biết bảng không ghi mục đó. Nếu danh sách vai trò sai định dạng, trình đọc sẽ dừng lập báo cáo.
- **pnpm.** Đọc `package.json` và [tệp khóa phiên bản v9](https://pnpm.io/lockfile-format). Bỏ qua [tài liệu khởi động](https://pnpm.io/lockfile) nếu có. Đối chiếu tên và yêu cầu phiên bản của các gói bắt buộc trong mục nhập gốc duy nhất, kiểm tra phiên bản đã được chọn và chỉ lần theo `dependencies`. Bỏ qua các nhánh dành cho phát triển và các nhánh tùy chọn. Trình đọc hỗ trợ bản ghi trạng thái thông thường từ kho đăng ký gói, với phiên bản ổn định gồm ba phần. Ở cấp gốc có thể chỉ định phiên bản chính xác hoặc dùng dấu mũ hay dấu ngã. Trình đọc dừng lập báo cáo nếu trên đường dẫn bắt buộc có đích bị thiếu, khai báo mâu thuẫn, bí danh, liên kết đến không gian làm việc, gói phụ thuộc ngang hàng hoặc gói được đóng kèm. Các tệp trên máy khớp nhau chưa đủ chứng minh chúng có cùng nguồn gốc.
- **Báo cáo đồ thị.** Chỉ đếm mỗi cặp có hướng hợp lệ một lần. Tính riêng nút gốc. Ưu tiên đường đi trực tiếp so với các đường dài hơn. `roots + direct + indirect + unlinkedOrUnknown = nodes`. Khi `incomplete` có giá trị đúng, dữ liệu được cung cấp có chỗ thiếu hoặc mâu thuẫn. Các số đếm vẫn mô tả những liên kết quan sát được. Các trình đọc này không kiểm tra toàn bộ cấu trúc dữ liệu nguồn và cũng không chứng minh gói đã được cài đặt hay sử dụng.

## Kiểm tra thêm bằng nguồn công khai nếu muốn

Mỗi lệnh chỉ đọc vào bộ nhớ dữ liệu từ các nguồn HTTPS đã định sẵn, không gửi thông tin xác thực, từ chối chuyển hướng và đối chiếu với số liệu dự kiến. Không gửi đi dữ liệu đầu vào trên máy. Nếu không tải được dữ liệu hoặc kết quả thay đổi, lệnh kết thúc với mã khác không và không lấy phiên bản khác thay thế.

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**Ví dụ CycloneDX độc lập.** [Bản minh họa Laravel PHP](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json) có 62 thành phần ngoài nút gốc, 1 phụ thuộc trực tiếp, 61 phụ thuộc gián tiếp và 113 cạnh. [Trình đọc JSON 1.2](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855) dùng `metadata.component` làm nút gốc, dùng các giá trị `bom-ref` duy nhất để liên kết và chỉ dùng `dependencies` để xác định cạnh. Một hàng chỉ có mã tham chiếu biểu thị nút lá. Nếu thiếu cả hàng thì chưa biết nút đó phụ thuộc vào những gì. Các mã tham chiếu trùng nhau vẫn chưa thể phân định.

**Ví dụ về phiên bản cũ của deps.dev.** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies) xác định các nút theo chỉ số, bắt đầu từ nút gốc. Mẫu **7.2.0** có 34 nút, 33 khóa hệ thống/tên/phiên bản khác nhau, 6 phụ thuộc trực tiếp, 27 phụ thuộc gián tiếp và 44 cạnh. Khi kiểm tra, yêu cầu truy vấn 7.2.1 và 7.2.2 đều trả về HTTP 404. Theo Google, điểm cuối API này sẽ ngừng hoạt động vào ngày 20 tháng Năm 2027. Với phiên bản v3, dữ liệu JSON đã lưu vẫn đọc được ngoại tuyến.
