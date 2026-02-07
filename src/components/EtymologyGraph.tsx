'use client';

import React, { useEffect, useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  Position,
  MarkerType,
  NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import dagre from 'dagre';
import { EtyNode, EtyEdge } from '@/types/etytree';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const NODE_WIDTH = 256;
const NODE_HEIGHT = 160;

// Custom Node Component
const CustomNode = ({ data }: NodeProps) => { const nodeData = data as unknown as EtyNode;
  return (
    <Card className="w-64 border-cyan-600 bg-cyan-950/90 text-white shadow-lg overflow-hidden backdrop-blur-sm">
      <CardHeader className="p-3 pb-1 text-center">
        <Badge variant="secondary" className="mb-1 w-fit mx-auto bg-cyan-100 text-cyan-900 hover:bg-cyan-200 uppercase text-[10px] tracking-wider font-bold">{nodeData.language}</Badge>
        <CardTitle className="text-lg font-bold leading-tight drop-shadow-md">{nodeData.label}</CardTitle>
      </CardHeader>
      <CardContent className="p-3 pt-1 text-center text-xs italic opacity-90 line-clamp-4">
        {nodeData.definition}
      </CardContent>
    </Card>
  );
};

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'LR') => {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    return {
      ...node,
      targetPosition: isHorizontal ? Position.Left : Position.Top,
      sourcePosition: isHorizontal ? Position.Right : Position.Bottom,
      // We are shifting the dagre node position (anchor=center center) to the top left
      // so it matches the React Flow node anchor point (top left).
      position: {
        x: nodeWithPosition.x - NODE_WIDTH / 2,
        y: nodeWithPosition.y - NODE_HEIGHT / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
};

interface EtymologyGraphProps {
  nodesData: EtyNode[];
  edgesData: EtyEdge[];
}

export function EtymologyGraph({ nodesData, edgesData }: EtymologyGraphProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const nodeTypes = useMemo(() => ({ custom: CustomNode }), []);

  useEffect(() => {
    // If no data, clear graph
    if (!nodesData || nodesData.length === 0) {
        setNodes([]);
        setEdges([]);
        return;
    }

    const initialNodes: Node[] = nodesData.map((n) => ({
      id: n.id,
      type: 'custom',
      data: { ...n },
      position: { x: 0, y: 0 }, // Position will be set by layout
    }));

    const initialEdges: Edge[] = edgesData.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      type: 'smoothstep', // 'smoothstep' or 'bezier'
      markerEnd: { type: MarkerType.ArrowClosed, color: '#0891b2' },
      style: { stroke: '#0891b2', strokeWidth: 2 },
      animated: false,
    }));

    const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
      initialNodes,
      initialEdges
    );

    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
  }, [nodesData, edgesData, setNodes, setEdges]);

  return (
    <div className="h-full w-full min-h-[60vh] bg-slate-950 rounded-lg overflow-hidden relative border border-slate-800 shadow-inner" id="graph-container">
       <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.1}
        maxZoom={4}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#334155" gap={20} size={1} />
        <Controls className="bg-slate-800 text-white border-slate-700" />
      </ReactFlow>
    </div>
  );
}
export default EtymologyGraph;
