# The 1 Difference email signatures

Make your email signature in about two minutes. Nothing to download or install.

## 1. Open the generator

**https://tanveegoenka.github.io/the1difference-signatures/**

Works in Chrome, Edge and Safari.

## 2. Fill in your details

Type your name, role, email, location and website. The preview updates as you type. Leave a field empty to hide it. The phone number is optional.

## 3. Pick a theme

Press **Light** or **Dark**. Both are the same size and layout.

## 4. Copy it

Press **Copy Signature**.

## 5. Paste it into your email

**Gmail**
1. Open Gmail, click the ⚙ gear, then **See all settings**.
2. On the **General** tab, scroll to **Signature** and click **Create new**.
3. Click inside the signature box and paste (Ctrl+V on Windows, Cmd+V on Mac).
4. Under **Signature defaults**, choose it for new emails and replies.
5. Scroll to the bottom and click **Save changes**.

**Outlook (desktop, Windows)**
File → Options → Mail → **Signatures…** → New → paste into the editor → OK.

**New Outlook / Outlook on the web**
Settings ⚙ → Accounts → **Signatures** → New signature → paste → Save.

**Apple Mail (Mac)**
Mail → Settings → **Signatures** → **+** → untick "Always match my default message font" → paste.

## 6. Check it

Send a test email to yourself and to a personal address. The logo and icons should appear. If they show as empty boxes, click "Show images" or "Download pictures" once in that inbox.

## Something not working?

- **Images missing in the generator:** under "Image hosting" on the page, clear the box so it uses the default address, then copy again.
- **Spacing looks off after pasting:** paste again using plain Ctrl+V, not "paste as plain text".
- **Still stuck:** write to contact@the1difference.in.

---

## For whoever maintains this

- **Image hosting:** images are served by GitHub Pages from the `assets` folder of this repository at `https://tanveegoenka.github.io/the1difference-signatures/assets/`. Pages must stay on: Settings → Pages → Deploy from branch `main`, folder `/ (root)`. The repository must stay **public**, or the images break in everyone's inbox.
- **Updating an image:** replace the file in `assets/` and keep the same name. Every signature already sent picks up the new image, because they all point to the same address.
- **Changing the address:** edit `assetBaseUrl` at the top of `generator.js`, then run `node tools/build_signatures.js` to refresh the examples in `signatures/`.
- **Example signatures:** `signatures/signature-light.html` and `signature-dark.html` are standalone, email-safe HTML (tables and inline styles, no scripts).

| File | Size (px) | Shown at |
|---|---|---|
| logo-light.png / logo-dark.png | 513 × 159 | 171 × 53 |
| icon-*.png | 72 × 72 | 14 × 14 |
| wave-light.png / wave-dark.png | 716 × 156 | 358 × 78 |
| wave-light-top.png / wave-dark-top.png | 216 × 84 | 108 × 42 |

- **Rebuilding images from sources:** put new files in `assets/source/` and run `python3 tools/build_assets.py` (needs Pillow and Playwright), then `node tools/build_signatures.js`.
- **Testing:** Outlook desktop and Apple Mail were not available when this was built. The markup follows their rules, but do a test send before rolling out widely.
