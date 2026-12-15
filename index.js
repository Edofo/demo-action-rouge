const args = require("minimist")(process.argv.slice(2));
console.log("Bonjour", args.nom || "Efrei");
