import { Node } from "../node_abstraction/node"
import NodeSpan from "../node_abstraction/nodeSpan"
import NodeInput2 from "../node_abstraction/nodeInput2";

export const Example4 = ({ id, data }) => {
  return (<Node
        id={id}
        label="Example_4"
        outputs={[{ id: "response" }]}
      >
        <NodeSpan name={"This is Example_4.1"} />
        <NodeSpan name={"This is Example_4.2"} />
        <NodeSpan name={"This is Example_4.3"} />
        <NodeSpan name={"This is Example_4.4"} />
        <NodeSpan name={"This is Example_4.5"} />
        <NodeInput2 name={"input2"} id={id} data={data} />
    </Node>
)}