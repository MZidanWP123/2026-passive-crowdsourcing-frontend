import type { InputHTMLAttributes } from "react";

export function SearchInput({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`ui-search-input ${className}`} type="search" {...props} />;
}
