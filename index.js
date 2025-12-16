const TelegramBot = require("node-telegram-bot-api");
const dotenv = require("dotenv");
dotenv.config();
const axios = require("axios");
const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, { polling: true });
// bot.on("message", (option) => {
//     console.log("Msg Received, " + option.text);

//     bot.sendMessage(option.chat.id,"Hello I am a Bot!!!")
// });

bot.onText("joke", async (option) => {
  const response = await axios.get(
    "http://www.official-joke-api.appspot.com/random_joke"
  );
  const setup = response.data.setup;
    const punchline = response.data.punchline;
    console.log(option.chat.id);
    bot.sendMessage(option.chat.id, setup + "  --  " + punchline);
    
});
