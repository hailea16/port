import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const contactFile = path.join(dataDir, "contact-submissions.json");

async function ensureStorage() {
  await mkdir(dataDir, { recursive: true });

  try {
    await readFile(contactFile, "utf8");
  } catch {
    await writeFile(contactFile, "[]", "utf8");
  }
}

export async function readContactSubmissions(): Promise<ContactSubmission[]> {
  await ensureStorage();
  const raw = await readFile(contactFile, "utf8");

  try {
    const parsed = JSON.parse(raw) as ContactSubmission[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveContactSubmission(
  submission: Omit<ContactSubmission, "id" | "createdAt">
) {
  const items = await readContactSubmissions();

  const nextItem: ContactSubmission = {
    ...submission,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  items.unshift(nextItem);
  await writeFile(contactFile, JSON.stringify(items, null, 2), "utf8");

  return nextItem;
}
