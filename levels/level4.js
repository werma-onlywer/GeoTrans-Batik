const DILATION_LEVELS = [
    // Level 1: Pembesaran (k = 2) Pusat (0, 0)
    {
        id: 16,
        title: "Level 1: Pembesaran 2×",
        concept: "dilation",
        motifType: "diamond",
        instruction:
            "Cap motif di (2, 1), lalu gunakan blok 'duplikat & dilatasi' dengan skala 2 terhadap pusat (0, 0) sehingga muncul bayangan di (4, 2) dengan ukuran 2× lebih besar!",
        startCursor: { x: 2, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            { x: 2, y: 1, angle: 0, scale: 1 },
            { x: 4, y: 2, angle: 0, scale: 2 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "dilate_shape",
            "stamp_all_and_dilate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Letakkan blok 'cap motif batik' di posisi awal (2, 1).",
            "Tambahkan blok 'duplikat & dilatasi skala 2 pusat (0, 0)' di bawahnya."
        ]
    },

    // Level 2: Pengecilan (k = 0.5) Pusat (0, 0)
    {
        id: 17,
        title: "Level 2: Pengecilan 0.5×",
        concept: "dilation",
        motifType: "diamond",
        instruction:
            "Buat 2 motif di (6, 2) dan (4, 6), lalu duplikat & dilatasi dengan skala 0.5 terhadap pusat (0, 0) agar muncul pola versi kecil di (3, 1) dan (2, 3)!",
        startCursor: { x: 6, y: 2, angle: 0, scale: 1 },
        targetStamps: [
            // Asal (ukuran normal)
            { x: 6, y: 2, angle: 0, scale: 1 },
            { x: 4, y: 6, angle: 0, scale: 1 },
            // Hasil dilatasi k = 0.5
            { x: 3, y: 1, angle: 0, scale: 0.5 },
            { x: 2, y: 3, angle: 0, scale: 0.5 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "dilate_shape",
            "stamp_all_and_dilate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif di (6, 2), geser x -2 y 4, lalu cap motif di (4, 6).",
            "Gunakan blok 'duplikat & dilatasi skala 0.5 pusat (0, 0)'."
        ]
    },

    // Level 3: Pembesaran (k = 3) di Kuadran II
    {
        id: 18,
        title: "Level 3: Pembesaran 3×",
        concept: "dilation",
        motifType: "diamond",
        instruction:
            "Cap motif di (-2, 1), lalu gunakan blok 'duplikat & dilatasi' dengan skala 3 terhadap pusat (0, 0) menuju (-6, 3)!",
        startCursor: { x: -2, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            { x: -2, y: 1, angle: 0, scale: 1 },
            { x: -6, y: 3, angle: 0, scale: 3 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "dilate_shape",
            "stamp_all_and_dilate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif pertama di (-2, 1).",
            "Gunakan blok 'duplikat & dilatasi skala 3 pusat (0, 0)'."
        ]
    },

    // Level 4: Dilatasi dengan Faktor Skala Negatif (k = -2)
    {
        id: 19,
        title: "Level 4: Skala Negatif (-2×)",
        concept: "dilation",
        motifType: "diamond",
        instruction:
            "Cap motif di (2, 1), lalu gunakan blok 'duplikat & dilatasi' dengan skala -2 terhadap pusat (0, 0)! Perhatikan motif berbalik ke kuadran III di (-4, -2).",
        startCursor: { x: 2, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            { x: 2, y: 1, angle: 0, scale: 1 },
            { x: -4, y: -2, angle: 0, scale: -2 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "dilate_shape",
            "stamp_all_and_dilate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif pertama di (2, 1).",
            "Pilih skala -2 pada blok 'duplikat & dilatasi' dengan pusat (0, 0)."
        ]
    },

    // Level 5: Dilatasi Berantai (Tantangan Utama)
    {
        id: 20,
        title: "Level 5: Pola Berantai 1→2→4",
        concept: "dilation",
        motifType: "diamond",
        instruction:
            "Cap motif di (2, 1), lalu gunakan 'duplikat & dilatasi skala 2 pusat (0, 0)' secara berulang agar tercipta pola membesar di (2, 1), (4, 2), dan (8, 4)!",
        startCursor: { x: 2, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            { x: 2, y: 1, angle: 0, scale: 1 },
            { x: 4, y: 2, angle: 0, scale: 2 },
            { x: 8, y: 4, angle: 0, scale: 4 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "dilate_shape",
            "stamp_all_and_dilate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif pertama di (2, 1).",
            "Gunakan blok 'ulangi 2 kali' berisi 'duplikat & dilatasi skala 2 pusat (0, 0)'."
        ]
    }
];