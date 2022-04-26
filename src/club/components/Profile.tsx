import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

interface IProfileProps {}

const Profile: React.FC<IProfileProps> = (props) => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <div>Loading ...</div>;
  }

  return (
      <React.Fragment>
       { isAuthenticated && 
        <div>
          <img src={user!.picture} alt={user!.name} />
          <h2>{user!.name}</h2>
          <p>{user!.email}</p>
        </div>
        }
      </React.Fragment>
  );
};

export default Profile;
