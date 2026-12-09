import { useEffect } from "react";
import PropTypes from "prop-types";

function Notification({ message, onClose }) {
  // after 3 seconds, ask the parent to hide this message
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer); // cleanup
  }, [message]);

  return <div className="notification">{message}</div>;
}

Notification.propTypes = {
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Notification;