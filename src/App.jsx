/*
------------------------------------------------------

Root Component

This is the first React component.

Every page is rendered through
React Router.

------------------------------------------------------
*/

import { AuthProvider } from "./context/AuthContext";
import AppRoutes from "./routes/AppRoutes";

function App(){

    return(
        <AuthProvider>
            <AppRoutes/>
        </AuthProvider>
    );
}

export default App;