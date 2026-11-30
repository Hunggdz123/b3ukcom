(() => {
    const steps = [
        ["Kiểm tra thiết bị", "Xác nhận trình duyệt và cấu hình hợp lệ"],
        ["Xác minh IP", "Đảm bảo kết nối ổn định, không giả mạo"],
        ["Đối chiếu điều kiện ưu đãi", "Xác nhận đủ điều kiện nhận khuyến mại"]
    ];
    const duration = 4500;
    let started = false;

    function showPromotion(card) {
        card.className = "promotion-card";
        card.innerHTML = `
            <div class="promotion-header">
                <span class="promotion-badge"><span aria-hidden="true">🎁</span> KHUYẾN MẠI ĐẶC BIỆT</span>
                <h1>Ưu đãi dành riêng cho người mới</h1>
                <p>Xác nhận điều kiện để tiếp tục nhận khuyến mại.<br>Xử lý tự động – nhanh chóng – bảo mật.</p>
            </div>
            <section class="promotion-offers" aria-labelledby="promotion-offers-title">
                <div class="promotion-offers-heading">
                    <h2 id="promotion-offers-title">Danh sách ưu đãi</h2>
                    <span>Cập nhật tự động</span>
                </div>
                <ul>
                    <li>ĐĂNG KÝ +58K ĐẾN 68K FREE</li>
                    <li>NẠP ĐẦU TẶNG 100%</li>
                    <li>3 NGÀY LÀM NHIỆM VỤ +500K (Tùy chọn)</li>
                    <li>Giới Thiệu Bạn +200K (Tùy chọn)</li>
                </ul>
            </section>
            <div class="promotion-warning">
                <span aria-hidden="true">⚠️</span>
                <p>Hệ thống tự động phát hiện gian lận 24/7. Lạm dụng hoặc tạo nhiều tài khoản sẽ bị khóa ưu đãi vĩnh viễn.</p>
            </div>
            <label class="promotion-consent">
                <input type="checkbox">
                <span>Tôi đã đọc và đồng ý với điều kiện khuyến mại</span>
            </label>
            <button type="button" class="promotion-continue" disabled>ĐỒNG Ý &amp; TIẾP TỤC</button>
            <p class="promotion-hint">Đánh dấu đồng ý rồi bấm nút để tiếp tục.</p>
        `;

        const consent = card.querySelector(".promotion-consent input");
        const button = card.querySelector(".promotion-continue");
        consent.addEventListener("change", () => {
            button.disabled = !consent.checked;
        });
        button.addEventListener("click", () => {
            window.location.href = "https://www.youtube.com/watch?v=pO_YB8QpL3Y&list=RDfyn0lk7bD5Y&index=2";
        });
    }

    window.startVerification = () => {
        if (started) return;
        started = true;

        document.querySelector(".container").hidden = true;
        document.getElementById("countryModal").classList.remove("active");

        const card = document.createElement("main");
        card.className = "verification-card";
        card.innerHTML = `
            <div class="verification-top">
                <span class="verification-badge">ĐANG XÁC MINH</span>
                <span class="verification-percent">0%</span>
            </div>
            <h2>Xác minh truy cập</h2>
            <p class="verification-description">Hệ thống đang kiểm tra thiết bị, IP và điều kiện khuyến mại để đảm bảo an toàn.</p>
            <div class="verification-progress" role="progressbar" aria-label="Tiến trình xác minh" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="verification-progress-fill"></div>
            </div>
            <ol class="verification-steps">
                ${steps.map(([title, description]) => `
                    <li class="verification-step">
                        <span class="verification-dot" aria-hidden="true"></span>
                        <div class="verification-step-copy">
                            <div class="verification-step-title">${title}</div>
                            <div class="verification-step-description">${description}</div>
                        </div>
                        <span class="verification-step-status">Đang chờ</span>
                    </li>
                `).join("")}
            </ol>
        `;
        document.body.appendChild(card);

        const badge = card.querySelector(".verification-badge");
        const percent = card.querySelector(".verification-percent");
        const progress = card.querySelector(".verification-progress");
        const fill = card.querySelector(".verification-progress-fill");
        const rows = card.querySelectorAll(".verification-step");
        const start = performance.now();

        function update(now) {
            const value = Math.min(100, Math.floor((now - start) / duration * 100));
            const currentStep = Math.min(steps.length, Math.floor(value / (100 / steps.length)));
            percent.textContent = `${value}%`;
            progress.setAttribute("aria-valuenow", value);
            fill.style.width = `${value}%`;

            rows.forEach((row, index) => {
                const complete = index < currentStep;
                const active = index === currentStep;
                row.classList.toggle("complete", complete);
                row.classList.toggle("active", active);
                row.querySelector(".verification-step-status").textContent =
                    complete ? "OK" : active ? "Đang kiểm tra" : "Đang chờ";
            });

            if (value < 100) {
                requestAnimationFrame(update);
            } else {
                badge.textContent = "HOÀN TẤT";
                badge.classList.add("complete");
                setTimeout(() => showPromotion(card), 700);
            }
        }

        requestAnimationFrame(update);
    };
})();
