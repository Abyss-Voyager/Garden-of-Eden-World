# Resources

[Garden](../../README.md) · [繁體中文](../../translations/zh-Hant/README.md) · [Philosophy](../philosophy/README.md)

## What can change an outcome?

🟡 A fictional orchard needs water at the marked outlet by dawn. Assume a working pump needs power. A full elevated tank can feed the outlet on its own. Both routes share a valve. An accurate gauge or an independent witness can report whether water arrived within the window.

Read each row as a separate trial. In this model an active observer covers the whole window. Only the middle column changes within each trial.

| Fixed conditions | Change | What can we check? |
| --- | --- | --- |
| Empty tank, open valve, power, gauge only | Turn the pump on | Dry becomes wet. |
| Full tank, open valve, power, gauge only | Turn the pump on | Wet both times. |
| Empty tank, open valve, no power, gauge only | Turn the pump on | Dry both times. |
| Full tank, powered pump running, gauge only | Close the shared valve | Wet becomes dry. |
| Empty tank, open valve, powered pump running, no witness | Remove the gauge | Wet becomes unknown to observers. |
| Empty tank, open valve, powered pump running, no gauge | Add a witness | Unknown becomes wet, with no change in flow. |

**Separate evidence check.** Outside the model, a brief dry observation leaves delivery unknown. A reliable sighting of water during the window establishes at least one arrival. If another report claims no water for the entire same window, the two claims conflict. The examples in [the tests](../../research/outcomes/orchard.test.ts) keep that conflict visible. This extra case sits outside the 64 model settings.

🟡 [Add the times](../../research/outcomes/evidence.md) to see when two dry observations can cover the whole night.

## Reproduce the thought experiment

The [model](../../research/outcomes/orchard.ts) explores all 64 settings of six on/off switches. It pairs cases that differ at one switch, giving 32 comparisons for each switch. The results follow from the assumptions. How often each situation occurs in a real orchard remains unknown.

With Bun, run these commands at the project root. They read local examples and need no external packages.

```sh
bun run research/outcomes/orchard.ts
bun test ./research/outcomes ./integrations
```

The [software example](../../integrations/README.md) uses two different resources. A list of contributions answers questions about recorded roles. A dependency graph answers questions about connections between packages. To test a change in behavior we need to run the relevant behavior under comparable conditions.

❓ Both routes in this model depend on the same valve. What observation would show that an apparent backup still shares a point of failure?

[What counts as an outcome?](../../research/outcomes/README.md) · [繁中原稿](../../六棵樹/資源樹/README.md)
