## 1. Content

- [x] 1.1 Merge `/boot/` text into Design and `/club/` text into Ons doel; remove both overview pages
- [x] 1.2 Rename Onze droom to Ons doel and Who is who to Bestuur (new slugs)
- [x] 1.3 Keep three board profiles with roles; remove the other nine
- [x] 1.5 Design page: three photo/text rows, photos the same size, alternating sides (stacked on phones and in the narrow faithful column)
- [x] 1.4 Homepage: two featured items with the owner's text; contact page: general address and secretary

## 2. Code

- [x] 2.1 Menu groups without a page (data, `getMenu`, faithful menu, variations)
- [x] 2.2 Redirects for removed and renamed URLs
- [x] 2.3 Regatta: Contact button, no Contact menu item, "Overig nieuws", small round board portraits
- [x] 2.4 Guard `npm run migrate` behind `--force`

## 3. Verification

- [x] 3.1 `npm run build` and `npm run check-urls` pass; variation build keeps links inside each design
