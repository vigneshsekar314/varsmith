import { createSignal } from "solid-js";
import { CriteriaPresenter } from "./CriteriaPresenter";
import { CasingOptions, sixToTwelve, thirteenToSixteen, twoToFive, uptoFifteen, uptoFive, uptoTen } from "../constants/criteriaConstants";
import { capitalize, combineWordsWithCasing, getCasingFromString } from "../utils/manipulate";
import { show } from "../utils/show";

export interface TagListType {
  id: string;
  item: string;
}

export function CriteriaForm() {
  const [keyword, setKeyword] = createSignal('');
  const [keywordList, setKeywordList] = createSignal<TagListType[]>([]);
  const [varType, setVarType] = createSignal('non-boolean');
  const [namingConv, setNamingConv] = createSignal('camelCase');
  const [varLength, setVarLength] = createSignal(twoToFive);
  const [numToGenerate, setNumToGenerate] = createSignal<string>(uptoFive);
  const [genVarNames, setGenVarNames] = createSignal<string[]>([]);

  function handleVarType(e: Event & { currentTarget: HTMLSelectElement }) {
    e.preventDefault();
    const selection = e.currentTarget.value || "non-boolean";
    setVarType(selection);
  }

  function handleKeywordChange(e: Event & { currentTarget: HTMLInputElement }) {
    e.preventDefault();
    const keyword = e.currentTarget?.value;
    if (keyword == ',' || keyword == ' ') {
      setKeyword('');
      return;
    }
    if (keyword != null && (keyword.endsWith(',') || keyword.endsWith(' '))) {
      const commaTrimmed = keyword.substring(0, keyword.length - 1);
      setKeywordList((prev) => [...prev, { id: crypto.randomUUID(), item: commaTrimmed }]);
      setKeyword('');
      return;
    }
    setKeyword(keyword);
  }

  /**
  * Removes a tag from the tag list
  * @param e - Button click event
  * @param id - id of the tag to be removed
  */
  function handleRemoveTag(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setKeywordList((prev) => prev.filter((item) => item.id != id));
  }

  /**
  * Generate variable names based on criteria selected
  * @param e - Button click event
  */
  function handleGenerate(e: Event & { currentTarget: HTMLButtonElement }) {
    e.preventDefault();
    const varNames: string[] = [];
    // Algorithm to generate variable names
    // 1. If variable is non-boolean, no need for prefix else add `is`, `has` or `should` as prefix
    // 2. Join the list of keywords using the casing specified i.e., camelCase, PascalCase, snake_case or kebab-case. Create a combination list with keywords starting with one keyword to all.
    // 3. Combine the result of 1st and 2nd step and restrict the length to the specified character limit. If it is not possible, show warning message saying keyword length exceeds character limit
    // 4. Generate as many combinations as possible till the variable limit specified.
    if (keywordList().length == 0) return;
    let keyList = [...keywordList()]; // TODO: revisit this logic to include prefix
    for (let j = 0; j < keyList.length; j++) {
      const word = keyList[j];
      if (word.item.length > calculateVarLength(varLength())) {
        delete keyList[j];
      }
    }
    // show(keyList.map(x => x.item), "keyList");
    const maxNumberToGenerate: number = calculateNumToGenerate(numToGenerate());
    const prefixList = ["is", "has", "should"];
    // for (let i = 0; i < maxNumberToGenerate; i++) {
    // let varName = '';
    const prefix: string = varType() == "boolean" ? prefixList[Math.floor(Math.random() * prefixList.length)] : "";
    const genWords = combineKeywords(keyList.map(x => x.item), calculateVarLength(varLength()), maxNumberToGenerate);
    show(genWords, "genWords");
    genWords.map(x => {
      const fullWord = prefix + x;
      if (!varNames.includes(fullWord)) {
        varNames.push(fullWord);
      }
      return fullWord;
    });

    // const randKeyword = keyList[Math.floor(Math.random() * keyList.length)];
    // if (!randKeyword) {
    //   continue;
    // }
    // varName = prefix == "" ? randKeyword?.item : (prefix + capitalize(randKeyword?.item));
    // if (!varNames.includes(varName)) {
    //   varNames.push(varName);
    // }
    // }
    setGenVarNames(varNames);
  }

  function combineKeywords(keyWordList: string[], maxLengthPerVariable: number, maxWordLimit: number): string[] {
    const words: string[] = [];
    const doubles: string[][] = [];
    const triples: string[][] = [];
    for (let u = 0; u < keyWordList.length; u++) {
      const firstWord = keyWordList[u];
      const remainingWordLength = maxLengthPerVariable - (firstWord?.length || 0);
      for (let j = 0; j < keyWordList.length; j++) {
        if (j == u) continue;
        const wouldBePair = keyWordList[j];
        if (wouldBePair && wouldBePair.length <= remainingWordLength) {
          doubles.push([firstWord, wouldBePair]);
          for (let k = 0; k < keyWordList.length; k++) {
            if (k == j || k == u) continue;
            const wouldBeTriples = keyWordList[k];
            if (wouldBeTriples && wouldBeTriples.length + wouldBePair.length + firstWord.length <= maxLengthPerVariable) {
              triples.push([firstWord, wouldBePair, wouldBeTriples]);
            }
          }
        }
      }
    }
    const casingOpt: CasingOptions = getCasingFromString(namingConv());
    if (triples.length > 0) {
      for (let q = 0; q < triples.length; q++) {
        if (words.length >= maxWordLimit) {
          break;
        }
        const combinedWord = combineWordsWithCasing([...triples[q]], casingOpt);
        words.push(combinedWord);
      }
    }
    if (doubles.length > 0) {
      for (let g = 0; g < doubles.length; g++) {
        if (words.length >= maxWordLimit) {
          break;
        }
        const combinedWord = combineWordsWithCasing([...doubles[g]], casingOpt);
        words.push(combinedWord);
      }
    }
    return words;
  }

  function calculateVarLength(varLengthStr: string): number {
    switch (varLengthStr) {
      case twoToFive:
        return 5;
      case sixToTwelve:
        return 12;
      case thirteenToSixteen:
        return 16;
      default:
        throw new Error("Variable length option not found in the list");
    }
  }

  function calculateNumToGenerate(numToGen: string): number {
    switch (numToGen) {
      case uptoFive:
        return 5;
      case uptoTen:
        return 10;
      case uptoFifteen:
        return 15;
      default:
        throw new Error("invalid option used");
    }
  }


  function handleNamingConvChange(e: Event & { currentTarget: HTMLSelectElement }) {
    setNamingConv(e.currentTarget.value);
  }

  function handleNumToGenChange(e: Event & { currentTarget: HTMLSelectElement }) {
    setNumToGenerate(e.currentTarget.value);
  }

  function handleVarLenChange(e: Event & { currentTarget: HTMLSelectElement }) {
    setVarLength(e.currentTarget.value);
  }


  return (
    <CriteriaPresenter
      keyword={keyword}
      keywordList={keywordList}
      varType={varType}
      varLength={varLength}
      namingConv={namingConv}
      numToGenerate={numToGenerate}
      generatedNames={genVarNames}
      onKeywordChange={handleKeywordChange}
      onVarType={handleVarType}
      onVarLenChange={handleVarLenChange}
      onRemoveTag={handleRemoveTag}
      onGenerate={handleGenerate}
      onNamingConvChange={handleNamingConvChange}
      onNumToGenChange={handleNumToGenChange}
    />
  );
}
