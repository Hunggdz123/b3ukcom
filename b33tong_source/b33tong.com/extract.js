
const fs = require("fs");
const path = require("path");
const axios = require("axios");

const html = fs.readFileSync("index.html", "utf8");
const output = "extracted";

fs.mkdirSync(output, { recursive: true });

// Giải mã các JavaScript được nhúng Base64
const scripts = html.match(
  /src="data:text\/javascript;base64,([^"]+)"/g
) || [];

let decodedSources = [html];

scripts.forEach((tag, i) => {
  const base64 = tag.match(/base64,([^"]+)/)[1];
  const js = Buffer.from(base64, "base64").toString("utf8");

  const filename = path.join(output, `embedded-${i + 1}.js`);
  fs.writeFileSync(filename, js);

  decodedSources.push(js);
  console.log("Đã giải mã:", filename);
});

// Tìm các URL hình ảnh công khai
const combined = decodedSources.join("\n");
const urls = combined.match(/https?:\/\/[^\s"'<>\\]+/g) || [];

const images = [...new Set(urls)].filter(url =>
  /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(url)
);

async function downloadImages() {
  let count = 0;

  for (const url of images) {
    try {
      const parsed = new URL(url);

      if (!parsed.hostname.endsWith("wordpress.com")) continue;

      const filename = path.basename(parsed.pathname);
      const destination = path.join(output, "images", filename);

      fs.mkdirSync(path.dirname(destination), { recursive: true });

      const response = await axios.get(url, {
        responseType: "arraybuffer",
        timeout: 20000,
        headers: { "User-Agent": "Mozilla/5.0" }
      });

      fs.writeFileSync(destination, response.data);
      console.log("Đã tải ảnh:", filename);
      count++;
    } catch (error) {
      console.log("Không tải được:", url, error.message);
    }
  }

  console.log("\nHOÀN TẤT!");
  console.log("Số ảnh tải được:", count);
  console.log("Thư mục:", output);
}

downloadImages();
