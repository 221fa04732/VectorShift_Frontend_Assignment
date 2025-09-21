// llmNode.js

import { Node } from "../node_abstraction/node"
import NodeSpan from "../node_abstraction/nodeSpan"
import NodeInput1 from "../node_abstraction/nodeInput1";
import NodeInput2 from "../node_abstraction/nodeInput2";
import NodeSelect from "../node_abstraction/nodeSelect";

export const LLMNode = ({ id, data }) => {
  return (<Node
        id={id}
        label="LLM"
        inputs={[{ id: "system" }, { id: "prompt" }]}
        outputs={[{ id: "response" }]}
      >
        <NodeSpan name={"This is LLM"} />
        <NodeInput1 name={"testing"} data={data}/>
        <NodeSelect name={"testing_select"} options={[{value : "text", key :"text"},{value : "text2", key :"text2"} , {value : "text3", key :"text3"}]} data={data} />
        <NodeInput2 name={"input2"} id={id} data={data} />
    </Node>
)}