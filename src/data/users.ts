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
        name:"Salman kamran",
        email:"salman@example.com",
        role:"Developer",
        avatar:"https://i.pravatar.cc/150?img=1",
        isFavourite:false
    },
    {
        id:2,
        name:"Twaha sheikh",
        email:"twaha@example.com",
        role:"Designer",
        avatar:"https://i.pravatar.cc/150?img=2",
        isFavourite:false
    },
    {
        id:3,
        name:"Dawood Ibrahim",
        email:"dawood@example.com",
        role:"Tester",
        avatar:"https://i.pravatar.cc/150?img=3",
        isFavourite:false
    },
    {
        id:4,
        name:"Mahid k",
        email:"mahid@example.com",
        role:"Manager",
        avatar:"https://i.pravatar.cc/150?img=4",
        isFavourite:false
    },

]