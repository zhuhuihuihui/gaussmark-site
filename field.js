/* Gaussmark free web tool: magnetic flux density unit conversion. No network use. */
(function (root) {
  "use strict";
  // Tesla per unit. 1 G = 1e-4 T exactly; 1 µT = 10 mG.
  var UNITS = [
    { id: "T", name: "tesla (T)", t: 1 }, { id: "mT", name: "millitesla (mT)", t: 1e-3 },
    { id: "uT", name: "microtesla (µT)", t: 1e-6 }, { id: "nT", name: "nanotesla (nT)", t: 1e-9 },
    { id: "kG", name: "kilogauss (kG)", t: 0.1 }, { id: "G", name: "gauss (G)", t: 1e-4 },
    { id: "mG", name: "milligauss (mG)", t: 1e-7 }
  ];
  function unit(id) { for (var i = 0; i < UNITS.length; i++) if (UNITS[i].id === id) return UNITS[i]; return null; }
  function convert(value, from, to) {
    var r = value * unit(from).t / unit(to).t;
    return Math.abs(r) < 1e-300 ? 0 : +r.toPrecision(12); // trim float noise like 0.30000000000000004
  }
  var SUP = { "-": "\u207b", "0": "\u2070", "1": "\u00b9", "2": "\u00b2", "3": "\u00b3", "4": "\u2074", "5": "\u2075", "6": "\u2076", "7": "\u2077", "8": "\u2078", "9": "\u2079" };
  // Readable number: plain between 0.001 and 999 999, otherwise "1.23 × 10⁻⁵". Up to 4 significant figures.
  function format(v) {
    if (v === 0) return "0";
    var a = Math.abs(v);
    if (a >= 1e-3 && a < 1e6) {
      var parts = String(+v.toPrecision(4)).split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+$)/g, ",");
      return parts.join(".");
    }
    var e = Math.floor(Math.log10(a)), m = +(v / Math.pow(10, e)).toPrecision(4);
    if (Math.abs(m) >= 10) { m = +(m / 10).toPrecision(4); e += 1; }
    return m + " \u00d7 10" + String(e).replace(/./g, function (c) { return SUP[c]; });
  }
  root.Field = { UNITS: UNITS, unit: unit, convert: convert, format: format };
  if (typeof module !== "undefined" && module.exports) module.exports = root.Field;
})(typeof window !== "undefined" ? window : globalThis);
