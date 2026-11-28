"use strict";

/*
 * Confirms every generated set obeys Annex B and uses only the
 * Chapter 4 keys for that clef or instrument.
 */

var syllabus = require("./syllabus.js");
var gen = require("./generate.js");

var failures = [];

function check(condition, message) {
    if (!condition) {
        failures.push(message);
    }
}

function namesOf(instrument) {
    return instrument.columns.map(function (names) {
        return names.join("/");
    });
}

function expectColumns(id, expected) {
    var instrument = gen.instrumentById(id);
    check(instrument, id + " is missing");
    if (!instrument) {
        return;
    }
    check(
        namesOf(instrument).join(" | ") === expected.join(" | "),
        id + " columns are " + namesOf(instrument).join(", ")
    );
}

var STANDARD = ["C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab", "A", "Bb", "B"];
expectColumns("flute", STANDARD);
expectColumns("bb-cornet", STANDARD);
expectColumns("eb-cornet", ["Bb", "B", "C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab", "A"]);
expectColumns("tenor-trombone-bass", STANDARD);
expectColumns("tenor-trombone-treble", ["D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab", "A", "Bb", "B", "C", "C#/Db"]);
expectColumns("euphonium-bass", STANDARD);
expectColumns("euphonium-treble", ["D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab", "A", "Bb", "B", "C", "C#/Db"]);
expectColumns("baritone", STANDARD);
expectColumns("eb-tuba-bass", STANDARD);
expectColumns("eb-tuba-treble", ["A", "Bb", "B", "C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab"]);
expectColumns("bb-tuba-bass", ["G", "G#/Ab", "A", "Bb", "B", "C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb"]);
expectColumns("bb-tuba-treble", ["A", "Bb", "B", "C", "C#/Db", "D", "D#/Eb", "E", "F", "F#/Gb", "G", "G#/Ab"]);

function expectRange(id, key, note, range) {
    var instrument = gen.instrumentById(id);
    var actual = gen.rangeFor(instrument, key, note);
    check(actual === range, id + " " + key + " " + note + " is " + actual + ", expected " + range);
}

expectRange("bb-cornet", "major", "C", "2");
expectRange("bb-cornet", "major", "Db", "12th");
expectRange("bb-cornet", "major", "B", "2");
expectRange("bb-cornet", "diminished", "Ab", "2");
expectRange("bb-cornet", "diminished", "C", null);
expectRange("eb-cornet", "major", "Bb", "2");
expectRange("eb-cornet", "major", "B", "12th");
expectRange("eb-cornet", "major", "C", "12th");
expectRange("eb-cornet", "major", "A", "2");
expectRange("eb-cornet", "diminished", "F#", "2");
expectRange("eb-cornet", "diminished", "G", "2");
expectRange("eb-cornet", "diminished", "Ab", "2");
expectRange("eb-cornet", "whole", "Bb", "2");
expectRange("eb-cornet", "whole", "A", "2");
expectRange("tenor-trombone-bass", "major", "C", "12th");
expectRange("tenor-trombone-bass", "major", "E", "2");
expectRange("tenor-trombone-bass", "major", "B", "12th");
expectRange("tenor-trombone-bass", "whole", "A", "2");
expectRange("tenor-trombone-treble", "major", "D", "12th");
expectRange("tenor-trombone-treble", "major", "C", "2");
expectRange("tenor-trombone-treble", "major", "C#", "12th");
expectRange("tenor-trombone-treble", "whole", "B", "2");
expectRange("tenor-trombone-treble", "whole", "C", "2");
expectRange("tenor-trombone-treble", "diminished", "A", "2");
expectRange("euphonium-bass", "major", "Bb", "3");
expectRange("euphonium-bass", "major", "B", "2");
expectRange("euphonium-treble", "major", "C", "3");
expectRange("euphonium-treble", "major", "C#", "2");
expectRange("euphonium-treble", "major", "D", "2");
expectRange("euphonium-treble", "whole", "B", "2");
expectRange("euphonium-treble", "whole", "C", "2");
expectRange("baritone", "major", "C", "2");
expectRange("baritone", "major", "Db", "12th");
expectRange("baritone", "major", "F", "12th");
expectRange("baritone", "major", "F#", "2");
expectRange("eb-tuba-bass", "major", "Eb", "3");
expectRange("eb-tuba-bass", "major", "C", "2");
expectRange("eb-tuba-treble", "major", "C", "3");
expectRange("eb-tuba-treble", "major", "A", "2");
expectRange("bb-tuba-bass", "major", "Bb", "3");
expectRange("bb-tuba-bass", "major", "G", "2");
expectRange("bb-tuba-treble", "major", "C", "3");
expectRange("bb-tuba-treble", "dominant", "F", "3");
expectRange("cello", "melodic", "F", "2");
expectRange("cello", "major", "F", "3");
expectRange("piano", "majorThirds", "C", "2");
expectRange("piano", "majorThirds", "Bb", "2");
expectRange("piano", "majorThirds", "D", null);
expectRange("piano", "diminished", "E", null);
expectRange("piano", "diminished", "B", "4");

function pitchClass(note) {
    if (note.indexOf("/") !== -1) {
        return gen.PITCH_CLASS[note.split("/")[0]];
    }
    return gen.PITCH_CLASS[note];
}

function groupOf(note, family) {
    var lists = gen.GROUP_LISTS[family];
    var found = null;
    ["A", "B", "C"].forEach(function (group) {
        lists[group].forEach(function (name) {
            if (name === note) {
                found = group;
            }
        });
    });
    return found;
}

