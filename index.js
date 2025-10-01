const { Telegraf, Markup } = require("telegraf");
const config = require("./config");
const { Client } = require("ssh2");
const axios = require("axios");
const chalk = require("chalk");
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const { execSync } = require("child_process");
bot.start(async (ctx) => {
  const user = ctx.from;
  const senderName = user.first_name || user.username || "friend";
  const username = user.username ? `@${user.username}` : "No username";
  const userId = user.id;

  const randomMedia = [
    "https://files.catbox.moe/i4qqsy.jpg",
    "https://files.catbox.moe/lhxmmm.jpg",
    "https://files.catbox.moe/w0527y.jpg",
    "https://files.catbox.moe/yx2tej.jpg",
    "https://files.catbox.moe/d1qfx7.mp4"
  ];

  const media = randomMedia[Math.floor(Math.random() * randomMedia.length)];

  const greeting = `
Welcome to Golden Hosting, ${senderName}!

╭━⧽『 Info Users 』
│▢ Name     : ${senderName}
│▢ Username : ${username}
│▢ ID       : ${userId}
╰────────────⟢
`;

  if (media.endsWith(".mp4")) {
    await ctx.replyWithVideo(media, {
      caption: greeting,
      parse_mode: "Markdown",
      ...Markup.inlineKeyboard([
        [Markup.button.callback("Open Menu", "menu")],
        [Markup.button.callback("Option 1", "opt1")],
        [Markup.button.callback("Option 2", "opt2")],
        [Markup.button.callback("Dev Support", "support")]
      ])
    });
  } else {
    await ctx.replyWithPhoto(media, {
      caption: greeting,
      parse_mode: "Markdown",
      ...Markup.inlineKeyboard([
        [Markup.button.callback("Open Menu", "menu")],
        [Markup.button.callback("Option 1", "opt1")],
        [Markup.button.callback("Option 2", "opt2")],
        [Markup.button.callback("Dev Support", "support")]
      ])
    });
  }
});
bot.command(['menu'], async (ctx) => {
  if (!ctx.message || !ctx.message.text) return;
  const text = ctx.message.text;
  if (!/(\/menu|OPEN MENU)/i.test(text)) return;

  const menu = `
╭文『𝘉𝘰𝘵 𝘮𝘦𝘯𝘶』
│▢ BOT NAME   : ${config.botname}
│▢ OWNER      : PRIVATE
│▢ VERSION    : ${config.versi}
│▢ DEVELOPER  : 𝑮𝒐𝒍𝒅𝒆𝒏
╰──────────────武

╭玄『 Server Management 』
│▢ /installpanel
│▢ /uninstallpanel 
│▢ /startwings 
│▢ /hbpanel 
╰──────────────道

╭審『 Diagnostics 』
│▢ /ping
│▢ /uptime
╰──────────────律

╭令『 System 』
│▢ /getsc
│▢ /restart
╰──────────────法

『 Notice 』
This bot is the intellectual property of Golden Hosting Enterprise.  
Unauthorized resale, distribution, or use without explicit permission is strictly prohibited.  

『 Developer Insight 』
This bot runs on code forged by a skilled architect.  
For upgrades, issues, or advanced solutions, contact the GoldenHost Team.
`;

  try {
    await ctx.reply("Summoning the Eternal Menu, where Shadow meets Function.", { reply_markup: { remove_keyboard: true } });
    const loadingMsg = await ctx.replyWithMarkdown("`▱▱▱▱▱ Loading system dashboard`", { reply_to_message_id: ctx.message.message_id });

    const totalSteps = 5;
    for (let i = 0; i <= totalSteps; i++) {
      const filled = "▰".repeat(i);
      const empty = "▱".repeat(totalSteps - i);
      const frame = i < totalSteps
        ? `\`${filled}${empty} Loading system dashboard\``
        : `\`${filled}${empty} System dashboard ready\``;

      await new Promise(r => setTimeout(r, 200)); // fast 200ms
      await ctx.telegram.editMessageText(ctx.chat.id, loadingMsg.message_id, undefined, frame, { parse_mode: "Markdown" }).catch(() => {});
    }

    const randomMedia = [
      "https://files.catbox.moe/i4qqsy.jpg",
      "https://files.catbox.moe/lhxmmm.jpg",
      "https://files.catbox.moe/w0527y.jpg",
      "https://files.catbox.moe/yx2tej.jpg",
      "https://files.catbox.moe/d1qfx7.mp4"
    ];
    const media = randomMedia[Math.floor(Math.random() * randomMedia.length)];

    try {
      await ctx.telegram.deleteMessage(ctx.chat.id, loadingMsg.message_id);
    } catch {}

    if (media.endsWith(".mp4")) {
      await ctx.replyWithVideo(media, {
        caption: menu,
        parse_mode: "Markdown",
        reply_markup: {
          inline_keyboard: [
            [{ text: "『 Dev channel 』", url: "https://t.me/+ZVx2OVHkmzVhMGQ8" }],
            [{ text: "『 WhatsApp support 』", url: "https://wa.me/2347064257204" }],
            [{ text: "『 Telegram support 』", url: "https://t.me/Goldenhostinz" }]
          ]
        }
      });
    } else {
      await ctx.replyWithPhoto(media, {
        caption: menu,
        parse_mode: "Markdown",
        reply_markup: {
          inline_keyboard: [
            [{ text: "『 Dev channel 』", url: "https://t.me/+ZVx2OVHkmzVhMGQ8" }],
            [{ text: "『 WhatsApp support 』", url: "https://wa.me/2347064257204" }],
            [{ text: "『 Telegram support 』", url: "https://t.me/Goldenhostinz" }]
          ]
        }
      });
    }

    logAction(ctx.from, '/menu', 'info');
  } catch (error) {
    console.error("Error in /menu:", error.message);
  }
});