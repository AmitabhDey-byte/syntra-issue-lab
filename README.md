# Syntra issue lab

A small JavaScript utility project for reproducing and fixing independent bugs using a paid, verified Syntra job. The examples are intentionally seeded with defects. No production code or real funds are involved.

Run `npm test` after a public regression manifest is added by a PR. The runner executes only the bounded public function cases using Node's VM in this local demo. Do not run unreviewed contributions with secrets or access to a production environment.

## Live proof

| Issue | Failing original | Verified patch | Hidden checks | Stellar Testnet payout |
| --- | --- | --- | --- | --- |
| [Nested intervals #1](https://github.com/AmitabhDey-byte/syntra-issue-lab/issues/1) | 1/2 public tests pass | [PR #2](https://github.com/AmitabhDey-byte/syntra-issue-lab/pull/2), 2/2 pass | 3/3 | [0.18 test USDC](https://stellar.expert/explorer/testnet/tx/083a78e434089376304f65d0476b390175b40aa68d972327893d4e803d432b95) |
| [Weighted allocation #3](https://github.com/AmitabhDey-byte/syntra-issue-lab/issues/3) | 1/2 public tests pass | [PR #4](https://github.com/AmitabhDey-byte/syntra-issue-lab/pull/4), 2/2 pass | 6/6 | [0.18 test USDC](https://stellar.expert/explorer/testnet/tx/e5a4949fc801f017af04ddcef7f3d976cd93cd0e05f7d9a5057fc1c9887005e9) |

Vera rejected a hardcoded interval submission that passed the public tests. An additional manual review caught a floating-point flaw in the first allocation submission and withheld approval. A second job used stronger committed hidden checks and paid the corrected delivery. Both PRs contain exactly the settled source and a public regression manifest.

See [the Syntra issue-to-PR workflow](https://github.com/AmitabhDey-byte/Syntra/blob/9f0227575649babe828f19eaf96605c10a32d4f9/docs/ISSUE-TO-PR.md) for the full reproduction steps. The `syntra-issue verify-pr` command can independently reconstruct each delivered source proof, repeat the visible regression and validate all four corresponding Stellar Testnet transactions. The two experiments used intentionally seeded defects and the second was run for the first time during the live demonstration.
