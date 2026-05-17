import { Show } from "solid-js";
import { Accessor } from "solid-js/types/server/reactive.js";
import { Portal } from "solid-js/web";
import { WordListType } from "./CriteriaForm";
import { PrefixSidebar } from "./wordComponents/PrefixSidebar";
import { ActionSidebar } from "./wordComponents/ActionSidebar";
import { HighContextSidebar } from "./wordComponents/HighContextSidebar";
import { LowContextSidebar } from "./wordComponents/LowContextSidebar";

interface SidebarProps {
  portalTitle: Accessor<string>;
  onClick: (sideBarName: string) => void;
  prefixWordList: Accessor<WordListType[]>;
  onAddList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
}

function Sidebar(props: SidebarProps) {
  const portalTitle = () => props.portalTitle();
  const prefixWordList = () => props.prefixWordList();

  return (
    <Show when={portalTitle() !== ""}>
      <Portal>
        <div class="m-4 p-4 fixed top-30 right-0 md:w-64 h-[calc(100vh-30)] bg-gray-300 border rounded-lg z-40">
          <button type="button" class="absolute ml-1 mr-1 p-1 top-3 right-3 bg-gray-700 border rounded-sm active:bg-gray-600 text-white/90" onclick={() => props.onClick(portalTitle())}>
            x
          </button>
          <div>
            Select {portalTitle()} words
          </div>
          <PrefixSidebar prefixWordList={prefixWordList} onAddPrefixList={props.onAddList} onClick={props.onClick} portalTitle={portalTitle} />
          <ActionSidebar prefixWordList={prefixWordList} onAddPrefixList={props.onAddList} onClick={props.onClick} portalTitle={portalTitle} />
          <HighContextSidebar prefixWordList={prefixWordList} onAddPrefixList={props.onAddList} onClick={props.onClick} portalTitle={portalTitle} />
          <LowContextSidebar prefixWordList={prefixWordList} onAddPrefixList={props.onAddList} onClick={props.onClick} portalTitle={portalTitle} />
        </div>
      </Portal>
    </Show>
  );
}

export { Sidebar };
