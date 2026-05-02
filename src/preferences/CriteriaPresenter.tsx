import { Accessor } from "solid-js";
import type { TagListType } from "./CriteriaForm";

interface CriteriaPresenterProps {
  varType: Accessor<string>;
  keyword: Accessor<string>;
  keywordList: Accessor<TagListType[]>;
  onKeywordChange: (e: Event & { currentTarget: HTMLInputElement }) => void;
  onVarType: (e: Event & { currentTarget: HTMLSelectElement }) => void;
  onRemoveTag: (e: Event & { currentTarget: HTMLButtonElement }) => void;
  onGenerate: (e: Event & { currentTarget: HTMLButtonElement }) => void;
}

export function CriteriaPresenter(props: CriteriaPresenterProps) {

  const keyword = () => props.keyword();
  const keywordList = () => props.keywordList();

  const tagClass = "m-2 p-2 gap-6 flex border rounded-md bg-gray-300";

  function getKeywordList() {
    if (keywordList().length == 0) return null;
    const keywords = keywordList().map((item) =>
      <div class={tagClass}>
        <p>
          {item.item}
        </p>
        <button class="pl-2 pr-2 ml-auto" onclick={(e) => e.preventDefault()}>
          x
        </button>
      </div >);

    return (
      <div class="m-2 p-2 flex">
        <p class="m-2 p-2 min-w-md">
          Keywords List
        </p>
        <div>
          <p>
            {keywords}
          </p>
        </div>
      </div>);
  }




  return (
    <form class="">
      <div class="m-2 p-2 flex">
        <label for="txtKeyword" class="m-2 p-2 min-w-md">Keywords to use</label>
        <input type="text" id="txtKeyword" value={keyword()} oninput={(e) => props.onKeywordChange(e)}
          class="m-2 p-2 border min-w-md" placeholder="press comma or space to add keywords"
        />
      </div>
      <div>
        {getKeywordList()}
        {keywordList().length > 2 && <div class="m-2 p-2 flex">Less is more, adding more keywords makes variable length bigger</div>}
      </div>
      <div class="m-2 p-2 flex">
        <label for="selVarType" class="m-2 p-2 min-w-md">Variable type</label>
        <select id="selVarType" class="m-2 p-2 border" value={props.varType()} onchange={(e) => props.onVarType(e)}>
          <option>non-boolean</option>
          <option>boolean</option>
        </select>
      </div>
      <div class="m-2 p-2 flex">
        <label for="txtVarLength" class="m-2 p-2 min-w-md">Variable Length</label>
        <select id="txtVarLength" class="m-2 p-2 border">
          <option><p>2 - 5 characters</p></option>
          <option><p>6 - 12 characters</p></option>
          <option>13 - 16 characters</option>
        </select>
      </div>
      <div class="m-2 p-2 flex">
        <label for="txtNamingConvention" class="m-2 p-2 min-w-md">Naming convention</label>
        <select id="txtNamingConvention" class="m-2 p-2 border">
          <option>camelCase</option>
          <option>PascalCase</option>
          <option>snake_case</option>
          <option>kebab-case</option>
        </select>
      </div>
      <div class="m-2 p-2">
        <button class="m-2 p-2 border bg-blue-300 rounded-md" onclick={props.onGenerate}>
          Generate
        </button>
      </div>
    </form>
  );
}
