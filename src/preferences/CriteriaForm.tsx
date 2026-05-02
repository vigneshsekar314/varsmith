import { createSignal } from "solid-js";
import { CriteriaPresenter } from "./CriteriaPresenter";

export interface TagListType {
  id: string;
  item: string;
}

export function CriteriaForm() {
  const [keyword, setKeyword] = createSignal('');
  const [keywordList, setKeywordList] = createSignal<TagListType[]>([]);
  const [varType, setVarType] = createSignal('non-boolean');

  function handleVarType(e: Event & { currentTarget: HTMLSelectElement }) {
    e.preventDefault();
    const selection = e.currentTarget.value || "non-boolean";
    setVarType(selection);
  }

  function handleKeywordChange(e: Event & { currentTarget: HTMLInputElement }) {
    e.preventDefault();
    const keyword = e.currentTarget?.value;
    if (keyword == ',' || keyword == ' ') {
      setKeyword('');
      return;
    }
    if (keyword != null && (keyword.endsWith(',') || keyword.endsWith(' '))) {
      const commaTrimmed = keyword.substring(0, keyword.length - 1);
      setKeywordList((prev) => [...prev, { id: crypto.randomUUID(), item: commaTrimmed }]);
      setKeyword('');
      return;
    }
    setKeyword(keyword);
  }

  function handleRemoveTag(e: Event & { currentTarget: HTMLButtonElement }) {
    e.preventDefault();
  }

  function handleGenerate(e: Event & { currentTarget: HTMLButtonElement }) {
    e.preventDefault();
  }


  return (
    <CriteriaPresenter
      keyword={keyword}
      keywordList={keywordList}
      varType={varType}
      onKeywordChange={handleKeywordChange}
      onVarType={handleVarType}
      onRemoveTag={handleRemoveTag}
      onGenerate={handleGenerate}
    />
  );
}
