import { Show, type Accessor } from "solid-js";
import { Portal } from "solid-js/web";
import { WordListType } from "./CriteriaForm";
import { PrefixSidebar } from "./wordComponents/PrefixSidebar";
import { ActionSidebar } from "./wordComponents/ActionSidebar";
import { HighContextSidebar } from "./wordComponents/HighContextSidebar";
import { LowContextSidebar } from "./wordComponents/LowContextSidebar";

interface SidebarProps {
  portalTitle: Accessor<string>;
  onClick: (sideBarName: string) => void;
  addedWordList: Accessor<WordListType[]>;
  onAddList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
}

function Sidebar(props: SidebarProps) {
  const portalTitle = () => props.portalTitle();
  const addedWordList = () => props.addedWordList();

  return (
    <Show when={portalTitle() !== ""}>
      <Portal>
        <div class="fixed top-30 bottom-4 right-4 md:w-64 bg-gray-300 border rounded-lg z-40 flex flex-col overflow-hidden">
          <button type="button" class="absolute p-1 top-3 right-3 bg-gray-700 border rounded-sm active:bg-gray-600 text-white/90" onclick={() => props.onClick(portalTitle())}>
            x
          </button>
          <div class="p-4 pb-2 shrink-0">
            Select {portalTitle()} words
          </div>
          <div class="px-4 pb-4 flex-1 overflow-y-auto min-h-0">
            <PrefixSidebar addedWordList={addedWordList} onAddList={props.onAddList} onClick={props.onClick} portalTitle={portalTitle} />
            <ActionSidebar addedWordList={addedWordList} onAddList={props.onAddList} onClick={props.onClick} portalTitle={portalTitle} />
            <HighContextSidebar prefixWordList={addedWordList} onAddPrefixList={props.onAddList} onClick={props.onClick} portalTitle={portalTitle} />
            <LowContextSidebar prefixWordList={addedWordList} onAddPrefixList={props.onAddList} onClick={props.onClick} portalTitle={portalTitle} />
          </div>
        </div>
      </Portal>
    </Show>
  );
}

export { Sidebar };
