# Hai cách sửa, một đoàn tàu

[📚 Hướng dẫn đọc](guide.md) · [English](../../integrations/two-entries.md) · [🌐 15](../README.md)

↪ [Một vườn cây ăn quả khác, một cụm từ ngắn](other.md)

**🟡 Thử cùng các thay đổi trên hai bài kiểm tra khác nhau** · [繁體中文](../../integrations/兩行詞.md) · [Lần sửa đầu tiên](phrases.md) · [Ai đã viết bài kiểm tra?](credit.md)

Cả hai từ tiếng Trung đều chỉ tàu hỏa. [Thay đổi đầu tiên](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) giúp giữ đúng `列車運行` (A). [Thay đổi sau](https://github.com/BYVoid/OpenCC/commit/a5180266ceec7881fa10e487d4c49f513ba80d9f) giúp giữ đúng `火車運行` (B). Nếu dùng bài kiểm tra trước để đánh giá cả hai thì sao?

| Các mục từ được bật trong cùng một bản sao | [Bài trước gồm 13 phần](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202) | [Bài sau gồm 24 phần](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202) | Cả câu trong bài sau có đúng hết không? |
| --- | ---: | ---: | --- |
| Không bật mục nào | 11 | 14 | ❌ |
| Chỉ A | 13 | 16 | ❌ |
| Chỉ B | 11 | 22 | ❌ |
| Cả hai | 13 | 24 | ✅ |

Bài kiểm tra trước không hề xét đến B. Trong bài dài hơn, chỉ A sửa được phần 1 và 2. Chỉ B sửa được các phần từ 4 đến 11. 14 phần còn lại đã đúng từ trước. Chỉ cần thay đổi nhỏ trong bài kiểm tra là ta có thể thấy được những phần việc khác nhau.

## Ta tính những gì?

Thử thêm A trước rồi thêm B. Bắt đầu lại và đảo thứ tự. Với mỗi mục từ, hãy tính trung bình phần đóng góp thêm của mục đó theo hai thứ tự.

| Câu hỏi | Mức tăng trung bình nhờ A | Mức tăng trung bình nhờ B |
| --- | ---: | ---: |
| Bài kiểm tra trước có thêm bao nhiêu phần đúng? | 2 | 0 |
| Bài kiểm tra sau có thêm bao nhiêu phần đúng? | 2 | 8 |
| Cả câu trong bài sau có đúng hết không? Nếu đúng hết thì tính là 1. | 1/2 | 1/2 |

Ở dòng cuối, dù theo thứ tự nào, chính mục từ được thêm sau cùng cũng giúp cả câu đúng hết. Mỗi mục đứng thứ hai một lần. Tính thêm nhiều ví dụ của cùng một cụm từ có thể khiến cụm từ đó có vẻ quan trọng hơn. Đây là tác động đo được trên một bài kiểm tra trong những điều kiện đã nêu. Không thể dùng các con số này để quyết định phần chia của một người, số người được giúp hay số kết quả riêng biệt.

## Nhìn lại những phiên bản cũ hơn

Cùng kiểm tra 24 phần, [bản từ điển tháng mười](https://github.com/BYVoid/OpenCC/blob/bcf847cf3fbd79c74779567f9a491ea8ab878183/data/dictionary/TWPhrases.txt#L734) đúng 14 phần. Ngay [trước khi thêm A](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786), có 14 phần đúng, sau khi thêm A là 16, [trước khi thêm B](https://github.com/BYVoid/OpenCC/blob/7a1d203d6f62c8917abf96da25f5d8bb1ffd6dd2/data/dictionary/TWPhrases.txt#L138) là 16 và sau khi thêm B là 24. Hai lần đạt 14 đều sai ở cùng những phần như nhau. Hai lần đạt 16 cũng vậy. Giữa hai lần sửa còn có các mục từ khác thay đổi. Chỉ nhìn các phiên bản này thì chưa thể kết luận trước đây chưa bao giờ chuyển đổi đúng các cụm từ đó.

Bảng trên cùng chỉ dùng [bản từ điển sau khi thêm B](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536), bỏ qua một số mục từ đã chọn trên bản trong bộ nhớ. Trường hợp chỉ có B là giả định. Chúng tôi cũng kiểm tra 24 phần bằng OpenCC 1.1.7 đã cài trên máy với cùng các tệp từ điển dạng văn bản. Kết quả trùng nhau cả ở những phần đúng lẫn những phần sai. Công cụ này và [phép so sánh](../../integrations/two-entries.ts) nhỏ dùng chung bài kiểm tra và văn bản đáp án.

<details>
<summary>Lặp lại phép so sánh</summary>

Lệnh đầu dùng các trường hợp đối chứng giả định có sẵn trên máy. Lệnh thứ hai kiểm tra bảy tệp dữ liệu công khai ở các phiên bản đã ấn định. Lệnh này chỉ thử lại trường hợp trên theo một chiều chuyển đổi, không cài đặt hay chạy dự án gốc.

```sh
bun test ./integrations/two-entries.test.ts
bun run integrations/two-entries.ts --fetch
```

</details>

❓ Trước khi bắt tay vào việc, hãy xác định người nhờ giúp cần đọc đúng nội dung nào. Sau khi sửa, những gì vẫn phải hoạt động như trước?

## 🟡 Nếu một dòng khác có thể làm được cả hai việc thì sao?

Chỉ trên bản sao, hãy thêm một mục từ ngắn hơn là C, `車運行`. Mục từ này không có trong từ điển đã kiểm tra. Đây là một phương án giả định. Chúng tôi không đề nghị dự án phải áp dụng phương án này.

| Theo bài kiểm tra sau | A | B | C |
| --- | ---: | ---: | ---: |
| Bắt đầu với cả ba mục từ. Bỏ một mục thì có bao nhiêu phần từ đúng thành sai? | 0 | 0 | 0 |
| Số phần đúng thêm trung bình qua cả sáu thứ tự thêm mục từ | 1 | 4 | 5 |
| Mức tăng trung bình khi chỉ tính điểm nếu cả câu đúng | 1/6 | 1/6 | 4/6 |

Chỉ cần C là cả 24 phần đều đúng. Dùng A và B cùng nhau cũng vậy. Trong sáu thứ tự thêm mục từ, C giúp cả câu đúng hết bốn lần. A và B mỗi mục làm được điều đó một lần. Thay đổi các phương án có thể chọn sẽ làm thay đổi những con số này, dù câu cuối cùng vẫn y nguyên. C không có trong công việc ban đầu. Nghĩ ra C về sau không phải là căn cứ để ghi công cho C trong quá khứ.

Trong 323 trường hợp ở [tệp của phiên bản sau](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json), có 117 trường hợp kèm đáp án cho chiều chuyển đổi này. Trong 116 đầu vào còn lại, không có đầu vào nào chứa cụm từ ngắn hơn, dù viết bằng chữ giản thể hay phồn thể. Với từng đầu vào trong số 116 đầu vào đó, công cụ trên máy đều cho cùng văn bản ở cả tám tổ hợp. Chỉ 65 văn bản khớp với đáp án cho sẵn. Chúng tôi dùng công cụ phiên bản 1.1.7 trên máy với từ điển vùng miền mới hơn và giữ nguyên các bước xử lý khác. Chưa rõ nguyên nhân của 51 chỗ khác biệt còn lại.

Chạy `bun run integrations/substitute.ts --fetch` để [thử tám tổ hợp và tìm đúng chuỗi ký tự](../../integrations/substitute.ts). Lệnh này dùng phép so sánh nhỏ cùng hai tệp công khai. Chúng tôi đã chạy toàn bộ công cụ trong một lần kiểm tra riêng trên máy. [Bài tập cuối](../../integrations/two-entries.test.ts) cho thấy vì sao ví dụ mới cần có bằng chứng riêng cho đáp án dự kiến.

[Những kết quả nào thay đổi khi chúng tôi thay các từ điển khác?](changes.md) Trong một lần so sánh trên chính 116 đầu vào này, có thêm 29 kết quả khớp đáp án, còn bốn kết quả từng khớp thì nay không khớp nữa.
