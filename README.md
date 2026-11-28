# Class 2 Scales

A static tool for setting an RMSM Class 2 scales and arpeggios assessment. Woodwind, brass, percussion and piano are on `index.html`. Violin, viola, cello and double bass are on `strings.html`.

Choose an instrument, fill in the candidate’s number, rank, name, date and band, and press **Generate Scales**. The page builds a set from Annex B and Chapter 4 of the Class 2 Syllabus of Requirements (Jul 24). **Download PDF** saves that set on the Annex C form for the instrument group, as A4, in the browser. Each scale has a choice of 1, 1/2 or 0, and a total adds the chosen marks. There is no server.

The live address, once GitHub Pages is on for this repository, is [https://rgreenwood7600-boop.github.io/Class-2-Scales/](https://rgreenwood7600-boop.github.io/Class-2-Scales/).

## How a set is chosen

Annex B is the selection rule. Chapter 4 is the list of written keys, ranges, tempi and articulation.

For woodwind, brass and percussion the form asks for:

- 4 major scales, 4 harmonic minor scales, 4 melodic minor scales and 4 dominant 7ths: one from group A, one from B, one from C, and one from any group
- 3 major arpeggios and 3 minor arpeggios: one from each group
- 1 chromatic scale, starting note left as the candidate’s choice
- 1 diminished 7th and 1 whole-tone scale, from the notes Chapter 4 prints

Violin, viola and cello use three of each grouped type (no extra “any group”), one diminished 7th, and one of each double-stopped type. They have no whole-tone scale. Double bass follows the four-plus-three pattern and asks for one octave scale instead of double stops or a whole-tone scale.

Piano follows Annex B’s piano adjustments: three of each main group, one major scale in 3rds, three chromatic scales a minor 3rd apart (hands together), the printed hands-separate chromatic scale on A♯/C♯, and two diminished 7ths from two different groups.

A harmonic-minor starting note is not used again for melodic minor. A major-arpeggio starting note is not used again for a minor arpeggio or a dominant 7th. The same pitch under a different spelling (F♯ and G♭) counts as the same note. Pressing Generate again avoids the previous set.

Woodwind and brass articulations are a mixture of slurred, legato-tongued and staccato. Strings show the bowing Chapter 4 prints. Percussion is hand to hand. Every snare rudiment is listed, because Chapter 4 tests them all. Two kit patterns are chosen from the five in Chapter 4.

## Clefs

Where Chapter 4 prints more than one row of key names, each row is its own instrument. The octave figure is the one in that column. Groups A, B and C are applied to the written names on that row.

- Bb Cornet, Trumpet and Flugel Horn, and Eb Cornet
- Tenor Trombone, bass clef and treble clef
- Euphonium, bass clef and treble clef
- Baritone has the single row on its own table
- Eb Tuba and Bb Tuba, each in bass clef and treble clef

## How to amend the scales

All of the syllabus data is in `syllabus.js`. You do not need a build step. Edit that file and reload the page.

Each instrument has `columns`, the 12 written pitch names from left to right, and `ranges`. A range row is created with a 12-character code:

- `1`, `2`, `3`, `4` — that many octaves
- `t` — to the 12th
- `.` — shaded in Chapter 4, so that key is not used

The characters follow the same left-to-right order as `columns`. Shared tables (for example both tuba clefs) point at the same range object and only the column names change.

Tempi are `tempi` on the instrument: `scales`, `arpeggios`, `sevenths`, and where needed `doubleStop`, `thirds` or `octaveScale`. `beat` is `quarter` (♩), `dotted` (♩.) or `quaver` (♪).

`bowing` is the articulation or bowing text for strings and piano. Woodwind and brass use `articulation: "mixture"`.

The number of items, and which Annex B family they use, is `TEMPLATES` in `generate.js`. Group membership is `GROUP_LISTS` in that same file. Change those if a future amendment changes how many must come from group A, B or C.

After a change, run:

```
node test-generate.js
node test-pdf.js
```

`test-generate.js` builds 200 sets for every instrument and checks the group rules, the exclusions, and that every note and range is one Chapter 4 prints for that clef. `test-pdf.js` builds an Annex C PDF for each template.

## Files

- `index.html` — woodwind, brass, percussion and piano
- `strings.html` — violin, viola, cello and double bass
- `styles.css` — the page, including a narrow screen
- `syllabus.js` — keys, ranges, tempi, bowings, rudiments and Table 1
- `generate.js` — choosing the set
- `app.js` — the page
- `download-pdf.js` — the A4 Annex C form
- `.github/workflows/pages.yml` — publishes the site from `main`

Keep those files in the same folder. The PDF does not need an internet connection.

## Decisions worth checking

These follow the syllabus where it is clear, and are flagged where it is not.

- Each scale row is marked 1, 1/2 or 0. Nothing is selected when the PDF opens. The total is an editable form field. Chrome and Acrobat add the marks. macOS Preview does not run PDF JavaScript, so the total can be typed. The denominator is the number of scale rows. Every current template has 25, so the total is out of 25. Table 1 is not printed on the form.
- Piano asks for two diminished 7ths and also says one must come from each group. Two items cannot cover three groups, and Annex C has two rows, so the page picks two from different groups.
- Chapter 4 prints one cell for double-stopped harmonic and melodic minor octaves. Both rows on the violin, viola and cello form use that cell, so they share a starting note. The “do not reuse a harmonic starting note” rule still applies to the single-note scales.
- Bassoon arpeggios are printed as a crotchet at 58–64. The other woodwind print a dotted crotchet at the same quaver-triplet speed. The page follows the bassoon printing.
- Piano arpeggios are printed as a crotchet at 112–132, the same figures as the 7ths.
- Double bass octave scales have no tempo of their own. They are shown at the single-note scale tempo.
- “Scales a 3rd/6th apart” is the tempo for major scales in 3rds and for both chromatic minor-3rd patterns. Chapter 4 does not list a scale in 6ths.
- Kit patterns: Chapter 4 says a selection and does not say how many. The page chooses two of the five.
- Chromatic scales, other than the piano minor-3rd patterns, are left as “Candidate’s choice” rather than a named note.
- Baritone has one pitch row in Chapter 4. There is no separate treble-clef baritone.
- Annex B groups are matched to the written names of the selected clef, not to concert pitch.
