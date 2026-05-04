import { Accessor, For } from "solid-js";
import type { TagListType } from "./CriteriaForm";
import { uptoFifteen, uptoFive, uptoTen, varLengthOptions, varTypes } from "../constants/criteriaConstants";
import { GeneratedVars } from "./GeneratedVars";
import { KeywordList } from "./KeywordList";
import { CasingOptions } from "../constants/criteriaConstants";

interface CriteriaPresenterProps {
  keyword: Accessor<string>;
  keywordList: Accessor<TagListType[]>;
  varType: Accessor<string>;
  varLength: Accessor<string>;
  namingConv: Accessor<string>;
  numToGenerate: Accessor<string>;
  generatedNames: Accessor<string[]>;
  onKeywordChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onVarType: (e: Event & { currentTarget: HTMLSelectElement }) => void;
  onRemoveTag: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onVarLenChange: (e: Event & { currentTarget: HTMLSelectElement }) => void;
  onGenerate: (e: Event & { currentTarget: HTMLButtonElement }) => void;
  onNamingConvChange: (e: Event & { currentTarget: HTMLSelectElement }) => void;
  onNumToGenChange: (e: Event & { currentTarget: HTMLSelectElement }) => void;
}

export function CriteriaPresenter(props: CriteriaPresenterProps) {

  const keyword = () => props.keyword();
  const keywordList = () => props.keywordList();
  const varType = () => props.varType();
  const varLength = () => props.varLength();
  const namingConv = () => props.namingConv();
  const numToGenerate = () => props.numToGenerate();
  const generatedNames = () => props.generatedNames();

  return (
    <>
      <form novalidate>
        <div class="m-2 p-2 flex">
          <label for="txtKeyword" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Keywords to use</label>
          <input type="text" id="txtKeyword" value={keyword()} oninput={(e) => props.onKeywordChange(e)}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add keywords"
          />
        </div>
        {keywordList().length != 0 &&
          <KeywordList keywordList={keywordList} onRemoveTag={props.onRemoveTag} />}
        <div class="m-2 p-2 flex">
          <label for="selVarType" class="ml-2 pl-2 mr-2 pr-2 min-w-md font-sans">Variable type</label>
          <select id="selVarType" class="ml-2 pl-2 mr-2 pr-2 border rounded-md" value={varType()} onchange={props.onVarType}>
            <For each={varTypes}>
              {(item) => <option>{item}</option>}
            </For>
          </select>
        </div>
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
            <option>{uptoFive}</option>
            <option>{uptoTen}</option>
            <option>{uptoFifteen}</option>
          </select>
        </div>
        <div class="mt-4 ml-2 mr-2 mb-2 p-2 flex justify-center">
          <button class="m-2 p-2 border bg-blue-300 rounded-md" onclick={props.onGenerate}>
            Generate
          </button>
        </div>
      </form >
      <div>
        <GeneratedVars generatedVars={generatedNames} />
      </div>
    </>
  );
}
