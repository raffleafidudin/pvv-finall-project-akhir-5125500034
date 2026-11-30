(function (app) {
    "use strict";

    const LOAN_STORAGE_KEY = "ruangStudioLoans:v1";

    const CATALOG = [
        { nama: "Kamera Sony A6400", gambar: "assets/alat/kamera-sony-a6400.jpg", stok: 3 },
        { nama: "Set Lampu Studio Godox", gambar: "assets/alat/set-lampu-studio-godox.jpg", stok: 2 },
        { nama: "Mikrofon Clip-on Wireless", gambar: "assets/alat/mikrofon-clip-on-wireless.jpg", stok: 3 },
        { nama: "Lensa Nikon AF-S 50mm f/1.8G", gambar: "assets/alat/lensa-nikon-af-s-50mm-f-1-8g.jpg", stok: 2 },
        { nama: "Background foto", gambar: "assets/alat/background-foto.jpg", stok: 2 }
    ];

    function isValidLoan(value) {
        return value && typeof value === "object"
            && typeof value.nama === "string"
            && typeof value.nim === "string"
            && typeof value.alat === "string"
            && typeof value.tanggal === "string"
            && typeof value.durasi === "string"
            && typeof value.status === "string"
            && typeof value.created === "string";
    }

    function readLoans() {
        try {
            const stored = localStorage.getItem(LOAN_STORAGE_KEY);
            if (!stored) return [];
            const data = JSON.parse(stored);
            if (!Array.isArray(data)) return [];
            return data.filter(isValidLoan).slice(0, 500).map(loan => ({
                nama: loan.nama.slice(0, 100),
                nim: loan.nim.slice(0, 16),
                alat: loan.alat.slice(0, 100),
                tanggal: loan.tanggal.slice(0, 10),
                durasi: loan.durasi.slice(0, 20),
                status: loan.status === "Selesai" ? "Selesai" : "Menunggu",
                created: loan.created.slice(0, 30)
            }));
        } catch (error) {
            console.error("Gagal membaca data peminjaman lokal.", error);
            return [];
        }
    }

    function saveLoans(loans) {
        try {
            localStorage.setItem(LOAN_STORAGE_KEY, JSON.stringify(loans));
            return true;
        } catch (error) {
            console.error("Gagal menyimpan data peminjaman lokal.", error);
            return false;
        }
    }

    function addLoan(loan) {
        const loans = readLoans();
        loans.unshift(loan);
        if (!saveLoans(loans)) throw new Error("Penyimpanan browser gagal.");
        return loans;
    }

    function resetLoans() {
        try {
            localStorage.removeItem(LOAN_STORAGE_KEY);
            return true;
        } catch (error) {
            console.error("Gagal menghapus data peminjaman lokal.", error);
            return false;
        }
    }

    function getAvailability(loans = readLoans()) {
        return CATALOG.map(item => {
            const dipinjam = loans.filter(loan => loan.status === "Menunggu" && loan.alat === item.nama).length;
            return { nama: item.nama, gambar: item.gambar, stok: item.stok, dipinjam, tersedia: Math.max(0, item.stok - dipinjam) };
        });
    }

    function updateLoanStatus(created, status) {
        const loans = readLoans();
        const target = loans.find(loan => loan.created === created);
        if (!target) return false;
        target.status = status === "Selesai" ? "Selesai" : "Menunggu";
        return saveLoans(loans);
    }

    app.state = { LOAN_STORAGE_KEY, CATALOG, readLoans, saveLoans, addLoan, resetLoans, getAvailability, updateLoanStatus };
})(window.RuangStudio = window.RuangStudio || {});
