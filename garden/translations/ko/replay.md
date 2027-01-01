# 두 행의 위치를 맞바꾸면 몫이 달라지는 프로젝트가 있을까요?

[📚 읽기 안내](guide.md) · [English](../../research/conditions/replay.md) · [🌐 15](../README.md)

🟡 [앞서 살펴본 반올림 문제](compare.md) · [메모 남기기](note.md)

프로젝트도, 기록된 달도, 수행한 작업도 그대로입니다. 두 행의 위치만 맞바꿉니다. 답을 열어 보기 전에 예상한 결과를 적어 보세요. **303건의 금액 중 몇 건이 달라질까요?**

<details>
<summary>예상과 비교하기</summary>

**75건의 금액이 달라졌습니다.** 이번 실험에서는 2건이 늘고 73건이 줄었습니다. 가장 큰 변동 폭은 21.63 OP였습니다. 같은 개발자와 같은 도구에 관한 기록 중 서로 다른 달에 속한 두 기록의 위치만 맞바꿨습니다.

예상한 내용과 실제로 본 결과를 모두 남겨 두세요. 결과만 기록해 두면 다른 사람은 여러분의 생각이 바뀌었는지 알 수 없습니다.

금액은 얼마나 달라졌을까요? 금액이 바뀐 75건을 반올림한 뒤 비교하면 증가분은 총 21.93 OP, 감소분은 총 21.99 OP입니다. 활동 기록 전체를 거꾸로 읽어도 달라지는 금액은 75건이지만 증가분은 3,117.33 OP, 감소분은 3,117.39 OP입니다. 두 경우 모두 원래 금액이 영이던 220건과 상한에 도달했던 8건은 그대로입니다.

두 행에서 다른 값은 월뿐입니다. 월만 바꾸든 행을 통째로 바꾸든 파일은 완전히 같습니다. 따라서 관찰 결과도 하나로 셉니다. 원래 프로젝트의 코드를 읽고, 따로 작성한 [두 번째 계산 프로그램](../../research/conditions/second-approach.ts)으로도 원래 순서와 전체를 뒤집은 순서를 비교했습니다.

</details>

## 더해진 0.04는 어디서 왔을까요?

