import { createSignal } from "solid-js";
import { CriteriaPresenter } from "./CriteriaPresenter";
import { CasingOptions, noLimit, sixToTwelve, thirteenToSixteen, twoToFive, uptoFifteen, uptoFive, uptoTen } from "../constants/criteriaConstants";
import { combineWordsWithCasing, getCasingFromString } from "../utils/manipulate";
import { fetchWordsList, fetchWordsWithinLength, pickRandomFromAccessor } from "../utils/pickItem";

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
  const [namingConv, setNamingConv] = createSignal<string>(CasingOptions.camelCase);
  const [varLength, setVarLength] = createSignal<string>(sixToTwelve);
  const [numToGenerate, setNumToGenerate] = createSignal<string>(uptoFive);
  const [genVarNames, setGenVarNames] = createSignal<string[]>([]);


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

  function handleRemoveActionList(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setActionWordList((prev) => prev.filter(x => x.id != id));
  }

  function handleRemoveLowContextList(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setLowContextList((prev) => prev.filter(x => x.id != id));
  }

  function handleRemoveHighContextList(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setHighContextList((prev) => prev.filter(x => x.id != id));
  }

  function handleRemovePrefixList(e: Event & { currentTarget: HTMLButtonElement }, id: string) {
    e.preventDefault();
    setPrefixWordList((prev) => prev.filter(x => x.id != id));
  }

  function handleAddPrefixList(e: Event & { currentTarget: HTMLInputElement }, prefixWord: WordListType, isChecked: boolean) {
    if (isChecked) {
      setPrefixWordList((prev) => [...prev, { id: prefixWord.id, item: prefixWord.item }]);
    } else {
      setPrefixWordList((prev) => prev.filter(x => x.id != prefixWord.id));
    }
  }

  function handleAddActionList(e: Event & { currentTarget: HTMLInputElement }, prefixWord: WordListType, isChecked: boolean) {
    if (isChecked) {
      setActionWordList((prev) => [...prev, { id: prefixWord.id, item: prefixWord.item }]);
    } else {
      setActionWordList((prev) => prev.filter(x => x.id != prefixWord.id));
    }
  }

  function handleAddHCList(e: Event & { currentTarget: HTMLInputElement }, prefixWord: WordListType, isChecked: boolean) {
    if (isChecked) {
      setHighContextList((prev) => [...prev, { id: prefixWord.id, item: prefixWord.item }]);
    } else {
      setHighContextList((prev) => prev.filter(x => x.id != prefixWord.id));
    }
  }

  function handleAddLCList(e: Event & { currentTarget: HTMLInputElement }, prefixWord: WordListType, isChecked: boolean) {
    if (isChecked) {
      setLowContextList((prev) => [...prev, { id: prefixWord.id, item: prefixWord.item }]);
    } else {
      setLowContextList((prev) => prev.filter(x => x.id != prefixWord.id));
    }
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
  * Generate variable names based on criteria selected
  * @param e - Button click event
  */
  function handleGenerate(e: Event & { currentTarget: HTMLButtonElement }) {
    e.preventDefault();
    const maxTotalWords: number = calculateNumToGenerate(numToGenerate());
    const maxVariableLength = calculateVarLength(varLength());
    let prefixWordEligibleNames = fetchWordsWithinLength(prefixWordList, maxVariableLength);
    let actionWordEligibleNames = fetchWordsWithinLength(actionWordList, maxVariableLength);
    let highContextWordEligibleNames = fetchWordsWithinLength(highContextList, maxVariableLength);
    let lowContextWordEligibleNames = fetchWordsWithinLength(lowContextList, maxVariableLength);
    const generatedWordList: string[] = [];
    let wordsGeneratedCount = 0;
    let wordsNotGeneratedCount = 0;
    const maxRetryUntilWordGen = 5;
    while (wordsGeneratedCount < maxTotalWords) {
      const prefixRand = pickRandomFromAccessor(prefixWordEligibleNames);
      let remainingChars: number = prefixRand ? maxVariableLength - prefixRand.length : maxVariableLength;
      actionWordEligibleNames = fetchWordsList(actionWordEligibleNames, remainingChars);
      const actionRand = pickRandomFromAccessor(actionWordEligibleNames);
      remainingChars = actionRand ? remainingChars - actionRand.length : remainingChars;
      highContextWordEligibleNames = fetchWordsList(highContextWordEligibleNames, remainingChars);
      const highCtxRand = pickRandomFromAccessor(highContextWordEligibleNames);
      remainingChars = highCtxRand ? remainingChars - highCtxRand.length : remainingChars;
      lowContextWordEligibleNames = fetchWordsList(lowContextWordEligibleNames, remainingChars);
      const lowCtxRand = pickRandomFromAccessor(lowContextWordEligibleNames);
      const wordsToCombine = [];
      if (prefixRand) {
        wordsToCombine.push(prefixRand);
      }
      if (actionRand) {
        wordsToCombine.push(actionRand);
      }
      if (highCtxRand) {
        wordsToCombine.push(highCtxRand);
      }
      if (lowCtxRand) {
        wordsToCombine.push(lowCtxRand);
      }
      const fullWordWithCasing = combineWordsWithCasing(wordsToCombine, getCasingFromString(namingConv()));
      if (fullWordWithCasing && !generatedWordList.includes(fullWordWithCasing)) {
        generatedWordList.push(fullWordWithCasing);
        wordsGeneratedCount++;
      }
      else {
        wordsNotGeneratedCount++;
        if (wordsNotGeneratedCount > maxRetryUntilWordGen) {
          break;
        }
      }
    }
    setGenVarNames(generatedWordList);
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
      actionWord={actionWord}
      actionWordList={actionWordList}
      lowContextWord={lowContext}
      lowContextList={lowContextList}
      highContextWord={highContext}
      highContextList={highContextList}
      prefixWord={prefixWord}
      prefixWordList={prefixWordList}
      onActionWordChange={handleActionWordChange}
      onRemoveActionList={handleRemoveActionList}
      onLowContextChange={handleLowContextChange}
      onRemoveLowContextList={handleRemoveLowContextList}
      onHighContextChange={handleHighContextChange}
      onRemoveHighContextList={handleRemoveHighContextList}
      onPrefixWordChange={handlePrefixWordChange}
      onRemovePrefixList={handleRemovePrefixList}
      onAddPrefixList={handleAddPrefixList}
      onAddActionList={handleAddActionList}
      onAddHCList={handleAddHCList}
      onAddLCList={handleAddLCList}
      varLength={varLength}
      namingConv={namingConv}
      numToGenerate={numToGenerate}
      generatedNames={genVarNames}
      onVarLenChange={handleVarLenChange}
      onGenerate={handleGenerate}
      onNamingConvChange={handleNamingConvChange}
      onNumToGenChange={handleNumToGenChange}
    />
  );
}
