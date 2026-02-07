"use client";

import { useState, useCallback, useRef } from "react";
import { Header } from "@/components/Header";
import { SearchAutocomplete } from "@/components/SearchAutocomplete";
import { EtymologyGraph } from "@/components/EtymologyGraph";
import { Landing } from "@/components/Landing";
import { fetchRandomWord, fetchTree } from "@/lib/api";
import { EtyNode, EtyEdge } from "@/types/etytree";
import { Button } from "@/components/ui/button";
import { Dices, Download, Loader2 } from "lucide-react";
import { toPng } from "html-to-image";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";

export default function MainPage() {
  const [selectedWord, setSelectedWord] = useState<{ id: number; word: string } | null>(null);
  const [nodes, setNodes] = useState<EtyNode[]>([]);
  const [edges, setEdges] = useState<EtyEdge[]>([]);
  const [loading, setLoading] = useState(false);

  const loadTree = useCallback(async (id: number, word: string) => {
    setLoading(true);
    // Reset graph while loading new one? Maybe keep old one until loaded?
    // Better to clear or show loading overlay.
    // I'll keep old one but show overlay.

    try {
      const data = await fetchTree(id);
      if (data.nodes.length === 0) {
        toast.warning(`No etymology data found for "${word}".`);
      }
      setNodes(data.nodes);
      setEdges(data.edges);
      setSelectedWord({ id, word });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load etymology tree.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRandom = async () => {
    setLoading(true);
    try {
      const random = await fetchRandomWord();
      if (random && random.id) {
        // We set selectedWord immediately to update UI, but loadTree does it too.
        await loadTree(random.id, random.word);
      } else {
        toast.error("Failed to find a random word.");
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch random word.");
      setLoading(false);
    }
  };

  const handleSearchSelect = (id: number, word: string) => {
    loadTree(id, word);
  };

  const handleSaveImage = useCallback(async () => {
    const node = document.getElementById("graph-container");
    if (!node) {
      toast.error("Graph container not found.");
      return;
    }

    try {
      const dataUrl = await toPng(node, { cacheBust: true, backgroundColor: '#0f172a' });
      const link = document.createElement("a");
      link.download = `etytree-${selectedWord?.word || 'graph'}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Image saved successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to save image.");
    }
  }, [selectedWord]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300 font-sans">
      <Header />
      <main className="flex-1 container mx-auto p-4 flex flex-col gap-6 w-full max-w-7xl">

        {/* Landing State */}
        {!selectedWord && !loading && (
          <div className="flex flex-col items-center justify-center py-10 sm:py-20 animate-in zoom-in-95 fade-in duration-500">
             <Landing />
             <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 text-center">
               Visualize <span className="text-cyan-500">Etymological</span> Relations
             </h1>
             <p className="text-muted-foreground text-center max-w-lg mb-8 text-lg">
               Discover the origins and history of words through interactive graphs.
             </p>
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-2xl mx-auto sticky top-20 z-40 bg-background/80 p-4 rounded-2xl backdrop-blur-md shadow-lg border border-border/50 transition-all duration-300 hover:shadow-xl">
          <div className="w-full sm:w-auto flex-1">
             <SearchAutocomplete onSelect={handleSearchSelect} selectedWord={selectedWord?.word} />
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleRandom} disabled={loading} title="Random Word" className="rounded-full h-10 w-10 border-cyan-500/30 hover:bg-cyan-500/10">
              {loading ? <Loader2 className="h-4 w-4 animate-spin text-cyan-600" /> : <Dices className="h-5 w-5 text-cyan-600" />}
            </Button>
            {nodes.length > 0 && (
              <Button variant="outline" size="icon" onClick={handleSaveImage} title="Save as Image" className="rounded-full h-10 w-10 border-cyan-500/30 hover:bg-cyan-500/10">
                <Download className="h-5 w-5 text-cyan-600" />
              </Button>
            )}
          </div>
        </div>

        {/* Graph Area */}
        <div className="flex-1 w-full min-h-[500px] relative transition-all duration-500 ease-in-out">
          {loading && (
             <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-[2px] z-20 rounded-lg transition-opacity duration-300">
               <div className="flex flex-col items-center gap-3 bg-card p-6 rounded-xl shadow-2xl border border-border">
                 <Loader2 className="h-10 w-10 animate-spin text-cyan-500" />
                 <span className="text-muted-foreground font-medium animate-pulse">Tracing roots...</span>
               </div>
             </div>
          )}

          {nodes.length > 0 ? (
            <EtymologyGraph nodesData={nodes} edgesData={edges} />
          ) : (
            selectedWord && !loading && (
              <Card className="flex items-center justify-center h-64 p-10 bg-muted/20 border-dashed border-2 animate-in fade-in zoom-in-95">
                <p className="text-muted-foreground font-medium">No etymology tree data found for <span className="font-bold text-foreground">&quot;{selectedWord.word}&quot;</span>.</p>
              </Card>
            )
          )}
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-muted-foreground border-t bg-muted/30 mt-auto">
        <p>&copy; {new Date().getFullYear()} etytree. Open source project.</p>
      </footer>
    </div>
  );
}
