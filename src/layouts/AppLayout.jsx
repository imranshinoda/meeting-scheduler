/*
-------------------------------------------------------

Application Layout

If user is authenticated

Header
Sidebar
Content
Footer

Else

Header
Content
Footer

-------------------------------------------------------
*/

import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../hooks/useAuth";

function AppLayout({ children }) {
  const auth = useAuth();

  return (
    <>
      <Header />
      <div
        style={{
          display: "flex",
          minHeight: "calc(100vh - 64px - 45px)",
          marginTop: "64px"
        }}
      >
        {auth.isAuthenticated && <Sidebar />}
        <main
          style={{
            flex: 1,
            marginLeft: 0,
            padding: "32px",
            background: "#EEF6F0",
            display: "flex",
            justifyContent: "center",
            boxSizing: "border-box"
          }}
        >
          {children}
        </main>
      </div>
      <Footer />
    </>
  );
}

export default AppLayout;