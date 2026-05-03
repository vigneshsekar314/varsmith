import { For, Accessor } from "solid-js";
import { TagListType } from "./CriteriaForm";

interface KeywordListProps {
  keywordList: Accessor<TagListType[]>;
  onRemoveTag: (e: Event & { currentTarget: HTMLButtonElement }, id: string) => void;
}

function KeywordList(props: KeywordListProps) {

  const tagClass = "ml-2 pl-2 mr-2 pr-2 mt-2 mb-1 gap-5 flex border rounded-md bg-gray-300";

  const keywordList = () => props.keywordList();
  return (
    <div>
      <div class="m-2 p-2 flex">
        <p class="m-2 p-2 min-w-md">
          Keywords List
        </p>
        <div>
          <For each={keywordList()} fallback={<div></div>}>
            {(item) =>
              <div class={tagClass}>
                <p>
                  {item.item}
                </p>
                <button class="pl-2 pr-2 ml-auto" onclick={(e) => props.onRemoveTag(e, item.id)}>
                  x
                </button>
              </div >}
          </For>
        </div>
      </div>
      {
        keywordList().length > 2 && <div class="m-2 p-2 min-w-2 max-w-164 bg-gray-200">Less is more, adding more keywords makes variable length bigger !!</div>
      }
    </div>
  );
}

export { KeywordList };
