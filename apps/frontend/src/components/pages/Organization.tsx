import "./Organization.css";
import Header from "../common/header/Header";
import OrganizationForm from "../OrganizationForm";
import useOrganization from "../hooks/useOrganization";
import { useIsAdmin } from "../hooks/useIsAdmin";

function Organization() {
  const { roles, createNewRole } = useOrganization();
  const isAdmin = useIsAdmin();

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
      {isAdmin && <OrganizationForm createNewRole={createNewRole} />}
    </>
  );
}

export default Organization;
