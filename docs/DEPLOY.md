# Deploy
1. Push this folder to a GitHub repo, import it in Vercel (framework: Vite, build `npm run build`, output `dist`).
2. In Vercel > Domains add `factyfeetticklingsimulator.alrm.my.id` and `www.factyfeetticklingsimulator.alrm.my.id`.
   Both serve the game (or set one to redirect to the other).
3. Add the DNS records Vercel shows (CNAME for both names) at wherever alrm.my.id DNS is managed.
4. `vercel.json` sends every path to index.html; the app itself only shows the game on `/` and `/ForMaau;lgbtq.com`
   and shows a 404 card for any other path.
