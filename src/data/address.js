// ARELION FZCO's registered address, from its IFZA trade licence. Shown in
// the footer of every page and in the home's JSON-LD (2026-11-30: 4 of the 5
// sites on page 1 for "ai consultant dubai" show a street address). Plain
// CommonJS, like footer-services.js.
const ADDRESS = {
  legalName: "ARELION FZCO",
  street: "DSO-IFZA, IFZA Properties",
  area: "Dubai Silicon Oasis",
  city: "Dubai",
  country: "United Arab Emirates",
  countryCode: "AE",
}

const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.area}, ${ADDRESS.city}, ${ADDRESS.country}`

module.exports = { ADDRESS, ADDRESS_LINE }
