import { initBotId } from 'botid/client/core';
console.log("Initializing botid client...");
export function init() {
  initBotId({
    protect: [
      {
        path: '/api/post-data',
        method: 'POST',
      },
    ],
  });
}