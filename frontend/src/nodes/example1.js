import { Node } from "../node_abstraction/node"
import NodeInput1 from "../node_abstraction/nodeInput1";
import NodeSelect from "../node_abstraction/nodeSelect";

export const Example1 = ({ id, data }) => {
  return (<Node
        id={id}
        label="Example_1"
        inputs={[{ id: "system" }, { id: "prompt" }]}
        outputs={[{ id: "response" }]}
      >
        <NodeSelect name={"Select_1"} options={[{value : "Text", key :"Text"},{value : "Text2", key :"Text2"} , {value : "Text3", key :"Text3"}]} data={data} />
        <NodeSelect name={"Select_2"} options={[{value : "Text", key :"Text"},{value : "Text2", key :"Text2"} , {value : "Text3", key :"Text3"}]} data={data} />
        <NodeInput1 name={"Input_3"} data={data}/>
    </Node>
)}