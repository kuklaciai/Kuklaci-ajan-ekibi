// Kuklaci ekip MCP sunucusu (Windows): bir ajanın diğerine yalnız metinle danışmasını sağlar.
// Danışılan ajan dosya okumaz, araç çalıştırmaz.
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { createInterface } from 'node:readline';

const commands = {
  claude: 'claude.cmd -p --model opus --no-session-persistence --tools= --setting-sources= --strict-mcp-config --max-turns 1',
  codex: 'codex.cmd exec --ephemeral --ignore-user-config --sandbox read-only --skip-git-repo-check -c approval_policy=never -',
};
const MAX_PROMPT = 12_000;
const MAX_REPLY = 32_000;
const TIMEOUT_MS = 90_000;

const brief = prompt => `Yalnız metinle cevap veren bir danışmansın. Sadece bu brifi kullan. Dosya okuma, araç çalıştırma, işi devretme. Önce sonucu yaz; doğrulanmış bilgiyi tahminden ayır.\n\n${prompt}\n`;

function consult(agent, prompt) {
  return new Promise((done, fail) => {
    const child = spawn('cmd.exe', ['/d', '/c', commands[agent]], {
      cwd: tmpdir(), windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'],
    });
    let answer = '';
    const stop = reason => {
      clearTimeout(timer);
      if (child.pid) {
        spawn('taskkill.exe', ['/PID', String(child.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' })
          .on('error', () => child.kill());
      }
      fail(new Error(reason));
    };
    const timer = setTimeout(() => stop('Ajan zamanında cevap vermedi.'), TIMEOUT_MS);
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', chunk => {
      answer += chunk;
      if (answer.length > MAX_REPLY) stop('Cevap çok uzun.');
    });
    child.stdin.on('error', () => {});
    child.on('error', error => { clearTimeout(timer); fail(error); });
    child.on('close', code => {
      clearTimeout(timer);
      if (code || !answer.trim()) fail(new Error('Ajan cevap döndürmedi. Kurulu mu, giriş yapılmış mı, kotası bitmiş olabilir mi?'));
      else done(answer.trim());
    });
    child.stdin.end(brief(prompt));
  });
}

const tool = {
  name: 'ekibe_danis',
  description: 'Gerçek bir iş için Claude veya Codex\'ten metinle ikinci görüş alır. Şifre ve kişisel bilgi gönderme.',
  inputSchema: {
    type: 'object',
    properties: {
      agent: { type: 'string', enum: Object.keys(commands) },
      prompt: { type: 'string', minLength: 1, maxLength: MAX_PROMPT },
    },
    required: ['agent', 'prompt'],
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, openWorldHint: true },
};

const send = (id, result, error) => process.stdout.write(
  JSON.stringify(error ? { jsonrpc: '2.0', id, error } : { jsonrpc: '2.0', id, result }) + '\n');

async function handle({ id, method, params }) {
  if (id === undefined) return;
  if (method === 'initialize') {
    const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
    return send(id, {
      protocolVersion: versions.includes(params?.protocolVersion) ? params.protocolVersion : versions[0],
      capabilities: { tools: {} },
      serverInfo: { name: 'kuklaci-ekip', version: '1.0.0' },
    });
  }
  if (method === 'ping') return send(id, {});
  if (method === 'tools/list') return send(id, { tools: [tool] });
  if (method !== 'tools/call') return send(id, null, { code: -32601, message: 'Bilinmeyen yöntem' });
  const { agent, prompt } = params?.arguments ?? {};
  if (params?.name !== tool.name || !Object.hasOwn(commands, agent)
      || typeof prompt !== 'string' || !prompt.trim() || prompt.length > MAX_PROMPT) {
    return send(id, null, { code: -32602, message: 'Geçerli bir ajan ve metin ver' });
  }
  try {
    send(id, { content: [{ type: 'text', text: await consult(agent, prompt) }] });
  } catch (error) {
    send(id, { isError: true, content: [{ type: 'text', text: error.message }] });
  }
}

for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    send(null, null, { code: -32700, message: 'Geçersiz JSON' });
    continue;
  }
  if (request && typeof request === 'object') void handle(request);
}
