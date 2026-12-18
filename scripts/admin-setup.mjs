import readline from "node:readline";
import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const SCRYPT_KEY_LENGTH = 64;
const ENV_PATH = path.join(process.cwd(), ".env.local");

async function createPrompter() {
  if (!process.stdin.isTTY) {
    const chunks = [];

    for await (const chunk of process.stdin) {
      chunks.push(Buffer.from(chunk));
    }

    const input = Buffer.concat(chunks).toString("utf8");
    const answers = input.split(/\r?\n/);
    let answerIndex = 0;

    return {
      async ask(question) {
        process.stdout.write(question);
        const answer = answers[answerIndex] ?? "";
        answerIndex += 1;
        process.stdout.write("\n");
        return answer;
      },
      close() {},
    };
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: true,
  });
  const originalWriteToOutput = rl._writeToOutput.bind(rl);
  let muted = false;

  rl._writeToOutput = (string) => {
    if (string.includes("\n") || string.includes("\r")) {
      originalWriteToOutput(string);
      return;
    }

    if (muted) {
      process.stdout.write("*");
      return;
    }

    originalWriteToOutput(string);
  };

  return {
    ask(question, { hidden = false } = {}) {
      process.stdout.write(question);
      muted = hidden;

      return new Promise((resolve, reject) => {
        const onClose = () => {
          reject(new Error("Input tidak tersedia."));
        };

        rl.once("close", onClose);
        rl.question("", (answer) => {
          rl.removeListener("close", onClose);
          muted = false;
          resolve(answer);
        });
      });
    },
    close() {
      rl.close();
    },
  };
}

async function hashPassword(password) {
  const salt = randomBytes(16);
  const derivedKey = await scrypt(password, salt, SCRYPT_KEY_LENGTH);

  return [
    "scrypt",
    salt.toString("base64url"),
    derivedKey.toString("base64url"),
  ].join(":");
}

function upsertEnvLine(content, key, value) {
  const line = `${key}=${value}`;
  const pattern = new RegExp(`^${key}=.*$`, "m");

  if (pattern.test(content)) {
    return content.replace(pattern, line);
  }

  const trimmed = content.trimEnd();
  return trimmed ? `${trimmed}\n${line}\n` : `${line}\n`;
}

async function main() {
  const prompter = await createPrompter();

  try {
    process.stdout.write("Admin CMS Setup\n");
    process.stdout.write("================\n\n");

    const email = (await prompter.ask("Email admin: ")).trim().toLowerCase();

    if (!email || !email.includes("@")) {
      throw new Error("Email admin tidak valid.");
    }

    const password = await prompter.ask(
      "Password admin (minimal 8 karakter): ",
      { hidden: true },
    );

    if (password.length < 8) {
      throw new Error("Password minimal 8 karakter.");
    }

    const confirmPassword = await prompter.ask("Konfirmasi password: ", {
      hidden: true,
    });

    if (password !== confirmPassword) {
      throw new Error("Password tidak cocok.");
    }

    const passwordHash = await hashPassword(password);
    const sessionSecret = randomBytes(32).toString("base64url");

    let content = existsSync(ENV_PATH)
      ? await readFile(ENV_PATH, "utf8")
      : "";

    content = upsertEnvLine(content, "ADMIN_EMAIL", email);
    content = upsertEnvLine(content, "ADMIN_PASSWORD_HASH", passwordHash);
    content = upsertEnvLine(content, "SESSION_SECRET", sessionSecret);

    await writeFile(ENV_PATH, content, "utf8");

    process.stdout.write(
      `\nKonfigurasi admin berhasil ditulis ke ${ENV_PATH}\n`,
    );
    process.stdout.write(`Email login: ${email}\n`);
    process.stdout.write(
      "Jalankan `npm run dev`, lalu buka http://localhost:3000/admin\n",
    );
  } finally {
    prompter.close();
  }
}

main().catch((error) => {
  process.stderr.write(
    `\nSetup gagal: ${error instanceof Error ? error.message : String(error)}\n`,
  );
  process.exit(1);
});
