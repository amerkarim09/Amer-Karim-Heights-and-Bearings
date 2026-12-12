// Amer Karim Heights and Bearings - the trigonometry of looking up at something and of going somewhere on a bearing (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // An angle of elevation or depression is between nothing and straight up.
  function angle(v, name) {
    var a = num(v, name);
    if (a <= 0 || a >= 90) throw new Error(name + ' لازم تكون بين صفر و90 درجة');
    return a;
  }

  function tan(degrees) { return Math.tan(degrees * Math.PI / 180); }
  function cot(degrees) { return 1 / tan(degrees); }

  // The height of something seen from a known distance, from the angle of elevation.
  function heightFromElevation(distance, elevation) {
    return positive(distance, 'المسافة') * tan(angle(elevation, 'زاوية الارتفاع'));
  }

  // How far back you have to stand to see a known height at this angle.
  function distanceFromHeight(height, elevation) {
    return positive(height, 'الارتفاع') / tan(angle(elevation, 'زاوية الارتفاع'));
  }

  // The classic two-position problem: two points on the same line, D apart, with angles a at the near point
  // and b at the far one. The height is D / (cot b - cot a).
  function heightFromTwoAngles(separation, nearAngle, farAngle) {
    var d = positive(separation, 'المسافة بين النقطتين');
    var a = angle(nearAngle, 'الزاوية القريبة');
    var b = angle(farAngle, 'الزاوية البعيدة');
    if (b >= a) throw new Error('الزاوية القريبة لازم تكون أكبر من البعيدة، وإلا النقطتين مش في نفس الناحية');
    return d / (cot(b) - cot(a));
  }

  // A distance along a bearing, split into how far north and how far east it takes you.
  function components(distance, bearing) {
    var d = positive(distance, 'المسافة');
    var b = num(bearing, 'الاتجاه');
    if (b < 0 || b >= 360) throw new Error('الاتجاه لازم يكون من صفر لأقل من 360 درجة');
    return {
      north: d * Math.cos(b * Math.PI / 180),
      east: d * Math.sin(b * Math.PI / 180),
      bearing: b,
      distance: d
    };
  }

  // The bearing back from the place you reached, which is the way home.
  function backBearing(bearing) {
    var b = num(bearing, 'الاتجاه');
    if (b < 0 || b >= 360) throw new Error('الاتجاه لازم يكون من صفر لأقل من 360 درجة');
    var back = (b + 180) % 360;
    return back;
  }

  // The bearing and the distance between two points given their north and east offsets.
  function fromComponents(north, east) {
    var n = num(north, 'الإزاحة شمالاً');
    var e = num(east, 'الإزاحة شرقاً');
    if (n === 0 && e === 0) throw new Error('مفيش إزاحة، فمفيش اتجاه');
    var bearing = Math.atan2(e, n) * 180 / Math.PI;
    if (bearing < 0) bearing += 360;
    return { bearing: bearing, distance: Math.sqrt(n * n + e * e) };
  }

  var api = {
    heightFromElevation: heightFromElevation,
    distanceFromHeight: distanceFromHeight,
    heightFromTwoAngles: heightFromTwoAngles,
    components: components,
    backBearing: backBearing,
    fromComponents: fromComponents
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.HeightsAndBearings = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);