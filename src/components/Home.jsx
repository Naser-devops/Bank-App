import { useState } from "react";
import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";
import AccountForm from "./AccountForm";

const initState = {
    numberOfAccounts: 4,
    accounts: [
        {
            id: 1,
            customerName: "Israa Othman",
            accountNumber: "123456",
            accountType: "Savings"
        },
        {
            id: 2,
            customerName: "Ahmad Zahran",
            accountNumber: "987654",
            accountType: "Student accounts"
        },

        {
            id: 3,
            customerName: "Omar Ali",
            accountNumber: "456789",
            accountType: "Savings"
        },
        {
            id: 4,
            customerName: "Sara Khaled",
            accountNumber: "789123",
            accountType: "Savings"
        }
    ]
};

function Home() {
    const [state, setState] = useState(initState);
    function addAccount(newAccount) {
        const newAccounts = [...state.accounts, newAccount];

        setState({
            ...state,
            accounts: newAccounts,
            numberOfAccounts: newAccounts.length
        });
    }

    function deleteAccount(id) {
        const newAccounts = state.accounts.filter(function (account) {
            return account.id !== id;
        });

        setState({
            ...state,
            accounts: newAccounts,
            numberOfAccounts: newAccounts.length
        });
    }
    return (
        <>
            <Header />
            <p>Number of Accounts: {state.numberOfAccounts}</p>
            <AccountForm addAccount={addAccount} />
            <Main accounts={state.accounts} deleteAccount={deleteAccount} />
            <Footer />
        </>
    );
}
export default Home;