import { Node } from "../node_abstraction/node"
import NodeInput2 from "../node_abstraction/nodeInput2";

export const Example3 = ({ id, data }) => {
  return (<Node
        id={id}
        label="Example_3"
        inputs={[{ id: "system" }]}
        outputs={[{ id: "response" }]}
      >
        <NodeInput2 name={"input2"} id={id} data={data} />
        <NodeInput2 name={"input2"} id={id} data={data} />
        <NodeInput2 name={"input2"} id={id} data={data} />
        <NodeInput2 name={"input2"} id={id} data={data} />
        <NodeInput2 name={"input2"} id={id} data={data} />
        <NodeInput2 name={"input2"} id={id} data={data} />
    </Node>
)}