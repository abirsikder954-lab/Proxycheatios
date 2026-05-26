import { Router, type IRouter } from "express";

const router: IRouter = Router();

const BOT_TOKEN = "8606754896:AAF8PG7At8EDzS3tUkQRqzGfdv5A6EgbLwo";
const TG_API = `https://api.telegram.org/bot${BOT_TOKEN}`;

async function sendMessage(chatId: number, text: string) {
  await fetch(`${TG_API}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  });
}

router.post("/telegram/webhook", async (req, res) => {
  res.sendStatus(200);

  const update = req.body;
  const message = update?.message;
  if (!message) return;

  const chatId: number = message.chat.id;
  const firstName: string = message.from?.first_name ?? "usuário";
  const text: string = message.text ?? "";

  if (text.startsWith("/start")) {
    const param = text.replace("/start", "").trim();

    if (!param) {
      await sendMessage(
        chatId,
        `🛡 <b>HEAT BFUN — XIT PROXY</b>\n\n` +
        `Olá, <b>${firstName}</b>! 👋\n\n` +
        `Use o app para ativar sua key de acesso.\n\n` +
        `📲 Acesse: https://0fbb3749-1143-4faa-8d9a-00c7b6e9ba08-00-2hwifv4c2g3u7.pike.replit.dev`
      );
      return;
    }

    const keyMatch = param.match(/key_(.+?)_ip_(.+)/);
    if (keyMatch) {
      const key = keyMatch[1];
      const ip = keyMatch[2];
      await sendMessage(
        chatId,
        `✅ <b>SOLICITAÇÃO RECEBIDA</b>\n\n` +
        `👤 Usuário: <b>${firstName}</b>\n` +
        `🔑 Key: <code>${key}</code>\n` +
        `🌐 IP: <code>${ip}</code>\n\n` +
        `⏳ Sua key está sendo processada.\n` +
        `Aguarde a confirmação do administrador.`
      );
      return;
    }

    await sendMessage(
      chatId,
      `🛡 <b>HEAT BFUN</b>\n\nOlá, <b>${firstName}</b>!\n\nUse o app para enviar sua key corretamente.`
    );
    return;
  }

  if (text === "/status") {
    await sendMessage(
      chatId,
      `🟢 <b>BOT ONLINE</b>\n\n` +
      `✅ HEAT BFUN está ativo.\n` +
      `📡 Servidores operacionais.`
    );
    return;
  }

  if (text === "/proxies") {
    await sendMessage(
      chatId,
      `📡 <b>PROXIES DISPONÍVEIS</b>\n\n` +
      `🎯 <b>HS PESCOÇO</b>\n` +
      `   Servidor: <code>144.172.100.226</code>\n` +
      `   Porta: <code>10099</code>\n\n` +
      `🔥 <b>HS PESCOÇO + ANTENA</b>\n` +
      `   Servidor: <code>69.197.176.242</code>\n` +
      `   Porta: <code>10065</code>`
    );
    return;
  }

  if (text === "/ajuda" || text === "/help") {
    await sendMessage(
      chatId,
      `🛡 <b>HEAT BFUN — COMANDOS</b>\n\n` +
      `/start — Iniciar o bot\n` +
      `/status — Ver status dos servidores\n` +
      `/proxies — Ver endereços dos proxies\n` +
      `/ajuda — Ver esta mensagem`
    );
    return;
  }

  await sendMessage(
    chatId,
    `❓ Comando não reconhecido.\n\nDigite /ajuda para ver os comandos disponíveis.`
  );
});

export default router;
