// import { useAuth0 } from '@auth0/auth0-react';
// import React, { useEffect, useState } from 'react';
// import { Button, Form, FormControl, Nav, Row, Spinner } from 'react-bootstrap';
// import * as Icons from 'react-bootstrap-icons';
// import { Link } from 'react-router-dom';
// // import Service from '../../services/DataService';
// import {ApplicationUser} from '../model/ClubModels';
// // import { ClubmanagerContext } from '../state/context';
// import { setUser } from '../state/reducer';

// interface IClubSlideInMenuProps {

// }
// const ClubSlideInMenu: React.FC<IClubSlideInMenuProps> = (props) => {

//     const { user, isAuthenticated } = useAuth0();
//     // const { state, dispatch } =  React.useContext(ClubmanagerContext);
//     const [ isLoading, setIsLoading ] = useState<boolean>(false);
//     const [ applicationUser, setApplicationUser ] = useState<ApplicationUser>();

//     // Checking if user has joined/Created a club
//     // Need to create a CLubContext...

//     useEffect(() => {
//       if (isAuthenticated) {
//           setIsLoading(true);
//         console.log(user);

//         // Service.get<ApplicationUser>("/user/" + user?.sub)
//         //   .then((response) => {
//         //     console.log(response.data);
//         //     if (response.data) {
//         //       setApplicationUser(response.data);
//         //       console.log(applicationUser);
              
//         //       //localStorage.setItem("user", JSON.stringify(response.data));
//         //       dispatch(setUser(applicationUser!));
//         //     }
//         //     setIsLoading(false);
//         //   })
//         //   .catch((error) => {
//         //     console.log(error);
//         //     setIsLoading(false);
//         //   });
//       }
//     }, [user, isAuthenticated]);


//     const CreateClub:React.FC = (props) => {
//         return (<React.Fragment>
//             <Row className="my-4">
//             {/* <h6>Oprette en klub</h6> */}
//             <Link className= "btn btn-primary" to="/club/create" >Opret klub...</Link>
//             <p className="small"><i>Du vil atuomatisk blive administrator for klubben</i></p>
//             </Row>
//         </React.Fragment>)
//     }
    
//     const JoinClub:React.FC = (props) => {
//         return (<React.Fragment>
//             <Row className="mb-3">
//             {/* <h6>Tilmelde dig en klub</h6> */}
//             <Button variant="secondary" >Tilmeld klub...</Button>
//             <p className="small"><i>En tilmelding og adgang til klubben er først gældende når en administrator fra klubben har godkendt tilmeldingen</i></p>
//             </Row>
//         </React.Fragment>)
//     }

//   return (<React.Fragment>
//       <Nav defaultActiveKey="/" className="d-flex">
//         {isLoading ? 
//             <Spinner animation={'border'} /> : 
//         isAuthenticated && applicationUser?.joinedClub? 
//         <React.Fragment>

//             <Nav.Link href="/" eventKey="tur-01" className="text-muted">
//                 <Icons.Building size={64} color="#99F" />
//                 <br />
//                 <span className="small text-white">Klub</span>
//             </Nav.Link>

//             <Nav.Link href="/calendar" eventKey="cal-01" className="text-muted">
//                 <Icons.Calendar2Date size={64} color="#9F9" />
//                 <br />
//                 <span className="small text-white">Kalender</span>
//             </Nav.Link>

//             <Nav.Link href="/club" eventKey="club-01" className="text-muted">
//                 <Icons.People size={64} color="#F99" />
//                 <br />
//                 <span className="small text-white">Medlemmer</span>
//             </Nav.Link>

//             <Nav.Link href="/events" eventKey="tur-01" className="text-muted">
//                 <Icons.Bullseye size={64} color="lime" />
//                 <br />
//                 <span className="small text-white">Turneringer</span>
//             </Nav.Link>
//         </React.Fragment>
//         : 
//         <React.Fragment>
//             <h5>Ingen klub?</h5>
//             <CreateClub />
//             <JoinClub />
//         </React.Fragment>
//         }
//         </Nav>
//     </React.Fragment>
//   );
// };

// export default ClubSlideInMenu;

export {};