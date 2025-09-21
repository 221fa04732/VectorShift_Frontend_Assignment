import { Node } from "../node_abstraction/node"
import NodeInput1 from "../node_abstraction/nodeInput1";
import NodeInput2 from "../node_abstraction/nodeInput2";
import NodeSelect from "../node_abstraction/nodeSelect";

export const Example5 = ({ id, data }) => {
  return (<Node
        id={id}
        label="Example_5"
        outputs={[{ id: "response" }]}
      >
        <NodeInput2 name={"input2"} id={id} data={data} />
        <NodeInput1 name={"testing"} data={data}/>
        <NodeSelect name={"testing_select"} options={[{value : "text", key :"text"},{value : "text2", key :"text2"} , {value : "text3", key :"text3"}]} data={data} />
    </Node>
)}