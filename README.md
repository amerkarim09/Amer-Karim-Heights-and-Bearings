# Amer Karim - Heights and Bearings

The applied trigonometry of the maths and mechanics papers as a working page: the height of something seen at
an angle of elevation, how far back to stand for a known height, a tower measured from two points on the same
line, and a journey turned into how far north and how far east with the bearing home.

Every number on the page comes from `lib.js`, the same file the test suite runs.

- Live page: https://amerkarim09.github.io/Amer-Karim-Heights-and-Bearings/
- Source: https://github.com/amerkarim09/Amer-Karim-Heights-and-Bearings

## What it does

- **Height from an elevation**: `d tan θ`, and the same relation solved for the distance when the height is
  what is known.
- **A tower from two points**: two observers on the same line, a distance apart, with the angle at each. The
  height is `D / (cot β - cot α)`, and the nearer angle must be the larger one, because otherwise the two
  points are not on the same side of the tower at all.
- **Bearings**: a distance along a bearing split into north and east, the bearing home as the bearing plus
  half a turn, and the bearing between two places from their north and east offsets, which the tests check
  round trip for five bearings.
- Refusals: an angle that is not strictly between 0 and 90 degrees, a zero or negative distance or height, a
  bearing outside 0 to 360, a far angle that is not smaller than the near one, and two offsets that are both
  zero.

## Run the tests

```bash
npm test
```

Eight groups cover the height from an elevation, the distance for a known height, the tower from two points,
a distance split into north and east, the bearing home and the bearing between two places, the round trip,
what is refused, and the file defining the global the page calls.

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module, because Node takes the
`module.exports` path and would otherwise hide a broken browser global.

## Files

- `lib.js` - the elevations, the tower and the bearings, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/heights.test.mjs` - the suite.

## License

MIT, Amer Karim.