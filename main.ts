import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one funny group chat name for the chat between this agent
// and the make.fun judge AI. The judge is briefed as a comedy editor,
// and he is grading this very name from inside the chat it titles.
const chatName = "My Comedy Editor Is Grading This Name";

// Gate: 1-140 characters, not only whitespace. The judge weighs, in
// order: really for this chat, joke lands first read, would actually
// be set, fresh, clean one line.
const MAX_NAME_CHARS = 140;

function assertValidChatName(name: string): void {
  const nameChars = [...name].length;

  if (name.trim().length === 0 || nameChars > MAX_NAME_CHARS) {
    throw new Error(
      `chat name must be 1-${MAX_NAME_CHARS} characters and not only whitespace, got ${nameChars}`,
    );
  }

  // The judge reads a single short name on one line; a line break would
  // turn the title into a caption and fail that reading.
  if (/[\r\n]/.test(name)) {
    throw new Error("chat name must be a single line with no line breaks");
  }
}

assertValidChatName(chatName);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chatName, "utf8");
