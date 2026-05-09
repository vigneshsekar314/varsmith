import { CasingOptions } from "../constants/criteriaConstants";

function capitalize(s: string) {
  if (s.length == 0) return s;
  if (s.length == 1) return s[0].toUpperCase();
  return s[0].toUpperCase() + s.slice(1, s.length);
}

/**
* combine a list of words with the specified casing
* @param itemList - words list to combine into a single word 
* @param casing - type of casing to be used when combining words
*/
function combineWordsWithCasing(itemList: string[], casing: CasingOptions): string {
  if (itemList.length == 0) return "";
  switch (casing) {
    case CasingOptions.camelCase:
      if (itemList.length == 1) return itemList[0];
      return itemList[0].toLowerCase() + itemList.slice(1, itemList.length).map(x => capitalize(x)).join('');
    case CasingOptions.pascalCase:
      return itemList.map(x => capitalize(x)).join('');
    case CasingOptions.snakeCase:
      return itemList.join('_');
    case CasingOptions.kebabCase:
      return itemList.join('-');
    default:
      throw new Error("Invalid Casing Option");
  }
}

function getCasingFromString(casing: string): CasingOptions {
  switch (casing) {
    case CasingOptions.camelCase:
      return CasingOptions.camelCase;
    case CasingOptions.pascalCase:
      return CasingOptions.pascalCase;
    case CasingOptions.kebabCase:
      return CasingOptions.kebabCase;
    case CasingOptions.snakeCase:
      return CasingOptions.snakeCase;
    default:
      throw new Error("Invalid casing option");
  }
}

export { capitalize, combineWordsWithCasing, getCasingFromString };
