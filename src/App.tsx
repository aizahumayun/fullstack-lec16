import { useState } from "react";
import "./App.css";
import Card from "./Card";
import type { EmployeeType } from "./types/Employee";
const employeesArray: EmployeeType[] = [
  {
    id: 1,
    role: "ROLE",
    name: "Emily Chen",
    description:
      " Project Lead with a passion for sustainable intiitatives and team collaboration.",
    imgSrc: "https://placehold.co/600x400",
    views: "1.5k",
    comments: "9",
    btnText: "View Profile",
  },
  {
    id: 2,
    role: "ROLE",
    name: "Emily Chen",
    description:
      " Project Lead with a passion for sustainable intiitatives and team collaboration.",
    imgSrc: "https://placehold.co/600x400",
    views: "1.5k",
    comments: "9",
    btnText: "View Profile",
  },
  {
    id: 3,
    role: "ROLE",
    name: "Emily Chen",
    description:
      " Project Lead with a passion for sustainable intiitatives and team collaboration.",
    imgSrc: "https://placehold.co/600x400",
    views: "1.5k",
    comments: "9",
    btnText: "View Profile",
  },
];
function App() {
  const [employee, setEmployee] = useState<EmployeeType[]>(employeesArray);

  const randomizeData = () => {
    const random = employeesArray.map((emp) => ({
      ...emp,
      name: `User ${Math.floor(Math.random() * 1000)}`,
    }));
    setEmployee(random);
  };
  const addStart = () => {
    console.log("in add client function");
    const newEmp: EmployeeType = {
      id: employee.length + 1,
      name: "New Employee" + (employee.length + 1),
      description: "Description for new employee " + (employee.length + 1),
      imgSrc: "https://placehold.co/600x400",
      role: "New Role",
      views: "34k",
      comments: "20",
      btnText: "View Profile",
    };
    setEmployee([newEmp, ...employee]);
  };
  const addLast = () => {
    console.log("in add client function");
    const newEmp: EmployeeType = {
      id: employee.length + 1,
      name: "New Employee" + (employee.length + 1),
      description: "Description for new employee " + (employee.length + 1),
      imgSrc: "https://placehold.co/600x400",
      role: "New Role",
      views: "34k",
      comments: "20",
      btnText: "View Profile",
    };
    setEmployee([...employee, newEmp]);
  };
  const removeEmp = (id: number) => {
    setEmployee((prev) => prev.filter((e) => e.id !==id))
  }
  const removeEnd = () =>{
    setEmployee((prev) => prev.slice(1))
  }
  return (
    <>
      <div className="flex gap-5 flex-wrap">
        {/* <Card employee={employee[0]}/>
        <Card employee={employee[1]}/>
        <Card employee={employee[2]}/> */}
        {/* {employeesArray.map((e) => (
          <Card key={e.id} employee={e} />
        ))} */}
        {employee.map((e) => (
          <Card key={e.id} employee={e} />
        ))}
      </div>
      <div className="flex gap-3">
        <button
          className="bg-blue-600 p-2 rounded-lg w-sm"
          onClick={randomizeData}
        >
          Update
        </button>
        <button
          className="bg-blue-600 p-2 rounded-lg w-sm"
          onClick={addStart}
        >
          Add at the beginning
        </button>
        <button
          className="bg-blue-600 p-2 rounded-lg w-sm"
          onClick={addLast}
        >
          Add at the end
        </button>
        <button
          className="bg-blue-600 p-2 rounded-lg w-sm"
          onClick={() => removeEmp(3)}
        >
          Remove 
        </button>
        <button
          className="bg-blue-600 p-2 rounded-lg w-sm"
          onClick={removeEnd}
        >
          Remove end
        </button>
      </div>
    </>
  );
}

export default App;
