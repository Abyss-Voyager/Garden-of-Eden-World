# 또 다른 과수원과 짧은 표현 하나

[📚 읽기 안내](guide.md) · [English](../../integrations/other-garden.md) · [🌐 15](../README.md)

↪ [기차 시간표와 컴퓨터 프로그램](packed.md)

🟡 [기차와 관련된 사전 항목 두 개](two.md) · [원래 기록 찾기](desk.md)

한 사전에서 다른 표현 대신 시험 삼아 써 본 짧은 표현이 [또 다른 사전](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199)에 실제로 실려 있습니다. 독자가 읽는 문장이 어떻게 달라졌는지 따라가 볼까요?

## 손가락으로 두 줄을 가려 보세요

매번 [같은 OpenCC 테스트의 24개 문항](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/test/testcases/testcases.json#L2196-L2202)을 사용합니다. 다른 사전의 사본에서 세 항목 중 어떤 항목을 보여 줄지만 바꿉니다. C는 [`車運行`](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L199) 표현을 그대로 둡니다. D는 `運行時間` 표현을 그대로 둡니다. E는 `運行時` 표현을 `執行時期` 표현으로 바꿉니다. [뒤의 두 항목은 일부가 겹칩니다](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/dicts/TWPhrases.txt#L1121-L1128).

| 보이는 사전 항목 | 24개 문항 중 예시 답안과 일치한 수 | 14번 문항의 출력 결과 |
| --- | ---: | --- |
| — | 14 | `執行時間` |
| C | 24 | `執行時間` |
| D | 14 | `運行時間` |
| CD | 23 | `運行時間` |
| E | 13 | `執行時期間` |
| CE | 23 | `執行時期間` |
| DE | 14 | `運行時間` |
| CDE | 23 | `運行時間` |

CDE에서 시작해 D만 가려 보세요. 예시 답안과 일치하는 문항은 여전히 23개지만 출력 결과는 달라집니다. 처음으로 돌아가 E만 가리면 출력 결과는 그대로입니다. 둘 다 가리면 14번의 결과와 예시 답안(`執行時間`)이 일치합니다. 이제 24개가 일치합니다.

이번에는 세 항목을 모두 가린 뒤 D만 보이게 해 보세요. 기차에 관한 5번 문장(`火车运行时间`)은 예시 답안과 일치하게 되고, 14번 문장(`运行时间`)은 일치하지 않게 됩니다. 일치하는 문항은 여전히 14개입니다. 독자에게 필요했던 문장은 어느 쪽이었을까요?

## 어디까지 확인할 수 있을까요?

모두 2026년 십이월의 기록이며 날짜는 협정 세계시(UTC) 기준입니다. 20일에 `列車運行` 항목이 [OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde)에 처음 등장했고, 이후 [opencc-fmmseg](https://github.com/laisuk/opencc-fmmseg/blob/413af44dae9bf7f4dbfcbb5d19c2f3b7a9ba9fee/dicts/TWPhrases.txt#L170)에도 등장했습니다. 26일에 OpenCC에 [기차에 관한 제안](https://github.com/BYVoid/OpenCC/pull/1564)이 올라왔습니다. 같은 날 그보다 늦은 시각에 [opencc-fmmseg는 더 긴 항목을 C로 바꾸고](https://github.com/laisuk/opencc-fmmseg/commit/7c1af3cafd3092a27328337191ae475e012b2824) D를 추가했습니다. 27일에 OpenCC는 [다른 항목을 병합했습니다](https://github.com/BYVoid/OpenCC/blob/a5180266ceec7881fa10e487d4c49f513ba80d9f/data/dictionary/TWPhrases.txt#L536). 그 항목은 `火車運行`입니다.

날짜만으로는 누가 누구의 아이디어를 빌렸는지 알 수 없습니다. [장부를 다시 확인한 기록](desk.md)에는 여기에서 실제로 사용한 사례가 남아 있습니다. 다른 집단에 도움이 되었는지 확인하려면 그 사람들이 하려던 일과 변경 전후의 결과, 그 밖에 달라진 점을 살펴봐야 합니다. ❓ 이 독자들에 대해서는 아직 그런 근거가 없습니다.

[간단히 비교해 본 결과](../../integrations/other-garden.ts)와 저희 컴퓨터에서 OpenCC 1.1.7로 확인한 결과가 여덟 줄 모두 일치했습니다. 저희 컴퓨터에 설치된 `s2twp` 설정은 그대로 두고 대만에서 쓰는 표현을 모은 표만 교체했습니다. 다른 프로젝트의 소프트웨어는 실행하지 않았습니다. 이 테스트는 한 가지 예시 답안과 얼마나 일치하는지를 측정합니다. 답안이 달라지면 비교 결과가 뒤집힐 수도 있습니다.

[오프라인 예시](../../integrations/other-garden.test.ts) · [공개 데이터 파일 두 개 확인하기](../../integrations/other-garden.ts)

```sh
bun test ./integrations/other-garden.test.ts
bun integrations/other-garden.ts --fetch
```
