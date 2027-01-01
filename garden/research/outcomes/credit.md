# Who wrote down what must stay the same?

**🟡 A fictional exercise** · [繁體中文](先寫下不能改的.md) · [The real train example](../../integrations/word-check.md) · [Philosophy](../../trees/philosophy/README.md)

> After a repair, the train runs again. The phrase for carrying out a task still reads exactly as before. Who made sure of that?

Here we invent a second repair and the order of events. These actions do not describe the people behind the public patch. Read across the first row. Cover the second row with your hand.

| What should the reader see? | Old output | Broad repair | Narrow repair |
| --- | --- | --- | --- |
| A train in operation | ❌ | ✅ | ✅ |
| A train carrying out a task | ✅ | ❌ | ✅ |

Both changes pass the first row. Reveal the second. The broad repair changed a phrase that was already right. Writing down that second expectation lets us reject one bad proposal, even though the final text on that row never changed.

## Keep the evidence with the action

One problem. Five kinds of work. An example may have fewer or more. Use action names. Keep a dated reference for each and link corrections to the earlier record.

| Order | Action | What can someone check? |
| --- | --- | --- |
| 1 | Report a failure | A reader shows what the earlier version got wrong. |
| 2 | Write the expected change | Record the intended meaning and an example that supports it. |
| 3 | Record a meaning to preserve | Save the second row before choosing a repair. Record who supplied the example by their action reference, separately from who edited the code. |
| 4 | Repair | Compare the alternatives on both rows under the same conditions. |
| 5 | Check again | Run the same comparison elsewhere. Say whether the expected answers came from the same source. |

**Remove one thing at a time.** Removing row 2 changes which proposals the exercise can distinguish. It changes no actual output. If the other repair was never proposed outside the exercise, there is no evidence an accident was actually prevented. An example written after a release can guide the next release. It cannot show that it protected the earlier one.

[Try the comparison](credit.test.ts) · [Record a contribution](../../CONTRIBUTING.md)

## Six questions about one repair

- **Philosophy** · Which use did we mean to protect?
- **Mathematics** · How many candidates pass with each row covered?
- **Economics** · Which action helped us choose? Five entries alone create no extra outcomes or automatic shares.
- **Conscience** · Can a newcomer correct the expected answer without a card?
- **Resources** · Can someone repeat the test in a copy without disturbing the working version?
- **Karma** · Which claim changed after the new evidence? Leave both dates visible without guessing intent.

🟡 Try one sentence in your own language. Give an example to change and another to protect. Add the source, version and observation that could prove you wrong. Keep personal details out. If two people pointed out the same risk, preserve both references and count the underlying problem once.

❓ When several checks protect the same use, what evidence would distinguish their contributions? The example assigns no prices, points or rights.

## Before anyone writes code

🟡 A warning comes first. The only proposed repair passes both rows. We still have the warning, even if we cannot see whether anyone changed a plan because of it. No one needs to submit a broken repair for the warning to stay in the record.

| Evidence retained | What it supports |
| --- | --- |
| Early warning, with a reference and date | Someone identified a risk. A separate acknowledgement can record that the warning was read. |
| A named check and a dated comparison that passed | A check was recorded. No failure appears in this comparison. |
| A failure recreated in a copy | That example exposes a possible fault. |
| A submitted change fails and a later decision cites that exact result in rejecting it | A documented rejection cites the test for that change. |

The last two [practice cases](credit.test.ts) check these distinctions. All the evidence in them is fictional. A sequence of dates alone cannot establish that anyone's behavior changed or that a loss was prevented.
