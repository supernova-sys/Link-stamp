var INK = "#14120f";

// Build one cat face.
function face(options) {
    var eyes;

    // Draw sleepy eyes or open eyes.
    if (options.sleepy) {
        eyes = '<path d="M28 54 Q35 60 42 54 M58 54 Q65 60 72 54" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>';
    } else {
        eyes =
            '<circle cx="35" cy="53" r="7.5" fill="' + options.eye + '" stroke="' + INK + '" stroke-width="3"/>' +
            '<circle cx="65" cy="53" r="7.5" fill="' + options.eye + '" stroke="' + INK + '" stroke-width="3"/>' +
            '<ellipse cx="35" cy="53" rx="2.2" ry="5" fill="' + INK + '"/>' +
            '<ellipse cx="65" cy="53" rx="2.2" ry="5" fill="' + INK + '"/>';
    }
    //the tounge part
    var tongue = "";
    if (options.tongue) {
        tongue = '<path d="M45 70 Q50 82 55 70 Z" fill="#ff7a93" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    }

    // Use the normal ink colour unless another whisker colour is given
    var whiskerColor = INK;
    if (options.whisk) {
        whiskerColor = options.whisk;
    }

    // Build and return the complete SVG image.
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100">' +
        '<defs><clipPath id="h"><ellipse cx="50" cy="57" rx="38" ry="33"/></clipPath></defs>' +
        '<g stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round">' +
        '<polygon points="12,44 16,8 45,25" fill="' + options.fill + '"/>' +
        '<polygon points="88,44 84,8 55,25" fill="' + options.fill + '"/>' +
        '<ellipse cx="50" cy="57" rx="38" ry="33" fill="' + options.fill + '"/>' +
        '</g>' +
        '<polygon points="20,34 22,18 36,27" fill="#ff9bb0"/>' +
        '<polygon points="80,34 78,18 64,27" fill="#ff9bb0"/>' +
        (options.extra || "") +
        eyes +
        '<path d="M45 63 L55 63 L50 69 Z" fill="#ff7a93" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M50 69 Q44 76 38 71 M50 69 Q56 76 62 71" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        tongue +
        '<g stroke="' + whiskerColor + '" stroke-width="2.5" stroke-linecap="round">' +
        '<path d="M8 58 L24 62 M8 70 L24 67 M92 58 L76 62 M92 70 L76 67"/>' +
        '</g>' +
        '</svg>';

    return svg;
}

var tabbyStripes = '<g clip-path="url(#h)" fill="none" stroke="#bf6a1c" stroke-width="4" stroke-linecap="round">' +
    '<path d="M50 26 V38 M39 28 L42 38 M61 28 L58 38 M14 56 H24 M86 56 H76"/></g>';


var calicoPatches = '<g clip-path="url(#h)">' +
    '<ellipse cx="26" cy="40" rx="20" ry="16" fill="#f2994a"/>' +
    '<ellipse cx="78" cy="70" rx="16" ry="14" fill="#3a3640"/>' +
    '</g>';


var loaf = '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 100 100">' +
    '<g stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round">' +
    '<polygon points="22,48 24,20 46,38" fill="#f2994a"/>' +
    '<polygon points="78,48 76,20 54,38" fill="#f2994a"/>' +
    '<path d="M10 76 Q10 34 50 34 Q90 34 90 76 Q90 90 76 90 H24 Q10 90 10 76 Z" fill="#f2994a"/>' +
    '</g>' +
    '<polygon points="28,42 29,28 40,38" fill="#ff9bb0"/>' +
    '<polygon points="72,42 71,28 60,38" fill="#ff9bb0"/>' +
    '<path d="M28 60 Q35 66 42 60 M58 60 Q65 66 72 60" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M46 68 L54 68 L50 73 Z" fill="#ff7a93" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M50 73 Q45 79 40 75 M50 73 Q55 79 60 75" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M30 82 H70" stroke="#bf6a1c" stroke-width="4" stroke-linecap="round"/>' +
    '</svg>';

//cats inside QR code.
window.CATS = [
    face({ fill: "#f2994a", eye: "#8fd16b", extra: tabbyStripes }),
    face({ fill: "#2d2a35", eye: "#ffd23f", whisk: "#8a8794" }),
    face({ fill: "#aab0bb", eye: "#f0c030", tongue: true }),
    face({ fill: "#ffffff", eye: "#6aaee8", extra: calicoPatches }),
    face({ fill: "#f2994a", sleepy: true, extra: tabbyStripes }),
    face({ fill: "#ffffff", eye: "#6aaee8" }),
    loaf
];

    //eyes opening on mouse hovering 
window.PEEK_CATS = [
    {
        closed: face({ fill: "#f2994a", sleepy: true, extra: tabbyStripes }),
        open: face({ fill: "#f2994a", eye: "#8fd16b", extra: tabbyStripes })
    },
    {
        closed: face({ fill: "#ffffff", sleepy: true }),
        open: face({ fill: "#ffffff", eye: "#6aaee8" })
    }
];
