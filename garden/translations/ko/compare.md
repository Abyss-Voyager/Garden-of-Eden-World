# 합계가 감출 수 있는 것

[📚 읽기 안내](guide.md) · [English](../../research/conditions/cross-check.md) · [🌐 15](../README.md)

↪ [두 행의 위치를 맞바꾸면 몫이 달라지는 프로젝트가 있을까요?](replay.md)

[繁體中文](../../research/conditions/總數少說了什麼.md) · [첫 번째 비교](recount.md) · [연구 출처](catalog.md)

**문제는 하나 줄고 금액은 늘었습니다. 행 하나가 빠졌다는 사실로 두 차이를 모두 설명할 수 있을까요?**

## 1 · 문제 수와 현상금 제안 건수를 따로 세기

금액 열은 제안한 현상금을 합한 값입니다. ‘지급됨’은 연구팀이 이슈에 붙인 분류입니다. 이 표에는 지급 영수증이 없습니다.

| Bountysource 기록 | 이슈 | 현상금 건수 | 제안 금액(USD) |
| --- | ---: | ---: | ---: |
| 종결 · 지급됨 | 1,508 | 2,402 | 218,624 |
| 확인 당시 진행 중 | 1,308 | 2,125 | 146,435 |
| 종결 · 미지급 | 692 | ? | 41,856 |
| 세 그룹의 합계 | 3,508 | ? | 406,915 |
| 논문 표 2 | 3,509 | 5,445 | 406,425 |

<details>
<summary>두 합계를 일치시킬 수 있을까요?</summary>

