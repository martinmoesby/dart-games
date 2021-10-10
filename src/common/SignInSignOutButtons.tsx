import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import * as Icons from 'react-bootstrap-icons'

interface ISignInButtonProps {

}

export const SignInButton:React.FC<ISignInButtonProps> = (props) => {

    const { loginWithRedirect } = useAuth0();
    return <Icons.BoxArrowInRight color="#666" size={18} onClick={()=> loginWithRedirect()}/>
}

export const SignOutButton = (props:ISignInButtonProps) => {
    const { logout } = useAuth0();
    return<Icons.BoxArrowLeft  color="#666" size={18} onClick={()=> logout()}/>
}