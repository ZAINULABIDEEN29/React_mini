import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import Dropdown from "../components/Dropdown";
import Button from "../components/Button";
import UserCard from "../components/UserCard";
import type { UserInfo } from "../data/users";
import { User } from "../data/users";

const Home: React.FC = () => {
  const [user, setUser] = useState<UserInfo[]>(User);
  const [search, setSearch] = useState<string>("");
  const [sort, setSort] = useState<string>("az");

  const addUser = () => {
    const newUser: UserInfo = {
      id: 5,
      name: "Zain ul Abideen",
      email: "zain@gmail.com",
      role: "Developer",
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      isFavourite: false,
    };
    setUser([...user, newUser]);
  };

  const toggleFavourite = (id:number)=>{
    setUser(
      user.map((users)=> 
      users.id === id ? { ...users , isFavourite: !users.isFavourite}  :users
      )
    )
  }

  const filteredUsers = user.filter((users)=> 
  users.name.toLowerCase().includes(search.toLowerCase()) || 
  users.role.toLowerCase().includes(search.toLowerCase())
  )
  .sort((a,b)=>{
    if(sort === 'az') return a.name.localeCompare(b.name)
    if(sort === 'za') return b.name.localeCompare(a.name)
    if(sort === "role")  return a.role.localeCompare(b.role)
     return 0;
  })

  const sortedUsers = [
    ...filteredUsers.filter((user) => user.isFavourite),
    ...filteredUsers.filter((user)=> !user.isFavourite)
  ];


  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <div className=" max-w-6xl mx-auto space-y-6   ">
        <h1 className="text-3xl font-bold text-center ">Users Cards</h1>

        <div className="flex  flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
          <div className="flex-1">
            <SearchBar value={search} setValue={setSearch} />
          </div>
          <div className="w-full sm:w-auto ">
            <Dropdown value={sort} setValue={setSort} />
          </div>

          <Button onClick={addUser} className="w-full sm:w-auto">Add User</Button>
        </div>

      

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {sortedUsers.map((users)=> (
           <UserCard 
           key={users.id}
            user={users}
            onToggleFavourite={toggleFavourite} 
             />
         ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
