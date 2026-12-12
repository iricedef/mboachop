// @vitest-environment node
import type { ViteDevServer } from "vite";
import { MENU_URL } from "../lib/menu.ts";
import { isStillFresh } from "../lib/revalidate.ts";
import { startDevServer } from "./dev-server.ts";

let origin = "";
let server: ViteDevServer;
beforeAll(async () => ({ origin, server } = await startDevServer()));
afterAll(() => server.close());

test(
  "the ETag of the copy we hold: still fresh (304)",
  async () => {
    const first = await fetch(origin + MENU_URL);
    const etag = first.headers.get("etag") ?? "";
    expect(await isStillFresh(origin + MENU_URL, etag)).toBe(true);
  },
  15_000,
);

test("an old ETag: the server sends the menu again (200)", async () => {
  expect(await isStillFresh(origin + MENU_URL, 'W/"0-0"')).toBe(false);
});
