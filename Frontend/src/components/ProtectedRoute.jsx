import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { Spinner } from "@/components/ui/spinner";

const ProtectedRoute = ({ allowRoles }) => {
  const { userData, loading } = useSelector((state) => state.user);

  //  Wait until API finishes
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner className="size-10 text-blue-500" />
      </div>
    );
  }

  // Authentication check
  if (!userData) {
    return <Navigate to="/login" replace />;
  }

  // Role based access control
  if (allowRoles && !allowRoles.includes(userData?.role)) {
    return <Navigate to="/signup" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
