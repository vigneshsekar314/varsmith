
const twoToFive = "2 - 5 characters";
const sixToTwelve = "6 - 12 characters";
const thirteenToSixteen = "12 - 16 characters";
const noLimit = "no limit";

const varLengthOptions = [twoToFive, sixToTwelve, thirteenToSixteen, noLimit];


const uptoFive = "upto 5";
const uptoTen = "upto 10";
const uptoFifteen = "upto 15";

const numberToGenOptions = [uptoFive, uptoTen, uptoFifteen, noLimit];

enum CasingOptions {
  camelCase = "camelCase",
  pascalCase = "PascalCase",
  snakeCase = "snake_case",
  kebabCase = "kebab-case"
}

const booleanPrefixes = ["is", "has", "do", "should"];

const nonBooleanVarType = "non-boolean";
const booleanVarType = "boolean";
const varTypes = [booleanVarType, nonBooleanVarType];

export { twoToFive, sixToTwelve, thirteenToSixteen, uptoFive, uptoTen, uptoFifteen, noLimit, CasingOptions, booleanPrefixes, varTypes, numberToGenOptions, nonBooleanVarType, booleanVarType, varLengthOptions };
