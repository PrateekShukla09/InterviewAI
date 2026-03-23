import { motion } from "framer-motion";
import Navigation from "./Navigation";
import { pageTransition } from "./animation";

const Layout = ({ children }) => {
    return (
        <>
            <Navigation />
            <motion.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageTransition}
            >
                {children}
            </motion.div>
        </>
    );
};

export default Layout;
