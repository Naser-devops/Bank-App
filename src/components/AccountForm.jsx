import { useState } from "react";

function AccountForm(props) {

    const [customerName, setCustomerName] = useState("");
    const [accountNumber, setAccountNumber] = useState("");
    const [accountType, setAccountType] = useState("Savings");

    function handleSubmit(e) {
        e.preventDefault();

        const newAccount = {
            id: crypto.randomUUID(),
            customerName: customerName,
            accountNumber: accountNumber,
            accountType: accountType
        };

        props.addAccount(newAccount);

        setCustomerName("");
        setAccountNumber("");
        setAccountType("Savings");
    }

    
    return (
        <form onSubmit={handleSubmit}>
            <h2>Add New Account</h2>

            <label>Customer Name</label>
            <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
            />

            <label>Account Number</label>
            <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                required
            />

            <label>Account Type</label>
            <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
            >
                <option>Savings</option>
                <option>Student accounts</option>
                <option>Current</option>
            </select>

            <button type="submit">Add Account</button>
        </form>
    );
}

export default AccountForm;