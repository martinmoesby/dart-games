import React from "react";
import { Link } from "react-router-dom";
import * as Icons from "react-bootstrap-icons";
import { useAuth0 } from "@auth0/auth0-react";
import { SignInButton, SignOutButton } from "./SignInSignOutButtons";

interface INavigationBarProps {
  setShowLeft?(visible: boolean): void;
  setShowRight?(visible: boolean): void;
}

const NavigationBar:React.FC<INavigationBarProps> = (props) => {

  const { user, isAuthenticated } = useAuth0();
  const {setShowLeft} = props;

  return (
    <header>
      <nav className="navbar navbar-dark bg-dark">
        {setShowLeft ?<Icons.List size={22} color="#666" onClick={()=>setShowLeft(true)} /> : null}
        <div className="text-end mx-2 row">
            <div className="col-auto d-flex flex-horizontal px-2 text-muted">
                {props.children}
            </div>
            {isAuthenticated ? 
           
           <div className="col-auto px-1">
             <Link to="/profile" className="text-muted small"><Icons.PersonBoundingBox color="#666" size={18} xlinkTitle={user?.nickname} /></Link>
             <Link to="/club" ><Icons.House size={22} color="#666" /></Link> 
             <SignOutButton />
           </div>
: 
           <div className="col-auto px-1">
               <SignInButton />    
           </div>
}

        </div>
      </nav>
    </header>
  );
};

export default NavigationBar;
