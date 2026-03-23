import { motion } from "framer-motion";
import { Link, useLocation } from "react-router";
import { useAuth } from "../../features/auth/hooks/useAuth";
import "./Navigation.scss";

const Navigation = ({ showActions = true }) => {
    const location = useLocation();
    const { handleLogout } = useAuth();
    const isAuthPage = location.pathname === "/login" || location.pathname === "/register";

    const handleSignOut = async () => {
        await handleLogout();
        window.location.href = "/login";
    };

    if (isAuthPage) {
        return (
            <motion.nav 
                className="nav-glass"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
                <div className="nav-glass__inner">
                    <Link to="/" className="nav-glass__logo">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                            <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <span>InterviewAI</span>
                    </Link>
                </div>
            </motion.nav>
        );
    }

    if (!showActions) {
        return (
            <motion.nav 
                className="nav-glass nav-glass--minimal"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
                <div className="nav-glass__inner">
                    <Link to="/" className="nav-glass__logo">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                            <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        <span>InterviewAI</span>
                    </Link>
                </div>
            </motion.nav>
        );
    }

    return (
        <motion.nav 
            className="nav-glass"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
            <div className="nav-glass__inner">
                <Link to="/" className="nav-glass__logo">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                        <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span>InterviewAI</span>
                </Link>
                <div className="nav-glass__actions">
                    <button onClick={handleSignOut} className="nav-glass__signout">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                            <polyline points="16 17 21 12 16 7"/>
                            <line x1="21" y1="12" x2="9" y2="12"/>
                        </svg>
                        Sign out
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navigation;
