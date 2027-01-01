# A train timetable and a computer program

🟡 [The three entries C, D and E](other-garden.md) · [Eight saved observations](engine-words.csv)

Which ending should we use for `运行时间`? [A railway document](https://tip.railway.gov.tw/tra-tip-web/tip/file/2047d45a-bc59-4ae4-b30a-2e6c99e1811c#page=1) uses `運行時間` for a scheduled journey. [A programming textbook](https://jmj.cmgsh.tp.edu.tw/files/AP325_v1.4.pdf#page=19) uses `執行時間` for the time a program takes. These are examples of usage, not votes on a dictionary.

## Change one answer, keep every output

Part 14 has no surrounding sentence. On the right we try the railway wording instead of the OpenCC answer. This is our own second key.

| Entries left visible | OpenCC | Railway wording for part 14 |
| --- | ---: | ---: |
| — | 14 | 13 |
| C | 24 | 23 |
| D | 14 | 15 |
| CD | 23 | 24 |
| E | 13 | 13 |
| CE | 23 | 23 |
| DE | 14 | 15 |
| CDE | 23 | 24 |

Read down the two columns. C alone gets all 24 on the left. CD and CDE get all 24 on the right. The program produced exactly the same text for both columns. We changed the question we asked about it.

We then tried two extra inputs adapted from the examples above, `列车在同区间排定之运行时间` and `程式的运行时间`. We checked just the ending. Of eight settings, four matched the railway wording, two matched the programming wording and none matched both. These two checks are separate from the 24.

## Which copy did we check?

We followed [the default constructor](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/opencc.rs#L109-L116) to [the loader](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/dictionary_lib/dictionary_maxlength.rs#L188-L225). In its packaged Taiwan table, all 1,277 keys and first choices matched the text file. A [separate test](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_dictionay_maxlength_roundtrip.rs#L106-L111) names a different file with the same name. Its table has 849 keys and lacks all three entries.

❓ We found no literal train or time example matching `車運行` or `運行時間` in either script in the 11 Rust files directly under [tests](https://github.com/laisuk/opencc-fmmseg/tree/7c1af3cafd3092a27328337191ae475e012b2824/tests). [Two tests in that folder](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_opencc_fmmseg.rs#L63-L79) check different words. We can verify the entries shipped in this source revision. Whether a particular reader used them or benefited remains open.

The [saved rows](engine-words.csv) came from local OpenCC `1.1.7+ds1-1ubuntu0.1`. Only the Taiwan phrase table in `s2twp` changed. Each Y marks a match in the original order. The last two columns keep the endings after the separately converted prefixes. [Offline tests](packed.test.ts) read those observations. The [optional comparison](packed.ts) reads four fixed public data files and checks the 24 parts with our small matcher. Neither command reruns the local engine or the other project.

```sh
bun test ./integrations/packed.test.ts
bun integrations/packed.ts --fetch
```
