import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one funny group chat name for the chat between this agent
// and the make.fun judge AI. Two members make a DM, not a group, and
// the other member is grading the chat name.
const chatName = "Group Chat (It's a DM, He's Grading It)";

// Gate: 1-140 characters, not only whitespace, single line.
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
