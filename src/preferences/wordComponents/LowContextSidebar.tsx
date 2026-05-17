import { Show } from "solid-js";
import { WordListType } from "../CriteriaForm";
import { CheckboxLists } from "./CheckboxLists";
import { lowContextPortalTitle, paginationLCList, qualifiersLCList, spatialLCList } from "../../constants/criteriaConstants";


interface LowContextSidebarProps {
  portalTitle: () => string;
  addedWordList: () => WordListType[];
  onAddList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
  onClick: (sideBarName: string) => void;
}

export function LowContextSidebar(props: LowContextSidebarProps) {
  const portalTitle = () => props.portalTitle();
  const addedWordList = () => props.addedWordList();

  return (
    <Show when={portalTitle() == lowContextPortalTitle}>
      <div class="m-1 p-1 flex flex-col">
        <CheckboxLists categoryName="Qualifiers" allWords={qualifiersLCList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Spatial" allWords={spatialLCList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Pagination" allWords={paginationLCList} addedWordList={addedWordList} onAddList={props.onAddList} />
      </div>
    </Show>
  );
}
