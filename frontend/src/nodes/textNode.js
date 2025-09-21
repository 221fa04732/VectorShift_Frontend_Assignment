// textNode.js

import {Node} from '../node_abstraction/node'
import NodeInput1 from '../node_abstraction/nodeInput1';

export const TextNode = ({ id, data }) => {
    return (<Node
        id={id}
        label="Text"
        outputs={[{ id: "output" }]}
    >
        <NodeInput1 name={"Text"} data={data}/>
    </Node>
)}