var RUNS = 200;

syllabus.instruments.forEach(function (instrument) {
    var template = gen.TEMPLATES[instrument.template];
    var previous = "";
    var index;
    for (index = 0; index < RUNS; index += 1) {
        var set;
        try {
            set = gen.generate(instrument, { previous: previous });
        } catch (error) {
            failures.push(instrument.id + " generate threw: " + error.message);
            break;
        }
        check(set.signature !== previous || set.repeated, instrument.id + " repeated the previous set on run " + index);
        previous = set.signature;

        var byKey = {};
        set.items.forEach(function (item) {
            if (!byKey[item.key]) {
                byKey[item.key] = [];
            }
            byKey[item.key].push(item);
        });

        template.forEach(function (section) {
            var rows = set.items.filter(function (item) {
                return item.label === section.label;
            });
            if (section.mode === "candidate") {
                check(rows.length === 1, instrument.id + " chromatic count");
                check(rows[0] && rows[0].note === "Candidate's choice", instrument.id + " chromatic is the candidate's choice");
                check(rows[0] && rows[0].range === "2", instrument.id + " chromatic range");
                return;
            }
            if (section.mode === "fixed") {
                check(rows.length === 1 && rows[0].note === "A#/C#", instrument.id + " fixed chromatic");
                check(rows[0] && rows[0].range === "2", instrument.id + " fixed range");
                return;
            }
            var expected = section.mode === "groups"
                ? section.perGroup * 3 + section.extra
                : section.count;
            check(rows.length === expected, instrument.id + " " + section.label + " count " + rows.length + " expected " + expected);

            if (section.mode === "groups" || section.mode === "distinctGroups") {
                ["A", "B", "C"].forEach(function (group) {
                    var count = rows.filter(function (item) {
                        return item.slot === group;
                    }).length;
                    if (section.mode === "groups") {
                        check(count >= section.perGroup, instrument.id + " " + section.key + " group " + group + " has " + count);
                    }
                });
                if (section.extra) {
                    check(rows.filter(function (item) { return item.slot === "any"; }).length === section.extra, instrument.id + " " + section.key + " extra");
                }
                var groupSlots = {};
                rows.forEach(function (item) {
                    if (item.slot === "A" || item.slot === "B" || item.slot === "C") {
                        groupSlots[item.slot] = true;
                    }
                });
                if (section.mode === "distinctGroups") {
                    check(Object.keys(groupSlots).length === rows.length, instrument.id + " diminished groups are distinct");
                }
            }

            rows.forEach(function (item) {
                if (item.note === "Candidate's choice" || item.note === "A#/C#") {
                    return;
                }
                var printed = gen.rangeFor(instrument, section.key, item.note);
                check(printed === item.range, instrument.id + " " + section.key + " " + item.note + " range " + item.range + " is not in Chapter 4 (" + printed + ")");
                if (section.family) {
                    var actualGroup = groupOf(item.note, section.family);
                    check(actualGroup === item.group, instrument.id + " " + item.note + " group " + item.group + " vs " + actualGroup);
                    if (item.slot === "A" || item.slot === "B" || item.slot === "C") {
                        check(item.slot === actualGroup, instrument.id + " slot " + item.slot + " for " + item.note);
                    }
                }
            });
        });

        function classes(key) {
            return (byKey[key] || []).map(function (item) {
                return pitchClass(item.note);
            });
        }
        classes("harmonic").forEach(function (pc) {
            check(classes("melodic").indexOf(pc) === -1, instrument.id + " harmonic note reused for melodic");
        });
        classes("majorArp").forEach(function (pc) {
            check(classes("minorArp").indexOf(pc) === -1, instrument.id + " major arpeggio reused for minor arpeggio");
            check(classes("dominant").indexOf(pc) === -1, instrument.id + " major arpeggio reused for dominant 7th");
        });

        if (instrument.articulation === "mixture") {
            var used = {};
            set.items.forEach(function (item) {
                used[item.articulation] = true;
            });
            ["Slurred", "Legato-tongued", "Staccato"].forEach(function (name) {
                check(used[name], instrument.id + " mixture missing " + name);
            });
        }

        if (instrument.id === "percussion") {
            check(set.rudiments.length === 13, "rudiment count");
            check(set.kit.length === 2, "kit selection count " + set.kit.length);
            var kitNames = {};
            set.kit.forEach(function (pattern) {
                kitNames[pattern.pattern] = true;
            });
            check(Object.keys(kitNames).length === 2, "kit patterns are distinct");
        }

        if (instrument.id === "eb-cornet") {
            set.items.forEach(function (item) {
                if (item.slot === "candidate" || !item.note) {
                    return;
                }
                var known = false;
                instrument.columns.forEach(function (names) {
                    if (names.indexOf(item.note) !== -1 || names.join("/") === item.note) {
                        known = true;
                    }
                });
                check(known, "Eb Cornet used a key outside its row: " + item.note);
                check(item.note !== "Gb" || gen.rangeFor(instrument, item.key, "Gb") === item.range, "Eb Cornet Gb");
            });
        }
    }
});

if (failures.length) {
    console.error(failures.slice(0, 40).join("\n"));
    console.error(failures.length + " failure(s)");
    process.exit(1);
}

console.log("All " + syllabus.instruments.length + " instruments passed " + RUNS + " generations.");
