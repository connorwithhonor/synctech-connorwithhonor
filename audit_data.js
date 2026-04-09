// LOCAL DATA SOURCE
// Paste your exports here, keyed by City Name or Zip.

window.AUDIT_DATA = {
  // 1. EXAMPLE: City Name Key (Uppercase recommended)
  "VALENCIA": {
    meta: {
      asOf: "Feb 8, 2026",
      source: "IDX Export",
      note: "Segment 1: Valencia Only"
    },
    properties: [
      {
        address: "24505 Town Center Dr, Valencia",
        signal: "Prop 19 Eligible",
        confidence: 92,
        equity: 540000
      },
      {
        address: "27000 McBean Pkwy, Valencia",
        signal: "School Zone Migrator",
        confidence: 88,
        equity: 320000
      }
      // Paste up to ~500-1000 records here
    ]
  },

  // 2. EXAMPLE: Another City
  "SAUGUS": {
    meta: { asOf: "Feb 8, 2026", source: "IDX" },
    properties: [
      // Saugus records...
    ]
  },

  // 3. EXAMPLE: Zip Code Key
  "91355": {
    meta: { asOf: "Feb 8, 2026" },
    properties: [] 
  }
};