import { Accessor, JSX, For } from "solid-js";
import type { TagListType } from "./CriteriaForm";
import { uptoFifteen, uptoFive, uptoTen, varLengthOptions, varTypes } from "../constants/criteriaConstants";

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

  const tagClass = "ml-2 pl-2 mr-2 pr-2 mt-2 mb-1 gap-5 flex border rounded-md bg-gray-300";

  function getKeywordList() {
    if (keywordList().length == 0) return null;

    return (
      <div class="m-2 p-2 flex">
        <p class="m-2 p-2 min-w-md">
          Keywords List
        </p>
        <div>
          <For each={keywordList()} fallback={<div></div>}>
            {(item) =>
              <div class={tagClass}>
                <p>
                  {item.item}
                </p>
                <button class="pl-2 pr-2 ml-auto" onclick={(e) => props.onRemoveTag(e, item.id)}>
                  x
                </button>
              </div >}
          </For>
        </div>
      </div>);

  }

  function displayGeneratedNames(): JSX.Element {
    return (
      <div>
        {
          <For each={generatedNames()}>
            {(item) => {
              return (
                <div class="m-2 p-2">
                  <p>
                    {item}
                  </p>
                </div>
              );
            }}
          </For>
        }
      </div>
    );
  }




  return (
    <>
      <form novalidate>
        <div class="m-2 p-2 flex">
          <label for="txtKeyword" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Keywords to use</label>
          <input type="text" id="txtKeyword" value={keyword()} oninput={(e) => props.onKeywordChange(e)}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add keywords"
          />
        </div>
        <div>
          {getKeywordList()}
          {keywordList().length > 2 && <div class="m-2 p-2 min-w-2 max-w-164 bg-gray-200">Less is more, adding more keywords makes variable length bigger !!</div>}
        </div>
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
            <option>camelCase</option>
            <option>PascalCase</option>
            <option>snake_case</option>
            <option>kebab-case</option>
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
        <div class="m-2 p-2">
          <button class="m-2 p-2 border bg-blue-300 rounded-md" onclick={props.onGenerate}>
            Generate
          </button>
        </div>
      </form >
      <div>
        {displayGeneratedNames()}
      </div>
    </>
  );
}
