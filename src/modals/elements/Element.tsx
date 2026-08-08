import Subtext from "@components/Subtext";
import type { UseErrorReturnType } from "@modals/helpers/Error";
import type { ModalStates, UseModalStateReturnType } from "@modals/helpers/State";
import type { ModalElement, ModalElementLeaf } from "@modals/ModalBuilder";
import InputElement from "./Input";
import Text from "@components/Text";

export type ModalElementProps = {
  updateDisableState: (updatedStates: ModalStates) => void;
  states: UseModalStateReturnType;
  errors: UseErrorReturnType;
  data: ModalElement;
  id: string;
  type: ModalElementLeaf;
}

function Element({ ...props }: ModalElementProps) {
  const node: React.JSX.Element[] = [];
  if (props.type == "input") {
    node.push(<InputElement {...props} />);
  }

  return (
    <div className="flex flex-col space-y-1">
      <Subtext>{props.data.description}</Subtext>
      {node?.[0] ?? <Text>Unknown element.</Text>}
    </div>
  );
}

export default Element;