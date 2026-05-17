import { Show } from "solid-js";
import { prefixPortalTitle, boolPrefixList, boundaryPrefixList, statePrefixList, dataPrefixList } from "../../constants/criteriaConstants";
import { WordListType } from "../CriteriaForm";
import { CheckboxLists } from "./CheckboxLists";


interface PrefixSidebarProps {
  portalTitle: () => string;
  addedWordList: () => WordListType[];
  onAddList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
  onClick: (sideBarName: string) => void;
}

export function PrefixSidebar(props: PrefixSidebarProps) {
  const portalTitle = () => props.portalTitle();
  const addedWordList = () => props.addedWordList();

  return (
    <Show when={portalTitle() == prefixPortalTitle}>
      <div class="m-1 p-1 flex flex-col">
        <CheckboxLists categoryName="Boolean" allWords={boolPrefixList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Boundary" allWords={boundaryPrefixList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="State" allWords={statePrefixList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Data" allWords={dataPrefixList} addedWordList={addedWordList} onAddList={props.onAddList} />
      </div>
    </Show>
  );
}
