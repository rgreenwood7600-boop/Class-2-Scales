"use strict";

var syllabus = require("./syllabus.js");
var gen = require("./generate.js");
var pdf = require("./download-pdf.js");

var samples = ["flute", "eb-cornet", "tenor-trombone-treble", "bb-tuba-bass", "euphonium-treble", "percussion", "violin", "cello", "double-bass", "piano"];
var failures = [];

function check(condition, message) {
    if (!condition) {
        failures.push(message);
    }
}

samples.forEach(function (id) {
    var instrument = gen.instrumentById(id);
    var set = gen.generate(instrument);
    var bytes = pdf.buildPdf(set, {
        number: "12345678",
        rank: "Musn",
        name: "A Candidate",
        date: "2026-03-01",
        band: "Band of the Household Cavalry"
    });
    var text = Buffer.from(bytes).toString("latin1");
    check(text.indexOf("%PDF-1.4") === 0, id + " is a PDF");
    check(text.indexOf("%%EOF") !== -1, id + " has a trailer");
    check(text.indexOf(set.templateTitle.slice(0, 24)) !== -1, id + " template title");
    check(text.indexOf("Table 1") !== -1, id + " has Table 1");
    check(text.indexOf("Distinction") !== -1, id + " has the marking criteria");
    check(text.indexOf("12345678") !== -1, id + " has the candidate number");
    check(text.indexOf("A Candidate") !== -1, id + " has the candidate name");
    check(text.indexOf(instrument.name.split("(")[0].trim()) !== -1, id + " names the instrument");
    var concrete = set.items.filter(function (item) {
        return item.note !== "Candidate's choice";
    })[0];
    check(concrete && text.indexOf(concrete.note) !== -1, id + " prints a generated note");
    var pages = (text.match(/\/Type \/Page[^s]/g) || []).length;
    check(pages >= 1, id + " has a page");
    if (id === "percussion") {
        check(text.indexOf("Single Paradiddle") !== -1, "percussion lists rudiments");
        check(set.kit.some(function (pattern) {
            return text.indexOf(pattern.pattern) !== -1;
        }), "percussion lists a kit pattern");
    }
    if (id === "eb-cornet") {
        check(text.indexOf("perfect 4th") !== -1, "Eb Cornet transposition note");
    }
});

if (failures.length) {
    console.error(failures.join("\n"));
    process.exit(1);
}

console.log("PDF built for " + samples.length + " template instruments.");
