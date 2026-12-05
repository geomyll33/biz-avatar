# Ελένη

Ρεαλιστικό avatar συνομιλίας στα ελληνικά, με [Anam](https://anam.ai), που τρέχει σε Cloudflare Worker.

- `public/index.html`: η σελίδα.
- `src/worker.js`: κρατά κρυφό το κλειδί Anam, ανοίγει συνεδρίες, ελέγχει τον κωδικό πρόσβασης.
- `wrangler.jsonc`: ρυθμίσεις του Worker.

## Εγκατάσταση στο Cloudflare

1. Στο dash.cloudflare.com: Workers & Pages → Create → Import a repository → σύνδεσε το GitHub → διάλεξε το αποθετήριο `elena-avatar` → Deploy.
2. Στον Worker: Settings → Variables and Secrets → Add:
   - `ANAM_API_KEY` (Secret): το κλειδί από lab.anam.ai.
   - `ACCESS_CODE` (Secret): ένας κωδικός που θα δίνεις σε όσους θέλεις να το χρησιμοποιούν.
   - `MAX_MINUTES` (προαιρετικό): μέγιστη διάρκεια συνεδρίας, προεπιλογή 10.
3. Άνοιξε τη διεύθυνση `https://biz-avatar.<λογαριασμός>.workers.dev`.

Κάθε αλλαγή στο `main` ξαναστήνεται αυτόματα.

Η σελίδα δουλεύει και ως σκέτο αρχείο (χωρίς server), αν βάλεις το δικό σου κλειδί στις ρυθμίσεις.
