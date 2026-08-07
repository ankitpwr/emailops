import { BrowserRouter, Routes, Route } from "react-router-dom";
import NewTicket from "./pages/NewTicket";
import TicketList from "./pages/TicketList";
import TicketDetail from "./pages/TicketDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NewTicket />} />
        <Route path="/tickets" element={<TicketList />} />
        <Route path="/ticket/:id" element={<TicketDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
