# LVL X Brand System: human-facing appearance and theme coherence

- Prepared: Monday, Dec 21, 2026 (ET), for Joseph Taylor, founder, lvl X, Inc., Cleveland, GA
- Status: **proposal only.** No live site, repo, Printify product, or social account was changed. emerald.lvlltd.com and Stripe acct_1TcFahE9E4WCqx1Q were not touched.
- Source of truth for the look: the LVL X logo Joseph picked (saved as \`assets/lvlx-logo-master.webp\` / \`.png\`). Every color below was sampled from that image with Pillow, not guessed.
- Context respected: the agreed ChatGPT portfolio blueprint, section 3 "Unified LVL X Brand & Customer Experience System" (parent LVL X endorsing Lead Reply Desk, LVL Agentic, LVL Music, LVL X Goods, LVL Games, LVL X Labs; restrained shared system; product-specific trust proof), plus the later ChatGPT layout consult saved at \`brand/chatgpt-layout-consult-20261221.md\`.

---

## 1. Brand essence and voice

**Essence:** *Country grit meets precision tech.* LVL X looks like a machined part: brushed chrome, gunmetal, and one controlled red light, sitting on dark charcoal with thin instrument lines. It should read as built, solid, and a little Southern, not as a generic neon "AI" brand.

**One-line story (from the blueprint):** practical products built by a small team using AI agents.

**Voice rules**
- Honest and plain. Say what the product does, what it costs, and what it does not do.
- No hype words ("revolutionary", "game-changing", "cutting-edge AI"), no invented stats, testimonials, customer logos, or countdowns.
- Prices are exact and visible: Lead Reply Desk **$397** one-time; music personal download **$0.05 USDC**; Agentic **$0.99 card for humans / $0.099 USDC for agents**; Goods **$28 tee / $54 hoodie / $28 hat**.
- Sell outcomes to contractors (fewer lost estimates, less office chase), not "AI".
- Developer surfaces may use technical labels (x402, Base, USDC) because that audience expects them; human buyers get plain language first.

**Brand architecture**

| Level | Name | Endorsement shown |
|---|---|---|
| Parent | **LVL X** (lvl X, Inc.) | Full logo in hero, emblem + "LVL X" in header |
| Service | **Lead Reply Desk** | "Lead Reply Desk \| by LVL X" in header, "a product of lvl X, Inc." in footer |
| Developer | **LVL Agentic** | "LVL X \| Agentic" |
| Music | **LVL Music** | "LVL X \| Music" (artist credit stays Joseph Taylor / OMGawdMadeit) |
| Apparel | **LVL X Goods** | "LVL X Goods" wordmark + emblem |
| Games | **LVL Games** (Thumbum Beats) | "Thumbum Beats \| an LVL Games title" in store/marketing frames only |
| Internal | **LVL X Labs** | Archive/Labs listing; no separate logo |

---

## 2. Logo rules

**Assets (in \`brand/assets/\`)**
| File | Use |
|---|---|
| \`lvlx-logo-master.webp\` / \`.png\` (1024×1024) | Master: full emblem + "LVL" wordmark + HUD background. Hero art, social posts, print. |
| \`lvlx-lockup-full.png\` | Tight crop of emblem + LVL wordmark for large placements |
| \`lvlx-emblem-square.png\` | **Emblem only** (X, no wordmark) on blended charcoal. Headers, favicons, avatars |
| \`lvlx-wordmark-lvl.png\` | "LVL" chrome wordmark crop, decorative only |
| \`lvlx-favicon-32.png\`, \`favicon.ico\`, \`lvlx-apple-touch-icon-180.png\`, \`lvlx-favicon-512.png\` | Browser tab, iOS home screen, PWA/app icon |
| \`lvlx-social-avatar-1024.png\` | Square social profile avatar (circle-safe: emblem centered with padding) |

**Which version where**
- **Full lockup** (emblem + LVL wordmark): hero sections, about pages, social posts, packaging inserts. Minimum width **160 px** on screen, **30 mm** in print.
- **Emblem only:** site headers, favicons, app icons, avatars, small footer marks. Minimum size **24 px**; at 32 px and below the fine HUD detail disappears, which is acceptable because the X silhouette still reads. Prefer 40–48 px in headers.
- **Sub-brand lockups:** emblem + vertical chrome hairline + name.
  - \`[emblem] LVL X | Music\`, \`[emblem] LVL X | Agentic\`, \`[emblem] LVL X | Goods\` (Signature variant).
  - \`[emblem] Lead Reply Desk | by LVL X\` (Trust variant; product name leads, parent endorses).
  - Set "LVL X" in Rajdhani Bold; set the sub-brand in Rajdhani SemiBold, chrome \`#C3CDDA\` on dark.
- **Clear space:** keep padding equal to the height of the red center square on all sides (about 1/12 of the emblem width). Nothing, including text or buttons, enters that zone.
- **Backgrounds:** the master logo carries its own dark background, so place it on dark surfaces only (\`#121114\` to \`#292B32\`). On the light Trust background, use the emblem inside a small dark rounded tile (as in the Lead Reply Desk header mockup) rather than cutting it out.
- **Don't:** stretch, rotate, recolor the chrome to another metal, add outer glows beyond the logo's own, put the logo over busy photos, animate the logo on Lead Reply Desk, or make a new logo for an agent, feature, or experiment.

---

## 3. Palette (sampled from the logo)

### Brand primitives
| Token | Hex | Where it comes from in the logo |
|---|---|---|
| Charcoal | \`#121114\` | Background, lower and right areas |
| Charcoal raised | \`#1A191E\` | Cards on charcoal |
| Charcoal high | \`#232229\` | Hover / nested surfaces |
| Charcoal top | \`#292B32\` | Lighter top-left background |
| Gunmetal | \`#3C404A\` | Mid metal of the frame |
| Gunmetal light | \`#5E626C\` | Metal midtone |
| Steel | \`#7F91A3\` | Blue-grey shading in the chrome |
| Chrome | \`#C3CDDA\` | Chrome body of the X and "LVL" |
| Chrome highlight | \`#FBFDFE\` | Specular highlights |
| Neon red | \`#F03F41\` | Neon edge light core |
| Hot red | \`#FA3E3D\` | Hottest neon pixels |
| Deep red | \`#8E0C17\` | Red underglow under "LVL", gem edge |
| Dark red | \`#56060D\` | Darkest red shadow |
| Action red (Signature buttons) | \`#C8101E\` | Derived: deeper than neon so a white label passes AA |
| Action red (Trust) | \`#A50F1B\` | Derived: deep red that passes AA on light backgrounds |
| Warm off-white (Trust) | \`#F5F2EC\` | Derived: warm paper tone that suits Southern, plain, trustworthy |

### Signature variant (dark): parent site, LVL Music, LVL Games, LVL X Goods, LVL Agentic
| Role | Hex | Contrast |
|---|---|---|
| Background | \`#121114\` | |
| Raised surface (cards) | \`#1A191E\` | |
| Body text | \`#F2F3F5\` | 16.95:1 on background |
| Muted text | \`#AEB6C2\` | 9.20:1 |
| Faint text / captions | \`#8C94A3\` | 6.16:1 |
| Headings | \`#FBFDFE\` | ~18:1 |
| Accent lines, glows, large display accents | \`#F03F41\` | 4.92:1 (large text / graphics only) |
| Red used as small text or links | \`#FF7A76\` | 7.43:1 |
| Primary button | \`#C8101E\` bg, \`#FFFFFF\` label | 5.92:1 |
| Secondary button | transparent, \`#F2F3F5\` label, chrome border 45% | |
| Focus ring | \`#FBFDFE\` | |

### Trust variant (light): Lead Reply Desk
| Role | Hex | Contrast |
|---|---|---|
| Background | \`#F5F2EC\` | |
| Raised surface | \`#FFFFFF\` | |
| Body text | \`#17161B\` | 16.1:1 |
| Muted text | \`#4A4F5A\` | 7.35:1 |
| Faint text | \`#5E626C\` | 5.46:1 |
| Accent / links / eyebrow | \`#A50F1B\` | 7.00:1 |
| Primary button | \`#A50F1B\` bg, \`#FFFFFF\` label | 7.82:1 |
| Header | \`#17161B\` bg, \`#F2F3F5\` text, 2 px \`#A50F1B\` underline | |
| Borders | \`#DCD6CB\` / strong \`#B9B2A6\` | |

**Accessibility rules**
- All text meets WCAG AA (4.5:1 normal text, 3:1 large text). Ratios above are computed from the hex values.
- **The red glow is never used for body text.** Neon \`#F03F41\` is for lines, glows, focus highlights, and large display accents only. Small red text uses \`#FF7A76\` (dark) or \`#A50F1B\` (light).
- Red is never the only way to show an error or state; pair it with an icon or words.
- Visible keyboard focus on every interactive element.

---

## 4. Typography (free Google Fonts only)

| Role | Font | Why |
|---|---|---|
| Display / headings / lockups | **Rajdhani** (500/600/700) | Squared, slightly condensed geometric sans whose cut corners echo the angular chrome "LVL" wordmark and the machined X. Free, OFL. |
| Body / UI | **Inter** (400–700) | Highly readable at 16–19 px, already used on lvlltd.com, so the change is small. |
| Technical labels | **IBM Plex Mono** (400/500) | Eyebrows, prices on developer surfaces, HUD captions. Already used on lvlltd.com. |

- Signature headings: Rajdhani Bold, line-height 1.05, letter-spacing ~0.005em. Trust headings: Rajdhani Bold as well, so both variants share one voice; Trust just uses it in charcoal on light.
- Body: Inter 17 px desktop / 16 px minimum mobile, line-height 1.6.
- Eyebrows and labels: IBM Plex Mono 12–13 px, uppercase, letter-spacing .14–.16em, in the accent-text color.
- Scale: 13 / 15 / 17 / 20 / 28 / 40 / 56 px (hero headlines may go to 64–78 px on desktop).
- Chrome text effect (gradient \`#FBFDFE → #C3CDDA → #7F91A3 → #DEE6EF\`): only on large Signature display words or the Goods banner wordmark, never on body copy or small text.

---

## 5. Iconography and HUD line motif

- Icons: simple 1.5–2 px stroke, square or slightly chamfered corners, chrome \`#C3CDDA\` on dark, gunmetal on light. No filled cartoon icons, no emoji in UI chrome.
- HUD motif from the logo: thin rules, small tick marks, short corner brackets, and a faint dot grid (30 px pitch, chrome at 10% opacity).
  - Use sparingly: hero background dot grid, a thin red hairline under the header that fades at both ends, corner brackets on featured cards.
  - Signature only. The Trust variant keeps at most the thin red header underline; no dot grid, no brackets.
- Never let HUD lines cross text or reduce contrast.

---

## 6. Motion

- Functional only: hover/focus transitions 120–200 ms, \`cubic-bezier(0.2, 0.7, 0.2, 1)\`.
- Optional: a very slow, subtle pulse of the red center light on the parent hero logo (Signature only), and small hover lift on cards.
- \`prefers-reduced-motion: reduce\` turns off all non-essential animation and glow pulses (built into \`tokens/lvlx-tokens.css\`).
- No autoplay video or audio, no parallax, nothing that delays checkout or playback.

---

## 7. Imagery and photography

- Prefer real things: real product screens (Lead Reply Desk sample desk with labeled demo data), real album art from the music catalog, real Printify mockups, real Thumbum Beats gameplay.
- Direction: rural Southern settings (backroads, trucks, small-town water towers, work trucks and shops) paired with chrome and red details. The Backroad apparel designs already carry this.
- People: Joseph may add a real founder photo if he wants; never use generated "customers" or stock teams presented as staff.
- The master logo may be used as hero art on the parent site. Do not use futuristic AI art, robots, or fake dashboards on Lead Reply Desk.
- Consistent mockup style for Goods: same black garment, same front camera angle, white/light background in the Printify grid.

---

## 8. Components

| Component | Signature | Trust |
|---|---|---|
| **Header** | 72–80 px, \`rgba(18,17,20,.92)\`, emblem 46 px + lockup, nav right, thin red hairline underneath fading at the ends | Dark \`#17161B\` header bar over light page, emblem tile + "Lead Reply Desk \| by LVL X", product nav (How it works, Sample, Pricing, FAQ, Contact), 2 px red underline |
| **Footer** | "A product of lvl X, Inc.", Contact, Privacy, Terms, Refunds, © year; chrome hairline on top | "Lead Reply Desk, a product of lvl X, Inc.", support@lvlltd.com, Privacy, Terms, Refunds |
| **Buttons** | Primary red \`#C8101E\` white label, radius 4 px, faint red glow shadow; secondary transparent with chrome border | Primary deep red \`#A50F1B\`; secondary white with grey border; radius 6 px; no glow |
| **Price cards** | Raised charcoal card, red top hairline on the featured card, mono label, Rajdhani price | White card, border \`#DCD6CB\`, price in charcoal Rajdhani |
| **Trust strip** | Row of factual items with chrome ticks | White strip with 4 factual cells ($397 one-time; you approve every message; founder-direct; delivered within 5 business days), deep-red ticks |
| **Player (Music)** | Charcoal bar, round red play button, chrome progress, waveform motif in chrome with a red middle | n/a |
| **Product card (Goods)** | Printify grid stays light; brand shows in banner, store name, avatar | n/a |
| **Developer card (Agentic)** | Charcoal card, mono rail line "Humans: card · Agents: $0.099 USDC on Base (wallets)", red primary card button | n/a |

Shared navigation standard (blueprint): parent nav = Products · Music · Agentic · About LVL X · Contact. Each product keeps only its own audience's links. Shared footer = "A product of lvl X, Inc." + contact + Privacy + Terms + Refunds where applicable + © year.

---

## 9. Signature vs Trust

| | **Signature** | **Trust** |
|---|---|---|
| Where | lvlltd.com parent, LVL Music, LVL Games / Thumbum Beats marketing, LVL X Goods, LVL Agentic | Lead Reply Desk (page, sample desk, quick-start card, customer emails/PDFs) |
| Feel | Dark charcoal, brushed chrome, controlled red neon, faint HUD lines | Calm warm off-white, charcoal text, chrome/red only as small accents |
| Logo | Full lockup allowed in hero; emblem lockups in header | Emblem in a small dark tile in header/footer only |
| Buttons | Red with subtle glow | Deep red, flat |
| Motifs | Dot grid, hairlines, corner brackets | Thin red header underline only |
| Why | These audiences (fans, gamers, apparel buyers, developers, partners) respond to a strong entertainment/tech identity | North Georgia HVAC/plumbing owners need high contrast, plain language, and a trustworthy business feel; no futuristic AI art or fake dashboards |

Both variants share the same logo, fonts, red family, spacing scale, footer wording, and accessibility rules, so a visitor moving between them still recognizes one company.

---

## 10. Do / Don't

**Do**
- Use the emblem crop for every favicon, app icon, and social avatar so tabs and profiles match.
- Keep exact prices visible and use real copy.
- Keep Lead Reply Desk light, plain, and high-contrast.
- Use red for one primary action per view.
- Test contrast and reduced-motion before shipping.

**Don't**
- Don't use the current green CTA (\`#16a34a\`/\`#34d399\`), purple/cyan Agentic palette, or blue-violet Music palette once the rollout is approved; they are the main reason the properties feel unrelated.
- Don't use neon red for body text or small labels.
- Don't put HUD grids, glows, or chrome text effects on Lead Reply Desk.
- Don't invent testimonials, customer counts, ratings, or "trusted by" logos.
- Don't create new logos for agents, features, or side projects.
- Don't change live properties without Joseph's approval.

---

## 11. Files

- Tokens: \`tokens/lvlx-tokens.css\`, \`tokens/lvlx-tokens.json\`
- Reference preview: \`preview/index.html\`, \`preview/preview-1440-full.png\`, \`preview/preview-390-full.png\`
- Before/after mockups: \`mockups/01-parent-lvlltd-before-after.png\`, \`mockups/02-lead-reply-desk-before-after.png\`, \`mockups/03-lvl-music-before-after.png\`, \`mockups/04-agentic-header-before-after.png\`, \`mockups/05-lvlx-goods-banner-before-after.png\` (HTML sources alongside)
- Audit screenshots (1440 and 390 px): \`audit/\`
- Rollout plan: \`rollout-plan-20261221.md\`
