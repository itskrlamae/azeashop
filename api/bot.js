let seen = global.seen || (global.seen = {});
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(200).send("ok");
  let m = req.body && req.body.business_message;
  if (!m || !m.text || !m.business_connection_id) return res.status(200).send("ok");
  if (m.from && m.from.username === "azeakim") return res.status(200).send("ok");
  let id = m.chat.id, now = Date.now();
  if (seen[id] && now - seen[id] < 3600000) return res.status(200).send("ok");
  seen[id] = now;
  let text = "♡︎ 𝗵𝗲𝗹𝗹𝗼! ♡︎\nthank you for messaging azea shop\nwait lang po, reply ako agad\nshop: https://azeashop.vercel.app";
  await fetch("https://api.telegram.org/bot" + process.env.BOT_TOKEN + "/sendMessage", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({business_connection_id:m.business_connection_id, chat_id:id, text:text})
  });
  return res.status(200).send("ok");
}
