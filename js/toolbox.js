function createToolbox(allowedBlocks = []) {
    const categories = [];

    function buildCategory(name, colour, blockTypes) {
        const contents = blockTypes
            .filter((type) => allowedBlocks.includes(type))
            .map((type) => ({
                kind: "block",
                type: type
            }));

        if (contents.length > 0) {
            categories.push({
                kind: "category",
                name: name,
                colour: colour,
                contents: contents
            });
        }
    }

    buildCategory("Translasi", 210, [
        "move_x",
        "move_y",
        "move_xy"
    ]);

    buildCategory("Refleksi", 290, [
        "reflect_shape",
        "stamp_all_and_reflect"
    ]);

    buildCategory("Rotasi", 30, [
        "rotate_shape",
        "stamp_all_and_rotate"
    ]);

    buildCategory("Dilatasi", 120, [
        "dilate_shape"
    ]);

    buildCategory("Pola & Kontrol", 45, [
        "stamp_motif",
        "stamp_all_and_move",
        "repeat_times",
        "set_color"
    ]);

    return {
        kind: "categoryToolbox",
        contents: categories
    };
}