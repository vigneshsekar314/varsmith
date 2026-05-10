import { WordListType } from "../preferences/CriteriaForm";

const twoToFive = "2 - 5 characters";
const sixToTwelve = "6 - 12 characters";
const thirteenToSixteen = "12 - 16 characters";
const noLimit = "no limit";

const varLengthOptions = [twoToFive, sixToTwelve, thirteenToSixteen, noLimit];


const uptoFive = "upto 5";
const uptoTen = "upto 10";
const uptoFifteen = "upto 15";

const numberToGenOptions = [uptoFive, uptoTen, uptoFifteen];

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

const booleanPrefixList = ["should", "is", "do", "does", "has"];
const boolPrefixList: WordListType[] = [
  {
    id: "6501774c-494b-409f-a764-4e27d5034fcc",
    item: "should"
  },
  {
    id: "b099aa52-b75c-4add-b3af-4ee1549c28ad",
    item: "is"
  },
  {
    id: "80ab69ab-4d0a-4628-8960-0d9567dbf2bd",
    item: "do"
  },
  {
    id: "3baa3079-bad8-46f1-baba-dc77f29402a3",
    item: "does"
  },
  {
    id: "52ca76d0-dba2-450f-9384-5cda4866e2af",
    item: "has"
  }
];
const otherPrefixList: string[] = [];
const actionWordsList: string[] = [];
const highContextList: string[] = [];
const lowContextList: string[] = [];

const prefixPortalTitle = "Prefix";

export { twoToFive, sixToTwelve, thirteenToSixteen, uptoFive, uptoTen, uptoFifteen, noLimit, CasingOptions, booleanPrefixes, varTypes, numberToGenOptions, nonBooleanVarType, booleanVarType, varLengthOptions, prefixPortalTitle, boolPrefixList, otherPrefixList, actionWordsList, highContextList, lowContextList };
