import { booleanPrefixes } from "../constants/criteriaConstants";

/**
* Pick a random Item from a list
* @param items - list of items to pick from
* @returns an item picked at random
*/
function PickRandomItem(items: string[]): string {
  return items[Math.floor(Math.random() * items.length)];
}

function getMinPrefixLength() {
  return Math.min(...booleanPrefixes.map(x => x.length));
}


export { PickRandomItem, getMinPrefixLength };
