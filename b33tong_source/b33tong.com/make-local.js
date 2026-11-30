
const fs = require("fs");
const path = require("path");

console.log("Đang xử lý website...");

// Kiểm tra file JS gốc
const sourceFile = "extracted/embedded-1.js";

if (!fs.existsSync(sourceFile)) {
    console.error("Không tìm thấy:", sourceFile);
    process.exit(1);
}

// Đọc mã nguồn giao diện
let js = fs.readFileSync(sourceFile, "utf8");

// Hiển thị tên B33 thay cho địa chỉ máy chủ cục bộ.
js = js.replace("window.location.hostname", '"B33"');

// Chuyển đường dẫn ảnh online thành ảnh local
js = js.replace(
    /https:\/\/spacexlink\.wordpress\.com\/wp-content\/uploads\/\d{4}\/\d{2}\/([^"'\\\s]+)/g,
    (url, filename) => {
        const name = path.basename(filename);
        const localPath = `./extracted/images/${name}`;
        const fullPath = path.join("extracted", "images", name);

        if (fs.existsSync(fullPath)) {
            console.log("Đã liên kết ảnh:", name);
            return localPath;
        }

        console.log("Thiếu ảnh:", name);
        return url;
    }
);

// Hiển thị màn hình xác minh khi chọn quốc gia trong bản local.
js = js.replace(
    /(?:window\.)?location(?:\.href)?\s*=\s*["']\/khuyenmai["']/g,
    "window.startVerification()"
);

// Ghi file JS dành cho bản local
fs.writeFileSync("local-preview.js", js, "utf8");

// Tạo file HTML để mở giao diện
const html = `<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CONGTONG - Local Preview</title>
    <link rel="stylesheet" href="./verification.css">
</head>
<body>
    <script src="./local-preview.js"></script>
    <script src="./verification.js"></script>
</body>
</html>`;

fs.writeFileSync("preview.html", html, "utf8");

console.log("--------------------------------");
console.log("HOÀN TẤT!");
console.log("Đã tạo: local-preview.js");
console.log("Đã tạo: preview.html");
console.log("--------------------------------");
