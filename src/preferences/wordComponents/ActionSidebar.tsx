import { Show } from "solid-js";
import { actionPortalTitle, dataActionList, mutationActionList, transformationActionList, collectionActionList, uiLifecycleActionList, eventsActionList, ioActionList } from "../../constants/criteriaConstants";
import { WordListType } from "../CriteriaForm";
import { CheckboxLists } from "./CheckboxLists";


interface ActionSidebarProps {
  portalTitle: () => string;
  addedWordList: () => WordListType[];
  onAddList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
  onClick: (sideBarName: string) => void;
}

export function ActionSidebar(props: ActionSidebarProps) {
  const portalTitle = () => props.portalTitle();
  const addedWordList = () => props.addedWordList();

  return (
    <Show when={portalTitle() == actionPortalTitle}>
      <div class="m-1 p-1 flex flex-col">
        <CheckboxLists categoryName="Data" allWords={dataActionList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Mutation" allWords={mutationActionList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Transformation" allWords={transformationActionList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Collection" allWords={collectionActionList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="UI lifecycle" allWords={uiLifecycleActionList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="Events" allWords={eventsActionList} addedWordList={addedWordList} onAddList={props.onAddList} />
        <CheckboxLists categoryName="IO" allWords={ioActionList} addedWordList={addedWordList} onAddList={props.onAddList} />
      </div>
    </Show>
  );
}
