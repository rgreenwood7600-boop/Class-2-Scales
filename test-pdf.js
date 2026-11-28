"use strict";

var syllabus = require("./syllabus.js");
var gen = require("./generate.js");
var pdf = require("./download-pdf.js");

var samples = ["flute", "eb-cornet", "tenor-trombone-treble", "bb-tuba-bass", "euphonium-treble", "percussion", "violin", "cello", "double-bass", "piano"];
var failures = [];
var rowCounts = {};

function check(condition, message) {
    if (!condition) {
        failures.push(message);
    }
}

samples.forEach(function (id) {
    var instrument = gen.instrumentById(id);
    var set = gen.generate(instrument);
    rowCounts[instrument.template] = set.items.length;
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
    check(text.indexOf("Table 1") === -1, id + " still prints Table 1");
    check(text.indexOf("Distinction") === -1, id + " still prints marking criteria");
    check(text.indexOf("12345678") !== -1, id + " has the candidate number");
    check(text.indexOf(instrument.name.split("(")[0].trim()) !== -1, id + " names the instrument");
    var concrete = set.items.filter(function (item) {
        return item.note !== "Candidate's choice";
    })[0];
    check(concrete && text.indexOf(concrete.note) !== -1, id + " prints a generated note");

    var markFields = text.match(/\/T \(Mark\d+\)/g) || [];
    check(markFields.length === set.items.length, id + " mark fields " + markFields.length + " vs rows " + set.items.length);
    check((text.match(/\/FT \/Btn/g) || []).length === set.items.length, id + " radio parents");
    check((text.match(/\/Ff 32768/g) || []).length === set.items.length, id + " radio flags");
    check((text.match(/\/V \/Off/g) || []).length === set.items.length, id + " radios start unselected");
    check(text.indexOf("/T (TotalMark)") !== -1, id + " has a total field");
    check(text.indexOf("/FT /Tx") !== -1, id + " total is a text field");
    check(text.indexOf("/Ff 1 ") === -1 && text.indexOf("/Ff 1/") === -1, id + " total is not read-only");
    check(text.indexOf("total+=0.5") !== -1, id + " total script scores a half");
    check(text.indexOf("/CO [") !== -1, id + " calculation order");
    check(text.indexOf("/ " + set.items.length) !== -1, id + " prints the denominator");
    var pages = (text.match(/\/Type \/Page[^s]/g) || []).length;
    if (id === "percussion") {
        check(pages === 2, "percussion pages " + pages);
        check(text.indexOf("Single Paradiddle") !== -1, "percussion lists rudiments");
    } else {
        check(pages === 1, id + " pages " + pages);
    }
});

if (failures.length) {
    console.error(failures.join("\n"));
    process.exit(1);
}

console.log("PDF fields checked.");
console.log("Rows per template: " + JSON.stringify(rowCounts));
