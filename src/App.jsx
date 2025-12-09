import { Outlet } from "react-router";
import Header from "./component/Nav/Header";

export default function App() {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
