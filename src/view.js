(function (app) {
    "use strict";

    const { readLoans, addLoan, getAvailability, updateLoanStatus } = app.state;

    const viewTitles = {
        dashboard: "Ringkasan",
        borrow: "Pinjam alat",
        records: "Daftar peminjaman",
        about: "Tentang"
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function navigate(viewName) {
        if (!viewTitles[viewName]) return;
        const current = document.querySelector(".view.active");
        if (current && current.id !== `view-${viewName}`) {
            current.classList.remove("active");
            const next = document.getElementById(`view-${viewName}`);
            next.classList.add("active");
            if (!reducedMotion.matches && typeof next.animate === "function") {
                next.animate(
                    [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
                    { duration: 300, easing: "cubic-bezier(.2,.7,.2,1)" }
                );
            }
        }
        document.querySelectorAll(".nav-button[data-view]").forEach(button => {
            if (button.dataset.view === viewName) button.setAttribute("aria-current", "page");
            else button.removeAttribute("aria-current");
        });
        document.getElementById("crumbCurrent").textContent = viewTitles[viewName];
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
    }

    function createLoanRow(loan, includeIdentity = false, withAction = false) {
        const row = document.createElement("tr");
        const cells = includeIdentity
            ? [loan.nama, loan.nim, loan.alat, formatLoanDate(loan.tanggal), loan.durasi]
            : [loan.nama, loan.alat, formatLoanDate(loan.tanggal)];

        cells.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = String(value);
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = loan.status === "Selesai" ? "badge rounded-pill text-bg-secondary" : "badge rounded-pill text-bg-warning";
        status.textContent = String(loan.status);
        statusCell.appendChild(status);
        row.appendChild(statusCell);

        if (withAction) {
            const actionCell = document.createElement("td");
            const button = document.createElement("button");
            button.type = "button";
            button.className = "btn btn-sm btn-outline-success";
            button.dataset.id = loan.created;
            button.dataset.next = loan.status === "Selesai" ? "Menunggu" : "Selesai";
            button.textContent = loan.status === "Selesai" ? "Pinjam lagi" : "Tandai dikembalikan";
            actionCell.appendChild(button);
            row.appendChild(actionCell);
        }
        return row;
    }

    function formatLoanDate(value) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Tanggal tidak valid";
        const date = new Date(`${value}T00:00:00`);
        if (Number.isNaN(date.getTime())) return "Tanggal tidak valid";
        return date.toLocaleDateString("id-ID", {
            day: "numeric", month: "short", year: "numeric"
        });
    }

    function renderLoanTable(tbodyId, loans, limit, includeIdentity) {
        const tbody = document.getElementById(tbodyId);
        tbody.replaceChildren();
        if (loans.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.className = "text-center text-body-secondary py-4";
            cell.colSpan = includeIdentity ? 7 : 4;
            cell.textContent = includeIdentity
                ? "Daftar masih kosong. Pengajuanmu akan tampil di sini."
                : "Belum ada pengajuan. Yuk, pinjam alat pertamamu!";
            row.appendChild(cell);
            tbody.appendChild(row);
            return;
        }
        loans.slice(0, limit).forEach(loan =>
            tbody.appendChild(createLoanRow(loan, includeIdentity, includeIdentity))
        );
    }

    function renderLoans() {
        const loans = readLoans();
        const currentMonth = new Date().toISOString().slice(0, 7);
        document.getElementById("activeCount").replaceChildren();
        document.getElementById("activeCount").append(
            document.createTextNode(String(loans.filter(loan => loan.status === "Menunggu").length))
        );
        const activeLabel = document.createElement("small");
        activeLabel.textContent = "alat";
        document.getElementById("activeCount").appendChild(activeLabel);

        document.getElementById("monthCount").replaceChildren();
        document.getElementById("monthCount").append(
            document.createTextNode(String(loans.filter(loan => typeof loan.created === "string" && loan.created.slice(0, 7) === currentMonth).length))
        );
        const monthLabel = document.createElement("small");
        monthLabel.textContent = "pengajuan";
        document.getElementById("monthCount").appendChild(monthLabel);

        const availability = getAvailability(loans);
        const ready = document.getElementById("readyCount");
        ready.replaceChildren(document.createTextNode(String(availability.reduce((sum, item) => sum + item.tersedia, 0))));
        const readyLabel = document.createElement("small");
        readyLabel.textContent = "peralatan";
        ready.appendChild(readyLabel);
        renderCatalog(availability);
        syncAlatOptions(availability);

        renderLoanTable("recentRows", loans, 4, false);
        renderLoanTable("allRows", loans, 500, true);
    }

    function stockLabel(item) {
        if (item.tersedia === 0) return "Habis dipinjam";
        return `${item.tersedia} dari ${item.stok} tersedia`;
    }

    function renderCatalog(availability) {
        const grid = document.getElementById("catalogGrid");
        grid.replaceChildren();
        availability.forEach(item => {
            const tone = item.tersedia === 0 ? "danger" : item.tersedia === 1 ? "warning" : "success";
            const col = document.createElement("div");
            col.className = "col";
            const card = document.createElement("div");
            card.className = "card h-100" + (item.tersedia === 0 ? " opacity-75" : "");
            if (item.gambar) {
                const photo = document.createElement("img");
                photo.className = "card-img-top";
                photo.src = item.gambar;
                photo.alt = "";
                photo.addEventListener("error", () => {
                    console.warn("Gambar katalog tidak dapat dimuat:", item.gambar);
                    photo.remove();
                });
                card.append(photo);
            }
            const body = document.createElement("div");
            body.className = "card-body d-flex flex-column gap-2 p-3";
            const title = document.createElement("h3");
            title.className = "h6 card-title mb-0";
            title.textContent = item.nama;
            const label = document.createElement("span");
            label.className = `small fw-semibold text-${tone === "warning" ? "warning-emphasis" : tone}`;
            label.textContent = stockLabel(item);
            const progress = document.createElement("div");
            progress.className = "progress";
            progress.style.height = "6px";
            progress.setAttribute("role", "progressbar");
            progress.setAttribute("aria-label", `Ketersediaan ${item.nama}`);
            progress.setAttribute("aria-valuemin", "0");
            progress.setAttribute("aria-valuemax", String(item.stok));
            progress.setAttribute("aria-valuenow", String(item.tersedia));
            const fill = document.createElement("div");
            fill.className = `progress-bar bg-${tone}`;
            fill.style.width = `${Math.round((item.tersedia / item.stok) * 100)}%`;
            progress.appendChild(fill);
            const action = document.createElement("button");
            action.type = "button";
            action.className = "btn btn-sm btn-outline-success mt-auto";
            action.dataset.alat = item.nama;
            action.disabled = item.tersedia === 0;
            action.textContent = item.tersedia === 0 ? "Habis" : "Pinjam";
            body.append(title, label, progress, action);
            card.append(body);
            col.append(card);
            grid.appendChild(col);
        });
    }

    function syncAlatOptions(availability) {
        const byName = new Map(availability.map(item => [item.nama, item]));
        document.querySelectorAll("#jenisAlat option").forEach(option => {
            const item = byName.get(option.value || option.textContent.split(" - ")[0]);
            if (!item) return;
            option.value = item.nama;
            option.textContent = `${item.nama} - ${item.tersedia === 0 ? "habis" : item.tersedia + " tersedia"}`;
            option.disabled = item.tersedia === 0;
        });
    }

    function setError(input, messageId, invalid) {
        input.setAttribute("aria-invalid", String(invalid));
        input.classList.toggle("is-invalid", invalid);
    }

    function showToast(message) {
        const toast = document.getElementById("toast");
        document.getElementById("toastBody").textContent = message;
        if (window.bootstrap && window.bootstrap.Toast) {
            window.bootstrap.Toast.getOrCreateInstance(toast, { delay: 2800 }).show();
            return;
        }
        toast.classList.add("show");
        window.setTimeout(() => toast.classList.remove("show"), 2800);
    }

    function animateProgress() {
        const bar = document.getElementById("progressBar");
        if (reducedMotion.matches) {
            bar.style.width = "100%";
            return Promise.resolve();
        }
        return new Promise(resolve => {
            const start = performance.now();
            const duration = 850;
            function frame(now) {
                const progress = Math.min((now - start) / duration, 1);
                bar.style.width = `${Math.round(progress * 100)}%`;
                if (progress < 1) requestAnimationFrame(frame);
                else resolve();
            }
            requestAnimationFrame(frame);
        });
    }

    function initApp() {
        const dateField = document.getElementById("tanggalPinjam");
        const today = new Date();
        const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
        dateField.min = localDate;
        dateField.value = localDate;
        document.getElementById("todayDate").textContent =
            new Intl.DateTimeFormat("id-ID", { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(today);

        document.querySelectorAll(".nav-button[data-view]").forEach(button =>
            button.addEventListener("click", () => navigate(button.dataset.view))
        );
        document.querySelectorAll("[data-go]").forEach(button =>
            button.addEventListener("click", () => navigate(button.dataset.go))
        );

        document.getElementById("catalogGrid").addEventListener("click", event => {
            const card = event.target.closest("button[data-alat]");
            if (!card || card.disabled) return;
            const select = document.getElementById("jenisAlat");
            select.value = card.dataset.alat;
            setError(select, "errAlat", false);
            navigate("borrow");
            document.getElementById("namaLengkap").focus({ preventScroll: true });
            showToast(`${card.dataset.alat} dipilih. Lengkapi datamu.`);
        });

        document.getElementById("allRows").addEventListener("click", event => {
            const button = event.target.closest("button[data-id]");
            if (!button) return;
            if (!updateLoanStatus(button.dataset.id, button.dataset.next)) {
                showToast("Status gagal diubah. Coba lagi.");
                return;
            }
            renderLoans();
            showToast(button.dataset.next === "Selesai"
                ? "Alat dikembalikan. Stok bertambah."
                : "Peminjaman dibuka kembali.");
        });

        const form = document.getElementById("borrowForm");
        const nama = document.getElementById("namaLengkap");
        const nim = document.getElementById("idIdentitas");
        const alat = document.getElementById("jenisAlat");
        const tanggal = document.getElementById("tanggalPinjam");
        const btnSubmit = document.getElementById("btnSubmit");

        form.addEventListener("submit", async event => {
            event.preventDefault();
            const validNama = nama.value.trim().length > 0;
            const validNim = /^\d{10,16}$/.test(nim.value.trim());
            const chosen = getAvailability().find(item => item.nama === alat.value);
            const validAlat = alat.value !== "" && (!chosen || chosen.tersedia > 0);
            document.getElementById("errAlat").textContent = alat.value !== ""
                ? "Alat ini sedang habis dipinjam. Pilih alat lain."
                : "Silakan pilih peralatan terlebih dahulu.";
            const validTanggal = tanggal.value !== "" && tanggal.value >= localDate;
            setError(nama, "errNama", !validNama);
            setError(nim, "errId", !validNim);
            setError(alat, "errAlat", !validAlat);
            setError(tanggal, "errTanggal", !validTanggal);
            if (!validNama || !validNim || !validAlat || !validTanggal) {
                form.querySelector('[aria-invalid="true"]').focus();
                if (!reducedMotion.matches && typeof form.animate === "function") {
                    form.animate(
                        [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(-4px)" }, { transform: "translateX(0)" }],
                        { duration: 280, easing: "ease-out" }
                    );
                }
                return;
            }
            btnSubmit.disabled = true;
            btnSubmit.textContent = "Mengirim pengajuan…";
            await animateProgress();
            try {
                addLoan({
                    nama: nama.value.trim(),
                    nim: nim.value.trim(),
                    alat: alat.value,
                    tanggal: tanggal.value,
                    durasi: document.getElementById("durasi").value,
                    status: "Menunggu",
                    created: new Date().toISOString()
                });
            } catch (error) {
                console.error("Gagal menyimpan data peminjaman.", error);
                showToast("Data tidak dapat disimpan di browser ini. Coba lagi.");
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = 'Kirim pengajuan <svg class="icon"><use href="#i-plus"></use></svg>';
                document.getElementById("progressBar").style.width = "0";
                return;
            }
            renderLoans();
            navigate("dashboard");
            form.reset();
            dateField.value = localDate;
            document.getElementById("progressBar").style.width = "0";
            btnSubmit.disabled = false;
            btnSubmit.innerHTML = 'Kirim pengajuan <svg class="icon"><use href="#i-plus"></use></svg>';
            showToast("Pengajuan berhasil dikirim. Terima kasih!");
            navigate("records");
        });

        nama.addEventListener("input", () => setError(nama, "errNama", false));
        nim.addEventListener("input", () => {
            nim.value = nim.value.replace(/\D/g, "").slice(0, 16);
            setError(nim, "errId", false);
        });
        alat.addEventListener("change", () => setError(alat, "errAlat", false));
        tanggal.addEventListener("change", () => setError(tanggal, "errTanggal", false));
        renderLoans();
    }

    app.view = { viewTitles, navigate, createLoanRow, renderLoans, setError, showToast, initApp };
})(window.RuangStudio = window.RuangStudio || {});
