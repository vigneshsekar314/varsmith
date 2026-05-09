import { booleanPrefixes } from "../constants/criteriaConstants";
import { Accessor } from "solid-js";
import { WordListType } from "../preferences/CriteriaForm";

/**
* Pick a random Item from a list
* @param items - list of items to pick from
* @returns an item picked at random
*/
function pickRandomItem(items: string[]): string {
  return items[Math.floor(Math.random() * items.length)];
}

/**
* Pick a random Item from a list of id and item
* @param items - list of items to pick from
* @returns an item picked at random
*/
function pickRandomFromAccessor(items: WordListType[]): string | null {
  if (items.length == 0) return null;
  const wordToPick = items[Math.floor(Math.random() * items.length)];
  return wordToPick.item;
}

function getMinPrefixLength() {
  return Math.min(...booleanPrefixes.map(x => x.length));
}

function fetchWordsWithinLength(words: Accessor<WordListType[]>, minWordLen: number) {
  return words().filter((item) => item.item.length <= minWordLen);
}

function fetchWordsList(words: WordListType[], minWordLen: number) {
  return words.filter((item) => item.item.length <= minWordLen);
}

function nullRemove(word: string | null): string {
  return word ? word : "";
}


export { pickRandomItem, getMinPrefixLength, fetchWordsWithinLength, pickRandomFromAccessor, nullRemove, fetchWordsList };
