import { For, Show } from "solid-js";
import { WordListType } from "../CriteriaForm";

interface CheckboxListsProps {
  allWords: WordListType[];
  onAddList: (e: Event & { currentTarget: HTMLInputElement }, prefixItem: WordListType, isChecked: boolean) => void;
  addedWordList: () => WordListType[];
  categoryName: string;
}
export function CheckboxLists(props: CheckboxListsProps) {
  const addedWordList = () => props.addedWordList();

  return (
    <Show when={props.allWords && props.allWords.length != 0}>
      <div class="mt-1 pt-1 flex flex-col">
        <p>{props.categoryName}</p>
        <For each={props.allWords}>
          {(wordItem) =>
            <div>
              <input type="checkbox" class="mr-4 pr-4"
                checked={addedWordList().map(x => x.id).includes(wordItem.id)}
                onchange={(e) => props.onAddList(e, wordItem, e.currentTarget.checked)}
              />
              {wordItem.item}
            </div>
          }
        </For>
      </div>
    </Show>
  );
};
