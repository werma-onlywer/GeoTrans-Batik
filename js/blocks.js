Blockly.defineBlocksWithJsonArray([
    // --- KELOMPOK 1: GERAK & TRANSLASI ---
    {
        type: "move_x",
        message0: "geser x %1",
        args0: [
            {
                type: "field_number",
                name: "DX",
                value: 2
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 210,
        tooltip: "Menggeser motif batik secara horizontal (sumbu X).",
        helpUrl: ""
    },
    {
        type: "move_y",
        message0: "geser y %1",
        args0: [
            {
                type: "field_number",
                name: "DY",
                value: 2
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 210,
        tooltip: "Menggeser motif batik secara vertikal (sumbu Y).",
        helpUrl: ""
    },
    {
        type: "move_xy",
        message0: "geser x %1 y %2",
        args0: [
            {
                type: "field_number",
                name: "DX",
                value: 2
            },
            {
                type: "field_number",
                name: "DY",
                value: 0
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 210,
        tooltip: "Menggeser motif batik sekaligus pada arah sumbu X dan Y.",
        helpUrl: ""
    },

    // --- KELOMPOK 2: STEMPEL & DUPLIKASI POLA ---
    {
        type: "stamp_motif",
        message0: "cap motif batik",
        previousStatement: null,
        nextStatement: null,
        colour: 160,
        tooltip: "Meninggalkan jejak motif batik di posisi saat ini.",
        helpUrl: ""
    },
    {
        type: "stamp_all_and_move",
        message0: "duplikat semua motif ke x %1 y %2",
        args0: [
            {
                type: "field_number",
                name: "DX",
                value: -2
            },
            {
                type: "field_number",
                name: "DY",
                value: 0
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 185,
        tooltip: "Menggandakan seluruh jejak batik yang ada lalu menggesernya.",
        helpUrl: ""
    },
    {
        type: "stamp_all_and_reflect",
        message0: "duplikat & refleksi terhadap %1 nilai %2",
        args0: [
            {
                type: "field_dropdown",
                name: "AXIS",
                options: [
                    ["Sumbu X", "x"],
                    ["Sumbu Y", "y"],
                    ["Garis y = x", "y=x"],
                    ["Garis y = -x", "y=-x"],
                    ["Titik (0, 0)", "origin"],
                    ["Garis x = a", "x=a"],
                    ["Garis y = b", "y=b"]
                ]
            },
            {
                type: "field_number",
                name: "VALUE",
                value: 0
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 290,
        tooltip: "Menggandakan seluruh pola batik lalu mencerminkannya.",
        helpUrl: ""
    },
    {
        type: "stamp_all_and_rotate",
        message0: "duplikat & rotasi %1° arah %2 pusat x %3 y %4",
        args0: [
            {
                type: "field_dropdown",
                name: "ANGLE",
                options: [
                    ["90", "90"],
                    ["180", "180"],
                    ["270", "270"]
                ]
            },
            {
                type: "field_dropdown",
                name: "DIRECTION",
                options: [
                    ["Berlawanan jarum jam", "ccw"],
                    ["Searah jarum jam", "cw"]
                ]
            },
            {
                type: "field_number",
                name: "CX",
                value: 0
            },
            {
                type: "field_number",
                name: "CY",
                value: 0
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 30,
        tooltip: "Menggandakan seluruh pola batik lalu memutarnya terhadap titik pusat.",
        helpUrl: ""
    },

    // --- KELOMPOK 3: TRANSFORMASI TUNGGAL (REFLEKSI, ROTASI, DILATASI) ---
    {
        type: "reflect_shape",
        message0: "refleksi terhadap %1 nilai %2",
        args0: [
            {
                type: "field_dropdown",
                name: "AXIS",
                options: [
                    ["Sumbu X", "x"],
                    ["Sumbu Y", "y"],
                    ["Garis y = x", "y=x"],
                    ["Garis y = -x", "y=-x"],
                    ["Titik (0, 0)", "origin"],
                    ["Garis x = a", "x=a"],
                    ["Garis y = b", "y=b"]
                ]
            },
            {
                type: "field_number",
                name: "VALUE",
                value: 0
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 290,
        tooltip: "Mencerminkan motif batik terhadap sumbu, titik asal (0,0), atau garis x = a / y = b.",
        helpUrl: ""
    },
    {
        type: "rotate_shape",
        message0: "rotasi %1° arah %2 pusat x %3 y %4",
        args0: [
            {
                type: "field_dropdown",
                name: "ANGLE",
                options: [
                    ["90", "90"],
                    ["180", "180"],
                    ["270", "270"]
                ]
            },
            {
                type: "field_dropdown",
                name: "DIRECTION",
                options: [
                    ["Berlawanan jarum jam", "ccw"],
                    ["Searah jarum jam", "cw"]
                ]
            },
            {
                type: "field_number",
                name: "CX",
                value: 0
            },
            {
                type: "field_number",
                name: "CY",
                value: 0
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 30,
        tooltip: "Memutar motif batik terhadap titik pusat tertentu.",
        helpUrl: ""
    },
    {
        type: "dilate_shape",
        message0: "dilatasi skala %1 pusat x %2 y %3",
        args0: [
            {
                type: "field_number",
                name: "SCALE",
                value: 2
            },
            {
                type: "field_number",
                name: "CX",
                value: 0
            },
            {
                type: "field_number",
                name: "CY",
                value: 0
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 120,
        tooltip: "Memperbesar atau memperkecil motif batik terhadap titik pusat tertentu.",
        helpUrl: ""
    },

    // --- KELOMPOK 4: KONTROL & KREATIVITAS ---
    {
        type: "repeat_times",
        message0: "ulangi %1 kali %2 %3",
        args0: [
            {
                type: "field_number",
                name: "TIMES",
                value: 3,
                min: 1,
                max: 12
            },
            {
                type: "input_dummy"
            },
            {
                type: "input_statement",
                name: "DO"
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 45,
        tooltip: "Mengulangi urutan blok di dalamnya sejumlah kali tertentu.",
        helpUrl: ""
    },
    {
        type: "set_color",
        message0: "atur warna motif %1",
        args0: [
            {
                type: "field_colour",
                name: "COLOR",
                colour: "#4e2a1e"
            }
        ],
        previousStatement: null,
        nextStatement: null,
        colour: 330,
        tooltip: "Mengubah warna cap motif batik untuk berkreasi.",
        helpUrl: ""
    }
]);