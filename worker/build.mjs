import {copyFile, mkdir, readFile, rm, writeFile} from "node:fs/promises";

const html = await readFile(new URL("../index.html",import.meta.url), "utf8");
const game = html.match(/<script>([\s\S]+)<\/script>/)?.[1];
if (!game) throw new Error("The browser game must have an inline script.");
const source = await readFile(new URL("./index.js",import.meta.url), "utf8");
const output = new URL("../dist/",import.meta.url);
await mkdir(new URL("server/",output), {recursive:true});
await mkdir(new URL(".openai/",output), {recursive:true});
await rm(new URL("index.html",output), {force:true});
await copyFile(new URL("../.openai/hosting.json",import.meta.url),new URL(".openai/hosting.json",output));
const bundled = source.replace("/* HTML_PAGE */", () => JSON.stringify(html)).replace("/* GAME_SCRIPT */", () => game);
await writeFile(new URL("server/index.js",output),bundled);
