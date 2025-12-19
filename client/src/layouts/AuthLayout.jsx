import { Outlet } from "react-router-dom"; // <--- Import Outlet

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* ... (Background animations stay the same) ... */}

      <div className="w-full max-w-md relative z-10">
        <div className="bg-card rounded-2xl border-2 border-border p-8 shadow-2xl backdrop-blur-sm">

          {}
          {/* Instead of {children}, we put Outlet. The Router will put <Login /> or <Register /> here automatically. */}
          <Outlet />

        </div>
      </div>
    </div>
  );
};

export default AuthLayout;