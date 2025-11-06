import React from "react";

const GenerateButton = ({ generate }) => {
    return (
        <button className="generate-button" onClick={generate}>
            Generate Password
        </button>
    );
};

export default GenerateButton;
