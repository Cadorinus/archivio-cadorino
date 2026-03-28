Versione Cloudflare Pages Functions (senza PHP)

Questa cartella usa una Pages Function su /api/contact.

File aggiunti:
- functions/api/contact.js
- wrangler.jsonc.example

Cosa fare:
1. Pubblica questa cartella come progetto Cloudflare Pages.
2. Attiva Email Routing sul dominio in Cloudflare.
3. Verifica l'indirizzo destinatario ardica@pt.lu oppure cambia il destinatario.
4. Crea un binding send_email chiamato CONTACT_SENDER.
5. Rinomina wrangler.jsonc.example in wrangler.jsonc se vuoi gestire la configurazione nel repository.

Come funziona:
- Il form HTML invia i dati a /api/contact
- La Function valida i campi
- La Function spedisce una email tramite binding CONTACT_SENDER
- Poi reindirizza a grazie.html

Nota importante:
- Questa soluzione resta tutta su Cloudflare, ma richiede una configurazione in più rispetto a Formspree.
- Se vuoi la soluzione più rapida, usa la variante Formspree.
