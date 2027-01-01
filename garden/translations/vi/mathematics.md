# Toán học

[Vườn Địa Đàng](README.md) · [Sáu cây](garden.md) · [Sách trắng](preface.md) · [Mọi ngôn ngữ](../README.md)

| Mở ra | Nói về điều gì |
| --- | --- |
| 🍎 [**Chia 12 quả thế nào**](#share) | Đổi nguồn nước thì đổi cách chia |
| 📈 [**Ý tưởng cũng có đường cong giá trị**](#curve) | Đo một PR thế nào |
| 💨 [**Có còn thở không?**](#breath) | Đếm thế nào mới là có người dùng |

<sub>Trong khung là lời nói của chính chủ vườn, dịch từ tiếng Trung, kèm giờ Đài Bắc lúc nói. Chỉ bỏ những tiếng đệm và chỗ lặp lại. Đoạn lược bớt được đánh dấu bằng …. “Còn bỏ ngỏ” nghĩa là chưa ai chốt. AI sắp xếp các lá, chủ vườn có thể đổi chỗ.</sub>

---

<a id="share"></a>

![Chưa xác định · Toán học · Toán học · Đổi một điều kiện · Đổi nguồn nước thì chia 12 quả thế nào? · Ví dụ · Ba trường hợp, mỗi lần 12 quả. · Việc làm · Trồng cây · Dẫn qua ống · Gánh nước · Chỉ dùng ống · 6 · 6 · 0 · Một cách là đủ · 8 · 2 · 2 · Cần cả hai · 4 · 4 · 4 · Vì sao có nguồn nước dự phòng thì người trồng lại được chia nhiều hơn?](assets/m.png)

## Vì sao khi chỉ cần một trong hai nguồn nước, mỗi người lần lượt nhận 8, 2 và 2 quả?

🟡 Ba người khác nhau đều đủ điều kiện nhận thưởng. Một người trồng cây, một người dẫn nước qua ống và một người gánh nước. Muốn thu được 12 quả, phải có cả việc trồng cây lẫn việc cấp nước.

Xét cả sáu thứ tự tham gia. Ở mỗi dòng, hành động đầu tiên giúp nhóm hội đủ điều kiện được in đậm và nhận hai quả.

| Bước 1 | Bước 2 | Bước 3 | Nhận 2 |
| --- | --- | --- | --- |
| Trồng cây | **Dẫn qua ống** | Gánh nước | Dẫn qua ống |
| Trồng cây | **Gánh nước** | Dẫn qua ống | Gánh nước |
| Dẫn qua ống | **Trồng cây** | Gánh nước | Trồng cây |
| Dẫn qua ống | Gánh nước | **Trồng cây** | Trồng cây |
| Gánh nước | **Trồng cây** | Dẫn qua ống | Trồng cây |
| Gánh nước | Dẫn qua ống | **Trồng cây** | Trồng cây |

Trong bốn thứ tự, việc trồng cây giúp nhóm hội đủ điều kiện. Dẫn nước qua ống và gánh nước mỗi việc làm được điều đó một lần. Các trọng số 4/6, 1/6 và 1/6 cộng lại bằng 1.

[Giá trị Shapley](https://app.crb.gov/document/download/24930#page=8) · Các thứ tự này chỉ là giả định. Chỉ tính một cách cấp nước khi có bằng chứng cho thấy cách đó hiệu quả. Lượng tài nguyên tính toán đã dùng được ghi riêng.

Chỉ cần người trồng cây và người dẫn nước qua ống là có thể thu đủ 12 quả. Giờ họ chỉ nhận tổng cộng 10 quả vì người cung cấp nguồn nước dự phòng cũng được chia. Hai người có thể không đồng ý.

❓ Phần của người trồng tăng từ 6 lên 8 quả. Có nên thưởng thêm cho một vai trò khó thay thế không?

---

<a id="curve"></a>

## Lá 2 · Ý tưởng cũng có đường cong giá trị

<p align="center">
<img width="520" alt="Ý tưởng cũng có đường cong giá trị · Mượn dáng vẻ sàn giao dịch, không đổi ra tiền · Bảng của một PR · Cộng đồng định ra thuộc tính" src="assets/leaf-curve.png">
</p>

> Cái mình cần không phải là lợi nhuận, mà là khái niệm.　<sub>01-01 09:08</sub>

<details>
<summary>📊 Ba khối. Còn bỏ ngỏ điều gì?</summary>

- **📊 Đo lường:** PR có nhiều thuộc tính. Có thuộc tính là đo được (01-01 09:06).
  <br>❓ Còn bỏ ngỏ: đo thuộc tính nào trước
- **📈 Đường cong giá trị:** Mỗi ý tưởng có đường cong giá trị riêng. Mượn khái niệm sàn giao dịch, không đổi ra tiền (01-01 09:08, 09:10).
  <br>❓ Còn bỏ ngỏ: đường cong đi lên có nghĩa là gì
- **🔭 Thử nghiệm và rủi ro:** Những vòng cỏ giỏi việc này thử nghiệm tiếp, xem xét rủi ro và khơi gợi ý tưởng cho nhau (01-01 09:54).
  <br>❓ Còn bỏ ngỏ: ghi công của chính vòng cỏ thế nào

Cây Triết học đặt [nhãn giá trị](philosophy.md#life) trước. Ở đây ta đo chúng.

</details>

---

<a id="breath"></a>

## Lá 3 · Có còn thở không?

> Trong chu kỳ quyết toán của dự án, vòng cỏ xuất hiện trên nhánh chính bao nhiêu lần?　<sub>12-31 17:19</sub>

<details>
<summary>💨 Đếm thế nào mới là có người dùng?</summary>

> Nhiều người đưa ý tưởng ở nhánh phụ rồi không được nhận. Thế là nó cứ nằm mãi ở bên ngoài.　<sub>12-31 17:19</sub>

- **💨 Nhịp thở:** Còn ai dùng không, được dùng lại bao nhiêu lần? (01-01 09:34, 09:37)
  <br>❓ Còn bỏ ngỏ: thế nào tính là một lần dùng, ngừng bao lâu thì coi là đã già
- **❤️ Sức sống của vòng cỏ:** Khi quyết toán, đếm xem nó xuất hiện mấy lần trên nhánh chính. Nằm lại ở nhánh phụ thì không tính (12-31 17:19).
  <br>❓ Còn bỏ ngỏ: một chu kỳ dài bao lâu, ý tưởng trùng nhau có phải chỉ tính người nêu ra đầu tiên không

Thế nào là còn sống được viết ở [cây Triết học · PR là một sinh mệnh](philosophy.md#life).

</details>

---

<details>
<summary>🍃 Để cây mọc thêm một lá</summary>

🟡 Giữ nguyên lá gốc. Mô tả hành động, tuyệt đối không ghi thông tin cá nhân.

- Phát triển tiếp từ lá này ＿＿＿＿
- Số quả có thể chia ＿＿＿＿
- Những cách kết hợp nào là đủ? ＿＿＿＿
- Bằng chứng đối chiếu ＿＿＿＿
- Đổi một điều kiện ＿＿＿＿
- Tính lại và kiểm tra tổng ＿＿＿＿
- Người khác có thể dùng lại điều gì? ＿＿＿＿
- Sau đó, câu hỏi nào nảy sinh? ＿＿＿＿

</details>

[Triết học](philosophy.md) · [Toán học](mathematics.md) · [Kinh tế](economy.md) · [Lương tâm](conscience.md) · [Tài nguyên](resources.md) · [Nghiệp](karma.md)

[Cách đóng góp](CONTRIBUTING.md)
