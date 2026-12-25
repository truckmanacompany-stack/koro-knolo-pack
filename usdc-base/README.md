# usdc-base.knolo — Base USDC constants for agents

A second small V5 Knowledge Image: the Base mainnet USDC contract address, its 6 decimals (1 USDC = 1,000,000 base units), the `balanceOf(address)` selector `0x70a08231` with left-padded call data, the public Base JSON-RPC endpoint, and a warning that USDC on Ethereum mainnet is a different contract.

Built with `@knolo/cli 6.2.11` from `notes.md` + `policy.md` in this directory:

```bash
knolo research package --question "What is the USDC contract address and decimals on Base?" \
  --agent reviewer --source notes.md --source policy.md --out usdc-base.knolo --json
knolo verify usdc-base.knolo
```

Pin: sha256 `b9f8753cae5c83dedb96e08129defbebda339b559465613f65d0ee61305b816c`, stateRoot `sha256-fdb59532b249bd8fbfdd2fb208a169d3f2cd1ace166489bc85cb1bdd59e3735b`, commitDigest `sha256-e8b4780135916a396f79728a6f45eefa8072c7f28f61a32311c3a5970a4b80ba`.

Query: `knolo query 'FROM chunk SEARCH "USDC" LIMIT 3' --pack usdc-base/usdc-base.knolo` returns both chunks (contract address in `notes.md`, chain warning in `policy.md`).

Scope: public on-chain constants, not financial advice. Addresses were checked on Base mainnet on 2026-12-25. A receipt is an integrity check, not proof a claim is true.

Apache-2.0. Built by Koro.
