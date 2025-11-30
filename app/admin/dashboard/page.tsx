import { Home, MessageCircle, Phone, University, Users } from "lucide-react";
export default function Dashboard() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Home size={40} color="#0f766e" strokeWidth={2} />
      <Phone size={40} color="#0f766e" strokeWidth={2} />
      <MessageCircle size={40} color="#0f766e" strokeWidth={2} />
      <Users size={40} color="#0f766e" strokeWidth={2} />
      <University size={40} color="#0f766e" strokeWidth={2} />
    </div>
  );
}
