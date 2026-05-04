import { For, Accessor } from "solid-js";
import { WordListType } from "./CriteriaForm";

interface KeywordListProps {
  labelName: string;
  keywordList: Accessor<WordListType[]>;
  onRemoveTag: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
}

function KeywordList(props: KeywordListProps) {

  const tagClass = "m-2 p-2 gap-5 flex border rounded-md bg-gray-300";

  const keywordList = () => props.keywordList();
  if (keywordList().length == 0) return;
  return (
    <div>
      <div class="m-2 p-2 flex">
        <p class="m-2 p-2 min-w-md">
          {props.labelName}
        </p>
        <div class="flex flex-row">
          <For each={keywordList()} fallback={<div></div>}>
            {(item) =>
              <div class={tagClass}>
                <p>
                  {item.item}
                </p>
                <button type="button" class="pl-2 pr-2 ml-auto" onclick={(e) => props.onRemoveTag(e, item.id)}>
                  x
                </button>
              </div >}
          </For>
        </div>
      </div>
      {
        keywordList().length > 2 && <div class="m-4 p-4 min-w-2 max-w-164 bg-gray-200 border rounded-sm">Less is more, adding more keywords makes variable length bigger !!</div>
      }
    </div>
  );
}

export { KeywordList };
