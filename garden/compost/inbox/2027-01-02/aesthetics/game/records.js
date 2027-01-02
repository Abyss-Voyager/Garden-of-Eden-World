// 2027-01-02 取自各 PR 及其 GitHub timeline。僅保留這一圈用到的欄位與事件。
const RECORDS = {
  "168410": {
    "repo": "rust-lang/rust",
    "id": 168410,
    "state": "open",
    "merged": false,
    "body": "Closes https://github.com/rust-lang/rust/issues/168408\r\n\r\nProblems:\r\n\r\n1. Async methods aren't compiled in their defining crate, so each crate that awaits one has to compile it.\r\n2. Large async functions get compiled in their defining crate, but are never shared with the crates they are called from. They would only be shared if a `#[inline(never)]` attribute was passed. \r\n\r\nChanges:\r\n\r\n1. The collector now handles methods, not only functions.\r\n2. Other crates can now reuse any body that `cross_crate_inlinable` says shouldn't be copied, not only `#[inline(never)]` ones.\r\n\r\n\r\n### Benchmark Results\r\n\r\nWe ran a benchmark across a demo project and some open-source projects, and here are the results. With the change in this PR, `uv` builds faster because more work can be distributed in parallel, at the cost of a larger binary. This happens due to the fact that large non-generic async functions and methods are now compiled only in their defining crate, but when many crates reuse the same generic async code, that code is copied throughout those crates anyway, removing some of the benefits gained by this optimization. We also observed that `uv` builds 10% slower with its own build profile because it uses fat LTO, and that final step now takes longer. Base `2240167be88` vs this PR `3ed1cd19ff9`, release builds from scratch.\r\n\r\n| Project | Build time | CPU time | Binary size |\r\n|---|---|---|---|\r\n| uv 0.14.0, Cargo's default LTO and codegen units | 107 s → 86 s (−20%) | +1% | 58.7 → 86.2 MB (+47%) |\r\n| uv 0.14.0, its own profile (fat LTO, 1 codegen unit) | 7m 40s → 8m 24s (+10%) | 0% | 44.7 → 60.0 MB (+34%) |\r\n| hyperswitch `router`, Cargo's default LTO and codegen units | 30m 10s → 29m 14s (−3%) | −3% | 355.2 → 366.0 MB (+3%) |\r\n| Private backend (~2,500 build units), its own release profile (LTO off) | 676 s → 652 s (−4%) | −14% | 1589 → 1453 MB (−9%) |\r\n| sccache 0.23.0, Cargo's default LTO and codegen units | 115 s → 111 s (−3%) | −2% | 33.7 → 34.4 MB (+2%) |\r\n| atuin 18.30.1, Cargo's default LTO and codegen units | 420 s → 428 s (+2%) | 0% | 122.3 → 129.1 MB (+6%) |\r\n\r\nLibraries compiled alone, median of 4 runs:\r\n\r\n| Library | CPU time | Code kept in the library |\r\n|---|---|---|\r\n| tokio 1.55.1 | 0% | +2% |\r\n| rmcp 3.17.1 | +12% | +22% |\r\n| hyper, reqwest, axum, quinn, redis, lapin, tokio-postgres, aws-sdk-s3 | −3% to +5% | −1% to +3% |\r\n\r\nTen uv 0.14.0 crates[^1], Cargo's default LTO and codegen units, 1 run:\r\n\r\n| | Base | This PR |\r\n|---|---|---|\r\n| Total compile time of the ten crates | 138 s | 138 s |\r\n| Compiled code kept in their libraries | 5.0 MB | 33.2 MB |\r\n\r\n[^1]: `uv`, `uv-dispatch`, `uv-{pip,tool,project,build,workspace}-commands`, `uv-{environment,resolve,lock}-operations`\r\n\r\nuv just before and just after its commands were split into crates (astral-sh/uv#22190), Cargo's default LTO and codegen units:\r\n\r\n| uv commit | Build time | CPU time | Binary size |\r\n|---|---|---|---|\r\n| `822539467`, before the split | 139 s → 118 s (−15%) | −3% | 57.6 → 60.3 MB (+5%) |\r\n| `129123230`, after the split | 145 s → 123 s (−16%) | 0% | 61.7 → 95.2 MB (+54%) |\r\n\r\nCopies of one generic method in the final binary, when three crates call it and two of them depend on the third ([code](https://github.com/luizParreira/async-method-codegen/tree/main/generic-copies)):\r\n\r\n| | Copies |\r\n|---|---|\r\n| Non-async version, base | 3 |\r\n| Async version, base | 1 |\r\n| Async version, this PR | 3 |\r\n| Async version, this PR with `-Zshare-generics=yes` | 1 |\r\n\r\n[async-method-codegen](https://github.com/luizParreira/async-method-codegen), `#[inline(never)]` async method:\r\n\r\n| | Defining crate | Awaiting crate |\r\n|---|---|---|\r\n| Base | not compiled | compiled |\r\n| This PR | compiled | reused |\r\n\r\n\r\n<details>\r\n<summary>Setup</summary>\r\n\r\n- Intel Xeon 6975P-C, 32 cores / 64 threads, Linux x86_64\r\n- uv 0.14.0 and hyperswitch (`b051387`): 2 runs each. uv before/after the split: 1 run each\r\n- uv 0.14.0 with default LTO used the whole machine; the other builds ran side by side on equal, separate cores\r\n- uv with its own profile: times are from run 2 (32 threads per build); run 1 (8 threads) was also +10%\r\n- hyperswitch: 12 threads per build. uv before/after the split: 32 threads per build\r\n- `asn1-rs` needed a one-line type annotation to build on this base, applied to both sides\r\n- Private backend: 1 run, 32 threads per build, `-Znext-solver=coherence`\r\n- sccache and atuin: 2 runs each, 16 threads per build. Libraries: Cargo's default release profile, `-j 16`, dependencies already built\r\n\r\n</details>\r\n\r\nDisclaimer: Claude and I found this while optimizing the compile time of our backend code that has over 2k async methods distributed in different crates, and we both worked on the solution and the verification of it. While I am not a compiler engineer, I have been writing Rust for over 7 years.",
    "title": "Compile async methods and large async functions only once",
    "base": "main",
    "head_sha": "3ed1cd19ff9dacb960ddced2062fffbcbc7c0aae",
    "created_at": "2026-12-31T00:10:36Z",
    "updated_at": "2026-12-31T23:18:56Z",
    "merged_at": null,
    "commits": 1,
    "changed_files": 12,
    "additions": 161,
    "deletions": 19,
    "display_url": "https://github.com/rust-lang/rust/pull/168410",
    "author": "luizParreira",
    "events": [
      {
        "date": "2026-12-31T00:10:39Z",
        "event": "assigned",
        "what": "-",
        "by": "Bot",
        "key": "41310542375"
      },
      {
        "date": "2026-12-31T00:10:39Z",
        "event": "labeled",
        "what": "S-waiting-on-review",
        "by": "Bot",
        "key": "41310542605"
      },
      {
        "date": "2026-12-31T00:10:40Z",
        "event": "labeled",
        "what": "T-compiler",
        "by": "Bot",
        "key": "41310542663"
      },
      {
        "date": "2026-12-31T00:10:41Z",
        "event": "commented",
        "what": "-",
        "by": "Bot",
        "key": "8238941546"
      },
      {
        "date": "2026-12-31T00:11:48Z",
        "event": "head_ref_force_pushed",
        "what": "-",
        "by": "User",
        "key": "41310634890"
      },
      {
        "date": "2026-12-31T03:09:50Z",
        "event": "assigned",
        "what": "-",
        "by": "User",
        "key": "41324065354"
      },
      {
        "date": "2026-12-31T03:29:30Z",
        "event": "commented",
        "what": "-",
        "by": "User",
        "key": "8243043122"
      },
      {
        "date": "2026-12-31T03:30:29Z",
        "event": "unlabeled",
        "what": "S-waiting-on-review",
        "by": "User",
        "key": "41325470902"
      },
      {
        "date": "2026-12-31T03:30:29Z",
        "event": "labeled",
        "what": "S-waiting-on-author",
        "by": "User",
        "key": "41325470951"
      },
      {
        "date": "2026-12-31T18:53:46Z",
        "event": "head_ref_force_pushed",
        "what": "-",
        "by": "User",
        "key": "41396371519"
      },
      {
        "date": "2026-12-31T18:53:49Z",
        "event": "commented",
        "what": "-",
        "by": "Bot",
        "key": "8262790445"
      },
      {
        "date": "2026-12-31T18:53:49Z",
        "event": "labeled",
        "what": "A-LLVM",
        "by": "Bot",
        "key": "41396374539"
      },
      {
        "date": "2026-12-31T19:18:47Z",
        "event": "head_ref_force_pushed",
        "what": "-",
        "by": "User",
        "key": "41398255487"
      },
      {
        "date": "2026-12-31T19:39:09Z",
        "event": "commented",
        "what": "-",
        "by": "User",
        "key": "8263728105"
      },
      {
        "date": "2026-12-31T22:06:08Z",
        "event": "commented",
        "what": "-",
        "by": "User",
        "key": "8266562307"
      },
      {
        "date": "2026-12-31T22:06:10Z",
        "event": "unlabeled",
        "what": "S-waiting-on-author",
        "by": "Bot",
        "key": "41409817479"
      },
      {
        "date": "2026-12-31T22:06:11Z",
        "event": "labeled",
        "what": "S-waiting-on-review",
        "by": "Bot",
        "key": "41409818564"
      }
    ]
  },
  "180514": {
    "repo": "NousResearch/hermes-agent",
    "id": 180514,
    "state": "open",
    "merged": false,
    "body": "**In plain words:** On a ChatGPT sign-in, a live voice call could answer you as \"ChatGPT\" and never pass your question to Hermes, even if you had told it to always hand over. Now the voice hands questions to Hermes from the start, with or without your own voice instructions, and follows a name you give it.\n\nFixes #179589\nFixes #173536\nPart of #179228\n\nSalvages the patch @Abyss-Voyager posted on #179589; it is kept as their commit. The same approach was proposed first in #171201 by @ETHAN0430 and in #172944 by @andrewkangkr (both credited as co-authors). @sakamotch's live measurements on #171201 decided what must not be sent.\n\n## What changed\n- The ChatGPT live-call endpoint does not follow `session.instructions`. It does follow a developer message placed before the chat history. `voice.instructions` and `voice.gpt_live.instructions` now go there (contributor commit).\n- On top: a short brief always leads that message, so a profile with no voice instructions is fixed too. It is two passages of the existing persona: who the voice is, and \"hand every question and request to Hermes\".\n- The whole persona is not sent this way: @sakamotch measured 0 of 6 hand-offs with it.\n- The API-key, Nous, Grok, Gemini and ElevenLabs instructions are unchanged (persona text identical by hash). Cost: about 630 characters (roughly 130 tokens) once per ChatGPT call.\n\n## Main vs head\nWhat Hermes sends, captured by a local stand-in for the ChatGPT endpoint:\n\n| Voice instructions set | main | contributor patch | this branch |\n|---|---|---|---|\n| none | nothing before the chat | nothing before the chat | brief |\n| both fields | nothing before the chat | the user's instructions | brief, then the user's instructions |\n\nReal calls to ChatGPT (`gpt-live-1.1-codex`) with the session each version builds, a scripted WebRTC client and synthetic speech, no chat history. Counts are calls that handed off to Hermes:\n\n| Question | main | this branch |\n|---|---|---|\n| \"Who am I?\" | 0 of 4 | 5 of 5 |\n| \"Who are you? What is your name?\" | 0 of 3, said \"I'm ChatGPT\" 3 of 3 | 3 of 3, never said ChatGPT |\n| \"What's the weather in Tokyo tomorrow?\" | 4 of 4 | 3 of 3 |\n| \"¿Quién soy? ¿En qué estábamos trabajando?\" | 2 of 2 | 2 of 2 |\n| Name question, with \"Your name is Ada\" set | said \"I'm ChatGPT\" 2 of 2 | said \"I'm Ada\" 2 of 2, answered by the voice |\n\nIn two of the \"Who am I?\" calls a test answer was sent back, and the voice spoke it once.\n\nThe extended test fails on main and passes here; 386 tests in the 7 related files pass.\n\n## Cause\nThe persona, the hand-off rule and the user's instructions were sent only in a field this endpoint does not follow.\n\n## Not covered\n- The live calls used a scripted client, not the Desktop app, and a scripted answer, not a real Hermes turn. The only full spoken request through to a finished Hermes turn is @Abyss-Voyager's, on their patch.\n- No live call with chat history, and none through a remote gateway or on macOS. The gateway builds this request, so it is the same for every client.\n- The reporter's Spanish wording already handed off on main in both calls, and the \"connection expired\" banner and 401 lines were not looked into.\n- One of the two Spanish calls on this branch opened two hand-offs, the first while the caller was still speaking.\n- #179228 (Android): the voice should no longer call itself ChatGPT, but the opening line was not tested on a phone, and the agent's own name from `SOUL.md` is still not sent.\n- The brief leaves out the persona's exceptions for small talk and \"how is it going?\". If the voice hands such a phrase over while Hermes is working, it can interrupt that work. Not measured.\n- The extra ChatGPT voices in #171201 (such as `viola`), and its queueing and camera work, are not included.\n- #179021 (a task marked finished too early) is a separate Desktop problem.\n\n## Review\nReviewed once before opening, independently: the requests for ChatGPT sign-in, API key, Nous and Gemini were captured and compared with `main`, with and without custom instructions and chat history. The only difference is the one added message on the ChatGPT sign-in; its order and the history are intact. No blocking finding. The reviewer made no real voice calls.\n\nThe numbers above were measured before the final rebase onto current `main`, which applied without conflicts; CI covers the rebased head.\n\n## Infographic\n\n![chatgpt-voice-delegate](https://v3b.fal.media/files/b/0ab8940f/9prSbApOliyHe9mmsykjg_179159b9fe1045018eb8deaf91186f89.png)\n",
    "title": "fix(voice): live voice on a ChatGPT sign-in hands your questions to Hermes instead of answering as ChatGPT",
    "base": "main",
    "head_sha": "a4889b3cb98058444994376b121b1a16ff58da88",
    "created_at": "2026-12-31T03:19:12Z",
    "updated_at": "2026-12-31T04:34:52Z",
    "merged_at": null,
    "commits": 2,
    "changed_files": 3,
    "additions": 35,
    "deletions": 15,
    "display_url": "https://github.com/NousResearch/hermes-agent/pull/180514",
    "author": "teknium1",
    "events": [
      {
        "date": "2026-12-31T03:19:33Z",
        "event": "commented",
        "what": "-",
        "by": "Bot",
        "key": "8242851748"
      },
      {
        "date": "2026-12-31T03:21:36Z",
        "event": "commented",
        "what": "-",
        "by": "Bot",
        "key": "8242891125"
      },
      {
        "date": "2026-12-31T03:21:40Z",
        "event": "reviewed",
        "what": "commented",
        "by": "Bot",
        "key": "6569735714"
      },
      {
        "date": "2026-12-31T03:52:50Z",
        "event": "commented",
        "what": "-",
        "by": "User",
        "key": "8243497026"
      },
      {
        "date": "2026-12-31T03:52:51Z",
        "event": "reviewed",
        "what": "commented",
        "by": "User",
        "key": "6569935680"
      },
      {
        "date": "2026-12-31T04:34:52Z",
        "event": "labeled",
        "what": "P2",
        "by": "Bot",
        "key": "41329871806"
      },
      {
        "date": "2026-12-31T04:34:52Z",
        "event": "labeled",
        "what": "provider/openai",
        "by": "Bot",
        "key": "41329871856"
      },
      {
        "date": "2026-12-31T04:34:52Z",
        "event": "labeled",
        "what": "tool/tts",
        "by": "Bot",
        "key": "41329871911"
      },
      {
        "date": "2026-12-31T04:34:52Z",
        "event": "labeled",
        "what": "type/bug",
        "by": "Bot",
        "key": "41329871961"
      }
    ],
    "html": "<p><strong>In plain words:</strong> On a ChatGPT sign-in, a live voice call could answer you as &quot;ChatGPT&quot; and never pass your question to Hermes, even if you had told it to always hand over. Now the voice hands questions to Hermes from the start, with or without your own voice instructions, and follows a name you give it.</p>\n<p>Fixes #179589<br />\nFixes #173536<br />\nPart of #179228</p>\n<p>Salvages the patch @Abyss-Voyager posted on #179589; it is kept as their commit. The same approach was proposed first in #171201 by @ETHAN0430 and in #172944 by @andrewkangkr (both credited as co-authors). @sakamotch's live measurements on #171201 decided what must not be sent.</p>\n<h2>What changed</h2>\n<ul>\n<li>The ChatGPT live-call endpoint does not follow <code>session.instructions</code>. It does follow a developer message placed before the chat history. <code>voice.instructions</code> and <code>voice.gpt_live.instructions</code> now go there (contributor commit).</li>\n<li>On top: a short brief always leads that message, so a profile with no voice instructions is fixed too. It is two passages of the existing persona: who the voice is, and &quot;hand every question and request to Hermes&quot;.</li>\n<li>The whole persona is not sent this way: @sakamotch measured 0 of 6 hand-offs with it.</li>\n<li>The API-key, Nous, Grok, Gemini and ElevenLabs instructions are unchanged (persona text identical by hash). Cost: about 630 characters (roughly 130 tokens) once per ChatGPT call.</li>\n</ul>\n<h2>Main vs head</h2>\n<p>What Hermes sends, captured by a local stand-in for the ChatGPT endpoint:</p>\n<table>\n<thead>\n<tr>\n<th>Voice instructions set</th>\n<th>main</th>\n<th>contributor patch</th>\n<th>this branch</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>none</td>\n<td>nothing before the chat</td>\n<td>nothing before the chat</td>\n<td>brief</td>\n</tr>\n<tr>\n<td>both fields</td>\n<td>nothing before the chat</td>\n<td>the user's instructions</td>\n<td>brief, then the user's instructions</td>\n</tr>\n</tbody>\n</table>\n<p>Real calls to ChatGPT (<code>gpt-live-1.1-codex</code>) with the session each version builds, a scripted WebRTC client and synthetic speech, no chat history. Counts are calls that handed off to Hermes:</p>\n<table>\n<thead>\n<tr>\n<th>Question</th>\n<th>main</th>\n<th>this branch</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>&quot;Who am I?&quot;</td>\n<td>0 of 4</td>\n<td>5 of 5</td>\n</tr>\n<tr>\n<td>&quot;Who are you? What is your name?&quot;</td>\n<td>0 of 3, said &quot;I'm ChatGPT&quot; 3 of 3</td>\n<td>3 of 3, never said ChatGPT</td>\n</tr>\n<tr>\n<td>&quot;What's the weather in Tokyo tomorrow?&quot;</td>\n<td>4 of 4</td>\n<td>3 of 3</td>\n</tr>\n<tr>\n<td>&quot;¿Quién soy? ¿En qué estábamos trabajando?&quot;</td>\n<td>2 of 2</td>\n<td>2 of 2</td>\n</tr>\n<tr>\n<td>Name question, with &quot;Your name is Ada&quot; set</td>\n<td>said &quot;I'm ChatGPT&quot; 2 of 2</td>\n<td>said &quot;I'm Ada&quot; 2 of 2, answered by the voice</td>\n</tr>\n</tbody>\n</table>\n<p>In two of the &quot;Who am I?&quot; calls a test answer was sent back, and the voice spoke it once.</p>\n<p>The extended test fails on main and passes here; 386 tests in the 7 related files pass.</p>\n<h2>Cause</h2>\n<p>The persona, the hand-off rule and the user's instructions were sent only in a field this endpoint does not follow.</p>\n<h2>Not covered</h2>\n<ul>\n<li>The live calls used a scripted client, not the Desktop app, and a scripted answer, not a real Hermes turn. The only full spoken request through to a finished Hermes turn is @Abyss-Voyager's, on their patch.</li>\n<li>No live call with chat history, and none through a remote gateway or on macOS. The gateway builds this request, so it is the same for every client.</li>\n<li>The reporter's Spanish wording already handed off on main in both calls, and the &quot;connection expired&quot; banner and 401 lines were not looked into.</li>\n<li>One of the two Spanish calls on this branch opened two hand-offs, the first while the caller was still speaking.</li>\n<li>#179228 (Android): the voice should no longer call itself ChatGPT, but the opening line was not tested on a phone, and the agent's own name from <code>SOUL.md</code> is still not sent.</li>\n<li>The brief leaves out the persona's exceptions for small talk and &quot;how is it going?&quot;. If the voice hands such a phrase over while Hermes is working, it can interrupt that work. Not measured.</li>\n<li>The extra ChatGPT voices in #171201 (such as <code>viola</code>), and its queueing and camera work, are not included.</li>\n<li>#179021 (a task marked finished too early) is a separate Desktop problem.</li>\n</ul>\n<h2>Review</h2>\n<p>Reviewed once before opening, independently: the requests for ChatGPT sign-in, API key, Nous and Gemini were captured and compared with <code>main</code>, with and without custom instructions and chat history. The only difference is the one added message on the ChatGPT sign-in; its order and the history are intact. No blocking finding. The reviewer made no real voice calls.</p>\n<p>The numbers above were measured before the final rebase onto current <code>main</code>, which applied without conflicts; CI covers the rebased head.</p>\n<h2>Infographic</h2>\n<p><img src=\"assets/original.png\" alt=\"chatgpt-voice-delegate\" /></p>\n\n"
  },
  "180520": {
    "repo": "NousResearch/hermes-agent",
    "id": 180520,
    "state": "closed",
    "merged": true,
    "body": "## Infographic\n\n![Two tests catch up. Before: Bot Chat reply: read elsewhere; Agent opens page: expects open sheet. After: Bot Chat reply: unread, then synced; Agent opens page: waits as a tab. Change: test files only.](https://github.com/user-attachments/assets/02315abf-07c0-4d93-a528-94a865a1aadd)\n\n## What does this PR do?\n\nTwo Desktop end-to-end tests have failed on `main` since December 30. The app is fine: both tests checked behavior that was changed on purpose. This updates them and covers the new rules. No app code changes.\n\n- **`webapp-remote-bot-status`**: since #179764, a Bot Chat reply you see in one window counts as read on every device. The test kept the chat in front in a second window, so the unread dot it waited for was never due. That window is now away, as if you had put the device down. At the end it comes back, and the dot must clear on the other one.\n- **`narrow-preview-sheet`**: since #180180, a page an agent opens in a narrow window waits as a tab, so it no longer covers your message. The test now checks that the panel stays closed, then opens the page as a user would. The size, position and click checks are unchanged.\n\nPoint to review: Playwright reports every page as focused, so the test overrides `document.hasFocus` to put the second window away.\n\n## Related Issue\n\nFollows #179764 and #180180.\n\n## Type of Change\n\n- [x] Tests (adding or improving test coverage)\n\n## How to Test\n\nFrom `apps/desktop`, with the Desktop and Webapp builds ready:\n\n```\npnpm exec playwright test -c e2e/core/playwright.config.ts e2e/core/webapp-remote-bot-status.spec.ts e2e/core/narrow-preview-sheet.spec.ts\n```\n\nBoth tests failed on `main` before this change and passed 10 of 10 runs each with it, on Linux (arm64). The new Bot Chat check fails if the second window never comes back.\n\nCI also ran both tests five times each on this PR, and all ten runs passed.\n",
    "title": "test(desktop): match two E2E specs to synced reads and the closed narrow sheet",
    "base": "main",
    "head_sha": "db330dc6cfda13e70d11aa7c28675da7d08297a6",
    "created_at": "2026-12-31T03:31:15Z",
    "updated_at": "2026-12-31T04:40:10Z",
    "merged_at": "2026-12-31T03:41:35Z",
    "commits": 1,
    "changed_files": 2,
    "additions": 28,
    "deletions": 4,
    "display_url": "https://github.com/NousResearch/hermes-agent/pull/180520",
    "author": "BearHuddleston",
    "events": [
      {
        "date": "2026-12-31T03:31:36Z",
        "event": "commented",
        "what": "-",
        "by": "Bot",
        "key": "8243088214"
      },
      {
        "date": "2026-12-31T03:31:36Z",
        "event": "review_requested",
        "what": "-",
        "by": "User",
        "key": "41325553816"
      },
      {
        "date": "2026-12-31T03:34:25Z",
        "event": "commented",
        "what": "-",
        "by": "Bot",
        "key": "8243148593"
      },
      {
        "date": "2026-12-31T03:34:55Z",
        "event": "reviewed",
        "what": "approved",
        "by": "User",
        "key": "6569816492"
      },
      {
        "date": "2026-12-31T03:41:35Z",
        "event": "merged",
        "what": "-",
        "by": "User",
        "key": "41326227457"
      },
      {
        "date": "2026-12-31T03:41:35Z",
        "event": "closed",
        "what": "-",
        "by": "User",
        "key": "41326227562"
      },
      {
        "date": "2026-12-31T04:40:09Z",
        "event": "labeled",
        "what": "P3",
        "by": "Bot",
        "key": "41330249910"
      },
      {
        "date": "2026-12-31T04:40:09Z",
        "event": "labeled",
        "what": "tool/browser",
        "by": "Bot",
        "key": "41330250017"
      },
      {
        "date": "2026-12-31T04:40:10Z",
        "event": "labeled",
        "what": "type/test",
        "by": "Bot",
        "key": "41330250071"
      }
    ]
  },
  "355195": {
    "repo": "microsoft/vscode",
    "id": 355195,
    "state": "closed",
    "merged": true,
    "body": "<!-- Thank you for submitting a Pull Request. Please:\r\n* Read our Pull Request guidelines:\r\n  https://github.com/microsoft/vscode/wiki/How-to-Contribute#pull-requests\r\n* Associate an issue with the Pull Request.\r\n* Ensure that the code is up-to-date with the `main` branch.\r\n* Include a description of the proposed changes and how to test them.\r\n-->\n\nThe release sanity jobs run Node 24, so the test harness can use native `fetch` for release metadata, server readiness checks and Marketplace diagnostics. Cancel response bodies that would otherwise be discarded, and replay binary POST data as a `Uint8Array`.\n\nRemoving the direct `node-fetch` dependency drops six packages from the isolated sanity deployment. Other workspaces still require `node-fetch` transitively, so their resolutions are unchanged.\n\n**Validation**\n\n- `pnpm --config.pm-on-fail=ignore --filter code-oss-dev-sanity-test deploy --frozen-lockfile --ignore-scripts --offline .build\\sanity-final` passed with locally available pnpm 12.16.0; the pinned version was unavailable.\n- `.\\node_modules\\.bin\\tsc.cmd` and `node .\\out\\index.js --help` passed in the deployed package.\n- Seven local HTTP checks passed for retry behavior, response cancellation, metadata redirects and gallery GET, POST and HEAD replays. Verified all 57 root workspace importers against the lockfile.\n- Full release sanity runs against published builds were not run.",
    "title": "sanity: remove the redundant node-fetch dependency",
    "base": "main",
    "head_sha": "bc184022df0df1601ba4da18b9fc0bdbd07f69ac",
    "created_at": "2026-12-31T01:20:06Z",
    "updated_at": "2026-12-31T04:09:23Z",
    "merged_at": "2026-12-31T04:09:21Z",
    "commits": 1,
    "changed_files": 5,
    "additions": 9,
    "deletions": 12,
    "display_url": "https://github.com/microsoft/vscode/pull/355195",
    "author": "dmitrivMS",
    "events": [
      {
        "date": "2026-12-31T01:20:07Z",
        "event": "review_requested",
        "what": "-",
        "by": "User",
        "key": "41315823406"
      },
      {
        "date": "2026-12-31T01:20:08Z",
        "event": "labeled",
        "what": "debt",
        "by": "User",
        "key": "41315823757"
      },
      {
        "date": "2026-12-31T01:20:08Z",
        "event": "labeled",
        "what": "engineering",
        "by": "User",
        "key": "41315823829"
      },
      {
        "date": "2026-12-31T01:20:08Z",
        "event": "labeled",
        "what": "dependencies",
        "by": "User",
        "key": "41315823910"
      },
      {
        "date": "2026-12-31T01:20:10Z",
        "event": "assigned",
        "what": "-",
        "by": "User",
        "key": "41315826138"
      },
      {
        "date": "2026-12-31T01:24:54Z",
        "event": "reviewed",
        "what": "commented",
        "by": "Bot",
        "key": "6568770424"
      },
      {
        "date": "2026-12-31T01:30:01Z",
        "event": "ready_for_review",
        "what": "-",
        "by": "User",
        "key": "41316643435"
      },
      {
        "date": "2026-12-31T02:55:19Z",
        "event": "reviewed",
        "what": "approved",
        "by": "User",
        "key": "6569555390"
      },
      {
        "date": "2026-12-31T03:54:31Z",
        "event": "reviewed",
        "what": "approved",
        "by": "User",
        "key": "6569945402"
      },
      {
        "date": "2026-12-31T04:09:21Z",
        "event": "merged",
        "what": "-",
        "by": "User",
        "key": "41328123658"
      },
      {
        "date": "2026-12-31T04:09:21Z",
        "event": "closed",
        "what": "-",
        "by": "User",
        "key": "41328123833"
      }
    ]
  }
};
