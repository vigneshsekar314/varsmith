import { Accessor, createSignal, For } from "solid-js";
import { Portal } from "solid-js/web";
import type { WordListType } from "./CriteriaForm";
import { boolPrefixList, numberToGenOptions, otherPrefixList, prefixPortalTitle, varLengthOptions, } from "../constants/criteriaConstants";
import { GeneratedVars } from "./GeneratedVars";
import { KeywordList } from "./KeywordList";
import { CasingOptions } from "../constants/criteriaConstants";
import { PickButton } from "../common/PickButton";
import { Show } from "solid-js";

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

  const [isSidebarOpen, setIsSidebarOpen] = createSignal(false);
  const [portalTitle, setPortalTitle] = createSignal("");


  return (
    <div id="criteriaEntry" >
      <form novalidate>
        <div class="m-2 p-2 flex">
          <label for="txtPrefixWords" class="ml-2 mr-2 pl-2 pr-2 min-w-md font-sans">Prefix Words</label>
          <input type="text" id="txtPrefixWords" value={prefixWord()} oninput={props.onPrefixWordChange}
            class="ml-2 pl-2 mr-2 pr-2 border rounded-md min-w-md" placeholder="press comma or space to add words"
          />
          <PickButton buttonName={(isSidebarOpen() ? "Close" : "Pick")} onClick={() => {
            setPortalTitle((prev) => prev ? "" : prefixPortalTitle);
            setIsSidebarOpen((prev) => !prev)
          }} />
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
      <Show when={isSidebarOpen()}>
        <Portal>
          <div class="m-4 p-4 fixed top-30 right-0 md:w-64 h-[calc(100vh-30)] bg-gray-300 border rounded-lg z-40">
            <button type="button" class="absolute ml-1 mr-1 p-1 top-3 right-3 bg-gray-700 border rounded-sm active:bg-gray-600 text-white/90" onclick={() => {
              setPortalTitle((prev) => prev ? "" : prefixPortalTitle);
              setIsSidebarOpen((prev) => !prev)
            }}>
              x
            </button>
            <div>
              Select {portalTitle()} words
            </div>
            <Show when={portalTitle() == prefixPortalTitle}>
              <div class="m-1 p-1 flex flex-col">
                <div>
                  <div>
                    <p>
                      Boolean
                    </p>
                    <For each={boolPrefixList}>
                      {(prefixItem) =>
                        <div>
                          <input type="checkbox" class="mr-4 pr-4"
                            checked={prefixWordList().map(x => x.id).includes(prefixItem.id)}
                            onchange={(e) => props.onAddPrefixList(e, prefixItem, e.currentTarget.checked)}
                          />
                          {prefixItem.item}
                        </div>
                      }
                    </For>
                  </div>
                  <Show when={otherPrefixList && otherPrefixList.length != 0}>
                    <div class="pt-2 mt-2">
                      <p>Others</p>
                      <For each={otherPrefixList}>
                        {(otherPrefixItem) =>
                          <div>
                            <input type="checkbox" />
                            {otherPrefixItem}
                          </div>}
                      </For>
                    </div>
                  </Show>
                </div>
              </div>
            </Show>
          </div>
        </Portal>
      </Show>
    </div >
  );
}
