import React from "react";

interface SearchBarProps{
    value:string;
    setValue:(value:string)=> void;
}

const SearchBar: React.FC<SearchBarProps> = ({value,setValue}) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="w-full border px-4 py-2 rounded-lg  focus:outline-none focus:ring focus:ring-blue-400"
      placeholder="Search for Users"
    />
  );
};

export default SearchBar;
