import React, { useContext } from 'react';
import { LoginContext } from './LoginContext';

const Header:React.FC=() => {
    const { isLoggenIn, logout } = useContext(LoginContext);

    return(
        <header>
            {isLoggedIn ? (
                <>
                <p>Welcome back!</p>
                <button onClick={logout}>LogOut</button>
                </>
            ): (
                <p>Please Log In</p>
            )}
        </header>
    )
}

export default Headers;