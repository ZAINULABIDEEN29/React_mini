export interface UserInfo {
    id:number;
    name:string;
    email:string;
    role:string;
    avatar:string;
    isFavourite:boolean;
}

export const User:UserInfo[] =[
    {
        id:1,
        name:"Alice Johnson",
        email:"alice@example.com",
        role:"Developer",
        avatar:"https://i.pravatar.cc/150?img=1",
        isFavourite:false
    },
    {
        id:2,
        name:"Bob Smith",
        email:"bob@example.com",
        role:"Designer",
        avatar:"https://i.pravatar.cc/150?img=2",
        isFavourite:false
    },
    {
        id:3,
        name:"Charlie Brown",
        email:"charlie@example.com",
        role:"Tester",
        avatar:"https://i.pravatar.cc/150?img=3",
        isFavourite:false
    },
    {
        id:4,
        name:"David Lee",
        email:"david@example.com",
        role:"Manager",
        avatar:"https://i.pravatar.cc/150?img=4",
        isFavourite:false
    },

]