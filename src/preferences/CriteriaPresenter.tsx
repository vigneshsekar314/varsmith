import { Accessor, For } from "solid-js";
import type { WordListType } from "./CriteriaForm";
import { numberToGenOptions, uptoFifteen, uptoFive, uptoTen, varLengthOptions, varTypes } from "../constants/criteriaConstants";
import { GeneratedVars } from "./GeneratedVars";
import { KeywordList } from "./KeywordList";
import { CasingOptions } from "../constants/criteriaConstants";
import { PickButton } from "../common/PickButton";

interface CriteriaPresenterProps {
  actionWord: Accessor<string>;
  actionWordList: Accessor<WordListType[]>;
  highContextWord: Accessor<string>;
  highContextList: Accessor<WordListType[]>;
  lowContextWord: Accessor<string>;
  lowContextList: Accessor<WordListType[]>;
  prefixWord: Accessor<string>;
  prefixWordList: Accessor<WordListType[]>;
  onActionWordChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  // onActionWordListChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onRemoveActionList: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onHighContextChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  // onHighContextListChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onRemoveHighContextList: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onLowContextChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  // onLowContextListChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onRemoveLowContextList: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onPrefixWordChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  // onPrefixWordListChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onRemovePrefixList: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  // keywordList: Accessor<WordListType[]>;
  // varType: Accessor<string>;
  varLength: Accessor<string>;
  namingConv: Accessor<string>;
  numToGenerate: Accessor<string>;
  generatedNames: Accessor<string[]>;
  onKeywordChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  // onVarType: (e: Event & { currentTarget: HTMLSelectElement }) => void;
  // onRemoveTag: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onVarLenChange: (e: Event & { currentTarget: HTMLSelectElement }) => void;
  onGenerate: (e: Event & { currentTarget: HTMLButtonElement }) => void;
  onNamingConvChange: (e: Event & { currentTarget: HTMLSelectElement }) => void;
  onNumToGenChange: (e: Event & { currentTarget: HTMLSelectElement }) => void;
}

export function CriteriaPresenter(props: CriteriaPresenterProps) {

  const actionWord = () => props.actionWord();
  const actionWordList = () => props.actionWordList();
  const highContextWord = () => props.highContextWord();
  const highContextWordList = () => props.highContextList();
  const lowContextWord = () => props.lowContextWord();
  const lowContextList = () => props.lowContextList();
  const prefixWord = () => props.prefixWord();
  const prefixWordList = () => props.prefixWordList();
  // const keywordList = () => props.keywordList();
  // const varType = () => props.varType();
  const varLength = () => props.varLength();
  const namingConv = () => props.namingConv();
  const numToGenerate = () => props.numToGenerate();
  const generatedNames = () => props.generatedNames();

  return (
    <>
      <form novalidate>
        <div class="m-2 p-2 flex">
          <label for="txtPrefixWords" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Prefix Words</label>
          <input type="text" id="txtPrefixWords" value={prefixWord()} oninput={props.onPrefixWordChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
          <PickButton buttonName="Pick" onClick={() => { }} />
        </div>
        {prefixWordList().length != 0 &&
          <KeywordList labelName="Prefix word list" keywordList={prefixWordList} onRemoveTag={props.onRemovePrefixList} />}
        <div class="m-2 p-2 flex">
          <label for="txtActions" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Action Words</label>
          <input type="text" id="txtActions" value={actionWord()} oninput={props.onActionWordChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
          <PickButton buttonName="Pick" onClick={() => { }} />
        </div>
        {actionWordList().length != 0 &&
          <KeywordList labelName="Action word list" keywordList={actionWordList} onRemoveTag={props.onRemoveActionList} />}
        <div class="m-2 p-2 flex">
          <label for="txtHighContext" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">High Context Words</label>
          <input type="text" id="txtHighContext" value={highContextWord()} oninput={props.onHighContextChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
        </div>
        {highContextWordList().length != 0 &&
          <KeywordList labelName="High context list" keywordList={highContextWordList} onRemoveTag={props.onRemoveHighContextList} />}
        <div class="m-2 p-2 flex">
          <label for="txtLowContext" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Low Context Words</label>
          <input type="text" id="txtLowContext" value={lowContextWord()} oninput={props.onLowContextChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
        </div>
        {lowContextList().length != 0 &&
          <KeywordList labelName="Low context words" keywordList={lowContextList} onRemoveTag={props.onRemoveLowContextList} />}
        <div class="m-2 p-2 flex">
          <label for="txtVarLength" class="ml-2 pl-2 mr-2 pr-2 min-w-md" >Variable Length</label>
          <select id="txtVarLength" class="ml-2 pl-2 mr-2 pr-2 border rounded-md" value={varLength()} onchange={props.onVarLenChange}>
            <For each={varLengthOptions}>
              {(item) => <option>{item}</option>}
            </For>
          </select>
        </div>
        <div class="m-2 p-2 flex">
          <label for="txtNamingConvention" class="ml-2 pl-2 mr-2 pr-2 min-w-md">Naming convention</label>
          <select id="txtNamingConvention" class="ml-2 pl-2 mr-2 pr-2 border rounded-md" value={namingConv()} onchange={props.onNamingConvChange}>
            <For each={Object.values(CasingOptions)}>
              {(casing) => <option>{casing}</option>}
            </For>
          </select>
        </div>
        <div class="m-2 p-2 flex">
          <label for="selNumGenerate"
            class="ml-2 pl-2 mr-2 pr-2 min-w-md">
            Number of variable names to generate</label>
          <select id="selNumGenerate" class="ml-2 pl-2 mr-2 pr-2 border rounded-md" value={numToGenerate()} onchange={props.onNumToGenChange}>
            <For each={numberToGenOptions}>
              {(item) => <option>{item}</option>}
            </For>
          </select>
        </div>
        <div class="mt-4 ml-2 mr-2 mb-2 p-2 flex justify-center">
          <button type="button" class="m-2 p-2 border bg-blue-300 active:bg-blue-400 rounded-md" onclick={props.onGenerate}>
            Generate
          </button>
        </div>
      </form >
      {(generatedNames() && generatedNames().length != 0) && <GeneratedVars generatedVars={generatedNames} />}
    </>
  );
}
