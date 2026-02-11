# Deploy to Vercel and use Mauri-Alpha.com (Squarespace)

Your domain **Mauri-Alpha.com** is on Squarespace. You’ll deploy this app to Vercel, then point the domain from Squarespace to Vercel.

---

## Step 1: Deploy to Vercel

### Option A: Deploy with GitHub (recommended)

1. Push this project to a GitHub repository (create one at [github.com/new](https://github.com/new) if needed).
2. Go to [vercel.com](https://vercel.com) and sign in (GitHub is easiest).
3. Click **Add New… → Project**.
4. **Import** your `mauri-alpha` (or repo name) repository.
5. Vercel will detect Vite and use:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**.  
   When it finishes you’ll get a URL like **`mauri-alpha.vercel.app`** (or similar).

### Option B: Deploy with Vercel CLI (no GitHub)

1. Install the CLI and log in:
   ```bash
   npm i -g vercel
   vercel login
   ```
2. In your project folder:
   ```bash
   cd /path/to/mauri-alpha
   vercel
   ```
3. Follow the prompts (link to existing project or create new one).  
   Your site will be live at the URL Vercel prints (e.g. `mauri-alpha-xxx.vercel.app`).

---

## Step 2: Add your custom domain in Vercel

1. In the [Vercel Dashboard](https://vercel.com/dashboard), open your project.
2. Go to **Settings → Domains**.
3. Add:
   - **`mauri-alpha.com`**
   - **`www.mauri-alpha.com`**
4. Vercel will show you which DNS records to add. Keep that tab open for the next step.

---

## Step 3: Point Squarespace (Mauri-Alpha.com) to Vercel

DNS for **Mauri-Alpha.com** is managed in Squarespace. You’ll add the records Vercel shows; typically:

| Purpose        | Type  | Name | Value              |
|----------------|-------|------|--------------------|
| Root domain    | **A** | `@`  | `76.76.21.21`      |
| www subdomain  | **CNAME** | `www` | `cname.vercel-dns.com` |

**In Squarespace:**

1. Go to **Settings → Domains** and select **Mauri-Alpha.com**.
2. Open **DNS Settings** (or **Advanced Settings** / **Manage DNS**).
3. Add the records Vercel shows (use the **exact** Type, Name, and Value from your project’s **Domains** page in Vercel):
   - **A record** for the root (`@` or `mauri-alpha.com`) → `76.76.21.21` (or the IP Vercel gives you).
   - **CNAME record** for `www` → `cname.vercel-dns.com` (or the CNAME target Vercel shows).

If Squarespace uses different labels (e.g. “Host” instead of “Name”), use:

- **Root:** host = `@` or leave blank, type = A, value = `76.76.21.21`
- **www:** host = `www`, type = CNAME, value = `cname.vercel-dns.com`

Save the DNS changes.

---

## Step 4: Wait for DNS and HTTPS

- DNS can take from a few minutes up to 24–48 hours to propagate.
- Vercel will issue a free SSL certificate for **mauri-alpha.com** and **www.mauri-alpha.com** once DNS is correct.
- In Vercel, **Settings → Domains** will show when the domain is verified and SSL is active.

---

## Checklist

- [ ] Project deployed to Vercel (GitHub or CLI).
- [ ] In Vercel: **Settings → Domains** → added `mauri-alpha.com` and `www.mauri-alpha.com`.
- [ ] In Squarespace: **DNS** updated with the A and CNAME records from Vercel.
- [ ] After propagation, open **https://mauri-alpha.com** and **https://www.mauri-alpha.com** to confirm.

---

## Troubleshooting

- **Domain not verifying:** Double-check that the A and CNAME values in Squarespace match exactly what Vercel shows for your project.
- **SSL pending:** Wait for DNS to propagate; Vercel will retry issuing the certificate.
- **Check propagation:** Use [whatsmydns.net](https://www.whatsmydns.net) and query `mauri-alpha.com` and `www.mauri-alpha.com` for A and CNAME.

For more detail: [Vercel – Custom Domains](https://vercel.com/docs/projects/domains).
