# 기여와 의존성을 보여 주는 근거

[📚 읽기 안내](guide.md) · [English](../../integrations/README.md) · [🌐 15](../README.md)

🚆 [실제로 단어 하나를 고친 과정 따라가기](phrases.md) · [繁體中文](../../integrations/火車和程式.md)

기여 내역 표에서는 코드만 셀 때 놓치기 쉬운 작업도 확인할 수 있습니다. 잠금 파일을 보면 프로젝트에 필요한 패키지를 알 수 있습니다. 한 행에 여러 역할이 적혀 있을 수 있습니다. 두 패키지가 연결돼 있다는 사실만으로는 소프트웨어를 실행했을 때 무슨 일이 일어났는지 알 수 없습니다.

🟡 [현상금 하나와 다섯 가지 구성 요소](components.md) · Drips Wave, Drips, EAS, Allo, UMA 연동 제안 · [繁中討論稿](../../社區規則/懸賞整合討論.md)

## 같은 버전에서 확인한 두 가지 사실

첫 번째 예시에서는 [All Contributors CLI의 커밋 888f3a1](https://github.com/all-contributors/cli/tree/888f3a1020c8a96256bddd7227b0235d9f7d8349)에서 파일 세 개를 읽습니다. 매니페스트에 적힌 버전은 **7.2.2**입니다.

| 근거 | 해당 버전에서 확인한 내용 |
| --- | --- |
| [기여 내역 표](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/.all-contributorsrc) | 전체 106개 행 중 81개 행에는 `code` 항목이 있습니다. 나머지 25개 행에는 없습니다. |
| [필수 의존성](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/package.json#L58-L65)과 [pnpm 잠금 파일](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L177-L204) | 직접 의존성 스냅샷이 6개, 간접 의존성 스냅샷이 26개입니다. 루트까지 포함하면 노드는 33개, 방향이 있는 간선은 41개입니다. |

[`yargs@18.2.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L4140-L4147)에서 경로를 따라가 보세요. [`cliui@9.0.1`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L2920-L2924)와 [`string-width@8.3.0`](https://github.com/all-contributors/cli/blob/888f3a1020c8a96256bddd7227b0235d9f7d8349/pnpm-lock.yaml#L3963-L3970) 모두 `strip-ansi@7.2.0`에 이릅니다. 이 예시에서는 두 경로를 모두 확인하고 공통 스냅샷은 한 번만 셉니다.

## 내 컴퓨터에서 실행하기

저장소 최상위 폴더에서 Bun으로 실행하세요(1.3.14에서 테스트했습니다). 패키지를 설치할 필요가 없습니다. 테스트에는 가상의 데이터를 쓰며 오프라인으로 실행합니다.

```sh
bun test ./integrations
bun run integrations/cli.ts contributors integrations/examples/contributors.json
bun run integrations/cli.ts pnpm integrations/examples/manifest.json integrations/examples/lock.yaml
bun run integrations/cli.ts cyclonedx integrations/examples/cyclonedx.json
bun run integrations/cli.ts deps-dev - < integrations/examples/deps-dev.json
```

로컬 파일을 대신 넣어도 됩니다. 입력 스트림 하나를 지정할 때 쓸 수 있는 표기는 `-`입니다. 명령마다 집계 결과를 담은 JSON 보고서 하나가 출력됩니다. 로컬에서 데이터를 읽는 프로그램은 URL을 입력받지 않고 파일을 쓰지 않으며 패키지 스크립트도 실행하지 않습니다. 비공개 입력 자료는 버전 관리 대상에서 빼세요. 집계 건수가 적어도 맥락에 따라 정보가 드러날 수 있습니다.

- **All Contributors.** 입력 파일(`.all-contributorsrc`)을 JSON으로 읽습니다. 각 [표준 키워드](https://allcontributors.org/en/project/specification/emoji-key/)는 한 행에서 한 번만 셉니다. 사용자 지정 표시는 한 항목(`other`)에 묶어 행마다 한 번만 셉니다. 한 행에 여러 역할이 나올 수 있습니다. 특정 항목(`code`)이 빠져 있다면 표에 그 항목이 없다는 사실만 알 수 있습니다. 역할 목록의 형식이 잘못되면 보고서 생성을 중단합니다.
- **pnpm.** 입력 파일(`package.json`)과 [잠금 파일 v9](https://pnpm.io/lockfile-format)를 읽습니다. 선택 사항인 [초기 문서](https://pnpm.io/lockfile)는 건너뜁니다. 하나뿐인 루트 임포터에서 필수 패키지 이름과 버전 지정 조건을 대조하고, 실제로 선택된 버전을 확인한 다음 `dependencies`만 따라갑니다. 개발용이나 선택 사항인 의존성은 제외합니다. 이 프로그램은 버전 번호가 세 부분으로 된 안정 버전의 일반 레지스트리 스냅샷을 지원합니다. 루트에서는 정확한 버전이나 캐럿 또는 물결표로 버전을 지정할 수 있습니다. 필수 경로에서 대상이 빠졌거나 선언이 충돌하면 보고서 생성을 중단합니다. 별칭이나 워크스페이스 링크, 피어 의존성, 번들 패키지가 있어도 마찬가지입니다. 로컬 파일끼리 내용이 맞는다는 사실만으로 출처가 같다고 증명할 수는 없습니다.
- **그래프 보고서.** 방향을 구분해 유효한 노드 쌍마다 한 번씩 셉니다. 루트는 따로 둡니다. 직접 연결된 경로가 더 긴 경로보다 우선합니다. `roots + direct + indirect + unlinkedOrUnknown = nodes`. `incomplete` 값이 참이면 입력 자료에 누락이나 충돌이 있다는 뜻입니다. 집계 수치는 여전히 관측된 연결을 나타냅니다. 이 프로그램들은 원본 데이터의 전체 구조를 검증하지 않으며 실제 설치 여부나 사용 여부를 증명하지도 않습니다.

## 원할 때 공개 자료로 확인하기

각 명령은 미리 정한 HTTPS 주소의 자료만 메모리로 읽습니다. 인증 정보는 보내지 않고 리디렉션을 거부하며 수치가 예상과 맞는지 확인합니다. 로컬 입력 자료는 전송하지 않습니다. 자료를 가져오지 못하거나 결과가 바뀌면 다른 버전으로 대체하지 않고 영이 아닌 종료 코드를 반환합니다.

```sh
bun run integrations/public-examples.ts --fetch cli
bun run integrations/public-examples.ts --fetch cyclonedx
bun run integrations/public-examples.ts --fetch deps-dev
```

**별도의 CycloneDX 예시.** [Laravel PHP 데모](https://github.com/CycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/laravel-7.12.0/bom.1.2.json)에는 루트 외에 구성 요소가 62개 있습니다. 직접 의존성은 1개, 간접 의존성은 61개, 간선은 113개입니다. [1.2 JSON을 읽는 프로그램](https://github.com/CycloneDX/specification/blob/master/schema/bom-1.2.schema.json#L832-L855)은 루트로 `metadata.component` 항목을 쓰고, 고유한 `bom-ref` 값으로 항목을 연결하며, 간선은 `dependencies`만 보고 판단합니다. 참조만 적힌 행은 하위 의존성이 없는 말단 노드를 뜻합니다. 행 자체가 없다면 해당 노드가 어떤 항목에 의존하는지 알 수 없습니다. 중복된 참조는 미확정으로 남겨 둡니다.

**이전 버전의 deps.dev 예시.** [GetDependencies v3](https://docs.deps.dev/api/v3/#getdependencies)에서는 루트부터 시작하는 인덱스로 노드를 구분합니다. **7.2.0** 예시에는 노드 34개, 서로 다른 system/name/version 키 33개, 직접 의존성 6개, 간접 의존성 27개, 간선 44개가 있습니다. 확인 당시 7.2.1과 7.2.2를 요청했을 때는 HTTP 404가 반환됐습니다. Google은 이 엔드포인트의 운영 종료일을 ‘May 20, 2027’로 명시했습니다. 저장해 둔 v3 JSON은 계속 오프라인으로 읽을 수 있습니다.
