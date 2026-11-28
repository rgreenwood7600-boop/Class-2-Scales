"use strict";

/*
 * Chooses a Class 2 scale list from syllabus.js.
 * Annex B (the aide-memoire) decides how many come from each group.
 * Chapter 4 decides which written keys exist, and the range of each.
 */

(function (root) {
    if (typeof root.Class2Syllabus === "undefined" && typeof require === "function") {
        require("./syllabus.js");
    }

    var syllabus = root.Class2Syllabus;

    var GROUP_LISTS = {
        major: {
            A: ["C", "F", "Bb", "G", "D"],
            B: ["Eb", "Ab", "A", "E"],
            C: ["Db", "Gb", "B"]
        },
        minor: {
            A: ["A", "D", "G", "E", "B"],
            B: ["C", "F", "F#", "C#"],
            C: ["Bb", "Eb", "G#"]
        },
        pianoDim: {
            A: ["C", "F", "D"],
            B: ["Eb", "Ab", "Db"],
            C: ["Gb", "B"]
        }
    };

    var PITCH_CLASS = {
        "C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5,
        "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11
    };

    var TEMPLATES = {
        wind: [
            { key: "major", label: "Major Scales", mode: "groups", family: "major", perGroup: 1, extra: 1, tempo: "scales" },
            { key: "harmonic", label: "Harmonic Minor Scales", mode: "groups", family: "minor", perGroup: 1, extra: 1, tempo: "scales" },
            { key: "melodic", label: "Melodic Minor Scales", mode: "groups", family: "minor", perGroup: 1, extra: 1, tempo: "scales", exclude: "harmonic" },
            { key: "chromatic", label: "Chromatic Scale", mode: "candidate", tempo: "scales" },
            { key: "majorArp", label: "Major Arpeggios", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "arpeggios" },
            { key: "minorArp", label: "Minor Arpeggios", mode: "groups", family: "minor", perGroup: 1, extra: 0, tempo: "arpeggios", exclude: "majorArp" },
            { key: "dominant", label: "Dominant 7ths (in the key of)", mode: "groups", family: "major", perGroup: 1, extra: 1, tempo: "sevenths", exclude: "majorArp" },
            { key: "diminished", label: "Diminished 7ths", mode: "list", count: 1, tempo: "sevenths" },
            { key: "whole", label: "Whole Tone Scale", mode: "list", count: 1, tempo: "scales" }
        ],
        upperStrings: [
            { key: "major", label: "Major Scales", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "scales" },
            { key: "harmonic", label: "Harmonic Minor Scales", mode: "groups", family: "minor", perGroup: 1, extra: 0, tempo: "scales" },
            { key: "melodic", label: "Melodic Minor Scales", mode: "groups", family: "minor", perGroup: 1, extra: 0, tempo: "scales", exclude: "harmonic" },
            { key: "chromatic", label: "Chromatic Scale", mode: "candidate", tempo: "scales" },
            { key: "majorArp", label: "Major Arpeggios", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "arpeggios" },
            { key: "minorArp", label: "Minor Arpeggios", mode: "groups", family: "minor", perGroup: 1, extra: 0, tempo: "arpeggios", exclude: "majorArp" },
            { key: "dominant", label: "Dominant 7ths (in the key of)", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "sevenths", exclude: "majorArp" },
            { key: "diminished", label: "Diminished 7ths", mode: "list", count: 1, tempo: "sevenths" },
            { key: "sixths", label: "Double Stopped Scales in 6ths", mode: "list", count: 1, tempo: "doubleStop" },
            { key: "octavesMajor", label: "Double Stopped Major Scales in 8ves", mode: "list", count: 1, tempo: "doubleStop" },
            { key: "octavesMinor", label: "Double Stopped Harmonic Minor Scales in 8ves", mode: "list", count: 1, tempo: "doubleStop" },
            { key: "octavesMinor", label: "Double Stopped Melodic Minor Scales in 8ves", mode: "list", count: 1, tempo: "doubleStop", slotKey: "octavesMinorMelodic" },
            { key: "thirds", label: "Double Stopped scales in 3rds", mode: "list", count: 1, tempo: "doubleStop" }
        ],
        doubleBass: [
            { key: "major", label: "Major Scales", mode: "groups", family: "major", perGroup: 1, extra: 1, tempo: "scales" },
            { key: "harmonic", label: "Harmonic Minor Scales", mode: "groups", family: "minor", perGroup: 1, extra: 1, tempo: "scales" },
            { key: "melodic", label: "Melodic Minor Scales", mode: "groups", family: "minor", perGroup: 1, extra: 1, tempo: "scales", exclude: "harmonic" },
            { key: "chromatic", label: "Chromatic Scale", mode: "candidate", tempo: "scales" },
            { key: "majorArp", label: "Major Arpeggios", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "arpeggios" },
            { key: "minorArp", label: "Minor Arpeggios", mode: "groups", family: "minor", perGroup: 1, extra: 0, tempo: "arpeggios", exclude: "majorArp" },
            { key: "dominant", label: "Dominant 7ths (in the key of)", mode: "groups", family: "major", perGroup: 1, extra: 1, tempo: "sevenths", exclude: "majorArp" },
            { key: "diminished", label: "Diminished 7ths", mode: "list", count: 1, tempo: "sevenths" },
            { key: "octaveScale", label: "Octave Scale", mode: "list", count: 1, tempo: "octaveScale" }
        ],
        piano: [
            { key: "major", label: "Major Scales", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "scales" },
            { key: "harmonic", label: "Harmonic Minor Scales", mode: "groups", family: "minor", perGroup: 1, extra: 0, tempo: "scales" },
            { key: "melodic", label: "Melodic Minor Scales", mode: "groups", family: "minor", perGroup: 1, extra: 0, tempo: "scales", exclude: "harmonic" },
            { key: "majorThirds", label: "Major Scales in 3rds", mode: "list", count: 1, tempo: "thirds" },
            { key: "chromaticApart", label: "Chromatic Scales a minor 3rd apart (hands together)", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "thirds" },
            { key: "chromaticSeparate", label: "Chromatic Scales in minor 3rds (hands separate)", mode: "fixed", tempo: "thirds" },
            { key: "majorArp", label: "Major Arpeggios", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "arpeggios" },
            { key: "minorArp", label: "Minor Arpeggios", mode: "groups", family: "minor", perGroup: 1, extra: 0, tempo: "arpeggios", exclude: "majorArp" },
            { key: "dominant", label: "Dominant 7ths (in the key of)", mode: "groups", family: "major", perGroup: 1, extra: 0, tempo: "sevenths", exclude: "majorArp" },
            { key: "diminished", label: "Diminished 7ths", mode: "distinctGroups", family: "pianoDim", count: 2, tempo: "sevenths" }
        ]
    };

    var TEMPLATE_TITLES = {
        wind: "RMSM CL2 Woodwind and Brass & Percussion Scales Assessment Template",
        upperStrings: "RMSM CL2 Violin, Viola, and Cello Scales Assessment Template",
        doubleBass: "RMSM CL2 Double Bass Scales Assessment Template",
        piano: "RMSM CL2 Piano Scales Assessment Template"
    };

    function shuffle(items) {
        var copy = items.slice();
        var index;
        for (index = copy.length - 1; index > 0; index -= 1) {
            var swapIndex = Math.floor(Math.random() * (index + 1));
            var held = copy[index];
            copy[index] = copy[swapIndex];
            copy[swapIndex] = held;
        }
        return copy;
    }

    function columnLabel(names) {
        if (names.length === 1) {
            return names[0];
        }
        return names.join("/");
    }

    function groupFor(names, family) {
        var lists = GROUP_LISTS[family];
        var groups = ["A", "B", "C"];
        var found = null;
        groups.forEach(function (group) {
            names.forEach(function (name) {
                if (lists[group].indexOf(name) !== -1) {
                    found = { group: group, name: name };
                }
            });
        });
        return found;
    }

    function listedEntries(instrument, rangeKey, family) {
        var ranges = instrument.ranges[rangeKey];
        if (!ranges) {
            return [];
        }
        var entries = [];
        instrument.columns.forEach(function (names, index) {
            var range = ranges[index];
            if (!range) {
                return;
            }
            var pitch = PITCH_CLASS[names[0]];
            if (!family) {
                entries.push({
                    name: columnLabel(names),
                    names: names,
                    pc: pitch,
                    range: range,
                    index: index,
                    group: null
                });
                return;
            }
            var match = groupFor(names, family);
            if (!match) {
                return;
            }
            entries.push({
                name: match.name,
                names: names,
                pc: PITCH_CLASS[match.name],
                range: range,
                index: index,
                group: match.group
            });
        });
        return entries;
    }

    function rangeFor(instrument, rangeKey, noteName) {
        var ranges = instrument.ranges[rangeKey];
        if (!ranges) {
            return null;
        }
        var found = null;
        instrument.columns.forEach(function (names, index) {
            if (names.indexOf(noteName) !== -1 || columnLabel(names) === noteName) {
                found = ranges[index];
            }
        });
        return found;
    }

    function formatRange(range) {
        if (range === "12th") {
            return "To the 12th";
        }
        if (range === "1") {
            return "1 octave";
        }
        return range + " octaves";
    }

    function formatTempo(tempo) {
        if (!tempo) {
            return "";
        }
        if (tempo.beat === "dotted") {
            return "♩. = " + tempo.value;
        }
        if (tempo.beat === "quaver") {
            return "♪ = " + tempo.value;
        }
        if (tempo.beat === "quarter") {
            return "♩ = " + tempo.value;
        }
        return tempo.value || "";
    }

    function tempoWords(tempo) {
        if (!tempo) {
            return "";
        }
        if (tempo.beat === "dotted") {
            return "dotted crotchet = " + tempo.value;
        }
        if (tempo.beat === "quaver") {
            return "quaver = " + tempo.value;
        }
        return "crotchet = " + tempo.value;
    }

    function displayNote(note) {
        return String(note)
            .replace(/#/g, "♯")
            .replace(/([A-G])b/g, "$1♭");
    }

    function selectGrouped(pool, perGroup, extra, blocked) {
        var available = pool.filter(function (entry) {
            return !blocked.has(entry.pc);
        });
        var byGroup = { A: [], B: [], C: [] };
        available.forEach(function (entry) {
            byGroup[entry.group].push(entry);
        });
        var chosen = [];
        var used = new Set();
        ["A", "B", "C"].forEach(function (group) {
            var options = shuffle(byGroup[group].filter(function (entry) {
                return !used.has(entry.pc);
            }));
            if (options.length < perGroup) {
                throw new Error("Not enough keys in group " + group);
            }
            options.slice(0, perGroup).forEach(function (entry) {
                chosen.push({ entry: entry, slot: group });
                used.add(entry.pc);
            });
        });
        if (extra) {
            var rest = shuffle(available.filter(function (entry) {
                return !used.has(entry.pc);
            }));
            if (rest.length < extra) {
                throw new Error("Not enough keys for the extra selection");
            }
            rest.slice(0, extra).forEach(function (entry) {
                chosen.push({ entry: entry, slot: "any" });
            });
        }
        return chosen;
    }

    function selectDistinctGroups(pool, count) {
        var present = ["A", "B", "C"].filter(function (group) {
            return pool.some(function (entry) {
                return entry.group === group;
            });
        });
        if (present.length < count) {
            throw new Error("Not enough diminished 7th groups");
        }
        return shuffle(present).slice(0, count).map(function (group) {
            var options = pool.filter(function (entry) {
                return entry.group === group;
            });
            return { entry: shuffle(options)[0], slot: group };
        });
    }

    function selectList(pool, count, blocked) {
        var options = shuffle(pool.filter(function (entry) {
            return !blocked || !blocked.has(entry.pc);
        }));
        if (options.length < count) {
            throw new Error("Not enough keys in the list");
        }
        return options.slice(0, count).map(function (entry) {
            return { entry: entry, slot: "examiner" };
        });
    }

    function articulationFor(instrument, key) {
        if (instrument.articulation === "percussion") {
            return "Hand to hand, either hand to start";
        }
        if (instrument.articulation === "bowing" || instrument.articulation === "piano") {
            return instrument.bowing[key] || "";
        }
        return "";
    }

    function commentFor(item, instrument) {
        var parts = [];
        if (item.slot === "A" || item.slot === "B" || item.slot === "C") {
            parts.push("Group " + item.slot);
        } else if (item.slot === "any") {
            parts.push("Any group (Group " + item.group + ")");
        } else if (item.slot === "candidate") {
            parts.push("Starting note selected by the candidate");
        } else if (item.slot === "examiner") {
            parts.push("Selected by the examiner");
        }
        if (item.articulation) {
            parts.push(item.articulation);
        }
        if (item.tempo) {
            parts.push(tempoWords(item.tempo));
        }
        if (item.key === "dominant" && instrument.id !== "piano") {
            parts.push("Resolve to the tonic");
        }
        if (item.key === "dominant" && instrument.id === "piano") {
            parts.push("Do not resolve to the tonic");
        }
        return parts.join(". ");
    }

    function makeItem(section, chosen, instrument) {
        var entry = chosen.entry;
        var tempo = instrument.tempi[section.tempo];
        var item = {
            key: section.key,
            label: section.label,
            note: entry.name,
            range: entry.range,
            rangeLabel: formatRange(entry.range),
            tempo: tempo,
            tempoLabel: formatTempo(tempo),
            slot: chosen.slot,
            group: entry.group,
            columnIndex: entry.index,
            articulationMode: instrument.articulation === "mixture" ? "mixture" : "stipulated",
            articulation: articulationFor(instrument, section.key)
        };
        item.comment = commentFor(item, instrument);
        return item;
    }

    function buildOnce(instrument) {
        var template = TEMPLATES[instrument.template];
        var items = [];
        var blocked = {
            harmonic: new Set(),
            majorArp: new Set()
        };

        template.forEach(function (section) {
            if (section.mode === "candidate") {
                var tempo = instrument.tempi[section.tempo];
                var chromatic = {
                    key: section.key,
                    label: section.label,
                    note: "Candidate's choice",
                    range: instrument.chromatic.range,
                    rangeLabel: formatRange(instrument.chromatic.range),
                    tempo: tempo,
                    tempoLabel: formatTempo(tempo),
                    slot: "candidate",
                    group: null,
                    columnIndex: null,
                    articulationMode: instrument.articulation === "mixture" ? "mixture" : "stipulated",
                    articulation: articulationFor(instrument, section.key)
                };
                chromatic.comment = commentFor(chromatic, instrument);
                items.push(chromatic);
                return;
            }

            if (section.mode === "fixed") {
                var fixed = instrument.fixed.filter(function (row) {
                    return row.key === section.key;
                })[0];
                var fixedTempo = instrument.tempi[section.tempo];
                var fixedItem = {
                    key: section.key,
                    label: section.label,
                    note: fixed.note,
                    range: fixed.range,
                    rangeLabel: formatRange(fixed.range),
                    tempo: fixedTempo,
                    tempoLabel: formatTempo(fixedTempo),
                    slot: "examiner",
                    group: null,
                    columnIndex: null,
                    articulationMode: "stipulated",
                    articulation: articulationFor(instrument, section.key)
                };
                fixedItem.comment = commentFor(fixedItem, instrument);
                items.push(fixedItem);
                return;
            }

            var family = section.family || null;
            var pool = listedEntries(instrument, section.key, family);
            var exclude = section.exclude ? blocked[section.exclude] : new Set();
            var chosen;
            if (section.mode === "groups") {
                chosen = selectGrouped(pool, section.perGroup, section.extra, exclude);
            } else if (section.mode === "distinctGroups") {
                chosen = selectDistinctGroups(pool, section.count);
            } else {
                chosen = selectList(pool, section.count, null);
            }

            chosen.forEach(function (pick) {
                var item = makeItem(section, pick, instrument);
                if (section.slotKey) {
                    item.slotKey = section.slotKey;
                }
                items.push(item);
                if (section.key === "harmonic") {
                    blocked.harmonic.add(pick.entry.pc);
                }
                if (section.key === "majorArp") {
                    blocked.majorArp.add(pick.entry.pc);
                }
            });
        });

        if (instrument.articulation === "mixture") {
            var options = ["Slurred", "Legato-tongued", "Staccato"];
            var bag = [];
            var mixtureItems = items.filter(function (item) {
                return item.articulationMode === "mixture";
            });
            while (bag.length < mixtureItems.length) {
                bag = bag.concat(shuffle(options));
            }
            mixtureItems.forEach(function (item, index) {
                item.articulation = bag[index];
                item.comment = commentFor(item, instrument);
            });
        }

        var kit = [];
        if (instrument.kitPatterns) {
            kit = shuffle(instrument.kitPatterns).slice(0, instrument.kitCount);
        }

        return {
            instrument: instrument,
            items: items,
            kit: kit,
            rudiments: instrument.rudiments || [],
            templateTitle: TEMPLATE_TITLES[instrument.template]
        };
    }

    function signature(set) {
        var parts = set.items.map(function (item) {
            return item.key + ":" + (item.slotKey || "") + ":" + item.note + ":" + item.range + ":" + item.slot;
        });
        set.kit.forEach(function (pattern) {
            parts.push("kit:" + pattern.pattern);
        });
        return parts.join("|");
    }

    function generate(instrument, options) {
        var previous = options && options.previous;
        var lastError = null;
        var attempt;
        var fallback = null;
        for (attempt = 0; attempt < 80; attempt += 1) {
            try {
                var set = buildOnce(instrument);
                set.signature = signature(set);
                if (!fallback) {
                    fallback = set;
                }
                if (previous && set.signature === previous) {
                    continue;
                }
                return set;
            } catch (error) {
                lastError = error;
            }
        }
        if (fallback) {
            fallback.repeated = true;
            return fallback;
        }
        throw lastError || new Error("Could not build a set for " + instrument.name);
    }

    function instrumentById(id) {
        var found = null;
        syllabus.instruments.forEach(function (instrument) {
            if (instrument.id === id) {
                found = instrument;
            }
        });
        return found;
    }

    var api = {
        generate: generate,
        listedEntries: listedEntries,
        rangeFor: rangeFor,
        formatRange: formatRange,
        formatTempo: formatTempo,
        displayNote: displayNote,
        signature: signature,
        instrumentById: instrumentById,
        GROUP_LISTS: GROUP_LISTS,
        TEMPLATES: TEMPLATES,
        TEMPLATE_TITLES: TEMPLATE_TITLES,
        PITCH_CLASS: PITCH_CLASS
    };

    root.Class2Generate = api;
    if (typeof module === "object" && module.exports) {
        module.exports = api;
    }
}(typeof globalThis !== "undefined" ? globalThis : this));
