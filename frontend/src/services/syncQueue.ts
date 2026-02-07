import { openDB } from "idb";
import * as gameApi from "./game";

const DB_NAME = "sudoku-sync";
const STORE = "queue";

type Op = {
  id?: number;
  type: "progress" | "complete";
  payload: any;
  clientTs: number;
};

async function db() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      db.createObjectStore(STORE, { keyPath: "id", autoIncrement: true });
    },
  });
}

export async function enqueue(op: Omit<Op, "id">) {
  const database = await db();
  await database.add(STORE, { ...op });
}

export async function flush() {
  const database = await db();
  const tx = database.transaction(STORE, "readwrite");
  const store = tx.objectStore(STORE);
  const all = await store.getAll();
  for (const op of all) {
    try {
      if (op.type === "progress") {
        await gameApi.saveProgress(op.payload);
      } else if (op.type === "complete") {
        await gameApi.completePuzzle(op.payload);
      }
      await store.delete(op.id!);
    } catch (err) {
      // Stop on first failure to retry later
      break;
    }
  }
  await tx.done;
}

export async function queueOrSend(op: Omit<Op, "id">) {
  if (navigator.onLine) {
    try {
      await flush();
      if (op.type === "progress") await gameApi.saveProgress(op.payload);
      if (op.type === "complete") await gameApi.completePuzzle(op.payload);
      return;
    } catch (err) {
      // enqueue if fails
    }
  }
  await enqueue(op);
}
