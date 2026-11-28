"use strict";

/*
 * Annex C scales assessment form, filled in the browser.
 * Plain PDF, no library and no server. Mark boxes are drawn squares.
 * Table 1 (Ch. 3) is printed after the form.
 */

(function (root) {
    if (typeof root.Class2Syllabus === "undefined" && typeof require === "function") {
        require("./syllabus.js");
        require("./generate.js");
    }

    var syllabus = root.Class2Syllabus;
    var PAGE_W = 595.28;
    var PAGE_H = 841.89;
    var LEFT = 36;
    var RIGHT = PAGE_W - 36;
    var NAVY = "0 0.129 0.278";
    var INK = "0.110 0.141 0.188";
    var MUTED = "0.243 0.298 0.353";
    var GOLD = "0.725 0.592 0.357";
    var RULE = "0.75 0.80 0.84";
    var HEADER_BG = "0.93 0.95 0.97";

    var REGULAR = {
        " ": 278, "!": 278, "\"": 355, "#": 556, "$": 556, "%": 889, "&": 667, "'": 191,
        "(": 333, ")": 333, "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278,
        "0": 556, "1": 556, "2": 556, "3": 556, "4": 556, "5": 556, "6": 556, "7": 556,
        "8": 556, "9": 556, ":": 278, ";": 278, "<": 584, "=": 584, ">": 584, "?": 556,
        "@": 1015,
        "A": 667, "B": 667, "C": 722, "D": 722, "E": 667, "F": 611, "G": 778, "H": 722,
        "I": 278, "J": 500, "K": 667, "L": 556, "M": 833, "N": 722, "O": 778, "P": 667,
        "Q": 778, "R": 722, "S": 667, "T": 611, "U": 722, "V": 667, "W": 944, "X": 667,
        "Y": 667, "Z": 611,
        "a": 556, "b": 556, "c": 500, "d": 556, "e": 556, "f": 278, "g": 556, "h": 556,
        "i": 222, "j": 222, "k": 500, "l": 222, "m": 833, "n": 556, "o": 556, "p": 556,
        "q": 556, "r": 333, "s": 500, "t": 278, "u": 556, "v": 500, "w": 722, "x": 500,
        "y": 500, "z": 500
    };

    var BOLD = {
        " ": 278, "#": 556, ",": 278, "-": 333, ".": 278, "/": 278, ":": 333,
        "0": 556, "1": 556, "2": 556, "3": 556, "4": 556, "5": 556, "6": 556, "7": 556,
        "8": 556, "9": 556,
        "A": 722, "B": 722, "C": 722, "D": 722, "E": 667, "F": 611, "G": 778, "H": 722,
        "I": 278, "J": 556, "K": 722, "L": 611, "M": 833, "N": 722, "O": 778, "P": 667,
        "Q": 778, "R": 722, "S": 667, "T": 611, "U": 722, "V": 667, "W": 944, "X": 667,
        "Y": 667, "Z": 611,
        "a": 556, "b": 611, "c": 556, "d": 611, "e": 556, "f": 333, "g": 611, "h": 611,
        "i": 278, "j": 278, "k": 556, "l": 278, "m": 889, "n": 611, "o": 611, "p": 611,
        "q": 611, "r": 389, "s": 556, "t": 333, "u": 611, "v": 556, "w": 778, "x": 556,
        "y": 556, "z": 500
    };

    function num(value) {
        var rounded = Math.round(value * 100) / 100;
        if (Object.is(rounded, -0)) {
            rounded = 0;
        }
        return String(rounded);
    }

    function pdfEscape(value) {
        var text = String(value == null ? "" : value);
        var out = "";
        var index;
        for (index = 0; index < text.length; index += 1) {
            var character = text.charAt(index);
            var code = text.charCodeAt(index);
            if (character === "\\") {
                out += "\\\\";
            } else if (character === "(") {
                out += "\\(";
            } else if (character === ")") {
                out += "\\)";
            } else if (code >= 32 && code <= 126) {
                out += character;
            } else if (character === "\u00A0") {
                out += " ";
            } else {
                out += "?";
            }
        }
        return out;
    }

    function textWidth(text, size, bold) {
        var table = bold ? BOLD : REGULAR;
        var units = 0;
        var value = String(text == null ? "" : text);
        var index;
        for (index = 0; index < value.length; index += 1) {
            units += table[value.charAt(index)] || REGULAR[value.charAt(index)] || 500;
        }
        return units / 1000 * size;
    }

    function wrap(text, size, maxWidth, bold) {
        var words = String(text || "").split(/\s+/);
        var lines = [];
        var line = "";
        words.forEach(function (word) {
            if (!word) {
                return;
            }
            var trial = line ? line + " " + word : word;
            if (line && textWidth(trial, size, bold) > maxWidth) {
                lines.push(line);
                line = word;
            } else {
                line = trial;
            }
        });
        if (line) {
            lines.push(line);
        }
        return lines.length ? lines : [""];
    }

    function show(commands, text, x, y, font, size, color) {
        commands.push(
            "BT",
            color + " rg",
            "/" + font + " " + num(size) + " Tf",
            "1 0 0 1 " + num(x) + " " + num(y) + " Tm",
            "(" + pdfEscape(text) + ") Tj",
            "ET"
        );
    }

    function rect(commands, x, y, w, h, fill, stroke) {
        commands.push(num(x) + " " + num(y) + " " + num(w) + " " + num(h) + " re");
        if (fill && stroke) {
            commands.push(fill + " rg");
            commands.push(stroke + " RG");
            commands.push("B");
        } else if (fill) {
            commands.push(fill + " rg");
            commands.push("f");
        } else {
            commands.push((stroke || INK) + " RG");
            commands.push("S");
        }
    }

    function drawNote(commands, x, baseline, dotted) {
        var rx = 2.4;
        var ry = 1.7;
        var cx = x + rx;
        var cy = baseline + 1.6;
        var angle = 20 * Math.PI / 180;
        var cos = Math.cos(angle);
        var sin = Math.sin(angle);
        var k = 0.5522847498;
        commands.push("q");
        commands.push(INK + " rg");
        commands.push("1 0 0 1 " + num(cx) + " " + num(cy) + " cm");
        commands.push(num(cos) + " " + num(sin) + " " + num(-sin) + " " + num(cos) + " 0 0 cm");
        commands.push(num(-rx) + " 0 m");
        commands.push(num(-rx) + " " + num(ry * k) + " " + num(-rx * k) + " " + num(ry) + " 0 " + num(ry) + " c");
        commands.push(num(rx * k) + " " + num(ry) + " " + num(rx) + " " + num(ry * k) + " " + num(rx) + " 0 c");
        commands.push(num(rx) + " " + num(-ry * k) + " " + num(rx * k) + " " + num(-ry) + " 0 " + num(-ry) + " c");
        commands.push(num(-rx * k) + " " + num(-ry) + " " + num(-rx) + " " + num(-ry * k) + " " + num(-rx) + " 0 c");
        commands.push("f");
        commands.push("Q");
        var stemX = cx + rx * 0.55;
        commands.push(INK + " rg");
        commands.push(
            num(stemX) + " " + num(cy) + " m",
            num(stemX) + " " + num(baseline + 8.2) + " l",
            num(stemX + 0.55) + " " + num(baseline + 8.2) + " l",
            num(stemX + 0.55) + " " + num(cy) + " l",
            "f"
        );
        var end = stemX + 0.55;
        if (dotted) {
            commands.push(num(end + 1.6) + " " + num(baseline + 1.5) + " 1.1 1.1 re f");
            end += 3.2;
        }
        return end + 2;
    }

    function formatDate(value) {
        var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
        if (!match) {
            return value || "";
        }
        return match[3] + "/" + match[2] + "/" + match[1];
    }

    function filenameFor(set, candidate) {
        var name = set.instrument.name.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
        var date = (candidate.date || "").replace(/[^0-9-]/g, "");
        return "Class-2-Scales-" + name + (date ? "-" + date : "") + ".pdf";
    }

    function Doc() {
        this.pages = [];
        this.commands = [];
        this.y = PAGE_H - 36;
    }

    Doc.prototype.finishPage = function () {
        this.pages.push(this.commands.join("\n"));
        this.commands = [];
        this.y = PAGE_H - 36;
    };

    Doc.prototype.need = function (height) {
        if (this.y - height < 40) {
            this.finishPage();
            return true;
        }
        return false;
    };

    Doc.prototype.text = function (text, x, y, font, size, color) {
        show(this.commands, text, x, y, font, size, color || INK);
    };

    Doc.prototype.rule = function (x1, x2, y, width, color) {
        this.commands.push((color || NAVY) + " RG");
        this.commands.push(num(width || 0.6) + " w");
        this.commands.push(num(x1) + " " + num(y) + " m");
        this.commands.push(num(x2) + " " + num(y) + " l");
        this.commands.push("S");
    };

    function drawHeader(doc, set, candidate) {
        doc.text("The Royal Military School of Music", LEFT, doc.y, "F2", 9, NAVY);
        doc.text("Annex C | " + syllabus.syllabusDate, RIGHT - 118, doc.y, "F1", 8, MUTED);
        doc.y -= 16;
        doc.text("Class 2 Scales and Arpeggios", LEFT, doc.y, "F2", 14, NAVY);
        doc.y -= 4;
        doc.rule(LEFT, RIGHT, doc.y, 1.4, NAVY);
        doc.y -= 3;
        doc.rule(LEFT, RIGHT, doc.y, 0.8, GOLD);
        doc.y -= 14;
        var titleLines = wrap(set.templateTitle, 9, RIGHT - LEFT, true);
        titleLines.forEach(function (line) {
            doc.text(line, LEFT, doc.y, "F2", 9, INK);
            doc.y -= 12;
        });
        doc.y -= 2;
        var fields = [
            ["Number", candidate.number || ""],
            ["Rank", candidate.rank || ""],
            ["Name", candidate.name || ""],
            ["Date", formatDate(candidate.date)],
            ["Band", candidate.band || ""],
            ["Instrument", set.instrument.name]
        ];
        var colW = (RIGHT - LEFT) / 3;
        var valueSize = 9;
        fields.forEach(function (field, index) {
            var col = index % 3;
            var x = LEFT + col * colW;
            if (col === 0 && index > 0) {
                doc.y -= 24;
            }
            doc.text(field[0].toUpperCase(), x, doc.y, "F2", 7, NAVY);
            var lines = wrap(field[1] || "-", valueSize, colW - 10, false);
            lines.slice(0, 2).forEach(function (line, lineIndex) {
                doc.text(line, x, doc.y - 11 - lineIndex * 10, "F1", valueSize, INK);
            });
        });
        doc.y -= 28;
        if (set.instrument.transposition) {
            wrap(set.instrument.transposition, 8, RIGHT - LEFT, false).forEach(function (line) {
                doc.text(line, LEFT, doc.y, "F1", 8, MUTED);
                doc.y -= 10;
            });
        }
        doc.y -= 4;
    }

    function drawTable(doc, set) {
        var columns = [
            { key: "discipline", label: "Discipline", width: 122 },
            { key: "note", label: "Note", width: 86 },
            { key: "octaves", label: "Octaves", width: 62 },
            { key: "comments", label: "Comments", width: 208 },
            { key: "mark", label: "Mark", width: 45 }
        ];
        var tableWidth = columns.reduce(function (sum, column) {
            return sum + column.width;
        }, 0);
        var x0 = LEFT;

        function drawHead() {
            doc.need(18);
            var x = x0;
            rect(doc.commands, x0, doc.y - 4, tableWidth, 14, HEADER_BG, NAVY);
            columns.forEach(function (column) {
                doc.text(column.label, x + 3, doc.y, "F2", 8, NAVY);
                x += column.width;
            });
            doc.y -= 16;
        }

        drawHead();
        var lastLabel = "";
        set.items.forEach(function (item) {
            var discipline = item.label === lastLabel ? "" : item.label;
            var commentLines = wrap(item.comment, 7.5, columns[3].width - 6, false);
            var disciplineLines = wrap(discipline, 7.5, columns[0].width - 6, true);
            var rowLines = Math.max(commentLines.length, disciplineLines.length, 1);
            var rowHeight = rowLines * 9 + 10;
            if (doc.y - rowHeight < 42) {
                doc.finishPage();
                drawHeader(doc, set, doc.candidate);
                drawHead();
            }
            var top = doc.y + 3;
            rect(doc.commands, x0, top - rowHeight, tableWidth, rowHeight, null, RULE);
            var x = x0;
            columns.forEach(function (column, index) {
                if (index > 0) {
                    doc.commands.push(RULE + " RG 0.4 w");
                    doc.commands.push(num(x) + " " + num(top - rowHeight) + " m");
                    doc.commands.push(num(x) + " " + num(top) + " l S");
                }
                x += column.width;
            });
            disciplineLines.forEach(function (line, index) {
                doc.text(line, x0 + 3, top - 11 - index * 9, "F2", 7.5, INK);
            });
            doc.text(item.note, x0 + columns[0].width + 3, top - 11, "F2", 8, INK);
            doc.text(item.rangeLabel, x0 + columns[0].width + columns[1].width + 3, top - 11, "F1", 8, INK);
            commentLines.forEach(function (line, index) {
                doc.text(line, x0 + columns[0].width + columns[1].width + columns[2].width + 3, top - 11 - index * 9, "F1", 7.5, INK);
            });
            var box = 9;
            var boxX = x0 + tableWidth - columns[4].width + (columns[4].width - box) / 2;
            var boxY = top - rowHeight + (rowHeight - box) / 2;
            rect(doc.commands, boxX, boxY, box, box, null, NAVY);
            doc.y = top - rowHeight - 1;
            lastLabel = item.label;
        });
    }

    function drawRudiments(doc, set) {
        if (!set.rudiments || !set.rudiments.length) {
            return;
        }
        doc.need(40);
        doc.y -= 8;
        doc.text("Snare drum rudiments (all required, Ch. 4)", LEFT, doc.y, "F2", 10, NAVY);
        doc.y -= 12;
        doc.text("Played from memory. Traditional grip is permitted. A blank tempo is blank in the syllabus.", LEFT, doc.y, "F1", 8, MUTED);
        doc.y -= 14;
        set.rudiments.forEach(function (rudiment) {
            doc.need(14);
            doc.text(rudiment.name, LEFT, doc.y, "F1", 8, INK);
            var tempo = rudiment.tempo ? (rudiment.tempo.beat === "quarter" ? "crotchet = " + rudiment.tempo.value : rudiment.tempo.value) : "—";
            doc.text(tempo, LEFT + 330, doc.y, "F1", 8, INK);
            doc.text(rudiment.values || "", LEFT + 430, doc.y, "F1", 8, MUTED);
            doc.y -= 11;
        });
        doc.y -= 6;
        doc.text("Drum kit rhythmic patterns (selection)", LEFT, doc.y, "F2", 10, NAVY);
        doc.y -= 12;
        wrap("Accompanied by the backing track in " + (set.instrument.kitSource || "") + ".", 8, RIGHT - LEFT, false).forEach(function (line) {
            doc.text(line, LEFT, doc.y, "F1", 8, MUTED);
            doc.y -= 10;
        });
        set.kit.forEach(function (pattern) {
            doc.need(12);
            doc.text(pattern.pattern, LEFT, doc.y, "F2", 8, INK);
            doc.text(pattern.source, LEFT + 180, doc.y, "F1", 8, INK);
            doc.y -= 11;
        });
    }

    function drawMarking(doc) {
        doc.need(80);
        doc.y -= 8;
        doc.text("Table 1. Class 2 scales and arpeggios marking criteria", LEFT, doc.y, "F2", 11, NAVY);
        doc.y -= 6;
        doc.rule(LEFT, RIGHT, doc.y, 1, NAVY);
        doc.y -= 14;
        syllabus.marking.forEach(function (band) {
            var lines = wrap(band.text, 8, RIGHT - LEFT - 130, false);
            var height = Math.max(22, lines.length * 10 + 6);
            doc.need(height + 4);
            doc.text(band.grade, LEFT, doc.y, "F2", 8, NAVY);
            lines.forEach(function (line, index) {
                doc.text(line, LEFT + 128, doc.y - index * 10, "F1", 8, INK);
            });
            doc.y -= height;
        });
        doc.y -= 4;
        wrap(syllabus.markingNote, 8, RIGHT - LEFT, false).forEach(function (line) {
            doc.need(12);
            doc.text(line, LEFT, doc.y, "F1", 8, MUTED);
            doc.y -= 10;
        });
        doc.y -= 8;
        doc.text("Overall grade", LEFT, doc.y, "F2", 9, NAVY);
        rect(doc.commands, LEFT + 80, doc.y - 4, 70, 16, null, NAVY);
        doc.y -= 20;
    }

    function drawFooter(doc, pageNumber, pageCount) {
        doc.commands.push(MUTED + " RG 0.4 w");
        doc.commands.push(num(LEFT) + " 28 m " + num(RIGHT) + " 28 l S");
        show(doc.commands, "RMSM Class 2 Scales Generator | Version 1", LEFT, 16, "F1", 8, MUTED);
        show(doc.commands, String(pageNumber) + " of " + pageCount, RIGHT - 40, 16, "F1", 8, MUTED);
    }

    function buildPdf(set, candidate) {
        var doc = new Doc();
        doc.candidate = candidate || {};
        drawHeader(doc, set, doc.candidate);
        drawTable(doc, set);
        drawRudiments(doc, set);
        if (doc.y < 260) {
            doc.finishPage();
        }
        drawMarking(doc);
        doc.finishPage();

        var pageCount = doc.pages.length;
        doc.pages.forEach(function (content, index) {
            var commands = content.split("\n");
            drawFooter({ commands: commands }, index + 1, pageCount);
            doc.pages[index] = commands.join("\n");
        });

        var objects = [];
        function add(body) {
            objects.push(body);
            return objects.length;
        }

        var fontRegular = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
        var fontBold = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
        var pageIds = [];
        var contentIds = [];
        doc.pages.forEach(function (content) {
            var stream = content + "\n";
            var contentId = add("<< /Length " + stream.length + " >>\nstream\n" + stream + "endstream");
            contentIds.push(contentId);
        });
        contentIds.forEach(function (contentId) {
            var pageId = add(
                "<< /Type /Page /Parent PAGES 0 R /MediaBox [0 0 " + num(PAGE_W) + " " + num(PAGE_H) + "] " +
                "/Resources << /Font << /F1 " + fontRegular + " 0 R /F2 " + fontBold + " 0 R >> >> " +
                "/Contents " + contentId + " 0 R >>"
            );
            pageIds.push(pageId);
        });
        var pagesId = add(
            "<< /Type /Pages /Count " + pageIds.length + " /Kids [" +
            pageIds.map(function (id) { return id + " 0 R"; }).join(" ") +
            "] >>"
        );
        var catalogId = add("<< /Type /Catalog /Pages " + pagesId + " 0 R >>");
        var infoId = add("<< /Producer (RMSM Class 2 Scales Generator) /Title (Class 2 Scales Assessment) >>");

        var chunks = [];
        chunks.push("%PDF-1.4\n");
        var offsets = [0];
        objects.forEach(function (body, index) {
            offsets.push(chunks.join("").length);
            var rendered = body.replace("PAGES 0 R", pagesId + " 0 R");
            chunks.push((index + 1) + " 0 obj\n" + rendered + "\nendobj\n");
        });
        var xrefAt = chunks.join("").length;
        var xref = "xref\n0 " + (objects.length + 1) + "\n0000000000 65535 f \n";
        var index;
        for (index = 1; index < offsets.length; index += 1) {
            xref += String(offsets[index]).padStart(10, "0") + " 00000 n \n";
        }
        xref += "trailer\n<< /Size " + (objects.length + 1) + " /Root " + catalogId + " 0 R /Info " + infoId + " 0 R >>\n";
        xref += "startxref\n" + xrefAt + "\n%%EOF\n";
        chunks.push(xref);
        var binary = chunks.join("");
        var bytes = new Uint8Array(binary.length);
        for (index = 0; index < binary.length; index += 1) {
            bytes[index] = binary.charCodeAt(index) & 0xff;
        }
        return bytes;
    }

    function downloadPdf(set, candidate) {
        var bytes = buildPdf(set, candidate);
        var blob = new Blob([bytes], { type: "application/pdf" });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = filenameFor(set, candidate);
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        return link.download;
    }

    var api = {
        buildPdf: buildPdf,
        downloadPdf: downloadPdf,
        filenameFor: filenameFor
    };
    root.Class2Pdf = api;
    if (typeof module === "object" && module.exports) {
        module.exports = api;
    }
}(typeof globalThis !== "undefined" ? globalThis : this));
