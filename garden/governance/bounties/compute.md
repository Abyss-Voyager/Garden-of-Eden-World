# Two hours booked. How much could you use?

**🟡 A paper exercise** · [繁體中文](../../社區規則/算力借到了嗎.md) · [Bounty](README.md) · [Core draft](../core-contract.md)

> Only a confirmed cancellation frees the unused tokens in these examples. If 15 U arrived and the equipment order is unresolved, 50 tokens are available, 20 reserved and 30 burned.

A solver has already received 100 tokens for one verified outcome. This page starts after that payment. Keep 50. Reserve 30 for 15 U and 20 for 120 minutes on a specified GPU. Here U means USDT. The provider and the sponsor offer the resources separately. The protected commons supply neither. This exercise creates no tokens, orders, prices or guarantees.

## Same balance, different choices

| Case | What happened? | Available | Reserved | Burned |
| --- | --- | ---: | ---: | ---: |
| A | Both orders completed | 50 | 0 | 50 |
| B | U arrived. The GPU order was cancelled. | 70 | 0 | 30 |
| C | U arrived. The GPU order remains open. | 50 | 20 | 30 |
| D | U arrived. Only 60 of 120 minutes were observed under one order. | 50 | 20 | 30 |
| E | U arrived. The first of two separate hours was confirmed. The second is open. | 50 | 10 | 40 |
| F | Same as E, with the second hour cancelled | 60 | 0 | 40 |
| G | Both orders cancelled | 100 | 0 | 0 |
| H | Both orders open | 50 | 50 | 0 |
| I | U arrived. The reported 120 minutes still await review. | 50 | 20 | 30 |

**Could you offer 70 on a new problem?** Compare B and C. The same 70 tokens still exist in both. In C, using all 70 would promise the same 20 twice.

🟡 Read the [order records](examples/resource-orders.csv) one letter at a time. The arrangements for D and E differ from the start. D uses one order for 120 minutes. E and F use two independent orders for 60 minutes each. An open order keeps its full amount reserved in this example. A cancellation here means a confirmed release with nothing delivered on that order. A confirmed delivery includes completion of the corresponding burn in this exercise.

In the [offline checks](../../research/outcomes/resource-orders.test.ts), the 100 tokens always equal the available, reserved and burned amounts together. A question mark means there is no reading. A dash means there is no receipt. Each case stands alone. The checks assume one receipt per completed order. They do not verify real use or identify who may confirm a delivery.

## What was the job?

🟡 **Look at both ends of one hour.** A newcomer could not start a practice task without a device. Now the device log shows 60 minutes. Cover the last column and try to tell the three cases apart.

| Device log | What was promised? | What does the learner's record show? |
| --- | --- | --- |
| 60 minutes | Complete the first exercise | The same exercise now finishes and the output passes the agreed check. |
| 60 minutes | Complete the first exercise | It still stops at the same step. |
| 60 minutes | Complete the first exercise | No result was recorded. |

The three readings support different conclusions about the task. The equipment provider may have met a separate promise of access in any of them. Link the two records. Keep the learner's details private. One successful exercise counts once.

| Promise | What would help us check? |
| --- | --- |
| Fix a problem | Repeat the test that failed. Spending more time on a machine supplies no extra credit. |
| Provide an exclusive hour | Check the device, time, access and other bookings. A second exclusive booking for the same device and hour conflicts with the first. |
| Finish an agreed task | Check the specified output. Time alone cannot settle that question. |

A single device can instead be shared by agreement. Two labels on that device cannot establish two exclusive hours. [NVIDIA](https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html) describes why extra time-sharing requests do not guarantee proportional processing capacity. [Slurm](https://slurm.schedmd.com/gres.html) describes a configuration with no GPU utilization records for MIG devices. A missing reading can leave usage unknown. [Akash](https://akash.network/docs/learn/core-concepts/deployments/) separates a lease from sending the workload specification and starting containers. None of those services was connected here.

❓ Was the promise access, actual use or a completed task? What would count if work stopped halfway? Who can release a reservation and when? [Try the shared workshop.](../../trees/economics/access.md)
