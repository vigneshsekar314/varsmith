import { Show, For } from "solid-js";
import { Accessor } from "solid-js/types/server/reactive.js";
import { Portal } from "solid-js/web";
import { prefixPortalTitle, boolPrefixList } from "../constants/criteriaConstants";
import { WordListType } from "./CriteriaForm";
import { otherPrefixList } from "../constants/criteriaConstants";

interface SidebarProps {
  isSideBarOpen: Accessor<boolean>;
  portalTitle: Accessor<string>;
  onClick: () => void;
  prefixWordList: Accessor<WordListType[]>;
  onAddPrefixList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
}

function Sidebar(props: SidebarProps) {
  const isSidebarOpen = () => props.isSideBarOpen();
  const portalTitle = () => props.portalTitle();
  const prefixWordList = () => props.prefixWordList();

  return (
    <Show when={isSidebarOpen()}>
      <Portal>
        <div class="m-4 p-4 fixed top-30 right-0 md:w-64 h-[calc(100vh-30)] bg-gray-300 border rounded-lg z-40">
          <button type="button" class="absolute ml-1 mr-1 p-1 top-3 right-3 bg-gray-700 border rounded-sm active:bg-gray-600 text-white/90" onclick={() => props.onClick()}>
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
  );
}

export { Sidebar };
