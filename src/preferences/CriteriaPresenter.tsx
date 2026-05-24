import { Accessor, createSignal, For, Show } from "solid-js";
import type { WordListType } from "./CriteriaForm";
import { numberToGenOptions, prefixPortalTitle, varLengthOptions, highContextPortalTitle, lowContextPortalTitle, actionPortalTitle } from "../constants/criteriaConstants";
import { GeneratedVars } from "./GeneratedVars";
import { KeywordList } from "./KeywordList";
import { CasingOptions } from "../constants/criteriaConstants";
import { PickButton } from "../common/PickButton";
import { Sidebar } from "./Sidebar";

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
  onRemoveActionList: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onHighContextChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onRemoveHighContextList: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onLowContextChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onRemoveLowContextList: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onPrefixWordChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onRemovePrefixList: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
  onAddPrefixList: (e: Event & { currentTarget: HTMLInputElement }, prefixWord: WordListType, checked: boolean) => void;
  onAddActionList: (e: Event & { currentTarget: HTMLInputElement }, prefixWord: WordListType, checked: boolean) => void;
  onAddHCList: (e: Event & { currentTarget: HTMLInputElement }, prefixWord: WordListType, checked: boolean) => void;
  onAddLCList: (e: Event & { currentTarget: HTMLInputElement }, prefixWord: WordListType, checked: boolean) => void;
  varLength: Accessor<string>;
  namingConv: Accessor<string>;
  numToGenerate: Accessor<string>;
  generatedNames: Accessor<string[]>;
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
  const varLength = () => props.varLength();
  const namingConv = () => props.namingConv();
  const numToGenerate = () => props.numToGenerate();
  const generatedNames = () => props.generatedNames();

  const [portalTitle, setPortalTitle] = createSignal<string>("");

  function pickButtonClick(title: string) {
    setPortalTitle((prev) => prev == title ? "" : title);
  }


  return (
    <div id="criteriaEntry" >
      <form novalidate>
        <div class="m-2 p-2 flex">
          <label for="txtPrefixWords" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Prefix Words</label>
          <input type="text" id="txtPrefixWords" value={prefixWord()} oninput={props.onPrefixWordChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
          <PickButton buttonName={(portalTitle() == prefixPortalTitle ? "Close" : "Pick")} onClick={() => {
            pickButtonClick(prefixPortalTitle);
          }} />
        </div>
        <Show when={prefixWordList().length != 0}>
          <KeywordList labelName="Prefix word list" keywordList={prefixWordList} onRemoveTag={props.onRemovePrefixList} />
        </Show>
        <div class="m-2 p-2 flex">
          <label for="txtActions" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Action Words</label>
          <input type="text" id="txtActions" value={actionWord()} oninput={props.onActionWordChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
          <PickButton buttonName={(portalTitle() == actionPortalTitle ? "Close" : "Pick")} onClick={() => {
            pickButtonClick(actionPortalTitle);
          }} />
        </div>
        <Show when={actionWordList().length != 0}>
          <KeywordList labelName="Action word list" keywordList={actionWordList} onRemoveTag={props.onRemoveActionList} />
        </Show>
        <div class="m-2 p-2 flex">
          <label for="txtHighContext" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">High Context Words</label>
          <input type="text" id="txtHighContext" value={highContextWord()} oninput={props.onHighContextChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
          <PickButton buttonName={(portalTitle() == highContextPortalTitle ? "Close" : "Pick")} onClick={() => {
            pickButtonClick(highContextPortalTitle);
          }} />
        </div>
        <Show when={highContextWordList().length != 0}>
          <KeywordList labelName="High context word list" keywordList={highContextWordList} onRemoveTag={props.onRemoveHighContextList} />
        </Show>
        <div class="m-2 p-2 flex">
          <label for="txtLowContext" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Low Context Words</label>
          <input type="text" id="txtLowContext" value={lowContextWord()} oninput={props.onLowContextChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
          <PickButton buttonName={(portalTitle() == lowContextPortalTitle ? "Close" : "Pick")} onClick={() => {
            pickButtonClick(lowContextPortalTitle);
          }} />
        </div>
        <Show when={lowContextList().length != 0}>
          <KeywordList labelName="Low context word list" keywordList={lowContextList} onRemoveTag={props.onRemoveLowContextList} />
        </Show>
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
      <Show when={(generatedNames() && generatedNames().length != 0)}>
        <GeneratedVars generatedVars={generatedNames} />
      </Show>
      <Show when={portalTitle() == prefixPortalTitle}>
        <Sidebar
          onClick={() => pickButtonClick(prefixPortalTitle)}
          portalTitle={portalTitle}
          onAddList={props.onAddPrefixList}
          addedWordList={prefixWordList}
        />
      </Show>
      <Show when={portalTitle() == actionPortalTitle}>
        <Sidebar
          onClick={() => pickButtonClick(actionPortalTitle)}
          portalTitle={portalTitle}
          onAddList={props.onAddActionList}
          addedWordList={actionWordList}
        />
      </Show>
      <Show when={portalTitle() == highContextPortalTitle}>
        <Sidebar
          onClick={() => pickButtonClick(highContextPortalTitle)}
          portalTitle={portalTitle}
          onAddList={props.onAddHCList}
          addedWordList={highContextWordList}
        />
      </Show>
      <Show when={portalTitle() == lowContextPortalTitle}>
        <Sidebar
          onClick={() => pickButtonClick(lowContextPortalTitle)}
          portalTitle={portalTitle}
          onAddList={props.onAddLCList}
          addedWordList={lowContextList}
        />
      </Show>
    </div >
  );
}
