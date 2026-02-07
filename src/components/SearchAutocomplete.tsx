"use client";

import * as React from "react";
import { Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { fetchAutocomplete } from "@/lib/api";
import { AutocompleteItem } from "@/types/etytree";

interface SearchAutocompleteProps {
  onSelect: (id: number, word: string) => void;
  selectedWord?: string;
}

export function SearchAutocomplete({ onSelect, selectedWord }: SearchAutocompleteProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<AutocompleteItem[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!open) return; // Don't fetch if closed

    const timer = setTimeout(async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const data = await fetchAutocomplete(query);
        setResults(data || []);
      } catch (error) {
        console.error("Autocomplete error:", error);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, open]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[280px] justify-between rounded-full border-2 border-cyan-500/50 hover:border-cyan-500 bg-background/50 backdrop-blur-sm"
        >
          {selectedWord ? selectedWord : "Search for a word..."}
          <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[280px] p-0">
        <Command shouldFilter={false}>
          <CommandInput placeholder="Type to search..." value={query} onValueChange={setQuery} />
          <CommandList>
            {loading && <div className="p-2 text-sm text-center text-muted-foreground">Loading...</div>}
            {!loading && results.length === 0 && query.length >= 2 && (
              <CommandEmpty>No results found.</CommandEmpty>
            )}
            <CommandGroup>
              {results.map((item) => (
                <CommandItem
                  key={item._id}
                  value={item.word + "_" + item._id} // Unique value
                  onSelect={() => {
                    onSelect(item._id, item.word);
                    setOpen(false);
                    setQuery(""); // Reset query? Or keep it?
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedWord === item.word ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {item.word}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
