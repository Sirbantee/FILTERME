import { motion } from "framer-motion";
import { Shield, Plus, X } from "lucide-react";
import { mockContentFilters, mockBlockedWords } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { ContentFilter, BlockedWord } from "@/types";

const levelColors: Record<string, string> = {
  low: "bg-success/10 text-success",
  medium: "bg-warning/10 text-warning",
  high: "bg-accent/10 text-accent",
  strict: "bg-destructive/10 text-destructive",
};

const ContentFilters = () => {
  const [filters, setFilters] = useState<ContentFilter[]>(mockContentFilters);
  const [words, setWords] = useState<BlockedWord[]>(mockBlockedWords);
  const [newWord, setNewWord] = useState("");

  const toggleFilter = (id: string) => {
    setFilters((prev) => prev.map((f) => (f.id === id ? { ...f, isEnabled: !f.isEnabled } : f)));
  };

  const cycleLevel = (id: string) => {
    const levels: ContentFilter["level"][] = ["low", "medium", "high", "strict"];
    setFilters((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f;
        const idx = levels.indexOf(f.level);
        return { ...f, level: levels[(idx + 1) % levels.length] };
      })
    );
  };

  const addWord = () => {
    if (!newWord.trim()) return;
    setWords((prev) => [...prev, { id: `bw-${Date.now()}`, word: newWord.trim() }]);
    setNewWord("");
  };

  const removeWord = (id: string) => {
    setWords((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Content Filters</h1>
        <p className="text-sm text-muted-foreground">Control what content your children can access</p>
      </div>

      {/* Category Filters */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-foreground">Content Categories</h2>
        <div className="space-y-2">
          {filters.map((filter) => (
            <div key={filter.id} className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Shield className="h-5 w-5 text-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{filter.category}</p>
                <button onClick={() => cycleLevel(filter.id)} className="mt-0.5">
                  <Badge className={`text-[10px] capitalize ${levelColors[filter.level]}`} variant="secondary">
                    {filter.level}
                  </Badge>
                </button>
              </div>
              <Switch checked={filter.isEnabled} onCheckedChange={() => toggleFilter(filter.id)} />
            </div>
          ))}
        </div>
      </div>

      {/* Blocked Words */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-foreground">Blocked Words & Phrases</h2>
        <div className="flex gap-2 mb-3">
          <Input
            value={newWord}
            onChange={(e) => setNewWord(e.target.value)}
            placeholder="Add a word or phrase..."
            className="max-w-xs"
            onKeyDown={(e) => e.key === "Enter" && addWord()}
          />
          <Button variant="outline" size="sm" onClick={addWord} className="gap-1">
            <Plus className="h-3.5 w-3.5" /> Add
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {words.map((w) => (
            <Badge key={w.id} variant="secondary" className="gap-1 pr-1">
              {w.word}
              <button onClick={() => removeWord(w.id)} className="ml-1 rounded p-0.5 hover:bg-foreground/10">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      </div>

      {/* Video & Media Filtering */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-foreground">Media Filtering</h2>
        <div className="space-y-2">
          {[
            { label: "Filter explicit videos", desc: "Block videos with explicit or mature content" },
            { label: "Filter explicit images", desc: "Block images containing inappropriate content" },
            { label: "Safe search enforcement", desc: "Force safe search on all search engines" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch defaultChecked />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ContentFilters;
