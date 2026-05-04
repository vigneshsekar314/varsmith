interface PickButtonProps {
  onClick: () => void;
  buttonName: string;
}

function PickButton(props: PickButtonProps) {
  return (
    <div>
      <button
        type="button"
        onclick={props.onClick}
        class="m-2 p-1 border rounded-sm bg-gray-300 active:bg-gray-400">
        {props.buttonName}
      </button>
    </div>
  );
}

export { PickButton };
