const ROTATION_LEVELS = [
    // Level 1: Rotasi 90° di Pusat (0, 0)
    {
        id: 11,
        title: "Level 1: Rotasi 90°",
        concept: "rotation",
        motifType: "diamond",
        instruction:
            "Cap motif di (4, 1), lalu gunakan blok 'duplikat & rotasi' sebesar 90° terhadap pusat (0, 0)! Perhatikan bagaimana (4, 1) berpindah ke (-1, 4).",
        startCursor: { x: 4, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            { x: 4, y: 1, angle: 0, scale: 1 },
            { x: -1, y: 4, angle: 90, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "rotate_shape",
            "stamp_all_and_rotate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Letakkan blok 'cap motif batik' di posisi awal (4, 1).",
            "Tambahkan blok 'duplikat & rotasi 90° pusat (0, 0)' di bawahnya."
        ]
    },

    // Level 2: Rotasi 180° di Pusat (0, 0)
    {
        id: 12,
        title: "Level 2: Rotasi 180°",
        concept: "rotation",
        motifType: "diamond",
        instruction:
            "Buat 2 motif di (3, 1) dan (5, 2), lalu duplikat & rotasi 180° terhadap pusat (0, 0) menuju (-3, -1) dan (-5, -2)!",
        startCursor: { x: 3, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            // Asal (Kuadran I)
            { x: 3, y: 1, angle: 0, scale: 1 },
            { x: 5, y: 2, angle: 0, scale: 1 },
            // Hasil rotasi 180° (Kuadran III)
            { x: -3, y: -1, angle: 180, scale: 1 },
            { x: -5, y: -2, angle: 180, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "rotate_shape",
            "stamp_all_and_rotate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif di (3, 1), geser x 2 y 1, lalu cap motif lagi di (5, 2).",
            "Gunakan blok 'duplikat & rotasi 180° pusat (0, 0)'."
        ]
    },

    // Level 3: Rotasi 270° di Pusat (0, 0)
    {
        id: 13,
        title: "Level 3: Rotasi 270°",
        concept: "rotation",
        motifType: "diamond",
        instruction:
            "Buat 2 motif di (-1, 3) dan (-2, 5), lalu duplikat & rotasi 270° terhadap pusat (0, 0) ke kuadran I!",
        startCursor: { x: -1, y: 3, angle: 0, scale: 1 },
        targetStamps: [
            // Asal (Kuadran II)
            { x: -1, y: 3, angle: 0, scale: 1 },
            { x: -2, y: 5, angle: 0, scale: 1 },
            // Hasil rotasi 270° (Kuadran I): (x, y) -> (y, -x)
            { x: 3, y: 1, angle: 270, scale: 1 },
            { x: 5, y: 2, angle: 270, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "rotate_shape",
            "stamp_all_and_rotate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif di (-1, 3), geser x -1 y 2, lalu cap motif di (-2, 5).",
            "Tambahkan blok 'duplikat & rotasi 270° pusat (0, 0)'."
        ]
    },

    // Level 4: Pola Bintang 4 Arah (Tidak di Sumbu)
    {
        id: 14,
        title: "Level 4: Bintang 4 Arah",
        concept: "rotation",
        motifType: "diamond",
        instruction:
            "Cap motif di (3, 1), lalu ulangi 'duplikat & rotasi 90°' sebanyak 3 kali terhadap pusat (0, 0) agar memenuhi keempat kuadran!",
        startCursor: { x: 3, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            { x: 3, y: 1, angle: 0, scale: 1 },    // 0°   (Kuadran I)
            { x: -1, y: 3, angle: 90, scale: 1 },  // 90°  (Kuadran II)
            { x: -3, y: -1, angle: 180, scale: 1 }, // 180° (Kuadran III)
            { x: 1, y: -3, angle: 270, scale: 1 }  // 270° (Kuadran IV)
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "rotate_shape",
            "stamp_all_and_rotate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif pertama di (3, 1).",
            "Gunakan blok 'ulangi 3 kali' yang berisi 'duplikat & rotasi 90° pusat (0, 0)'."
        ]
    },

    // Level 5: Pola Kincir Batik (Tantangan Utama Rotasi)
    {
        id: 15,
        title: "Level 5: Kincir Batik",
        concept: "rotation",
        motifType: "diamond",
        instruction:
            "Buat 1 lengan kincir di (2, 1) dan (4, 3), lalu gunakan perulangan dan rotasi 90° pusat (0, 0) untuk membentuk pola kincir batik 4 lengan!",
        startCursor: { x: 2, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            // Lengan 1 (0°)
            { x: 2, y: 1, angle: 0, scale: 1 },
            { x: 4, y: 3, angle: 0, scale: 1 },
            // Lengan 2 (90°)
            { x: -1, y: 2, angle: 90, scale: 1 },
            { x: -3, y: 4, angle: 90, scale: 1 },
            // Lengan 3 (180°)
            { x: -2, y: -1, angle: 180, scale: 1 },
            { x: -4, y: -3, angle: 180, scale: 1 },
            // Lengan 4 (270°)
            { x: 1, y: -2, angle: 270, scale: 1 },
            { x: 3, y: -4, angle: 270, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "rotate_shape",
            "stamp_all_and_rotate",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Mulai dari (2, 1): cap motif, geser x 2 y 2, lalu cap motif lagi di (4, 3).",
            "Setelah 1 lengan selesai, ulangi 3 kali 'duplikat & rotasi 90° pusat (0, 0)' atau gabungkan dengan 'duplikat & rotasi 180°'."
        ]
    }
];