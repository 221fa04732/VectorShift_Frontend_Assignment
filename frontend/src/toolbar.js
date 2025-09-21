// toolbar.js

import { DraggableNode } from './draggableNode';
import { FileInput } from 'lucide-react';
import { Cpu } from 'lucide-react';
import { FileOutput } from 'lucide-react';
import { ClipboardType } from 'lucide-react';
import { Aperture } from 'lucide-react';
import { Brush } from 'lucide-react';
import { Link } from 'lucide-react'
import { Layers } from 'lucide-react';
import { Projector } from 'lucide-react'

export const PipelineToolbar = () => {
  return (
    <div className="bg-gray-50 border-b border-gray-200 shadow-sm p-4">
      <div className="flex flex-wrap gap-3">
        <DraggableNode type="customInput" label="Input" Icon={FileInput} />
        <DraggableNode type="customOutput" label="Output" Icon={FileOutput} />
        <DraggableNode type="llm" label="LLM" Icon={Cpu} />
        <DraggableNode type="text" label="Text" Icon={ClipboardType}/>
        <DraggableNode type="Example1" label="Example1" Icon={Aperture}/>
        <DraggableNode type="Example2" label="Example2" Icon={Layers}/>
        <DraggableNode type="Example3" label="Example3" Icon={Link}/>
        <DraggableNode type="Example4" label="Example4" Icon={Projector}/>
        <DraggableNode type="Example5" label="Example5" Icon={Brush}/>
      </div>
    </div>
  );
};
