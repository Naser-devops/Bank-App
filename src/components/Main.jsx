import AccountCard from "./AccountCard";

function Main(props) {
    return (
        <main>
            <h2>Customer Accounts</h2>

            {props.accounts.map(function (account) {
                return (
                    <AccountCard
                        key={account.id}
                        account={account}
                        deleteAccount={props.deleteAccount}
                    />
                );
            })}
        </main>
    );
}

export default Main;