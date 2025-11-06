import React from "react";

const PasswordDisplay = ({ password }) => {

    const copyToClipboard = () => {
        navigator.clipboard.writeText(password);
        alert("Password copied!");
    }

    return (
        <div className="password-display">
            <input type="text" value={password} readOnly />
            <button onClick={copyToClipboard}>Copy</button>
        </div>
    );
};

export default PasswordDisplay;
