import { cp, mkdir, readFile, writeFile } from "node:fs/promises";

const site = await readFile("index.html", "utf8");
const main = /(<main\b[^>]*>)[\s\S]*?(<\/main>)/;
const origin = "https://taiwan-civic-watch.vercel.app";
const pages = [
  ["cities", "縣市總覽", "瀏覽全台 22 縣市的首長與政見收錄資訊。"],
  ["cases", "政見與政策", "依縣市、任期與議題查找政見及政策，對照原始來源與查證時間軸。"],
  ["daily", "每日查證", "查看政見觀測站的每日查證範圍、新增紀錄與待查項目。"],
  ["method", "查證方法", "了解政見觀測站如何核對政見原文、政策里程碑與任期。"]
];

await mkdir("dist", { recursive: true });
await cp("assets", "dist/assets", { recursive: true });
await writeFile("dist/index.html", site);

for (const [page, title, description] of pages) {
  const content = await readFile(`pages/${page}.html`, "utf8");
  const path = `/${page}/`;
  const heading = `${title}｜政見觀測站`;
  const html = site
    .replace(main, (_, open, close) =>
      `${open}\n${content.trimEnd().split("\n").map((line) => line ? "    " + line : line).join("\n")}\n  ${close}`)
    .replace('<body id="top" data-page="home">', `<body id="top" data-page="${page}">`)
    .replace(`<a href="${path}">${title}</a>`, `<a href="${path}" aria-current="page">${title}</a>`)
    .replace(/<title>[^<]+<\/title>/, `<title>${heading}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]+/, `$1${heading}`)
    .replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]+/g, `$1${description}`)
    .replace(/(<(?:meta property="og:url" content|link rel="canonical" href)=")[^"]+/g, `$1${origin}${path}`);
  await mkdir(`dist/${page}`, { recursive: true });
  await writeFile(`dist/${page}/index.html`, html);
}
