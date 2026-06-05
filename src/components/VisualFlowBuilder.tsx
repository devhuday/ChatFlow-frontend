import { useState, useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  Handle,
  Position,
  ReactFlowProvider
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { IconX, IconDeviceFloppy, IconPlus, IconTrash, IconFileText, IconHandClick, IconPhoto, IconList, IconPaperclip } from '@tabler/icons-react';
import { api } from '../api/api';
import CustomScrollbar from './CustomScrollbar';

// Nodo Personalizado: Así se verá cada "mensaje" en el lienzo
const FlowNode = ({ data, selected }: any) => {
  const typeIcons: any = { 
    text: <IconFileText size={16} stroke={2} />, 
    buttons: <IconHandClick size={16} stroke={2} />, 
    image: <IconPhoto size={16} stroke={2} />,
    document: <IconPaperclip size={16} stroke={2} />,
    list: <IconList size={16} stroke={2} />
  };
  const preview = data.actionType === 'image' ? (data.payload?.url ? 'Imagen adjunta' : 'Sin imagen configurada') : (data.actionType === 'document' ? (data.payload?.fileName || 'Documento adjunto') : data.actionType === 'list' ? data.payload?.description : data.payload?.text);
  
  return (
    <div className={`bg-[#111827] rounded-[16px] shadow-[0_8px_16px_rgba(0,0,0,0.4)] border-2 min-w-[240px] transition-all ${selected ? 'border-[#6B63F0] shadow-[0_0_20px_rgba(107,99,240,0.4)]' : 'border-white/10 hover:border-white/20'}`}>
      {/* Entrada alineada a la izquierda */}
      <Handle type="target" position={Position.Left} className="w-3.5 h-3.5 !bg-[#6B63F0] !border-2 !border-[#111827] shadow-[0_0_8px_rgba(107,99,240,0.8)]" />
      
      <div className="bg-[#0A0A1A] px-4 py-3 border-b border-white/10 flex justify-between items-center rounded-t-[14px]">
        <span className="font-extrabold text-xs text-[#a78bfa] uppercase tracking-wider">{data.trigger || 'Sin Palabra Clave'}</span>
        <span className="text-[#818CF8] bg-[#6B63F0]/10 p-1.5 rounded-lg shadow-sm border border-[#6B63F0]/20">{typeIcons[data.actionType] || <IconFileText size={16} />}</span>
      </div>
      
      <div className="p-4 text-sm text-[#D1D5DB] relative bg-[#111827] rounded-b-[14px]">
        <p className={`line-clamp-2 ${(data.actionType === 'buttons' || data.actionType === 'list') ? 'mb-3' : ''}`}>{preview || 'Sin contenido configurado...'}</p>
        {data.actionType === 'buttons' && (
          <div className="flex flex-col gap-2 mt-3">
            {(data.payload?.buttons || []).map((b: any) => (
              <div key={b.id} className="relative bg-white/5 hover:bg-white/10 text-white px-3 py-2 rounded-lg border border-white/10 text-xs font-bold text-center shadow-sm transition-colors">
                {b.text}
                {/* Handles dinámicos individuales alineados con cada botón */}
                <Handle type="source" position={Position.Right} id={b.id} className="w-3.5 h-3.5 !bg-[#6B63F0] !border-2 !border-[#111827] shadow-[0_0_8px_rgba(107,99,240,0.8)]" style={{ right: '-22px' }} />
              </div>
            ))}
          </div>
        )}
        {data.actionType === 'list' && (
          <div className="flex flex-col gap-2 mt-3">
            <div className="text-xs font-bold text-[#818CF8] bg-[#6B63F0]/10 px-2 py-1.5 rounded border border-[#6B63F0]/20 text-center shadow-sm">
              {data.payload?.buttonText || 'Ver Opciones'}
            </div>
            {(data.payload?.sections || []).map((sec: any, sIdx: number) => (
              <div key={sIdx} className="mb-2 last:mb-0">
                <span className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-wider ml-1">{sec.title || 'Sección'}</span>
                <div className="flex flex-col gap-1.5 mt-1">
                  {(sec.rows || []).map((r: any) => (
                    <div key={r.id} className="relative bg-white/5 hover:bg-white/10 text-white px-3 py-2 rounded-lg border border-white/10 text-xs shadow-sm transition-colors text-left flex flex-col">
                      <span className="font-bold">{r.title || 'Fila'}</span>
                      {r.description && <span className="text-[9px] font-medium text-[#9CA3AF] truncate mt-0.5">{r.description}</span>}
                      <Handle type="source" position={Position.Right} id={r.id} className="w-3.5 h-3.5 !bg-[#6B63F0] !border-2 !border-[#111827] shadow-[0_0_8px_rgba(107,99,240,0.8)]" style={{ right: '-22px' }} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Salida única para nodos que no sean de botones */}
      {data.actionType !== 'buttons' && data.actionType !== 'list' && (
        <Handle type="source" position={Position.Right} className="w-3.5 h-3.5 !bg-[#6B63F0] !border-2 !border-[#111827] shadow-[0_0_8px_rgba(107,99,240,0.8)]" />
      )}
    </div>
  );
};

const nodeTypes = { flowNode: FlowNode };

// Lógica principal del Constructor
function BuilderContent({ initialFlows, onSave, onClose }: any) {
  // Convertimos tu JSON array a Nodos visuales para el Grafo
  const startNodes = initialFlows.map((f: any, i: number) => ({
    id: f.id || `node_${Math.random().toString(36).substr(2,9)}`,
    type: 'flowNode',
      position: f.position || { x: 280 * (i % 3), y: 200 * Math.floor(i / 3) },
    data: {
      trigger: f.trigger,
      actionType: f.action?.type || 'text',
      payload: f.action?.payload || { text: '' },
    }
  }));

  // Recuperar las uniones visuales (edges) reconstruyendo el grafo en base a los triggers
  const initialEdges: any[] = [];
  
  // 1. Intentar cargar los edges guardados explícitamente en el JSON
  let hasSavedEdges = false;
  initialFlows.forEach((f: any) => {
    if (f.sourceEdges && Array.isArray(f.sourceEdges)) {
      initialEdges.push(...f.sourceEdges);
      hasSavedEdges = true;
    }
  });

  // 2. Si no hay edges guardados (compatibilidad hacia atrás), reconstruirlos por texto
  if (!hasSavedEdges) {
    startNodes.forEach((targetNode: any) => {
      if (!targetNode.data.trigger) return;
      const triggerText = targetNode.data.trigger.toLowerCase().trim();
      
      startNodes.forEach((sourceNode: any) => {
        if (sourceNode.id === targetNode.id) return;
        
        if (sourceNode.data.actionType === 'buttons') {
          (sourceNode.data.payload?.buttons || []).forEach((b: any) => {
            if (b.text && b.text.toLowerCase().trim() === triggerText) {
              initialEdges.push({ id: `e_${sourceNode.id}_${b.id}_${targetNode.id}`, source: sourceNode.id, sourceHandle: b.id, target: targetNode.id });
            }
          });
        } else if (sourceNode.data.actionType === 'list') {
           (sourceNode.data.payload?.sections || []).forEach((sec: any) => {
             (sec.rows || []).forEach((r: any) => {
               if (r.title && r.title.toLowerCase().trim() === triggerText) {
                 initialEdges.push({ id: `e_${sourceNode.id}_${r.id}_${targetNode.id}`, source: sourceNode.id, sourceHandle: r.id, target: targetNode.id });
               }
             });
           });
        }
      });
    });
  }

  const [nodes, setNodes] = useState<any[]>(startNodes);
  const [edges, setEdges] = useState<any[]>(initialEdges);
  const [selectedNode, setSelectedNode] = useState<any | null>(null);
  const [isAddMenuOpen, setIsAddMenuOpen] = useState<boolean>(false);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const onNodesChange = useCallback((changes: any) => setNodes((nds) => applyNodeChanges(changes, nds)), []);
  const onEdgesChange = useCallback((changes: any) => setEdges((eds) => applyEdgeChanges(changes, eds)), []);
  
  // Transmisión inteligente de datos mediante las conexiones
  const onConnect = useCallback((connection: any) => {
    setEdges((eds) => addEdge(connection, eds));
    
    setNodes((nds) => {
      let buttonText = '';
      const sourceNode = nds.find(n => n.id === connection.source);
      
      if (sourceNode && sourceNode.data.actionType === 'buttons') {
        const button = sourceNode.data.payload?.buttons?.find((b: any) => b.id === connection.sourceHandle);
        if (button) buttonText = button.text;
      } else if (sourceNode && sourceNode.data.actionType === 'list') {
        const sections = sourceNode.data.payload?.sections || [];
        for (const sec of sections) {
          const row = (sec.rows || []).find((r: any) => r.id === connection.sourceHandle);
          if (row) {
            buttonText = row.title;
            break;
          }
        }
      }

      if (buttonText) {
        const newNodes = nds.map(n => n.id === connection.target ? { ...n, data: { ...n.data, trigger: buttonText } } : n);
        setSelectedNode((prev: any) => prev?.id === connection.target ? { ...prev, data: { ...prev.data, trigger: buttonText } } : prev);
        return newNodes;
      }
      return nds;
    });
  }, []);

  const onNodeClick = (_: any, node: any) => setSelectedNode(node);
  const onPaneClick = () => setSelectedNode(null);

  const handleAddNode = (actionType: string) => {
    const payload = actionType === 'text' ? { text: '' } 
                  : actionType === 'buttons' ? { text: '', footer: '', buttons: [{ id: `btn_${Math.random().toString(36).substr(2,5)}`, text: 'Opción 1' }] }
                  : actionType === 'image' ? { url: '', caption: '' }
                  : actionType === 'document' ? { url: '', fileName: '', caption: '' }
                  : actionType === 'list' ? { buttonText: 'Ver Opciones', title: 'Menú de Ayuda', description: '¿En qué te ayudo?', footerText: 'Selecciona una opción', sections: [{ title: 'Principal', rows: [{ id: `row_${Math.random().toString(36).substr(2,5)}`, title: 'Opción 1' }] }] }
                  : { text: '' };

    const newNode = {
      id: `node_${Math.random().toString(36).substr(2,9)}`,
      type: 'flowNode',
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: { trigger: '', actionType, payload }
    };
    setNodes((nds) => [...nds, newNode]);
    setIsAddMenuOpen(false); // Cerramos el menú, pero NO abrimos la barra lateral (dejamos que lo acomode libremente)
  };

  const handleUpdateNode = (field: string, value: any, isPayload = false) => {
    if (!selectedNode) return;
    
    const updatedNode = {
      ...selectedNode,
      data: {
        ...selectedNode.data,
        ...(isPayload ? { payload: { ...selectedNode.data.payload, [field]: value } } : { [field]: value })
      }
    };
    
    setSelectedNode(updatedNode); // Actualiza la barra lateral al instante de manera segura
    setNodes((nds) => nds.map((n) => (n.id === updatedNode.id ? updatedNode : n)));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isDocument: boolean) => {
    const file = e.target.files?.[0];
    if (!file || !selectedNode) return;

    setIsUploading(true);
    try {
      const data = await api.uploadFile(file);
      console.log('Respuesta del backend tras la subida del archivo:', data);

      // Actualizamos los nodos con la respuesta en un solo tick
      setNodes((nds) => {
        const sn = nds.find(n => n.id === selectedNode.id);
        if (!sn) return nds;
        const newPayload = isDocument
          ? { ...sn.data.payload, url: data.url, fileName: data.fileName || file.name }
          : { ...sn.data.payload, url: data.url };
        
        const updated = { ...sn, data: { ...sn.data, payload: newPayload } };
        setSelectedNode(updated);
        return nds.map(n => n.id === updated.id ? updated : n);
      });
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error al subir el archivo, intenta de nuevo.');
    } finally {
      setIsUploading(false);
    }
  };

  // Funciones inmutables para gestionar arrays internos del Node (Botones / Listas)
  const updateButton = (idx: number, field: string, value: string) => {
    const btns = selectedNode.data.payload.buttons.map((b: any, i: number) => i === idx ? { ...b, [field]: value } : b);
    handleUpdateNode('buttons', btns, true);
  };
  const removeButton = (idx: number) => {
    const btns = selectedNode.data.payload.buttons.filter((_: any, i: number) => i !== idx);
    handleUpdateNode('buttons', btns, true);
  };
  const updateSectionTitle = (secIdx: number, value: string) => {
    const secs = selectedNode.data.payload.sections.map((s: any, i: number) => i === secIdx ? { ...s, title: value } : s);
    handleUpdateNode('sections', secs, true);
  };
  const removeSection = (secIdx: number) => {
    const secs = selectedNode.data.payload.sections.filter((_: any, i: number) => i !== secIdx);
    handleUpdateNode('sections', secs, true);
  };
  const updateRow = (secIdx: number, rowIdx: number, field: string, value: string) => {
    const secs = selectedNode.data.payload.sections.map((s: any, i: number) => i === secIdx ? { ...s, rows: s.rows.map((r: any, j: number) => j === rowIdx ? { ...r, [field]: value } : r) } : s);
    handleUpdateNode('sections', secs, true);
  };
  const removeRow = (secIdx: number, rowIdx: number) => {
    const secs = selectedNode.data.payload.sections.map((s: any, i: number) => i === secIdx ? { ...s, rows: s.rows.filter((_: any, j: number) => j !== rowIdx) } : s);
    handleUpdateNode('sections', secs, true);
  };
  const addRow = (secIdx: number) => {
    const secs = selectedNode.data.payload.sections.map((s: any, i: number) => i === secIdx ? { ...s, rows: [...(s.rows || []), { id: `row_${Math.random().toString(36).substr(2,5)}`, title: 'Nueva Fila' }] } : s);
    handleUpdateNode('sections', secs, true);
  };

  const handleDeleteNode = () => {
    setNodes(nds => nds.filter(n => n.id !== selectedNode.id));
    setEdges(eds => eds.filter(e => e.source !== selectedNode.id && e.target !== selectedNode.id));
    setSelectedNode(null);
  };

  const handleSave = () => {
    // Reconstruimos tu JSON array exacto a partir del lienzo visual
    const finalFlows = nodes.map(n => {
      let payload = { ...n.data.payload };
      
      // Limpieza exhaustiva requerida por Evolution API para listas
      if (n.data.actionType === 'list' && payload.sections) {
        payload.title = payload.title || 'Menú';
        payload.buttonText = payload.buttonText || 'Ver opciones';
        payload.footerText = payload.footerText || 'Selecciona una opción';
        payload.description = payload.description || 'Selecciona una opción abajo';

        payload.sections = payload.sections.map((sec: any) => ({
          ...sec,
          title: sec.title || 'Sección',
          rows: (sec.rows || []).map((r: any) => {
            const row = { ...r };
            row.title = row.title || 'Opción';
            if (!row.description || row.description.trim() === '') {
              delete row.description; // Evolution API crashea con strings vacíos ""
            }
            return row;
          })
        }));
      }

      return {
        id: n.id,
        position: n.position,
        trigger: n.data.trigger,
        action: { type: n.data.actionType, payload },
        sourceEdges: edges.filter((e: any) => e.source === n.id)
      };
    });
    onSave(finalFlows);
  };

  return (
    <div className="absolute inset-0 flex flex-col font-sans z-10 overflow-hidden">
      {/* Header Superior */}
      <div className="h-[60px] shrink-0 bg-[#0A0A1A]/80 backdrop-blur-md border-b border-white/5 z-20 flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 -ml-2 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-lg transition-colors flex items-center gap-1" title="Volver atrás">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>
          </button>
          <div className="w-px h-6 bg-white/10 hidden sm:block"></div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#6B63F0]/20 text-[#818CF8] rounded-lg flex items-center justify-center shadow-sm"><IconDeviceFloppy size={20} /></div>
            <h2 className="text-lg font-bold text-white tracking-tight">Constructor de Flujos (DAG)</h2>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleSave} className="px-5 py-2 bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white font-bold rounded-xl shadow-[0_4px_14px_rgba(107,99,240,0.4)] hover:from-[#7c75f5] hover:to-[#a78bfa] transition-all">Guardar y Volver</button>
        </div>
      </div>

      {/* Cuerpo del Constructor */}
      <div className="flex-1 flex relative w-full h-full overflow-hidden">
        {/* Lienzo Infinito */}
        <div className="flex-1 relative h-full w-full">
          <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} onNodeClick={onNodeClick} onPaneClick={onPaneClick} nodeTypes={nodeTypes} fitView className="bg-transparent">
            <Background color="#4B5563" gap={20} size={1.5} />
            <Controls className="!bg-[#111827] !border-white/10 !fill-white shadow-[0_4px_14px_rgba(0,0,0,0.5)]" />
            <MiniMap className="!bg-[#111827] !border-white/10 rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.5)]" maskColor="rgba(0, 0, 0, 0.6)" nodeColor="#6B63F0" />
          </ReactFlow>

          {/* Contenedor del Botón Flotante y Menú Desplegable */}
          <div className="absolute bottom-6 left-6 z-10">
            {isAddMenuOpen && (
            <div className="mb-3 bg-[#111827]/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_16px_32px_rgba(0,0,0,0.5)] overflow-hidden animate-fade-in-fast flex flex-col w-56 transform origin-bottom-left">
              <button onClick={() => handleAddNode('text')} className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-colors border-b border-white/5">
                <IconFileText size={18} stroke={1.5} className="text-[#818CF8]" /> Texto Simple
              </button>
              <button onClick={() => handleAddNode('buttons')} className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-colors border-b border-white/5">
                <IconHandClick size={18} stroke={1.5} className="text-[#818CF8]" /> Botones Interactivos
              </button>
              <button onClick={() => handleAddNode('image')} className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-colors border-b border-white/5">
                <IconPhoto size={18} stroke={1.5} className="text-[#818CF8]" /> Imagen con Texto
              </button>
              <button onClick={() => handleAddNode('document')} className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-colors border-b border-white/5">
                <IconPaperclip size={18} stroke={1.5} className="text-[#818CF8]" /> Documento (PDF, etc)
              </button>
              <button onClick={() => handleAddNode('list')} className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-colors">
                <IconList size={18} stroke={1.5} className="text-[#818CF8]" /> Lista Interactiva
              </button>
            </div>
          )}
          <button onClick={() => setIsAddMenuOpen(!isAddMenuOpen)} className="flex items-center gap-1.5 px-5 py-2.5 text-sm bg-gradient-to-r from-[#6B63F0] to-[#8b5cf6] text-white font-bold rounded-full shadow-[0_4px_14px_rgba(107,99,240,0.4)] hover:from-[#7c75f5] hover:to-[#a78bfa] transition-transform hover:scale-105">
            {isAddMenuOpen ? <IconX size={18} /> : <IconPlus size={18} />} {isAddMenuOpen ? 'Cerrar' : 'Añadir Nodo'}
          </button>
        </div>
        </div>

        {/* Editor Lateral (Aparece al seleccionar un nodo) */}
        {selectedNode && (
          <div className="w-[400px] shrink-0 bg-[#0A0A1A]/90 backdrop-blur-xl border-l border-white/5 h-full flex flex-col shadow-2xl z-20 animate-slide-right relative">
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-[#111827]/50">
              <h3 className="font-extrabold text-white tracking-tight text-lg">Configurar Nodo</h3>
            <button onClick={() => setSelectedNode(null)} className="p-2 bg-[#111827] text-[#9CA3AF] hover:text-[#F43F5E] hover:bg-[#F43F5E]/10 rounded-lg border border-white/10 shadow-sm transition-all"><IconX size={18} /></button>
          </div>
          <CustomScrollbar className="p-6 flex-1 overflow-y-auto space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Palabra Clave (Trigger)</label>
              <input type="text" value={selectedNode.data.trigger} onChange={e => handleUpdateNode('trigger', e.target.value)} className="w-full px-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none transition-all text-white placeholder:text-[#4B5563]" placeholder="Ej: hola, servicios" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Tipo de Acción</label>
              <select value={selectedNode.data.actionType} onChange={e => handleUpdateNode('actionType', e.target.value)} className="w-full px-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none font-medium transition-all text-white">
                {/* Limpieza de selectores retirando los emojis nativos */}
                <option value="text">Texto Simple</option>
                <option value="buttons">Botones Interactivos</option>
                <option value="image">Imagen con Texto</option>
                <option value="document">Documento (PDF, Word...)</option>
                <option value="list">Lista Interactiva</option>
              </select>
            </div>
            <div className="pt-4 border-t border-white/5">
              {selectedNode.data.actionType === 'text' && (
                <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Mensaje</label><textarea value={selectedNode.data.payload?.text || ''} onChange={e => handleUpdateNode('text', e.target.value, true)} className="w-full px-4 py-3 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none min-h-[120px] resize-y text-white placeholder:text-[#4B5563]" placeholder="Escribe la respuesta..."></textarea></div>
              )}
              {selectedNode.data.actionType === 'buttons' && (
                <div className="space-y-5">
                  <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Texto Principal</label><input type="text" value={selectedNode.data.payload?.text || ''} onChange={e => handleUpdateNode('text', e.target.value, true)} className="w-full px-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="¡Hola! Elige una opción" /></div>
                  <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Pie de Página</label><input type="text" value={selectedNode.data.payload?.footer || ''} onChange={e => handleUpdateNode('footer', e.target.value, true)} className="w-full px-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="Opcional..." /></div>
                  <div className="bg-[#111827]/50 p-4 border border-white/10 rounded-xl"><div className="flex items-center justify-between mb-3"><label className="block text-[10px] font-bold text-white uppercase tracking-wider">Botones</label><button onClick={() => { const btns = selectedNode.data.payload?.buttons || []; handleUpdateNode('buttons', [...btns, { id: `btn_${Math.random().toString(36).substr(2,5)}`, text: 'Nuevo' }], true); }} className="text-[10px] bg-[#6B63F0] text-white px-2.5 py-1.5 rounded-md font-bold hover:bg-[#8b5cf6] transition-colors shadow-sm">+ Añadir</button></div><div className="space-y-2">{(selectedNode.data.payload?.buttons || []).map((btn: any, idx: number) => (<div key={idx} className="flex gap-2 items-center bg-[#111827] p-2 rounded-lg border border-white/10 shadow-sm"><input type="text" value={btn.id} onChange={e => updateButton(idx, 'id', e.target.value)} className="w-20 px-2.5 py-1.5 text-xs bg-[#0A0A1A] border border-white/10 rounded-md font-mono focus:ring-1 focus:ring-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="ID" /><input type="text" value={btn.text} onChange={e => updateButton(idx, 'text', e.target.value)} className="flex-1 px-2.5 py-1.5 text-xs bg-[#0A0A1A] border border-white/10 rounded-md focus:ring-1 focus:ring-[#6B63F0] outline-none font-medium text-white placeholder:text-[#4B5563]" placeholder="Texto" /><button onClick={() => removeButton(idx)} className="p-1.5 text-[#F43F5E] hover:text-[#fb7185] hover:bg-[#F43F5E]/10 rounded-md transition-colors"><IconTrash size={16}/></button></div>))}</div></div>
                </div>
              )}
              {selectedNode.data.actionType === 'image' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Subir Imagen</label>
                    {selectedNode.data.payload?.url ? (
                      <div className="relative group rounded-xl overflow-hidden border border-white/10">
                        <img src={selectedNode.data.payload.url} alt="preview" className="w-full h-32 object-cover" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <label className="cursor-pointer bg-[#F43F5E] text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-[#fb7185] transition-colors shadow-sm">
                            Cambiar Imagen
                            <input type="file" accept="image/*" className="hidden" onChange={e => handleFileUpload(e, false)} disabled={isUploading} />
                          </label>
                        </div>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center w-full h-32 px-4 py-3 bg-[#111827] border-2 border-dashed border-white/10 hover:border-[#6B63F0]/50 rounded-xl text-sm transition-all cursor-pointer">
                        {isUploading ? (
                          <span className="text-[#818CF8] font-bold">Subiendo imagen...</span>
                        ) : (
                          <>
                            <IconPhoto size={24} className="text-[#6B7280] mb-2" />
                            <span className="text-[#9CA3AF] font-bold">Haz clic para subir imagen</span>
                          </>
                        )}
                        <input type="file" accept="image/*" className="hidden" onChange={e => handleFileUpload(e, false)} disabled={isUploading} />
                      </label>
                    )}
                  </div>
                  <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Caption (Texto)</label><textarea value={selectedNode.data.payload?.caption || ''} onChange={e => handleUpdateNode('caption', e.target.value, true)} className="w-full px-4 py-3 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none min-h-[80px] text-white placeholder:text-[#4B5563]" placeholder="Texto adjunto..."></textarea></div>
                </div>
              )}
              {selectedNode.data.actionType === 'document' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Subir Documento</label>
                    <label className="flex flex-col items-center justify-center w-full h-24 px-4 py-3 bg-[#111827] border-2 border-dashed border-white/10 hover:border-[#6B63F0]/50 rounded-xl text-sm transition-all cursor-pointer">
                      {isUploading ? <span className="text-[#818CF8] font-bold">Subiendo documento...</span> : <><IconPaperclip size={24} className="text-[#6B7280] mb-2" /><span className="text-[#9CA3AF] font-bold text-center">{selectedNode.data.payload?.url ? 'Reemplazar documento' : 'Haz clic para subir documento'}</span></>}
                      <input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.txt" className="hidden" onChange={e => handleFileUpload(e, true)} disabled={isUploading} />
                    </label>
                  </div>
                  {selectedNode.data.payload?.url && (
                    <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Nombre del Archivo (WhatsApp)</label><input type="text" value={selectedNode.data.payload?.fileName || ''} onChange={e => handleUpdateNode('fileName', e.target.value, true)} className="w-full px-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="Ej: catalogo.pdf" /></div>
                  )}
                  <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Caption (Texto opcional)</label><textarea value={selectedNode.data.payload?.caption || ''} onChange={e => handleUpdateNode('caption', e.target.value, true)} className="w-full px-4 py-3 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none min-h-[80px] text-white placeholder:text-[#4B5563]" placeholder="Texto adjunto..."></textarea></div>
                </div>
              )}
              {selectedNode.data.actionType === 'list' && (
                <div className="space-y-5">
                  <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Botón de Apertura</label><input type="text" value={selectedNode.data.payload?.buttonText || ''} onChange={e => handleUpdateNode('buttonText', e.target.value, true)} className="w-full px-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="Ej: Ver Opciones" /></div>
                  <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Título del Menú</label><input type="text" value={selectedNode.data.payload?.title || ''} onChange={e => handleUpdateNode('title', e.target.value, true)} className="w-full px-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="Menú de Ayuda" /></div>
                  <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Descripción</label><textarea value={selectedNode.data.payload?.description || ''} onChange={e => handleUpdateNode('description', e.target.value, true)} className="w-full px-4 py-3 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none min-h-[60px] resize-y text-white placeholder:text-[#4B5563]" placeholder="Selecciona una opción abajo..."></textarea></div>
                  <div><label className="block text-[10px] font-bold text-[#9CA3AF] mb-2 uppercase tracking-wider">Pie de Página (Footer)</label><input type="text" value={selectedNode.data.payload?.footerText || ''} onChange={e => handleUpdateNode('footerText', e.target.value, true)} className="w-full px-4 py-2.5 bg-[#111827] border border-white/10 rounded-xl text-sm focus:ring-1 focus:ring-[#6B63F0] focus:border-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="Texto inferior..." /></div>
                  
                  <div className="pt-2 border-t border-white/5">
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-[10px] font-bold text-white uppercase tracking-wider">Secciones y Filas</label>
                      <button onClick={() => { const secs = selectedNode.data.payload?.sections || []; handleUpdateNode('sections', [...secs, { title: 'Nueva Sección', rows: [] }], true); }} className="text-[10px] bg-[#6B63F0] text-white px-2.5 py-1.5 rounded-md font-bold hover:bg-[#8b5cf6] transition-colors shadow-sm">+ Añadir Sección</button>
                    </div>
                    <div className="space-y-4">
                      {(selectedNode.data.payload?.sections || []).map((sec: any, secIdx: number) => (
                        <div key={secIdx} className="bg-[#111827]/50 p-3 border border-white/10 rounded-xl space-y-3">
                          <div className="flex gap-2 items-center">
                            <input type="text" value={sec.title || ''} onChange={e => updateSectionTitle(secIdx, e.target.value)} className="flex-1 px-3 py-2 text-xs font-bold bg-[#111827] border border-white/10 rounded-lg focus:ring-1 focus:ring-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="Título de la sección" />
                            <button onClick={() => removeSection(secIdx)} className="p-2 text-[#F43F5E] hover:text-[#fb7185] bg-[#111827] border border-white/10 hover:border-[#F43F5E]/30 rounded-lg transition-colors"><IconTrash size={16}/></button>
                          </div>
                          <div className="pl-3 border-l-2 border-[#6B63F0]/30 space-y-2">
                            {(sec.rows || []).map((row: any, rowIdx: number) => (
                              <div key={rowIdx} className="bg-[#111827] p-2.5 border border-white/10 rounded-lg relative flex flex-col gap-2 shadow-sm group">
                                <button onClick={() => removeRow(secIdx, rowIdx)} className="absolute top-2 right-2 p-1 text-[#6B7280] hover:text-[#F43F5E] opacity-0 group-hover:opacity-100 transition-opacity"><IconTrash size={14}/></button>
                                <div className="pr-6 flex gap-2">
                                  <input type="text" value={row.id || ''} onChange={e => updateRow(secIdx, rowIdx, 'id', e.target.value)} className="w-16 px-2 py-1.5 text-xs bg-[#0A0A1A] border border-white/10 rounded-md font-mono focus:ring-1 focus:ring-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="ID" />
                                  <input type="text" value={row.title || ''} onChange={e => updateRow(secIdx, rowIdx, 'title', e.target.value)} className="flex-1 px-2 py-1.5 text-xs font-medium bg-[#0A0A1A] border border-white/10 rounded-md focus:ring-1 focus:ring-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="Título de Fila" />
                                </div>
                                <input type="text" value={row.description || ''} onChange={e => updateRow(secIdx, rowIdx, 'description', e.target.value)} className="w-full px-2 py-1.5 text-xs bg-[#0A0A1A] border border-white/10 rounded-md focus:ring-1 focus:ring-[#6B63F0] outline-none text-white placeholder:text-[#4B5563]" placeholder="Descripción (Opcional)" />
                              </div>
                            ))}
                            <button onClick={() => addRow(secIdx)} className="mt-1 text-[11px] text-[#818CF8] font-bold hover:text-[#a78bfa] transition-colors flex items-center gap-1">+ Añadir Fila</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CustomScrollbar>
          <div className="p-5 border-t border-white/5 bg-[#0A0A1A]">
            <button onClick={handleDeleteNode} className="w-full py-3 flex items-center justify-center gap-2 text-sm font-bold text-[#F43F5E] bg-[#F43F5E]/10 hover:bg-[#F43F5E]/20 rounded-xl transition-colors shadow-sm"><IconTrash size={18} /> Eliminar Nodo</button>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}

export default function VisualFlowBuilder(props: any) {
  return (
    <ReactFlowProvider>
      <BuilderContent {...props} />
    </ReactFlowProvider>
  );
}