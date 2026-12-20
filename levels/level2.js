const TRANSLATION_LEVELS = [
    // Level 1: Baris Horizontal
    {
        id: 1,
        title: "Level 1: Baris Horizontal",
        concept: "translation",
        motifType: "diamond",
        instruction:
            "Buat 1 baris horizontal berisi 5 motif batik ke kanan dari (-4, 0) hingga (4, 0) dengan jarak 2 satuan.",
        startCursor: { x: -4, y: 0, angle: 0, scale: 1 },
        targetStamps: [
            { x: -4, y: 0, angle: 0, scale: 1 },
            { x: -2, y: 0, angle: 0, scale: 1 },
            { x: 0, y: 0, angle: 0, scale: 1 },
            { x: 2, y: 0, angle: 0, scale: 1 },
            { x: 4, y: 0, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Gunakan blok 'ulangi 4 kali' berisi 'cap motif batik' dan 'geser x 2'.",
            "Tambahkan satu 'cap motif batik' lagi di luar perulangan untuk motif paling kanan."
        ]
    },

    // Level 2: Kolom Vertikal
    {
        id: 2,
        title: "Level 2: Kolom Vertikal",
        concept: "translation",
        motifType: "diamond",
        instruction:
            "Buat 1 kolom vertikal berisi 5 motif batik ke atas dari (0, -4) hingga (0, 4) dengan jarak 2 satuan.",
        startCursor: { x: 0, y: -4, angle: 0, scale: 1 },
        targetStamps: [
            { x: 0, y: -4, angle: 0, scale: 1 },
            { x: 0, y: -2, angle: 0, scale: 1 },
            { x: 0, y: 0, angle: 0, scale: 1 },
            { x: 0, y: 2, angle: 0, scale: 1 },
            { x: 0, y: 4, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Gunakan blok 'geser y 2' di dalam perulangan 'ulangi 4 kali'.",
            "Jangan lupa satu 'cap motif batik' terakhir di posisi paling atas (0, 4)."
        ]
    },

    // Level 3: Tangga Diagonal
    {
        id: 3,
        title: "Level 3: Tangga Diagonal",
        concept: "translation",
        motifType: "diamond",
        instruction:
            "Buat pola diagonal menanjak dari (-4, -4) menuju (4, 4) menggunakan geser x dan y sekaligus.",
        startCursor: { x: -4, y: -4, angle: 0, scale: 1 },
        targetStamps: [
            { x: -4, y: -4, angle: 0, scale: 1 },
            { x: -2, y: -2, angle: 0, scale: 1 },
            { x: 0, y: 0, angle: 0, scale: 1 },
            { x: 2, y: 2, angle: 0, scale: 1 },
            { x: 4, y: 4, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Gunakan blok 'geser x 2 y 2' untuk bergerak serong ke kanan atas.",
            "Ulangi 'cap motif batik' dan 'geser x 2 y 2' sebanyak 4 kali, lalu cap motif terakhir."
        ]
    },

    // Level 4: Pola Huruf L
    {
        id: 4,
        title: "Level 4: Pola Huruf L",
        concept: "translation",
        motifType: "diamond",
        instruction:
            "Buat pola batik berbentuk huruf L dari sudut (-4, 4) turun ke (-4, -4) lalu ke kanan hingga (4, -4).",
        startCursor: { x: -4, y: 4, angle: 0, scale: 1 },
        targetStamps: [
            { x: -4, y: 4, angle: 0, scale: 1 },
            { x: -4, y: 2, angle: 0, scale: 1 },
            { x: -4, y: 0, angle: 0, scale: 1 },
            { x: -4, y: -2, angle: 0, scale: 1 },
            { x: -4, y: -4, angle: 0, scale: 1 },
            { x: -2, y: -4, angle: 0, scale: 1 },
            { x: 0, y: -4, angle: 0, scale: 1 },
            { x: 2, y: -4, angle: 0, scale: 1 },
            { x: 4, y: -4, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Turun dulu dengan 'ulangi 4 kali' berisi 'cap motif batik' dan 'geser y -2'.",
            "Setelah sampai di (-4, -4), ulangi 4 kali 'cap motif batik' dan 'geser x 2', lalu tutup dengan 1 'cap motif batik'."
        ]
    },

    // Level 5: Pola Grid 4x4 (Tantangan Utama)
    {
        id: 5,
        title: "Level 5: Pola Grid 4×4",
        concept: "translation",
        motifType: "diamond",
        instruction:
            "Buat pola batik 4×4 di kuadran II! Gunakan perulangan dan blok 'duplikat semua motif' agar efisien.",
        startCursor: { x: -1, y: 1, angle: 0, scale: 1 },
        targetStamps: Array.from({ length: 16 }, (_, idx) => ({
            x: -1 - Math.floor(idx / 4) * 2,
            y: 1 + (idx % 4) * 2,
            angle: 0,
            scale: 1
        })),
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "stamp_all_and_move",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Buat 1 kolom vertikal terlebih dahulu (4 motif ke atas dengan jarak y = 2).",
            "Setelah 1 kolom jadi, gunakan 'ulangi 3 kali' berisi 'duplikat semua motif ke x -2 y 0'."
        ]
    }
];