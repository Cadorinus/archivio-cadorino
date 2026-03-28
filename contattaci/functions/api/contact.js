export async function onRequestPost(context) {
  const formData = await context.request.formData();

  const yourname = String(formData.get("yourname") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const subject = String(formData.get("subject") || "").trim();
  const comments = String(formData.get("comments") || "").trim();

  if (!yourname || !email || !subject || !comments) {
    return new Response("Tutti i campi sono obbligatori.", { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return new Response("Indirizzo email non valido.", { status: 400 });
  }

  const html = `
    <h2>Nuovo messaggio dal sito</h2>
    <p><strong>Nome:</strong> ${escapeHtml(yourname)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Soggetto:</strong> ${escapeHtml(subject)}</p>
    <p><strong>Messaggio:</strong><br>${escapeHtml(comments).replace(/\n/g, "<br>")}</p>
  `;

  await context.env.CONTACT_SENDER.send({
    from: "noreply@archiviodigitalecadorino.org",
    to: "ardica@pt.lu",
    subject: `[Sito] ${subject}`,
    html,
    text: `Nome: ${yourname}\nEmail: ${email}\nSoggetto: ${subject}\n\nMessaggio:\n${comments}`,
  });

  return Response.redirect(new URL("/grazie.html", context.request.url), 303);
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