이 예시에서 토큰의 단위는 OP입니다. Optimism의 개발자 도구 지원 사업에서 한 회차의 [입력 표 다섯 개](https://github.com/ethereum-optimism/Retro-Funding/tree/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/data)와 [설정값](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/weights/devtooling__arcturus.yaml)을 사용했습니다. 직접 계산한 금액을 프로젝트 ID별로 [표시된 금액](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/results/S8/M11/outputs/devtooling__results.json)과 대조하니 **303개 중 303개** 프로젝트가 모두 일치했습니다. 금액이 영인 프로젝트 220개도 포함됩니다. 반올림 전 합계는 500,000 OP였고 오차는 백만분의 일 OP보다 작았습니다. 각 행의 금액을 소수점 둘째 자리까지 반올림하자 44건이 늘고 31건이 줄어 합계가 500,000.04 OP가 됐습니다.

이렇게 직접 계산해서 차액을 재현했습니다. [공개 파일](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/README.md#L212-L217)은 결과를 보여 주기 위한 자료입니다. 이 파일만으로는 어느 실행에서 파일이 생성됐는지, 실제로 누군가에게 지급됐는지 입증할 수 없습니다.

## 같은 기록, 다른 순서

| 실험 | 증가 | 감소 | 변화 없음 | 합계(OP) |
| --- | ---: | ---: | ---: | ---: |
| 원래 순서 | 0 | 0 | 303 | 500,000.04 |
| 앞서 본 두 기록의 위치만 맞바꾸기 | 2 | 73 | 228 | 499,999.98 |
| 모든 활동 기록의 행을 역순으로 배열하기 | 39 | 36 | 228 | 499,999.98 |
| 가장 이른 달부터 월별로 정렬하기 | 42 | 33 | 228 | 500,000.02 |
| 같은 달의 행이 연속된 구간마다 그 안에서만 순서 뒤집기 | 0 | 0 | 303 | 500,000.04 |
| 패키지 행만 역순으로 배열하기 | 0 | 0 | 303 | 500,000.04 |

각 행을 원래 순서로 계산한 결과와 비교해 보세요. 두 실험에서 합계가 499,999.98로 같았습니다. 전체 순서를 뒤집었을 때 개별 금액의 최대 변동 폭은 459.11 OP였습니다. 모든 실험에서 자격 요건을 충족한 프로젝트는 같았습니다.

**여기서는 왜 순서가 중요할까요?** 한 파이프가 동서로 갈라지는 지점을 떠올려 보세요. 서쪽의 가중치는 1입니다. 동쪽에는 1과 3이 차례로 기록돼 있습니다. 마지막에 읽은 값만 남기면 동쪽과 서쪽의 가중치 비율은 3 대 1입니다. 같은 기록지를 거꾸로 읽으면 비율이 1 대 1이 됩니다.

[계산](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L125-L135)에는 [PageRank](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/devtooling.py#L500-L563)를 사용합니다. 같은 두 지점을 같은 방향으로 잇는 연결이 다시 나타나면 [그래프](https://networkx.org/documentation/stable/reference/classes/generated/networkx.DiGraph.add_weighted_edges_from.html)에서 그 연결의 가중치를 갱신합니다. 가중치가 양수인 연결만 그래프에 들어갑니다. 파일에서 나중에 읽는 기록이 시간상으로는 더 이를 수 있습니다. [배분 단계](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/models/allocator.py#L53-L74)에서는 정해진 예산을 나누기 때문에 한 곳의 변화가 다른 프로젝트에도 영향을 줄 수 있습니다.

## 무엇이 달라지면 결론이 바뀔까요?

전체 순서를 뒤집는 실험을 마치고 두 기록만 맞바꾸는 실험을 했습니다. 개발자와 도구의 조합별로 가중치가 양수인 기록을 살펴보고, 그중 첫 기록과 마지막 기록이 서로 다른 달에 속하는 조합을 찾았습니다. 파일 순서상 이 조건을 처음 충족한 조합에서 해당 두 기록의 위치만 맞바꿨습니다. 별도의 실험에서는 [계산을 멈추는 기준인 허용 오차](https://networkx.org/documentation/stable/reference/algorithms/generated/networkx.algorithms.link_analysis.pagerank_alg.pagerank.html)만 `1e-8`에서 `1e-12`로 바꿨습니다. 이 변경으로 6건의 금액이 각각 0.01 OP씩 달라졌습니다.

따로 작성한 두 프로그램으로 계산한 결과, 원래 순서로 계산했을 때도 모든 활동 기록의 순서를 뒤집었을 때도 두 프로그램의 금액이 서로 일치했습니다. 둘 다 같은 원본 계산 방식을 참고했습니다. 두 기록만 맞바꾼 것은 후속 실험입니다. 이 실험들로는 누구에게 어떤 의도가 있었는지, 커뮤니티가 어떤 순서를 원하는지 알 수 없습니다.

❓ 이 작업에는 어떤 순서가 중요할까요? 날짜는 그대로 두고 기록장의 페이지 순서를 뒤집어 보세요. 그다음에는 날짜 자체를 바꿔 보세요. [한 페이지가 빠진 경우도 시험해 보세요](missing.md).

[오프라인 예시](../../research/conditions/replay.test.ts) · [다시 계산해 보기(선택 사항)](../../research/conditions/replay.ts) · [점수가 배분 프로그램에 전달되는 과정](https://github.com/ethereum-optimism/Retro-Funding/blob/24c3bad69a0d7a5714f03decaebf44c999b6598c/eval-algos/core/utils/process_models.py#L138-L165)

프로젝트 최상위 폴더에서 `bun test ./research/conditions/replay.test.ts`을 실행하면 가상 데이터를 사용합니다. Bun 1.3.14로 `bun run research/conditions/replay.ts --fetch`을 실행하면 미리 지정된 공개 데이터 파일 7개를 내려받고 파일 지문을 대조한 뒤 합계와 건수를 출력합니다. 이름이 `Cents`로 끝나는 필드의 금액 단위는 백분의 일 OP입니다.
