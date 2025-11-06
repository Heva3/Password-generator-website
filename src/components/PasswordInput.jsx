import React from "react";

const PasswordInput = ({ length, setLength }) => {
    return (
        <div className="password-input">
            <label>Choose password length:</label>
            <input
                type="number"
                min="4"
                max="12"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
            />
        </div>
    );
};

export default PasswordInput;
