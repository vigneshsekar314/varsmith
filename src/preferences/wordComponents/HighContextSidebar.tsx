import { Show, For } from "solid-js";
import { WordListType } from "../CriteriaForm";
import { CheckboxLists } from "./CheckboxLists";
import { dataHCList, domainHCList, ecomHCList, eventsHCList, highContextPortalTitle, uiHCList } from "../../constants/criteriaConstants";


interface HighContextSidebarProps {
  portalTitle: () => string;
  addedWordList: () => WordListType[];
  onAddList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
  onClick: (sideBarName: string) => void;
}

export function HighContextSidebar(props: HighContextSidebarProps) {
  const portalTitle = () => props.portalTitle();
  const addedWordList = () => props.addedWordList();

  return (
    <Show when={portalTitle() == highContextPortalTitle}>
      <div class="m-1 p-1 flex flex-col">
        <CheckboxLists categoryName="Domain" allWords={domainHCList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="UI" allWords={uiHCList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Data" allWords={dataHCList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="E-commerce" allWords={ecomHCList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Events" allWords={eventsHCList} addedWordList={addedWordList} onAddList={props.onAddList} />
      </div>
    </Show>
  );
}
