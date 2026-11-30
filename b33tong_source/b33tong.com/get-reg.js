
const axios = require("axios");
const fs = require("fs");

async function main() {
    const url = "https://b33tong.com/reg";

    try {
        console.log("Đang tải trang đăng ký...");

        const response = await axios.get(url, {
            timeout: 30000,
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
            }
        });

        fs.mkdirSync("reg-source", { recursive: true });

        fs.writeFileSync(
            "reg-source/index.html",
            response.data,
            "utf8"
        );

        console.log("HTTP status:", response.status);
        console.log("Dung lượng HTML:", response.data.length);

        const title = response.data.match(
            /<title[^>]*>([\s\S]*?)<\/title>/i
        );

        console.log(
            "Tiêu đề:",
            title ? title[1].trim() : "Không tìm thấy"
        );

        console.log("Đã lưu: reg-source/index.html");

    } catch (error) {
        console.log("Lỗi:", error.message);

        if (error.response) {
            console.log("HTTP status:", error.response.status);
        }
    }
}

main();
