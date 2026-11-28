"use strict";

/*
 * RMSM Class 2 scales and arpeggios, taken from Chapter 4 of the
 * Syllabus of Requirements (Jul 24, issued Jan 2026) and from Annex B.
 *
 * Each instrument has 12 columns, left to right, in the order printed
 * for that clef or version. A range code is 12 characters:
 *   1, 2, 3, 4  octaves
 *   t           to the 12th
 *   .           shaded in the syllabus (not required)
 *
 * The column names are the written pitches for that row. Where a
 * column is printed as C#/Db, both spellings are stored. Annex B
 * groups are applied to those written names. See README.md.
 */

(function (root) {
    function code(label, value) {
        if (value.length !== 12) {
            throw new Error(label + " has " + value.length + " columns: " + value);
        }
        return value.split("").map(function (character) {
            if (character === ".") {
                return null;
            }
            if (character === "t") {
                return "12th";
            }
            return character;
        });
    }

    var STANDARD = [
        ["C"], ["C#", "Db"], ["D"], ["D#", "Eb"], ["E"], ["F"],
        ["F#", "Gb"], ["G"], ["G#", "Ab"], ["A"], ["Bb"], ["B"]
    ];
    var EB_CORNET = [
        ["Bb"], ["B"], ["C"], ["C#", "Db"], ["D"], ["D#", "Eb"],
        ["E"], ["F"], ["F#", "Gb"], ["G"], ["G#", "Ab"], ["A"]
    ];
    var TREBLE_BRASS = [
        ["D"], ["D#", "Eb"], ["E"], ["F"], ["F#", "Gb"], ["G"],
        ["G#", "Ab"], ["A"], ["Bb"], ["B"], ["C"], ["C#", "Db"]
    ];
    var EB_TUBA_TREBLE = [
        ["A"], ["Bb"], ["B"], ["C"], ["C#", "Db"], ["D"],
        ["D#", "Eb"], ["E"], ["F"], ["F#", "Gb"], ["G"], ["G#", "Ab"]
    ];
    var BB_TUBA_BASS = [
        ["G"], ["G#", "Ab"], ["A"], ["Bb"], ["B"], ["C"],
        ["C#", "Db"], ["D"], ["D#", "Eb"], ["E"], ["F"], ["F#", "Gb"]
    ];

    function same(label, value) {
        var parsed = code(label, value);
        return {
            major: parsed,
            harmonic: parsed,
            melodic: parsed,
            majorArp: parsed,
            minorArp: parsed
        };
    }

    function windTempi(scales, arpeggios, sevenths, arpeggioBeat) {
        return {
            scales: { beat: "quarter", value: scales },
            arpeggios: { beat: arpeggioBeat || "dotted", value: arpeggios },
            sevenths: { beat: "quarter", value: sevenths }
        };
    }

    var WOODWIND_ARTICULATION = "mixture";
    var BRASS_TEMPI = windTempi("116-126", "46-48", "68-72");
    var LOW_BRASS_TEMPI = windTempi("112-120", "46-48", "68-72");

    var FLUTE = same("flute", "322222222222");
    FLUTE.dominant = code("flute dominant", "222223222222");
    FLUTE.diminished = code("flute diminished", "3.........22");
    FLUTE.whole = code("flute whole", "22..........");

    var OBOE = same("oboe", "222222tttt22");
    OBOE.dominant = code("oboe dominant", "ttt22222222t");
    OBOE.diminished = code("oboe diminished", "22........22");
    OBOE.whole = code("oboe whole", "22..........");

    var CLARINET = same("clarinet", "222233332222");
    CLARINET.dominant = code("clarinet dominant", "322222222333");
    CLARINET.diminished = code("clarinet diminished", "....333.....");
    CLARINET.whole = code("clarinet whole", "2..........2");

    var SAX = same("sax", "2222222ttt22");
    SAX.dominant = code("sax dominant", "ttt222222222");
    SAX.diminished = code("sax diminished", "....222.....");
    SAX.whole = code("sax whole", "22..........");

    var BASSOON = same("bassoon", "333222222233");
    BASSOON.dominant = code("bassoon dominant", "222333332222");
    BASSOON.diminished = code("bassoon diminished", "3.........33");
    BASSOON.whole = code("bassoon whole", "........22..");

    var HORN = same("horn", "222222222333");
    HORN.dominant = code("horn dominant", "223332222222");
    HORN.diminished = code("horn diminished", ".......222..");
    HORN.whole = code("horn whole", "2..........2");

    var CORNET = same("cornet", "2ttttt222222");
    CORNET.dominant = code("cornet dominant", "222222ttttt2");
    CORNET.diminished = code("cornet diminished", "........222.");
    CORNET.whole = code("cornet whole", "2..........2");

    var TENOR_HORN = same("tenor horn", "2ttttt222222");
    TENOR_HORN.major = code("tenor horn major", "2ttttt222322");
    TENOR_HORN.harmonic = code("tenor horn harmonic", "2ttttt222322");
    TENOR_HORN.dominant = code("tenor horn dominant", "222222.....2");
    TENOR_HORN.diminished = code("tenor horn diminished", "........222.");
    TENOR_HORN.whole = code("tenor horn whole", "2..........2");

    var TROMBONE = same("trombone", "tttt2222222t");
    TROMBONE.dominant = code("trombone dominant", "2222ttttt222");
    TROMBONE.diminished = code("trombone diminished", ".......222..");
    TROMBONE.whole = code("trombone whole", ".........22.");

    var BASS_TROMBONE = same("bass trombone", "222222222222");
    BASS_TROMBONE.dominant = code("bass trombone dominant", "222222222222");
    BASS_TROMBONE.diminished = code("bass trombone diminished", "222.........");
    BASS_TROMBONE.whole = code("bass trombone whole", "..22........");

    var EUPHONIUM = same("euphonium", "222222222232");
    EUPHONIUM.dominant = code("euphonium dominant", "222223222222");
    EUPHONIUM.diminished = code("euphonium diminished", "......222...");
    EUPHONIUM.whole = code("euphonium whole", ".........22.");

    var BARITONE = same("baritone", "2ttttt222222");
    BARITONE.dominant = code("baritone dominant", "222222ttttt2");
    BARITONE.diminished = code("baritone diminished", "......222...");
    BARITONE.whole = code("baritone whole", ".........22.");

    var TUBA = same("tuba", "222322222222");
    TUBA.dominant = code("tuba dominant", "222222223222");
    TUBA.diminished = code("tuba diminished", ".........222");
    TUBA.whole = code("tuba whole", "..22........");

    var PERCUSSION = same("percussion", "222222222222");
    PERCUSSION.dominant = code("percussion dominant", "222222222222");
    PERCUSSION.diminished = code("percussion diminished", "222.........");
    PERCUSSION.whole = code("percussion whole", "2..........2");

    var VIOLIN = same("violin", "322222233333");
    VIOLIN.dominant = code("violin dominant", "322222233333");
    VIOLIN.diminished = code("violin diminished", "2.......2...");
    VIOLIN.sixths = code("violin sixths", ".......2....");
    VIOLIN.octavesMajor = code("violin octaves major", "..1.........");
    VIOLIN.octavesMinor = code("violin octaves minor", ".......1....");
    VIOLIN.thirds = code("violin thirds", "..........2.");

    var VIOLA = same("viola", "333333222222");
    VIOLA.dominant = code("viola dominant", "322222233333");
    VIOLA.diminished = code("viola diminished", "...22....2..");
    VIOLA.sixths = code("viola sixths", "1...........");
    VIOLA.octavesMajor = code("viola octaves major", ".......1....");
    VIOLA.octavesMinor = code("viola octaves minor", "1...........");
    VIOLA.thirds = code("viola thirds", "...1........");

    var CELLO = same("cello", "333333222222");
    CELLO.melodic = code("cello melodic", "333332222222");
    CELLO.dominant = code("cello dominant", "222222222222");
    CELLO.diminished = code("cello diminished", "...22....2..");
    CELLO.sixths = code("cello sixths", "1..1........");
    CELLO.octavesMajor = code("cello octaves major", ".......1....");
    CELLO.octavesMinor = code("cello octaves minor", "1...........");
    CELLO.thirds = code("cello thirds", ".......1....");

    var BASS = same("bass", "211122222222");
    BASS.dominant = code("bass dominant", "222222111222");
    BASS.diminished = code("bass diminished", "..1.2..2...2");
    BASS.octaveScale = code("bass octave", ".....1.1....");

    var PIANO_ALL = code("piano", "444444444444");
    var PIANO = {
        major: PIANO_ALL,
        harmonic: PIANO_ALL,
        melodic: PIANO_ALL,
        majorArp: PIANO_ALL,
        minorArp: PIANO_ALL,
        dominant: PIANO_ALL,
        chromaticApart: PIANO_ALL,
        majorThirds: code("piano thirds", "2.........2."),
        diminished: code("piano diminished", "4444.44.4..4")
    };

    function wind(id, name, group, ranges, tempi, extra) {
        var instrument = {
            id: id,
            name: name,
            group: group,
            page: "band",
            template: "wind",
            columns: STANDARD,
            ranges: ranges,
            tempi: tempi,
            articulation: WOODWIND_ARTICULATION,
            chromatic: { range: "2" },
            footnotes: extra && extra.footnotes ? extra.footnotes : [],
            transposition: extra && extra.transposition ? extra.transposition : ""
        };
        return instrument;
    }

    var UPPER_BOWING_ARP = "Separate bows and slurred 3 or 9 notes to a bow (candidate's choice)";
    var UPPER_BOWING_SEVENTH = "Separate bows and slurred 4 or 8 notes to a bow (candidate's choice)";

    var instruments = [
        wind("flute", "Flute", "Woodwind", FLUTE, windTempi("120-132", "58-64", "84-96")),
        wind("oboe", "Oboe", "Woodwind", OBOE, windTempi("120-132", "58-64", "84-96")),
        wind("bb-clarinet", "Bb Clarinet", "Woodwind", CLARINET, windTempi("120-132", "58-64", "84-96")),
        wind("saxophone", "Saxophone (Alto or Tenor)", "Woodwind", SAX, windTempi("120-132", "58-64", "84-96"), {
            transposition: "Scales are the written pitches in the table, for the candidate's primary saxophone. Transposition (technical discipline): alto, the alto line up a major 6th; tenor, the tenor line in bass clef up a compound major 2nd."
        }),
        wind("bassoon", "Bassoon", "Woodwind", BASSOON, windTempi("120-132", "58-64", "84-96", "quarter"), {
            footnotes: [
                "Ch. 4 prints the bassoon arpeggio mark as a crotchet (♩ = 58-64). Flute, oboe, clarinet and saxophone print a dotted crotchet at the same quaver-triplet speed. This page follows the bassoon printing."
            ]
        }),
        wind("french-horn", "French Horn", "Brass", HORN, windTempi("116-126", "46-48", "68-72"), {
            transposition: "Eb Horn: read an F Horn part down a tone (Ch. 4). The keys below are the written pitches in the French Horn table."
        }),
        wind("bb-cornet", "Bb Cornet, Trumpet and Flugel Horn", "Brass", CORNET, windTempi("116-120", "46-48", "68-72"), {
            transposition: "Keys are the Bb Instruments row (C to B)."
        }),
        {
            id: "eb-cornet",
            name: "Eb Cornet",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: EB_CORNET,
            ranges: CORNET,
            tempi: windTempi("116-120", "46-48", "68-72"),
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Eb Soprano Cornet: transpose a Bb Cornet part down a perfect 4th or up a perfect 5th, and choose the octave to suit (Ch. 4). Keys below are the Eb Cornet row.",
            footnotes: []
        },
        wind("eb-tenor-horn", "Eb Tenor Horn", "Brass", TENOR_HORN, BRASS_TEMPI, {
            transposition: "Transpose a Horn in F part up a major 2nd to sound at pitch (Ch. 4). Keys below are the written pitches in the Eb Tenor Horn table."
        }),
        {
            id: "tenor-trombone-bass",
            name: "Tenor Trombone (bass clef)",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: STANDARD,
            ranges: TROMBONE,
            tempi: LOW_BRASS_TEMPI,
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Keys are the bass clef row (C to B).",
            footnotes: []
        },
        {
            id: "tenor-trombone-treble",
            name: "Tenor Trombone (treble clef)",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: TREBLE_BRASS,
            ranges: TROMBONE,
            tempi: LOW_BRASS_TEMPI,
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Keys are the treble clef row (D, Eb, E, F, F#, G, Ab, A, Bb, B, C, C#).",
            footnotes: []
        },
        wind("bass-trombone", "Bass Trombone", "Brass", BASS_TROMBONE, LOW_BRASS_TEMPI),
        {
            id: "euphonium-bass",
            name: "Euphonium (bass clef)",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: STANDARD,
            ranges: EUPHONIUM,
            tempi: BRASS_TEMPI,
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Keys are the bass clef row (C to B).",
            footnotes: []
        },
        {
            id: "euphonium-treble",
            name: "Euphonium (treble clef)",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: TREBLE_BRASS,
            ranges: EUPHONIUM,
            tempi: BRASS_TEMPI,
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Keys are the treble clef row (D, Eb, E, F, F#, G, Ab, A, Bb, B, C, C#).",
            footnotes: []
        },
        wind("baritone", "Baritone", "Brass", BARITONE, BRASS_TEMPI, {
            transposition: "Ch. 4 gives Baritone one pitch row (C to B), separate from the Euphonium table. There is no treble-clef row."
        }),
        {
            id: "eb-tuba-bass",
            name: "Eb Tuba (bass clef)",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: STANDARD,
            ranges: TUBA,
            tempi: BRASS_TEMPI,
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Keys are the Eb Tuba bass clef row (C to B).",
            footnotes: []
        },
        {
            id: "eb-tuba-treble",
            name: "Eb Tuba (treble clef)",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: EB_TUBA_TREBLE,
            ranges: TUBA,
            tempi: BRASS_TEMPI,
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Keys are the Eb Tuba treble clef row (A, Bb, B, C, C#, D, Eb, E, F, F#, G, Ab).",
            footnotes: []
        },
        {
            id: "bb-tuba-bass",
            name: "Bb Tuba (bass clef)",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: BB_TUBA_BASS,
            ranges: TUBA,
            tempi: BRASS_TEMPI,
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Keys are the Bb Tuba bass clef row (G, Ab, A, Bb, B, C, C#, D, Eb, E, F, F#).",
            footnotes: []
        },
        {
            id: "bb-tuba-treble",
            name: "Bb Tuba (treble clef)",
            group: "Brass",
            page: "band",
            template: "wind",
            columns: EB_TUBA_TREBLE,
            ranges: TUBA,
            tempi: BRASS_TEMPI,
            articulation: "mixture",
            chromatic: { range: "2" },
            transposition: "Keys are the Bb Tuba treble clef row (A, Bb, B, C, C#, D, Eb, E, F, F#, G, Ab).",
            footnotes: []
        },
        {
            id: "percussion",
            name: "Percussion",
            group: "Percussion",
            page: "band",
            template: "wind",
            columns: STANDARD,
            ranges: PERCUSSION,
            tempi: windTempi("120-132", "58-64", "112-120"),
            articulation: "percussion",
            chromatic: { range: "2" },
            transposition: "Scales are for tuned percussion, played hand to hand. Snare rudiments and kit patterns are the technical discipline in Ch. 4, listed under the scales.",
            footnotes: [
                "Ch. 4 says every snare rudiment is tested, so the list is the full table, not a random subset. Kit patterns are 'a selection'; the syllabus does not say how many, so two are chosen."
            ],
            rudiments: [
                { name: "Single Paradiddle (with and without accents)", tempo: { beat: "quarter", value: "140" }, values: "semiquavers" },
                { name: "Paradiddle-diddle (with and without accents)", tempo: { beat: "quarter", value: "228" }, values: "quavers" },
                { name: "Doubles (separate or bounced)", tempo: { beat: "quarter", value: "140" }, values: "semiquavers" },
                { name: "Swiss Army Triplet (right hand and left-hand lead)", tempo: { beat: "quarter", value: "152" }, values: "triplet quavers" },
                { name: "Ruffs (alternating hands)", tempo: { beat: "quarter", value: "100" }, values: "crotchets" },
                { name: "Drags (alternating hands)", tempo: { beat: "quarter", value: "128" }, values: "crotchets" },
                { name: "Pataflafla (right or left-hand lead)", tempo: { beat: "quarter", value: "140" }, values: "quavers" },
                { name: "Press Roll (pp to ff over 1 minute)", tempo: null, values: "" },
                { name: "Open Roll (double stroke)", tempo: null, values: "" },
                { name: "Single Stroke Roll (right or left-hand lead)", tempo: null, values: "" },
                { name: "Flams (alternating hands)", tempo: { beat: "quarter", value: "96" }, values: "quavers" },
                { name: "Flam Taps (alternating hands)", tempo: { beat: "quarter", value: "140" }, values: "quavers" },
                { name: "Flam Paradiddle", tempo: { beat: "quarter", value: "196" }, values: "quavers" }
            ],
            kitPatterns: [
                { pattern: "Latin Song Groove", source: "La Almeja Pequena" },
                { pattern: "Medium/fast swing", source: "Whodunnit?" },
                { pattern: "Funky groove", source: "Get in Line" },
                { pattern: "Rock 'N Roll", source: "The Jazz Police" },
                { pattern: "Shuffle", source: "That's How We Roll" }
            ],
            kitCount: 2,
            kitSource: "Gordon Goodwin's Big Phat Play Along Vols 1 and 2 (Alfred Music)"
        },
        {
            id: "violin",
            name: "Violin",
            group: "Strings",
            page: "strings",
            template: "upperStrings",
            columns: STANDARD,
            ranges: VIOLIN,
            tempi: {
                scales: { beat: "quarter", value: "112-120" },
                arpeggios: { beat: "dotted", value: "48-50" },
                sevenths: { beat: "quarter", value: "72-76" },
                doubleStop: { beat: "quarter", value: "72" }
            },
            articulation: "bowing",
            chromatic: { range: "2" },
            bowing: {
                major: "Separate bows and slurred, 1 octave to a bow",
                harmonic: "Separate bows and slurred, 1 octave to a bow",
                melodic: "Separate bows and slurred, 1 octave to a bow",
                chromatic: "Separate bows and slurred 12 notes to a bow",
                majorArp: UPPER_BOWING_ARP,
                minorArp: UPPER_BOWING_ARP,
                dominant: UPPER_BOWING_SEVENTH,
                diminished: UPPER_BOWING_SEVENTH,
                sixths: "Separate bows",
                octavesMajor: "Separate bows",
                octavesMinor: "Separate bows",
                thirds: "Slurred bowing and repeated notes"
            },
            footnotes: []
        },
        {
            id: "viola",
            name: "Viola",
            group: "Strings",
            page: "strings",
            template: "upperStrings",
            columns: STANDARD,
            ranges: VIOLA,
            tempi: {
                scales: { beat: "quarter", value: "108-112" },
                arpeggios: { beat: "dotted", value: "44-46" },
                sevenths: { beat: "quarter", value: "66-70" },
                doubleStop: { beat: "quarter", value: "66" }
            },
            articulation: "bowing",
            chromatic: { range: "2" },
            bowing: {
                major: "Separate bows and slurred, 3 octaves to a bow",
                harmonic: "Separate bows and slurred, 3 octaves to a bow",
                melodic: "Separate bows and slurred, 3 octaves to a bow",
                chromatic: "Separate bows and slurred 12 notes to a bow",
                majorArp: UPPER_BOWING_ARP,
                minorArp: UPPER_BOWING_ARP,
                dominant: UPPER_BOWING_SEVENTH,
                diminished: UPPER_BOWING_SEVENTH,
                sixths: "Separate bows",
                octavesMajor: "Separate bows",
                octavesMinor: "Separate bows",
                thirds: "Slurred bowing and repeated notes"
            },
            footnotes: ["All scales and arpeggios are to be performed using even notes."]
        },
        {
            id: "cello",
            name: "Cello",
            group: "Strings",
            page: "strings",
            template: "upperStrings",
            columns: STANDARD,
            ranges: CELLO,
            tempi: {
                scales: { beat: "quarter", value: "94-100" },
                arpeggios: { beat: "dotted", value: "40-42" },
                sevenths: { beat: "quarter", value: "60-64" },
                doubleStop: { beat: "quarter", value: "60" }
            },
            articulation: "bowing",
            chromatic: { range: "2" },
            bowing: {
                major: "Separate bows and slurred, one octave to a bow",
                harmonic: "Separate bows and slurred, one octave to a bow",
                melodic: "Separate bows and slurred, one octave to a bow",
                chromatic: "Separate bows and slurred 6 notes to a bow",
                majorArp: UPPER_BOWING_ARP,
                minorArp: UPPER_BOWING_ARP,
                dominant: UPPER_BOWING_SEVENTH,
                diminished: UPPER_BOWING_SEVENTH,
                sixths: "Separate bows",
                octavesMajor: "Broken steps",
                octavesMinor: "Broken steps",
                thirds: "Broken steps"
            },
            footnotes: []
        },
        {
            id: "double-bass",
            name: "Double Bass",
            group: "Strings",
            page: "strings",
            template: "doubleBass",
            columns: STANDARD,
            ranges: BASS,
            tempi: {
                scales: { beat: "quarter", value: "70-76" },
                arpeggios: { beat: "dotted", value: "64-66" },
                sevenths: { beat: "quarter", value: "54-56" },
                octaveScale: { beat: "quarter", value: "70-76" }
            },
            articulation: "bowing",
            chromatic: { range: "2" },
            bowing: {
                major: "Pizzicato, separate bows and slurred 2 beats to a bow",
                harmonic: "Pizzicato, separate bows and slurred 2 beats to a bow",
                melodic: "Pizzicato, separate bows and slurred 2 beats to a bow",
                chromatic: "Pizzicato and 3 beats to a bow",
                majorArp: "Pizzicato, separate bows and slurred 1 beat to a bow",
                minorArp: "Pizzicato, separate bows and slurred 1 beat to a bow",
                dominant: "Pizzicato, separate bows and slurred 2 beats to a bow",
                diminished: "Pizzicato, separate bows and slurred 2 beats to a bow",
                octaveScale: "Separate bows and pizzicato only"
            },
            footnotes: [
                "All scales and arpeggios are to be performed using even notes.",
                "Ch. 4 does not print a separate tempo for octave scales. They are shown at the single-note scale tempo."
            ]
        },
        {
            id: "piano",
            name: "Piano",
            group: "Keyboard",
            page: "band",
            template: "piano",
            columns: STANDARD,
            ranges: PIANO,
            tempi: {
                scales: { beat: "quarter", value: "160-176" },
                arpeggios: { beat: "quarter", value: "112-132" },
                sevenths: { beat: "quarter", value: "112-132" },
                thirds: { beat: "quarter", value: "96-104" }
            },
            articulation: "piano",
            bowing: {
                major: "Hands together (similar motion) and separately, legato and staccato",
                harmonic: "Hands together (similar motion) and separately, legato and staccato",
                melodic: "Hands together (similar motion) and separately, legato and staccato",
                majorThirds: "Hands separately, legato only",
                chromaticApart: "Hands together, legato and staccato",
                chromaticSeparate: "Hands separately, legato only",
                majorArp: "Hands together (similar motion) and separately, legato and staccato",
                minorArp: "Hands together (similar motion) and separately, legato and staccato",
                dominant: "Hands together and separately, legato and staccato",
                diminished: "Hands together and separately, legato and staccato"
            },
            fixed: [
                {
                    key: "chromaticSeparate",
                    note: "A#/C#",
                    range: "2"
                }
            ],
            footnotes: [
                "Dominant 7ths are not resolved to the tonic.",
                "The arpeggio metronome mark is printed as a crotchet, the same figures as the 7ths (♩ = 112-132).",
                "Major scales in 3rds, and both chromatic minor-3rd patterns, use the 'scales a 3rd/6th apart' tempo. Ch. 4 mentions 6ths in that tempo line and does not list a 6ths row.",
                "Two diminished 7ths are chosen, from two different Annex B groups. The aide-memoire also says '1 from each group', which cannot all be met when only two are asked for. Annex C has two rows."
            ]
        }
    ];

    var marking = [
        {
            grade: "Distinction (95-100)",
            text: "The performance was confidently executed without fault, delivering accurate notes, pitch, and intonation. All scales were fluent and rhythmical, musically shaped and were performed with a sustained effective tempo."
        },
        {
            grade: "Merit (90-94)",
            text: "The performance was largely accurate with minimal slips / splits in notes, pitch, and intonation. All scales flowed and were performed with a stable pulse that carried some musical conviction."
        },
        {
            grade: "Pass (85-89)",
            text: "The performance was musically secure with generally correct notes, pitch and intonation with prompt recovery from slips. The scales were performed with a stable pulse for the most part however, some rhythmical inconsistencies were evident."
        },
        {
            grade: "Marginal Pass (80-84)",
            text: "The performance was musically mostly secure with some uncertainty in one discrete area only. Tone and tempo were occasionally inconsistent. There were some errors in notes and pitch, but the performance mostly maintained consistency."
        },
        {
            grade: "Working towards (1-79)",
            text: "The performance was uncertain in more than one discrete area with some items not attempted. There were frequent errors in notes and pitch with the performance lacking continuity and / or some scales not completed. Tempo was inconsistent."
        },
        {
            grade: "Fail (0)",
            text: "Elements of the assessment were not taken or a failure in the British Army Values and Standards was demonstrated."
        }
    ];

    var api = {
        instruments: instruments,
        marking: marking,
        markingNote: "Any grade in the Working Towards or Fail groupings requires a retest. All other grade groups are a pass. Isolated split notes are not marked as incorrect. Discrete areas include major scales, harmonic minor, melodic minor, major arpeggio, minor arpeggio, dominant 7ths, diminished 7ths, whole tone and chromatic scales.",
        syllabusTitle: "RMSM Class 2 Syllabus of Requirements",
        syllabusDate: "Jul 24"
    };

    root.Class2Syllabus = api;
    if (typeof module === "object" && module.exports) {
        module.exports = api;
    }
}(typeof globalThis !== "undefined" ? globalThis : this));
