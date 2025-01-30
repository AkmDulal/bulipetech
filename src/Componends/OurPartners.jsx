import { useState } from "react";

const OurPartners = () => {
  const [activeTab, setActiveTab] = useState("Digital Skills Development");

  const tabs = [
    { name: "Digital Skills Development" },
    { name: "Skill Development" },
    { name: "All" },
  ];

  const data = {
    "Digital Skills Development": {
      items: [
        { id: 1, title: "IT Support Specialist", price: "$300" },
        { id: 2, title: "Digital Marketing", price: "$300" },
        { id: 3, title: "Online Sales and Marketing", price: "$300" },
        { id: 4, title: "Social Media", price: "$300" },
        { id: 5, title: "Data Entry & Virtual Assistance", price: "$300" },
        { id: 6, title: "Online Web Posting", price: "$300" },
      ],
    },
    "Skill Development": {
      items: [
        { id: 1, title: "IT Support Specialist", price: "$300" },
        { id: 2, title: "Digital Marketing", price: "$300" },
        { id: 3, title: "Online Sales and Marketing", price: "$300" },
        { id: 4, title: "Social Media", price: "$300" },
        { id: 5, title: "Data Entry & Virtual Assistance", price: "$300" },
        { id: 6, title: "Online Web Posting", price: "$300" },
      ],
    },
    All: {
      items: [
        { id: 1, title: "IT Support Specialist", price: "$300" },
        { id: 2, title: "Digital Marketing", price: "$300" },
        { id: 3, title: "Online Sales and Marketing", price: "$300" },
        { id: 4, title: "Social Media", price: "$300" },
        { id: 5, title: "Data Entry & Virtual Assistance", price: "$300" },
        { id: 6, title: "Online Web Posting", price: "$300" },
      ],
    },
  };

  return (
    <div className="container mx-auto p-6 hidden">
      <div className="flex border-b border-gray-300">
        {tabs.map((tab) => (
          <div
            key={tab.name}
            className={`flex-1 p-3 text-center font-semibold  ${
              activeTab === tab.name
                ? "border-b-4 border-blue-500 text-blue-500"
                : "text-gray-500"
            }`}
            onClick={() => setActiveTab(tab.name)}
          >
            {tab.name}
          </div>
        ))}
      </div>

      <div className="mt-6">
        <div className="grid grid-cols-3 gap-4">
          {data[activeTab].items.map((item) => (
            <div key={item.id} className="p-4 bg-gray-100 rounded-lg shadow-md">
              {item.title}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurPartners;


