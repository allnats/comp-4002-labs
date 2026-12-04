import "./Organization.css";
import Header from "../common/header/Header";
import OrganizationForm from "../OrganizationForm";
import useOrganization from "../hooks/useOrganization";
import { Show } from "@clerk/react";

function Organization() {
  const { roles, createNewRole } = useOrganization();

  return (
    <>
      <Header title="Organization" greeting="Leadership and Management" />
      <div className="org-table-container">
        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>Name</th>
            </tr>
          </thead>

          <tbody>
            {roles.map((data) => (
              <tr key={`${data.firstName}${data.lastName}`}>
                <td>{data.name}</td>
                <td>{`${data.firstName} ${data.lastName}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Show when="signed-in">
        <OrganizationForm createNewRole={createNewRole} />
      </Show>
      <Show when="signed-out">
        <h3>Add a new Role</h3>
        <p>You must be logged in to create a new role</p>
      </Show>
    </>
  );
}

export default Organization;
