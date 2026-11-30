
const axios = require("axios");
const fs = require("fs");

async function main() {
    const url = "https://b33tong.com/khuyenmai";

    try {
        console.log("Đang tải trang khuyến mãi...");

        const response = await axios.get(url, {
            timeout: 30000,
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
            }
        });

        const html = response.data;

        fs.mkdirSync("khuyenmai-source", { recursive: true });

        fs.writeFileSync(
            "khuyenmai-source/index.html",
            html,
            "utf8"
        );

        console.log("HTTP status:", response.status);
        console.log("Đã lưu HTML:", html.length, "ký tự");

        const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        console.log("Tiêu đề:", title ? title[1].trim() : "Không tìm thấy");

        const scripts = [...html.matchAll(/<script[^>]+src=["']([^"']+)/gi)]
            .map(match => match[1]);

        const styles = [...html.matchAll(/<link[^>]+href=["']([^"']+\.css[^"']*)/gi)]
            .map(match => match[1]);

        console.log("\nCác file JavaScript:");
        scripts.forEach(item => console.log(item));

        console.log("\nCác file CSS:");
        styles.forEach(item => console.log(item));

        console.log("\nHOÀN TẤT - Kiểm tra thư mục khuyenmai-source");
    } catch (error) {
        console.log("Không tải được trang:", error.message);

        if (error.response) {
            console.log("HTTP status:", error.response.status);
            console.log("Nội dung phản hồi:", String(error.response.data).slice(0, 1000));
        }
    }
}

main();
