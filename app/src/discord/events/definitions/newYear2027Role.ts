import { Events } from "discord.js";

import { defineEvent } from "@app/discord/events/defineEvent";

// Riga is UTC+2 at the start of 2027.
const START = Date.parse("2027-01-01T00:00:00+02:00");
const END = Date.parse("2027-01-01T00:01:00+02:00");
const ROLE_ID = "1587873805122937055";

export default defineEvent({
  event: Events.MessageCreate,
  once: false,
  productionOnly: true,
  run: async (_ctx, message) => {
    if (message.createdTimestamp < START || message.createdTimestamp >= END) {
      return;
    }

    if (message.author.bot || !message.member) return;
    if (message.member.roles.cache.has(ROLE_ID)) return;

    await message.member.roles.add(ROLE_ID);
  },
});
