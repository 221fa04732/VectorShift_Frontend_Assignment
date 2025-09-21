import { Node } from "../node_abstraction/node"
import NodeSpan from "../node_abstraction/nodeSpan"
import NodeInput1 from "../node_abstraction/nodeInput1";
import NodeInput2 from "../node_abstraction/nodeInput2";

export const Example2 = ({ id, data }) => {
  return (<Node
        id={id}
        label="Example_2"
        inputs={[{ id: "system" }, { id: "prompt" }, { id: "value" }, { id: "llm" }]}
        outputs={[{ id: "response" }]}
      >
        <NodeSpan name={"This is Example_2"} />
        <NodeInput1 name={"testing"} data={data}/>
        <NodeInput2 name={"input2"} id={id} data={data} />
    </Node>
)}