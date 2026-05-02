import { createSignal } from "solid-js";


export function CriteriaForm() {
  const [keyword, setKeyword] = createSignal('');
  const [varType, setVarType] = createSignal('non-boolean');

  function handleVarType(e: Event & { currentTarget: HTMLSelectElement }) {
    e.preventDefault();
    const selection = e.currentTarget.value || "non-boolean";
    setVarType(selection);
  }



  return (
    <form>
      <div class="m-2 p-2">
        <label for="txtKeyword" class="m-2 p-2">Keywords to use</label>
        <input type="text" id="txtKeyword" value={keyword()} onchange={(e) => setKeyword(e.target.value)}
          class="m-2 p-2 border"
        />
      </div>
      <div class="m-2 p-2">
        <label for="selVarType" class="m-2 p-2">Variable type</label>
        <select id="selVarType" class="m-2 p-2" value={varType()} onchange={(e) => handleVarType(e)}>
          <option>non-boolean</option>
          <option>boolean</option>
        </select>
      </div>
      <div class="m-2 p-2">
        <label for="txtVarLength" class="m-2 p-2">Variable Length</label>
        <input type="number" id="txtVarLength" class="m-2 p-2" />
      </div>
      <div class="m-2 p-2">
        <label for="txtNamingConvention" class="m-2 p-2">Naming convention</label>
        <select id="txtnamingConvention" class="m-2 p-2">
          <option>camelCase</option>
          <option>PascalCase</option>
          <option>snake_case</option>
          <option>kebab-case</option>
        </select>
      </div>
    </form>
  );

}
