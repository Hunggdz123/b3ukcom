
const axios = require("axios");
const cheerio = require("cheerio");
const fs = require("fs");
const path = require("path");

const START_URL = "https://b33tong.com/";
const DOMAIN = new URL(START_URL).hostname;
const OUTPUT = "b33tong_source";

const visited = new Set();
const queue = [START_URL];

function localPath(url) {
    const u = new URL(url);
    let pathname = decodeURIComponent(u.pathname);

    if (pathname.endsWith("/")) pathname += "index.html";
    else if (!path.extname(pathname)) pathname += "/index.html";

    return path.join(OUTPUT, u.hostname, pathname);
}

function saveFile(file, data) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, data);
}

async function download(url) {
    try {
        const response = await axios.get(url, {
            responseType: "arraybuffer",
            timeout: 20000,
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const file = localPath(url);
        saveFile(file, response.data);

        console.log("Đã tải:", url);

        const type = response.headers["content-type"] || "";

        if (!type.includes("text/html")) return;

        const html = Buffer.from(response.data).toString("utf8");
        const $ = cheerio.load(html);

        const assets = [];

        $("img[src], script[src], link[href], source[src]").each((_, el) => {
            const attr = el.name === "link" ? "href" : "src";
            const value = $(el).attr(attr);

            if (!value || value.startsWith("data:")) return;

            try {
                const absolute = new URL(value, url);

                if (absolute.protocol.startsWith("http")) {
                    assets.push(absolute.href);
                }
            } catch {}
        });

        $("a[href]").each((_, el) => {
            try {
                const link = new URL($(el).attr("href"), url);

                if (
                    link.hostname === DOMAIN &&
                    link.protocol.startsWith("http") &&
                    !link.hash
                ) {
                    assets.push(link.href);
                }
            } catch {}
        });

        for (const asset of assets) {
            if (!visited.has(asset)) queue.push(asset);
        }

    } catch (error) {
        console.log("Lỗi:", url, error.message);
    }
}

(async () => {
    while (queue.length && visited.size < 300) {
        const url = queue.shift();

        if (visited.has(url)) continue;
        visited.add(url);

        await download(url);
    }

    console.log("\nHOÀN TẤT!");
    console.log("Số URL đã xử lý:", visited.size);
    console.log("Thư mục:", OUTPUT);
})();