[데이터 파일](https://github.com/SAILResearch/wip-18-jiayuan-bountysource-SupportMaterials/blob/c212ea43e2f1c3629b1b9976c74a0d8f5022f27d/data/bountysource_issue.csv)에서 `I_B_cnt`와 `I_B_total_value`를 `Label` 기준으로 묶고 중복을 빼고 이슈 수를 셌습니다. 이 계산은 처음 두 행에만 해당합니다. 셋째 행은 [그림 4](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=6)와 [8.1절](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=12)에서 가져왔습니다.

[표 2](https://seal-queensu.github.io/publications/pdf/TSE-2020-Zhou.pdf#page=5)와 비교하면 세 그룹의 합계는 **이슈가 하나 적고 금액은 490달러 더 많습니다**. 금액이 음수가 아닌 이슈 한 건을 더해 두 합계를 동시에 맞출 수는 없습니다. 빠진 그룹의 개별 행과 버전 간 차이를 대조한 기록이 없습니다. 같은 이슈에 현상금이 하나 더 걸릴 수도 있습니다.

</details>

## 2 · 0.04가 더 나온 이유가 반올림일까요?

[표시된 제안 303건](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json)의 합계는 500,000.04 OP입니다. [예산](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml#L76-L79)은 500,000 OP입니다. 금액이 영으로 표시된 제안은 220건, 상한에 도달한 제안은 8건(상한 25,000), 나머지 양수 금액은 75건입니다. [배분 프로그램](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L33-L78)은 기본적으로 각 행을 소수점 아래 두 자리까지 반올림합니다. [호출 코드](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L71-L89)는 그 설정을 유지합니다.

🟡 반올림 직전의 서로 다른 목록 세 개를 상상해 보세요. 화면에 표시된 금액에서 시작해 파일에 나온 순서대로 75건 중 앞의 몇 건만 바꿉니다. 이렇게 만든 각 목록의 반올림 전 합계는 500,000입니다.

| 뺄 값 | 반올림 후 | 표시된 값과 다른 행 수 |
| --- | ---: | ---: |
| 0.001씩 40개 행에서 빼기 | 500,000.04 | 0 |
| 0.004씩 10개 행에서 빼기 | 500,000.04 | 0 |
| 0.01씩 4개 행에서 빼기 | 500,000.00 | 4 |

가상 목록 두 개는 반올림하면 모든 행이 표시된 값과 일치합니다. 가능한 설명 하나를 찾은 셈입니다. [표시용 파일](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L228-L241)만으로는 반올림 전 금액이나 그 금액을 산출한 정확한 실행 내역, 실제로 누가 얼마를 받았는지 알 수 없습니다.

🟡 **반올림 전 합계가 달랐다면 어떨까요?** 앞의 세 시험에서는 일부러 합계에서 0.04를 뺐습니다. 이번에는 75개 행을 각각 천분의 일 단위로 최대 0.004까지 늘리거나 줄여 보세요. 다른 행은 모두 그대로 둡니다. 똑같은 표시 결과가 나오는 합계는 **서로 다른 601가지**로, 499,999.740부터 500,000.340까지입니다. 예를 들어 0.004씩 10개 행에 더하면(전체 75개 중) 반올림 전 합계는 500,000.08입니다. 이 범위 안의 모든 합계를 확인했습니다. 실제 배분 절차로 어느 목록을 만들 수 있는지는 이 결과만으로 알 수 없습니다.

## 3 · 같은 가구가 세 조건을 모두 충족했을까요?

🟡 두 번째 과수원에서는 물을 받을 수 있었는지, 제때 받았는지, 수질이 좋았는지 확인합니다. 동쪽과 서쪽의 구역 수는 같습니다.

| 위치 | 급수 가능 여부 | 제때 공급 여부 | 수질 | 행별 최솟값 |
| --- | ---: | ---: | ---: | ---: |
| 동쪽 | 90% | 60% | 90% | 60% |
| 서쪽 | 60% | 90% | 90% | 60% |
| 각 열의 평균을 먼저 계산한 경우 | 75% | 75% | 90% | 75% |

각 행에서 최솟값을 먼저 골라 두 값의 평균을 내면 **60%** 입니다. 각 열의 평균을 먼저 구한 뒤 그중 최솟값을 고르면 **75%** 입니다. 어느 쪽도 어떤 구역이 세 기준을 모두 통과했는지 알려 주지 않습니다.

[별도의 식수 연구 표 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/table/t2/)에서 세 기준을 모두 보고한 조사는 25건입니다(전체 27건). 두 조사에서는 필요할 때 물을 쓸 수 있는지 보고하지 않았습니다. 이 25건의 모든 행에서 전국 수치의 최솟값이 가구별로 계산한 추정치보다 높았습니다. 표에 실린 두 추정치의 차이는 0.9에서 20퍼센트포인트 사이였습니다. 9개 행에서는 두 추정치의 표본 수까지 달랐습니다.

표에 실린 값끼리 비교했습니다. [이 연구](https://pmc.ncbi.nlm.nih.gov/articles/PMC8454503/)는 조사 가중치를 사용합니다. 통합 추정치를 다시 계산하거나 통계적 유의성을 검정하지 않았고, [별도의 인도 조사](recount.md)에서 어느 가구가 물을 쓸 수 있었는지도 추론하지 않았습니다.

## 직접 확인해 보기

배분 프로그램의 코드를 읽으면 어느 단계에서 반올림하는지 알 수 있습니다. 아래 공개 자료 검사는 발표된 결과와 설정을 사용하며 배분 프로그램을 실행하지 않습니다. 오프라인 테스트에는 가상으로 만든 행과 논문에서 옮겨 적은 수치를 사용합니다.

프로젝트 최상위 폴더에서 `bun test ./research/conditions/cross-check.test.ts`를 실행해 [오프라인 예시](../../research/conditions/cross-check.test.ts)를 확인하세요. 선택 사항인 [공개 자료 검사](../../research/conditions/cross-check.ts)는 네트워크를 통해 파일 네 개를 읽습니다. 버전을 고정한 입력 자료 세 개와 조사 표에서 고른 숫자를 확인합니다. 현상금 논문에서 인용한 수치는 여전히 해당 쪽에서 직접 확인해야 합니다.

```sh
bun run research/conditions/cross-check.ts --fetch
```

❓ 기록을 하나만 더 요청할 수 있다면 이슈 목록, 반올림 전 금액, 구역별 관측값 중 어느 것을 고르시겠어요? 그 기록이 있으면 어떤 질문에 답할 수 있을까요?
