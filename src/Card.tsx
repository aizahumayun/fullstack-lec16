import React from "react";
import { FaRegEye, FaRegComment } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import type { EmployeeType } from "./types/Employee";

interface CardProps {
 employee: EmployeeType
}

const Card = ({ employee}: CardProps) => {
    const {id, role, name, description, imgSrc, views, comments, btnText} = employee
  return (
    <div className="bg-white rounded-xl h-[400px] shadow hover:shadow-lg max-w-sm overflow-hidden">
      <img src={imgSrc} alt={name} className="w-full h-52 object-cover" />

      <div className="p-4">
        <p className="text-xs text-gray-500 uppercase">{role} {id}</p>
        <h1 className="text-lg font-semibold">{name}</h1>
        <p className="text-sm text-gray-600">{description}</p>

        <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
          <button className="flex items-center gap-1 text-indigo-400 font-medium hover:underline">
            {btnText} <FaArrowRight />
          </button>
          <button className="bg-blue-400 p-3 text-sm rounded-lg h-11" >inc </button>
          <div className="flex gap-3 p-8">
            <span className="flex items-center gap-1 "> <FaRegEye />{views} | </span>
            <span className="flex items-center gap-1">
              <FaRegComment />{comments}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
