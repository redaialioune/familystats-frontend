import Subtext from "@components/Subtext";
import type { ModalStates, UseModalStateReturnType } from "@modals/State";
import type { ModalData, ModalElement, ModalElementLeaf } from "@modals/ModalBuilder";
import type { ErrorManager } from "@helpers/Error";
import Text from "@components/Text";
import InputElement from "./Input";
import SliderElement from "./Slider";
import TextAreaElement from "./Textarea";

export type ModalElementProps = {
  updateState: (updatedStates: ModalStates) => void;
  states: UseModalStateReturnType;
  errors: ErrorManager;
  data: ModalElement;
  id: string;
  type: ModalElementLeaf;
  modalData: ModalData;
}

type NodeFunction = ({...props}: ModalElementProps) => React.JSX.Element;
type NodesRecord = Record<ModalElementLeaf, NodeFunction>;

function Element({ ...props }: ModalElementProps) {
  // cleaner syntax with arrays
  const node: React.JSX.Element[] = [];
  const nodes: Partial<NodesRecord> = {
    "input": InputElement,
    "slider": SliderElement,
    "textarea": TextAreaElement
  };

  const targetNode = nodes[props.type];
  if (targetNode !== undefined) {
    node.push(targetNode(props));
  }

  return (
    <div className="flex flex-col space-y-1">
      <Subtext>{props.data.description}</Subtext>
      {node?.[0] ?? <Text>Unknown element.</Text>}
    </div>
  );
}

export default Element;