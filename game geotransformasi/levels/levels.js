const LEVELS = [
    ...(typeof TRANSLATION_LEVELS !== "undefined" ? TRANSLATION_LEVELS : []),
    ...(typeof REFLECTION_LEVELS !== "undefined" ? REFLECTION_LEVELS : []),
    ...(typeof ROTATION_LEVELS !== "undefined" ? ROTATION_LEVELS : []),
    ...(typeof DILATION_LEVELS !== "undefined" ? DILATION_LEVELS : [])
];