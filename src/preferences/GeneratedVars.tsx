import { Accessor, createSignal, For } from "solid-js";

interface GeneratedVarsProps {
  generatedVars: Accessor<string[]>;
}

function GeneratedVars(props: GeneratedVarsProps) {

  const [copiedItem, setCopiedItem] = createSignal<string>("");
  const generatedVars = () => props.generatedVars();

  const copyFn = async (varName: string) => {
    try {
      await navigator.clipboard.writeText(varName);
      setCopiedItem(varName);
      setTimeout(() => { setCopiedItem("") }, 2000);
    } catch (err) {
      console.error("failed to copy to clipboard", err);
    }
  };

  return (
    <div class="m-2 p-2 flex flex-col justify content">
      <strong class="m-2 p-2">Generated Names:</strong>
      <For each={generatedVars()}>
        {(item) =>
          <div class="flex flex-row ml-2 p-2">
            <div class="m-2 p-2 border max-w-sm rounded-md flex flex-row gap-2 font-mono">
              {item}
            </div>
            <button class="m-2 p-2 bg-gray-300 rounded-md font-mono" onclick={() => copyFn(item)}>
              {copiedItem() == item ? "Copied" : "Copy"}
            </button>
          </div>
        }
      </For>
    </div>
  );
}

export { GeneratedVars };
