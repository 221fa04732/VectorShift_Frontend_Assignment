// inputNode.js

import { Node } from "../node_abstraction/node"
import NodeInput2 from "../node_abstraction/nodeInput2"
import NodeSelect from "../node_abstraction/nodeSelect"

export const InputNode = ({ id, data }) => {
  return (<Node
        id={id}
        label="Input"
        outputs={[{ id: "value" }]}
      >
        <NodeInput2 name={"Name"} id={id} data={data}/>
        <NodeSelect name={"testing_select"} options={[{value : "Text", key :"Text"},{value : "Image", key :"Image"}]} data={data} />
    </Node>
)}

  