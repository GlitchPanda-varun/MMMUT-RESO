import { useState } from 'react';

const CompanyCard = ({ company }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  return (
    <div
      className={`bg-white border border-gray-300 shadow-md rounded-lg p-4 m-2 ${
        expanded ? 'w-full' : 'w-64'
      } transition-all duration-300 ease-in-out flex-none`}
      onClick={toggleExpand}
      style={{ cursor: 'pointer' }}
    >
      <h2 className="text-lg font-semibold mb-2">{company.company_name}</h2>
      <p className="mb-1">Students Placed: {company.total_placed}</p>
      <p className="mb-1">Package: {company.salary} LPA</p>
      {expanded && (
        <div className="mt-4">
          <p className="font-bold">Branch-wise Placement:</p>
          <ul className="list-disc pl-4">
            <li>CSE: {company.cse_boys} Boys, {company.cse_girls} Girls</li>
            <li>ECE: {company.ece_boys} Boys, {company.ece_girls} Girls</li>
            <li>EE: {company.ee_boys} Boys, {company.ee_girls} Girls</li>
            <li>ME: {company.me_boys} Boys, {company.me_girls} Girls</li>
            <li>CE: {company.ce_boys} Boys, {company.ce_girls} Girls</li>
            <li>CHE: {company.che_boys} Boys, {company.che_girls} Girls</li>
            <li>MCA: {company.mca_boys} Boys, {company.mca_girls} Girls</li>
            <li>MTech: {company.mtech_boys} Boys, {company.mtech_girls} Girls</li>
            <li>BBA/MBA: {company.bba_mba_boys} Boys, {company.bba_mba_girls} Girls</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default CompanyCard;
