import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { FaWikipediaW, FaEtsy } from "react-icons/fa";
import Link from "next/link";

export function LeftSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <FaWikipediaW className="h-5 w-5" />
          <span className="sr-only">Sources</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Sources</SheetTitle>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <Button variant="outline" className="justify-start gap-2" asChild>
            <Link href="https://www.wiktionary.org/" target="_blank">
              <FaWikipediaW className="h-5 w-5" />
              Wiktionary
            </Link>
          </Button>
          <Button variant="outline" className="justify-start gap-2" asChild>
            <Link href="https://www.nisanyansozluk.com/" target="_blank">
              <FaEtsy className="h-5 w-5" />
              Nişanyan Sözlük
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
