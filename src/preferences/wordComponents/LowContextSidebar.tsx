import { Show, For } from "solid-js";
import { boolPrefixList, lowContextPortalTitle } from "../../constants/criteriaConstants";
import { WordListType } from "../CriteriaForm";


interface LowContextSidebarProps {
  portalTitle: () => string;
  prefixWordList: () => WordListType[];
  onAddPrefixList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
  onClick: (sideBarName: string) => void;
}

export function LowContextSidebar(props: LowContextSidebarProps) {
  const portalTitle = () => props.portalTitle();
  const prefixWordList = () => props.prefixWordList();
  return (
    <Show when={portalTitle() == lowContextPortalTitle}>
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
        </div>
      </div>
    </Show>
  );
}
