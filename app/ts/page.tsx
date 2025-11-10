
// "use client"
import {User} from "../utils/type"

let age:undefined|number;
let name:undefined|string;
let isOLd:boolean|undefined;
const students: Array<string> = ["Felix","Cynthia","Gentle"];
const scores:number[]=[0,3,4,6,6]
const scores1:Array<number> = [0, 3, 4, 6, 6];
const user:User=
{
  id:1,
    name:"Felix",
    department:"Software Engineering",
    age:18,
}




const users:{
   id:number,name:string, department:string, age:number
}[]=[{
  id:1,
  name:"Felix",
    department:"Software Engineering",
    age:18,},
    {
      id:2,
      name:"Felix",
    department:"Software Engineering",
    age:18,}]

user.age=5;
console.log(age);


const getUser:(id:number)=>User|undefined=(id:number)=>{
   let user=users.find(each=>each.id===id);
    return user;
}

const page = () => {
  return (
    <div>
        <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Existing Users</h1>

      <ul className="space-y-3">
        {users.map((users, index) => (
          <li
            key={index}
            className="border p-3 rounded-xl shadow-sm hover:bg-gray-50"
          >
            <p>
              <strong>Name:</strong> {users.name}
            </p>
            <p>
              <strong>Department:</strong> {users.department}
            </p>
            <p>
              <strong>Age:</strong> {user.age}
            </p>
          </li>
        ))}
      </ul>
    </div>
    </div>
  )
}

export default page
