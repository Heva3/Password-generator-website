import React, { useState } from "react";
import PasswordInput from "./components/PasswordInput";
import PasswordDisplay from "./components/PasswordDisplay";
import GenerateButton from "./components/GenerateButton";
import { generatePassword } from "./utils/passwordGenerator";
import "./styles/main.css";

const App = () => {
    const [length, setLength] = useState(12);
    const [password, setPassword] = useState("");

    const handleGenerate = () => {
        const newPassword = generatePassword(length);
        setPassword(newPassword);
    }

    return (
        <div className="app">
            <h1>Fancy Password Generator</h1>
            <PasswordInput length={length} setLength={setLength} />
            <GenerateButton generate={handleGenerate} />
            {password && <PasswordDisplay password={password} />}
        </div>
    );
};

export default App;
