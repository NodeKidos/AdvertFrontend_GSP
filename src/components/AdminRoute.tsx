import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkAdminSession } from "../utils/api";

export default function AdminRoute({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [valid, setValid] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkAdminSession()
      .then((res) => {
        console.log(res);
        
        if (res.success) setValid(true);
        else navigate("/admin/login");
      })
      .catch(() => navigate("/admin/login"))
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) {
    return (
      <div className="bg-[#F2C744] h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-black" />
      </div>
    );
  }

  return valid ? <>{children}</> : null;
}
