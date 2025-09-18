import React from "react";
import Button from "./Button";
import type { UserInfo } from "../data/users";


interface UserCardProps{
    user:UserInfo,
    onToggleFavourite: (id:number)=> void;
}


const UserCard: React.FC<UserCardProps> = ({user,onToggleFavourite}) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col sm:flex-row items-center sm:items-start gap-4 hover:shadow-lg transition">
      <img
        className="w-20 h-20  rounded-full object-cover"
        src={user.avatar}
        alt={user.name}
      />
      <div className="flex-1 text-center sm:text-left">
        <h3 className="font-bold text-lg ">{user.name}</h3>
        <p className="text-sm text-gray-600">{user.role}</p>
        <p className="text-sm text-gray-500 break-words">{user.email}</p>
      </div>
      <div className="mt-2 sm:mt-0">
        <Button onClick={()=> onToggleFavourite(user.id)}
         className={`w-full sm:w-auto ${user.isFavourite ? "bg-yellow-600":""}`}
         >
          {user.isFavourite ? "Remove from Favourites" : "Add to Favourites"}
        </Button>
      </div>
    </div>
  );
};

export default UserCard;
