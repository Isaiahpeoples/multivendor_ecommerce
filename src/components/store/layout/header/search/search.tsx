"use client";
import { SearchResult } from "@/lib/types";
import { Search as SearchIcon } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, FormEvent, useRef, useState } from "react";
import SearchSuggestions from "./suggestions";
export default function Search() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = new URLSearchParams(searchParams);
  const { push, replace } = useRouter();

  const search_query_url = params.get("search");

  const [searchQuery, setSearchQuery] = useState<string>(
    search_query_url || ""
  );
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const searchRequestId = useRef(0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuggestions([]);
    if (pathname !== "/browse") {
      push(`/browse?search=${encodeURIComponent(searchQuery)}`);
    } else {
      if (!searchQuery) {
        params.delete("search");
      } else {
        params.set("search", searchQuery);
      }
      replace(`${pathname}?${params.toString()}`);
    }
  };

  const handleInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (pathname === "/browse") return;

    if (value.trim().length >= 2) {
      const requestId = ++searchRequestId.current;
      try {
        const res = await fetch(
          `/api/search-products?search=${encodeURIComponent(value.trim())}`
        );
        const data = await res.json();
        if (requestId === searchRequestId.current) {
          setSuggestions(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (requestId === searchRequestId.current) {
          setSuggestions([]);
        }
      }
    } else {
      searchRequestId.current += 1;
      setSuggestions([]);
    }
  };

  return (
    <div className="relative lg:w-full flex-1">
      <form
        onSubmit={handleSubmit}
        className="h-10 rounded-3xl bg-white relative border-none flex"
      >
        <input
          type="search"
          name="search"
          aria-label="Search products"
          placeholder="Search..."
          className="bg-white text-black flex-1 border-none pl-2.5 m-2.5 outline-none"
          value={searchQuery}
          onChange={handleInputChange}
        />
        {suggestions.length > 0 && (
          <SearchSuggestions suggestions={suggestions} query={searchQuery} />
        )}
        <button
          type="submit"
          aria-label="Search"
          className="border-[1px] rounded-[20px] w-[56px] h-8 mt-1 mr-1 mb-0 ml-0 bg-gradient-to-r from-slate-500 to bg-slate-600 grid place-items-center cursor-pointer"
        >
          <SearchIcon />
        </button>
      </form>
    </div>
  );
}
