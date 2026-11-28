"use strict";

/*
 * Fills the Class 2 page from syllabus.js and generate.js.
 * index.html is woodwind, brass, percussion and piano.
 * strings.html is violin, viola, cello and double bass.
 */

(function () {
    var page = document.body.dataset.page || "band";
    var instrumentSelect = document.getElementById("instrument");
    var generateButton = document.getElementById("generateButton");
    var downloadButton = document.getElementById("downloadButton");
    var resultInstrument = document.getElementById("resultInstrument");
    var transpositionNote = document.getElementById("transpositionNote");
    var scaleTable = document.getElementById("scaleTable");
    var assessmentBody = document.getElementById("assessmentBody");
    var footnotes = document.getElementById("footnotes");
    var extras = document.getElementById("extras");
    var statusLine = document.getElementById("status");
    var current = null;

    function instruments() {
        return Class2Syllabus.instruments.filter(function (instrument) {
            return instrument.page === page;
        });
    }

    function loadInstruments() {
        var groups = new Map();
        instruments().forEach(function (instrument) {
            if (!groups.has(instrument.group)) {
                var optgroup = document.createElement("optgroup");
                optgroup.label = instrument.group;
                groups.set(instrument.group, optgroup);
                instrumentSelect.append(optgroup);
            }
            var option = document.createElement("option");
            option.value = instrument.id;
            option.textContent = instrument.name;
            groups.get(instrument.group).append(option);
        });
    }

    function selectedInstrument() {
        return Class2Generate.instrumentById(instrumentSelect.value);
    }

    function candidate() {
        return {
            number: document.getElementById("candidateNumber").value.trim(),
            rank: document.getElementById("candidateRank").value.trim(),
            name: document.getElementById("candidateName").value.trim(),
            date: document.getElementById("candidateDate").value,
            band: document.getElementById("candidateBand").value.trim()
        };
    }

    function cell(text) {
        var element = document.createElement("td");
        element.textContent = text;
        return element;
    }

    function labelledCell(label, text, valueClass, cellClass) {
        var element = document.createElement("td");
        if (cellClass) {
            element.className = cellClass;
        }
        var name = document.createElement("span");
        name.className = "cell-label";
        name.textContent = label;
        var value = document.createElement("span");
        if (valueClass) {
            value.className = valueClass;
        }
        value.textContent = text;
        element.append(name, value);
        return element;
    }

    function noteText(item) {
        var note = Class2Generate.displayNote(item.note);
        if (item.slot === "A" || item.slot === "B" || item.slot === "C") {
            return note + " (Group " + item.slot + ")";
        }
        if (item.slot === "any") {
            return note + " (any group)";
        }
        return note;
    }

    function showMessage(message) {
        assessmentBody.replaceChildren();
        scaleTable.classList.remove("is-ready");
        resultInstrument.hidden = true;
        transpositionNote.hidden = true;
        footnotes.replaceChildren();
        extras.replaceChildren();
        var row = document.createElement("tr");
        var messageCell = cell(message);
        messageCell.colSpan = 4;
        messageCell.className = "empty";
        row.append(messageCell);
        assessmentBody.append(row);
    }

    function render(set) {
        assessmentBody.replaceChildren();
        scaleTable.classList.add("is-ready");
        var lastLabel = "";
        set.items.forEach(function (item) {
            if (item.label !== lastLabel) {
                var heading = document.createElement("tr");
                heading.className = "group-heading";
                var title = document.createElement("th");
                title.scope = "rowgroup";
                title.colSpan = 4;
                title.textContent = item.label;
                heading.append(title);
                assessmentBody.append(heading);
                lastLabel = item.label;
            }
            var row = document.createElement("tr");
            row.dataset.note = item.note;
            row.dataset.range = item.rangeLabel;
            row.dataset.slot = item.slot;
            row.dataset.key = item.key;
            row.append(
                labelledCell("Note", noteText(item)),
                labelledCell("Octaves", item.rangeLabel),
                labelledCell("Tempo", item.tempoLabel, "tempo"),
                labelledCell(page === "strings" ? "Bowing" : "Articulation", item.articulation, "", "cell-bowing")
            );
            assessmentBody.append(row);
        });

        resultInstrument.hidden = false;
        resultInstrument.textContent = set.instrument.name;
        transpositionNote.hidden = !set.instrument.transposition;
        transpositionNote.textContent = set.instrument.transposition || "";

        footnotes.replaceChildren();
        (set.instrument.footnotes || []).forEach(function (text) {
            var paragraph = document.createElement("p");
            paragraph.className = "footnote";
            paragraph.textContent = text;
            footnotes.append(paragraph);
        });

        extras.replaceChildren();
        if (set.rudiments && set.rudiments.length) {
            var block = document.createElement("div");
            block.className = "extra-block";
            var heading = document.createElement("h2");
            heading.textContent = "Snare drum rudiments";
            var intro = document.createElement("p");
            intro.textContent = "All of these are required. They may be played with traditional grip, from memory.";
            var table = document.createElement("table");
            table.className = "plain-table";
            var head = document.createElement("tr");
            ["Rudiment", "Tempo", "Note values"].forEach(function (label) {
                var th = document.createElement("th");
                th.textContent = label;
                head.append(th);
            });
            table.append(head);
            set.rudiments.forEach(function (rudiment) {
                var row = document.createElement("tr");
                [rudiment.name, rudiment.tempo ? Class2Generate.formatTempo(rudiment.tempo) : "—", rudiment.values || "—"].forEach(function (value) {
                    var td = document.createElement("td");
                    td.textContent = value;
                    row.append(td);
                });
                table.append(row);
            });
            block.append(heading, intro, table);

            var kitHeading = document.createElement("h2");
            kitHeading.textContent = "Drum kit rhythmic patterns";
            var kitIntro = document.createElement("p");
            kitIntro.textContent = "A selection of two, with the backing track from " + set.instrument.kitSource + ".";
            var kitTable = document.createElement("table");
            kitTable.className = "plain-table";
            var kitHead = document.createElement("tr");
            ["Pattern", "Source"].forEach(function (label) {
                var th = document.createElement("th");
                th.textContent = label;
                kitHead.append(th);
            });
            kitTable.append(kitHead);
            set.kit.forEach(function (pattern) {
                var row = document.createElement("tr");
                [pattern.pattern, pattern.source].forEach(function (value) {
                    var td = document.createElement("td");
                    td.textContent = value;
                    row.append(td);
                });
                kitTable.append(row);
            });
            block.append(kitHeading, kitIntro, kitTable);
            extras.append(block);
        }
    }

    function announce(message) {
        statusLine.textContent = "";
        window.setTimeout(function () {
            statusLine.textContent = message;
        }, 30);
    }

    function generateAssessment() {
        var instrument = selectedInstrument();
        if (!instrument) {
            showMessage("Choose an instrument, then press Generate Scales.");
            return;
        }
        try {
            current = Class2Generate.generate(instrument, {
                previous: current && current.instrument.id === instrument.id ? current.signature : ""
            });
        } catch (error) {
            showMessage("A set could not be built for this instrument. Reload the page.");
            announce("A set could not be built.");
            return;
        }
        render(current);
        announce("Generated " + current.items.length + " lines for " + instrument.name + ".");
    }

    function downloadAssessment() {
        if (!current) {
            announce("Generate a scale list before downloading the PDF.");
            return;
        }
        try {
            var name = Class2Pdf.downloadPdf(current, candidate());
            announce("Downloaded " + name + ".");
        } catch (error) {
            announce("The PDF could not be created. Reload the page and try again.");
        }
    }

    loadInstruments();
    generateButton.addEventListener("click", generateAssessment);
    downloadButton.addEventListener("click", downloadAssessment);
}());
