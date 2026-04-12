# mulletkit Demo Video Script

**Target length: 90 seconds**
**Recording tool: OBS Studio or Windows Game Bar (Win+G)**
**Resolution: 1920x1080, 60fps, export as MP4**
**No voiceover needed — the UI speaks for itself**

---

## Pre-recording Setup

1. Close all notifications
2. Use a clean browser profile (no bookmarks bar clutter)
3. Have terminal open at `C:\Users\USER\Mulletkit`
4. Have browser open to `https://mulletkit-playground.vercel.app`
5. Make sure `pnpm build` has been run

---

## Shot List

### Shot 1: CLI — Vault Discovery (0:00–0:15)

Open terminal. Run:

```bash
pnpm cli vaults list --chain 8453 --asset USDC --sort apy --limit 10
```

**What to show**: The mulletkit banner appears, spinner runs, then a colorful table of USDC vaults on Base sorted by APY. Pause 2 seconds on the table so viewers can see the data.

---

### Shot 2: CLI — Portfolio Check (0:15–0:25)

Run:

```bash
pnpm cli portfolio 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
```

**What to show**: Portfolio summary with total value, position count, and the table of positions with asset names, protocols, chains, and USD values. This is Vitalik's address — real data.

---

### Shot 3: Browser — Explore Vaults (0:25–0:50)

Switch to browser at the playground URL.

1. Page loads with "Explore Vaults" heading and the vault table
2. Click the **chain dropdown** → select "Base"
3. Click the **asset dropdown** → select "USDC"
4. Click **TVL** sort toggle → watch table reorder
5. Click **APY** sort toggle → watch it switch back
6. Point mouse at the **code panel** on the right — it shows the live SDK call
7. Click the **dark mode toggle** in the navbar — whole app switches theme

**Key moments**: The code panel updating reactively as you change filters is the killer feature.

---

### Shot 4: Browser — Deposit Flow (0:50–1:05)

1. Click **"Deposit"** button on any vault row → navigates to `/deposit` with vault pre-filled
2. Show the **4-step progress indicator** (Quote → Approve → Execute → Confirm)
3. Show the **vault info card** with APY, TVL, protocol
4. Show the **amount input** field
5. Click **"Connect Wallet"** button briefly (shows RainbowKit modal)
6. Close the modal
7. Point mouse at the **code panel** showing the `useDeposit` hook call

---

### Shot 5: Browser — Portfolio (1:05–1:15)

1. Click **"Portfolio"** in the navbar
2. Paste `0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045` into the address input
3. Watch positions load with total value and position count
4. Show the position table with assets, protocols, and USD values

---

### Shot 6: Code + README (1:15–1:25)

Switch to VS Code or editor. Quick flash of:

1. Show `packages/core/src/index.ts` — the `createEarnClient` factory function (5 lines)
2. Switch to `README.md` — show the quickstart section

**End on the README.**

---

## Exact CLI Commands to Copy-Paste

```bash
# Shot 1
pnpm cli vaults list --chain 8453 --asset USDC --sort apy --limit 10

# Shot 2
pnpm cli portfolio 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045

# Bonus shots (if you want variety)
pnpm cli vaults list --chain 1 --sort tvl --limit 5
pnpm cli vaults list --chain 42161 --asset USDC --sort apy --limit 5
```

## Tips

- Pause 1–2 seconds between actions so viewers can follow
- Maximize terminal and browser windows
- If the CLI spinner is too fast, that's good — it shows the API is fast
- The dark mode toggle is a nice visual moment — include it
- End on something visual (the README or the playground)
