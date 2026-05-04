import { createSignal } from "solid-js";
import { CriteriaPresenter } from "./CriteriaPresenter";
import { booleanPrefixes, booleanVarType, CasingOptions, noLimit, nonBooleanVarType, sixToTwelve, thirteenToSixteen, twoToFive, uptoFifteen, uptoFive, uptoTen } from "../constants/criteriaConstants";
import { combineWordsWithCasing, getCasingFromString } from "../utils/manipulate";
import { getMinPrefixLength, PickRandomItem } from "../utils/pickItem";

export interface WordListType {
  id: string;
  item: string;
}


export function CriteriaForm() {
  const [actionWord, setActionWord] = createSignal<string>('');
  const [actionWordList, setActionWordList] = createSignal<WordListType[]>([]);
  const [highContext, setHighContext] = createSignal<string>('');
  const [highContextList, setHighContextList] = createSignal<WordListType[]>([]);
  const [lowContext, setLowContext] = createSignal<string>('');
  const [lowContextList, setLowContextList] = createSignal<WordListType[]>([]);
  const [prefixWord, setPrefixWord] = createSignal<string>('');
  const [prefixWordList, setPrefixWordList] = createSignal<WordListType[]>([]);
  const [keyword, setKeyword] = createSignal<string>('');
  const [keywordList, setKeywordList] = createSignal<WordListType[]>([]);
  const [varType, setVarType] = createSignal<string>(nonBooleanVarType);
  const [namingConv, setNamingConv] = createSignal<string>(CasingOptions.camelCase);
  const [varLength, setVarLength] = createSignal<string>(sixToTwelve);
  const [numToGenerate, setNumToGenerate] = createSignal<string>(uptoFive);
  const [genVarNames, setGenVarNames] = createSignal<string[]>([]);

  function handleVarType(e: Event & { currentTarget: HTMLSelectElement }) {
    e.preventDefault();
    const selection = e.currentTarget.value || nonBooleanVarType;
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
  * Handles changes in Action word input field
  * @param e - event object for input field change
  */
  function handleActionWordChange(e: Event & { currentTarget: HTMLInputElement }) {
    e.preventDefault();
    const actionWord = e.currentTarget?.value;
    if (actionWord == ',' || actionWord == ' ') {
      setActionWord('');
      return;
    }
    if (actionWord != null && (actionWord.endsWith(',') || actionWord.endsWith(' '))) {
      const commaTrimmed = actionWord.substring(0, actionWord.length - 1);
      setActionWordList((prev) => [...prev, { id: crypto.randomUUID(), item: commaTrimmed }]);
      setActionWord('');
      return;
    }
    setActionWord(actionWord);
  }

  /**
  * Handles changes in action word input field
  * @param e - event object for input field change
  */
  function handleActionWordListChange(e: Event & { currentTarget: HTMLInputElement }) {
  }

  function handleRemoveActionList(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setActionWordList((prev) => prev.filter(x => x.id != id));
  }

  /**
  * Handles changes in low context input field
  * @param e - event object for input field change
  */
  function handleLowContextListChange(e: Event & { currentTarget: HTMLInputElement }) {
  }

  function handleRemoveLowContextList(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setLowContextList((prev) => prev.filter(x => x.id != id));
  }

  /**
  * Handles changes in high context input field
  * @param e - event object for input field change
  */
  function handleHighContextListChange(e: Event & { currentTarget: HTMLInputElement }) {
  }

  function handleRemoveHighContextList(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setHighContextList((prev) => prev.filter(x => x.id != id));
  }

  /**
  * Handles changes in prefix word input field
  * @param e - event object for input field change
  */
  function handlePrefixWordListChange(e: Event & { currentTarget: HTMLInputElement }) {
  }

  function handleRemovePrefixList(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setPrefixWordList((prev) => prev.filter(x => x.id != id));
  }

  /**
  * Handles changes in High Context input field
  * @param e - event object for input field change
  */
  function handleHighContextChange(e: Event & { currentTarget: HTMLInputElement }) {
    e.preventDefault();
    const highContextWord = e.currentTarget?.value;
    if (highContextWord == ',' || highContextWord == ' ') {
      setHighContext('');
      return;
    }
    if (highContextWord != null && (highContextWord.endsWith(',') || highContextWord.endsWith(' '))) {
      const commaTrimmed = highContextWord.substring(0, highContextWord.length - 1);
      setHighContextList((prev) => [...prev, { id: crypto.randomUUID(), item: commaTrimmed }]);
      setHighContext('');
      return;
    }
    setHighContext(highContextWord);
  }

  /**
  * Handles changes in Low Context input field
  * @param e - event object for input field change
  */
  function handleLowContextChange(e: Event & { currentTarget: HTMLInputElement }) {
    e.preventDefault();
    const lowContextWord = e.currentTarget?.value;
    if (lowContextWord == ',' || lowContextWord == ' ') {
      setLowContext('');
      return;
    }
    if (lowContextWord != null && (lowContextWord.endsWith(',') || lowContextWord.endsWith(' '))) {
      const commaTrimmed = lowContextWord.substring(0, lowContextWord.length - 1);
      setLowContextList((prev) => [...prev, { id: crypto.randomUUID(), item: commaTrimmed }]);
      setLowContext('');
      return;
    }
    setLowContext(lowContextWord);
  }

  /**
  * Handles changes in prefix input field
  * @param e - event object for input field change
  */
  function handlePrefixWordChange(e: Event & { currentTarget: HTMLInputElement }) {
    e.preventDefault();
    const prefixWord = e.currentTarget?.value;
    if (prefixWord == ',' || prefixWord == ' ') {
      setPrefixWord('');
      return;
    }
    if (prefixWord != null && (prefixWord.endsWith(',') || prefixWord.endsWith(' '))) {
      const commaTrimmed = prefixWord.substring(0, prefixWord.length - 1);
      setPrefixWordList((prev) => [...prev, { id: crypto.randomUUID(), item: commaTrimmed }]);
      setPrefixWord('');
      return;
    }
    setPrefixWord(prefixWord);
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
    const maxVariableLength = calculateVarLength(varLength());
    const maxNumberToGenerate: number = calculateNumToGenerate(numToGenerate());
    const includePrefix: boolean = varType() == booleanVarType;
    // Algorithm to generate variable names
    // 1. If variable is non-boolean, no need for prefix else add `is`, `has` or `should` as prefix
    // 2. Join the list of keywords using the casing specified i.e., camelCase, PascalCase, snake_case or kebab-case. Create a combination list with keywords starting with one keyword to all.
    // 3. Combine the result of 1st and 2nd step and restrict the length to the specified character limit. If it is not possible, show warning message saying keyword length exceeds character limit
    // 4. Generate as many combinations as possible till the variable limit specified.
    if (keywordList().length == 0) return;
    let availableKeywordList = [];
    for (let j = 0; j < keywordList().length; j++) {
      const word = keywordList()[j];
      if (word.item.length <= maxVariableLength) {
        availableKeywordList.push(word);
      }
    }
    // show(keyList.map(x => x.item), "keyList");
    // const prefixList = ["is", "has", "should"];
    // for (let i = 0; i < maxNumberToGenerate; i++) {
    // let varName = '';
    // const prefix: string = varType() == "boolean" ? prefixList[Math.floor(Math.random() * prefixList.length)] : "";
    const prefix: string = includePrefix ? PickRandomItem(booleanPrefixes) : "";
    const genWords = combineKeywords(availableKeywordList.map(x => x.item), maxVariableLength, maxNumberToGenerate, includePrefix);
    genWords.map(x => {
      if (!varNames.includes(x)) {
        varNames.push(x);
      }
      return x;
    });
    setGenVarNames(varNames);
  }

  function combineKeywords(keyWordList: string[], maxLengthPerVariable: number, maxWordLimit: number, includePrefix: boolean): string[] {
    const words: string[] = [];
    const doubles: string[][] = [];
    const triples: string[][] = [];
    let minPrefixLength = 0;
    if (includePrefix) {
      minPrefixLength = getMinPrefixLength();
    }
    for (let u = 0; u < keyWordList.length; u++) {
      const firstWord = keyWordList[u];
      const remainingWordLength = maxLengthPerVariable - (firstWord?.length || 0);
      for (let j = 0; j < keyWordList.length; j++) {
        if (j == u) continue;
        const wouldBePair = keyWordList[j];
        if (wouldBePair && ((!includePrefix && wouldBePair.length <= remainingWordLength) || (includePrefix && (wouldBePair.length + minPrefixLength) <= remainingWordLength))) {
          if (includePrefix) {
            const allowedPrefixLen = remainingWordLength - wouldBePair.length;
            const allowedPrefixes = booleanPrefixes.filter(x => x.length <= allowedPrefixLen);
            const prefixChosen: string = PickRandomItem(allowedPrefixes);
            doubles.push([prefixChosen, firstWord, wouldBePair]);
          }
          else {
            doubles.push([firstWord, wouldBePair]);
          }
          for (let k = 0; k < keyWordList.length; k++) {
            if (k == j || k == u) continue;
            const wouldBeTriples = keyWordList[k];
            if (wouldBeTriples && ((!includePrefix && ((wouldBeTriples.length + wouldBePair.length + firstWord.length) <= maxLengthPerVariable)) || (includePrefix && (minPrefixLength + wouldBeTriples.length + wouldBePair.length + firstWord.length) <= maxLengthPerVariable))) {
              if (includePrefix) {
                const allowedPrefixLen = (maxLengthPerVariable - (minPrefixLength + wouldBeTriples.length + wouldBePair.length + firstWord.length));
                const allowedPrefixes = booleanPrefixes.filter(x => x.length <= allowedPrefixLen);
                const prefixChosen: string = PickRandomItem(allowedPrefixes);
                triples.push([prefixChosen, firstWord, wouldBePair, wouldBeTriples]);
              }
              else {
                triples.push([firstWord, wouldBePair, wouldBeTriples]);
              }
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
      case noLimit:
        return 1000;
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
      keywordList={keywordList}
      actionWord={actionWord}
      actionWordList={actionWordList}
      lowContextWord={lowContext}
      lowContextList={lowContextList}
      highContextWord={highContext}
      highContextList={highContextList}
      prefixWord={prefixWord}
      prefixWordList={prefixWordList}
      onActionWordChange={handleActionWordChange}
      onActionWordListChange={handlePrefixWordListChange}
      onRemoveActionList={handleRemoveActionList}
      onLowContextChange={handleLowContextChange}
      onLowContextListChange={handleLowContextListChange}
      onRemoveLowContextList={handleRemoveLowContextList}
      onHighContextChange={handleHighContextChange}
      onHighContextListChange={handleHighContextListChange}
      onRemoveHighContextList={handleRemoveHighContextList}
      onPrefixWordChange={handlePrefixWordChange}
      onPrefixWordListChange={handlePrefixWordListChange}
      onRemovePrefixList={handleRemovePrefixList}
      // varType={varType}
      varLength={varLength}
      namingConv={namingConv}
      numToGenerate={numToGenerate}
      generatedNames={genVarNames}
      onKeywordChange={handleKeywordChange}
      // onVarType={handleVarType}
      onVarLenChange={handleVarLenChange}
      // onRemoveTag={handleRemoveTag}
      onGenerate={handleGenerate}
      onNamingConvChange={handleNamingConvChange}
      onNumToGenChange={handleNumToGenChange}
    />
  );
}
