// Remplace makeInMemoryStore, absent des versions récentes de Baileys
const fs = require('fs-extra');
module.exports = function makeStore() {
  const messages = {}, contacts = {};
  return {
    contacts, messages,
    bind(ev) {
      ev.on('messages.upsert', ({ messages: list }) => {
        for (const m of list) {
          const a = (messages[m.key.remoteJid] ||= []);
          a.push(m);
          if (a.length > 100) a.shift();
        }
      });
    },
    async loadMessage(jid, id) { return (messages[jid] || []).find(m => m.key.id === id); },
    writeToFile(file) { fs.writeFileSync(file, JSON.stringify({ messages, contacts })); }
  };
};
