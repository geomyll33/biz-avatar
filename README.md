# Ελένη

Ρεαλιστικό avatar συνομιλίας στα ελληνικά, με [Anam](https://anam.ai), που τρέχει σε Cloudflare Worker.

- `public/index.html`: η σελίδα.
- `src/worker.js`: κρατά κρυφό το κλειδί Anam, ανοίγει συνεδρίες, ελέγχει τον κωδικό πρόσβασης.
- `wrangler.jsonc`: ρυθμίσεις του Worker.

## Εγκατάσταση στο Cloudflare Pages

1. dash.cloudflare.com → Workers & Pages → Create → καρτέλα **Pages** → **Connect to Git** → `biz-avatar`.
2. Project name: `biz-avatar`. Framework preset: None. Build command: κενό. Build output directory: `public`. Save and Deploy.
3. Project → Settings → Variables and Secrets → Add (Type: Secret, Production):
   - `ANAM_API_KEY`: το κλειδί από lab.anam.ai.
   - `ACCESS_CODE`: ο κωδικός πρόσβασης για τους χρήστες.
   - `MAX_MINUTES` (προαιρετικό): μέγιστη διάρκεια συνεδρίας, προεπιλογή 10.
4. Deployments → Retry deployment (για να διαβαστούν τα secrets).
5. Διεύθυνση: https://biz-avatar.pages.dev

- `public/index.html`: η σελίδα.
- `functions/api/[[path]].js`: το API που κρατά κρυφό το κλειδί (Pages Function).
- `src/worker.js`: η ίδια λογική ως Cloudflare Worker, αν χρειαστεί.

Η σελίδα δουλεύει και ως σκέτο αρχείο (χωρίς server), αν βάλεις το δικό σου κλειδί στις ρυθμίσεις.
