import { Show } from "@clerk/react";
import type Department from "../../models/department";
import type Employee from "../../models/employee";

import useEmployee from "../hooks/useEmployee";
import Header from "../common/header/Header";
import EmployeeForm from "../EmployeeForm";
import { useIsAdmin } from "../hooks/useIsAdmin";
import "./EmployeeDirectory.css";

export default function EmployeeDirectory() {
  const { employeeDepartment, setEmployeeDepartment, isLoading, hasError } =
    useEmployee();
  const isAdmin = useIsAdmin();

  const departmentList: string[] = employeeDepartment.length
    ? employeeDepartment.map((d) => d.name)
    : [];

  return (
    <>
      <Header
        title="Employee Directory"
        greeting="List of employees by their departments"
      />

      {!hasError.status && !isLoading && (
        <Show when="signed-in" fallback={<GuestView />}>
          <ListDepartments data={employeeDepartment} />
        </Show>
      )}

      {hasError.status && <p>Error fetching employee departments</p>}
      {isLoading && <p>Fetching employee data...</p>}

      {isAdmin && (
        <EmployeeForm
          departmentList={departmentList}
          updateEmployeeDept={setEmployeeDepartment}
        />
      )}
    </>
  );
}

function ListDepartments({ data }: { data: Department[] }) {
  return (
    <div className="container-employee-dept">
      {data.map((department) => (
        <article key={department.name}>
          <h2>{department.name}</h2>
          <ListEmployees names={department.employees} />
        </article>
      ))}
    </div>
  );
}

function ListEmployees({ names }: { names: Employee[] }) {
  return (
    <ul>
      {names.map((employee, idx) => (
        <li key={`${employee.firstName}${employee.lastName ?? ""}${idx}`}>
          {employee.firstName} {employee.lastName}
        </li>
      ))}
    </ul>
  );
}

function GuestView() {
  return (
    <div>
      <h3>Employee Directory</h3>
      <p>You must be logged in to view the employee directory.</p>
    </div>
  );
}

export { EmployeeDirectory };
