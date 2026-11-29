import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import { handleContact } from './server/contact.js';

async function saveLocal(fields) {
  const inbox = join(homedir(), '.stratum-systems', 'inquiries');
  await mkdir(inbox, { recursive: true, mode: 0o700 });
  const inquiry = { receivedAt: new Date().toISOString(), ...fields };
  await writeFile(join(inbox, randomUUID() + '.json'), JSON.stringify(inquiry, null, 2), {
    flag: 'wx', mode: 0o600,
  });
}

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ['CONTACT_', 'RESEND_']), ...process.env };
  function mountContact(server) {
    server.middlewares.use('/api/contact', (req, res) => handleContact(req, res, env, saveLocal));
  }
  return {
    plugins: [{ name: 'local-contact', configureServer: mountContact, configurePreviewServer: mountContact }],
  };
});
