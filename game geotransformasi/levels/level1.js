const REFLECTION_LEVELS = [
    // Level 1: Refleksi terhadap Sumbu Y (Kiri - Kanan)
    {
        id: 6,
        title: "Level 1: Refleksi Sumbu Y",
        concept: "reflection",
        motifType: "diamond",
        instruction:
            "Buat 3 motif batik di kuadran I: (2, 1), (4, 1), dan (2, 3), lalu gunakan 'duplikat & refleksi terhadap Sumbu Y' untuk mencerminkannya ke kiri!",
        startCursor: { x: 2, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            // Kuadran I
            { x: 2, y: 1, angle: 0, scale: 1 },
            { x: 4, y: 1, angle: 0, scale: 1 },
            { x: 2, y: 3, angle: 0, scale: 1 },
            // Hasil refleksi Sumbu Y (x menjadi -x)
            { x: -2, y: 1, angle: 0, scale: 1 },
            { x: -4, y: 1, angle: 0, scale: 1 },
            { x: -2, y: 3, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "reflect_shape",
            "stamp_all_and_reflect",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif di (2, 1), geser x 2 lalu cap di (4, 1), lalu geser x -2 y 2 dan cap di (2, 3).",
            "Setelah 3 motif di kanan selesai, gunakan blok 'duplikat & refleksi terhadap Sumbu Y nilai 0'."
        ]
    },

    // Level 2: Refleksi terhadap Sumbu X (Atas - Bawah)
    {
        id: 7,
        title: "Level 2: Refleksi Sumbu X",
        concept: "reflection",
        motifType: "diamond",
        instruction:
            "Buat 3 motif batik berjajar di atas sumbu X: (-2, 2), (0, 4), dan (2, 2), lalu cerminkan ke bawah terhadap Sumbu X!",
        startCursor: { x: -2, y: 2, angle: 0, scale: 1 },
        targetStamps: [
            // Bagian atas
            { x: -2, y: 2, angle: 0, scale: 1 },
            { x: 0, y: 4, angle: 0, scale: 1 },
            { x: 2, y: 2, angle: 0, scale: 1 },
            // Hasil refleksi Sumbu X (y menjadi -y)
            { x: -2, y: -2, angle: 0, scale: 1 },
            { x: 0, y: -4, angle: 0, scale: 1 },
            { x: 2, y: -2, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "reflect_shape",
            "stamp_all_and_reflect",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Dari (-2, 2): cap motif, geser x 2 y 2, cap motif, geser x 2 y -2, cap motif.",
            "Gunakan blok 'duplikat & refleksi terhadap Sumbu X nilai 0' untuk menyalin pola ke bawah."
        ]
    },

    // Level 3: Refleksi terhadap Garis y = x
    {
        id: 8,
        title: "Level 3: Garis Diagonal y = x",
        concept: "reflection",
        motifType: "diamond",
        reflectionLine: { axis: "y=x", value: 0 },
        instruction:
            "Buat 3 motif batik di sebelah kanan bawah garis y = x: (2, 0), (4, 0), dan (4, 2), lalu duplikat & refleksi terhadap Garis y = x!",
        startCursor: { x: 2, y: 0, angle: 0, scale: 1 },
        targetStamps: [
            // Asal
            { x: 2, y: 0, angle: 0, scale: 1 },
            { x: 4, y: 0, angle: 0, scale: 1 },
            { x: 4, y: 2, angle: 0, scale: 1 },
            // Hasil refleksi y = x (x dan y bertukar)
            { x: 0, y: 2, angle: 0, scale: 1 },
            { x: 0, y: 4, angle: 0, scale: 1 },
            { x: 2, y: 4, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "reflect_shape",
            "stamp_all_and_reflect",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Cap motif di (2, 0), geser x 2 lalu cap di (4, 0), geser y 2 lalu cap di (4, 2).",
            "Tambahkan blok 'duplikat & refleksi terhadap Garis y = x nilai 0' di akhir."
        ]
    },

    // Level 4: Refleksi terhadap Garis x = 1
    {
        id: 9,
        title: "Level 4: Garis Vertikal x = 1",
        concept: "reflection",
        motifType: "diamond",
        reflectionLine: { axis: "x=a", value: 1 },
        instruction:
            "Buat 3 motif batik di kiri garis ungu x = 1: (-1, -2), (-1, 0), dan (-3, 0), lalu duplikat & refleksi terhadap Garis x = a dengan nilai 1!",
        startCursor: { x: -1, y: -2, angle: 0, scale: 1 },
        targetStamps: [
            // Asal (kiri garis x = 1)
            { x: -1, y: -2, angle: 0, scale: 1 },
            { x: -1, y: 0, angle: 0, scale: 1 },
            { x: -3, y: 0, angle: 0, scale: 1 },
            // Hasil refleksi x = 1 (x' = 2(1) - x)
            { x: 3, y: -2, angle: 0, scale: 1 },
            { x: 3, y: 0, angle: 0, scale: 1 },
            { x: 5, y: 0, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "reflect_shape",
            "stamp_all_and_reflect",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Dari (-1, -2): cap motif, geser y 2, cap motif, geser x -2, cap motif.",
            "Pilih 'Garis x = a' pada blok 'duplikat & refleksi', lalu ubah nilainya menjadi 1."
        ]
    },

    // Level 5: Simetri 4 Kuadran (Tantangan Utama Refleksi)
    {
        id: 10,
        title: "Level 5: Simetri 4 Kuadran",
        concept: "reflection",
        motifType: "diamond",
        instruction:
            "Buat 3 motif batik di kuadran I: (1, 1), (3, 1), dan (1, 3), lalu gunakan refleksi terhadap Sumbu Y dan Sumbu X agar pola memenuhi 4 kuadran!",
        startCursor: { x: 1, y: 1, angle: 0, scale: 1 },
        targetStamps: [
            // Kuadran I
            { x: 1, y: 1, angle: 0, scale: 1 },
            { x: 3, y: 1, angle: 0, scale: 1 },
            { x: 1, y: 3, angle: 0, scale: 1 },
            // Kuadran II
            { x: -1, y: 1, angle: 0, scale: 1 },
            { x: -3, y: 1, angle: 0, scale: 1 },
            { x: -1, y: 3, angle: 0, scale: 1 },
            // Kuadran IV
            { x: 1, y: -1, angle: 0, scale: 1 },
            { x: 3, y: -1, angle: 0, scale: 1 },
            { x: 1, y: -3, angle: 0, scale: 1 },
            // Kuadran III
            { x: -1, y: -1, angle: 0, scale: 1 },
            { x: -3, y: -1, angle: 0, scale: 1 },
            { x: -1, y: -3, angle: 0, scale: 1 }
        ],
        allowedBlocks: [
            "move_x",
            "move_y",
            "move_xy",
            "stamp_motif",
            "reflect_shape",
            "stamp_all_and_reflect",
            "repeat_times",
            "set_color"
        ],
        hints: [
            "Buat 3 motif di kuadran I: (1, 1), (3, 1), dan (1, 3).",
            "Gunakan 'duplikat & refleksi terhadap Sumbu Y', lalu lanjutkan dengan 'duplikat & refleksi terhadap Sumbu X'."
        ]
    }
];