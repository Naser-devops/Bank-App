function AccountCard(props) {
    return (
        <div className="account-card">
            <h3>{props.account.customerName}</h3>
            <p>Account Number: {props.account.accountNumber}</p>
            <p>Account Type: {props.account.accountType}</p>

            <button onClick={() => props.deleteAccount(props.account.id)}>
                Delete
            </button>
        </div>
    );
}

export default AccountCard;