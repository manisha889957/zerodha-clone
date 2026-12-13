import React, { useEffect, useState } from "react";
import axios from "axios";

import { API_URL } from "../config";
import { authHeader, logout } from "../auth";

const fmt = (n) =>
  Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Funds = () => {
  const [funds, setFunds] = useState(null);
  const [modal, setModal] = useState(null); // "add" | "withdraw" | null
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleAuthError = (err) => {
    if (err.response && err.response.status === 401) logout();
  };

  useEffect(() => {
    axios
      .get(`${API_URL}/funds`, authHeader())
      .then((res) => setFunds(res.data))
      .catch(handleAuthError);
  }, []);

  const open = (type) => {
    setModal(type);
    setAmount("");
    setError("");
  };

  const submit = async () => {
    const value = Number(amount);
    if (!value || value <= 0) {
      setError("Enter a valid amount");
      return;
    }
    setBusy(true);
    try {
      const url = modal === "add" ? "/funds/add" : "/funds/withdraw";
      const res = await axios.post(`${API_URL}${url}`, { amount: value }, authHeader());
      setFunds(res.data);
      setModal(null);
    } catch (err) {
      handleAuthError(err);
      setError(err.response?.data?.message || "Something went wrong");
    }
    setBusy(false);
  };

  if (!funds) return <p>Loading funds...</p>;

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <button className="btn btn-green" onClick={() => open("add")}>
          Add funds
        </button>
        <button className="btn btn-blue" onClick={() => open("withdraw")}>
          Withdraw
        </button>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{fmt(funds.availableMargin)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{fmt(funds.usedMargin)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{fmt(funds.availableCash)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{fmt(funds.openingBalance)}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>{fmt(funds.payin)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="txns">
            <p className="txns-title">Recent transactions</p>
            {funds.transactions.length === 0 && (
              <p className="txns-empty">No transactions yet. Add funds to get started.</p>
            )}
            {funds.transactions.map((t, i) => (
              <div className="txn" key={i}>
                <div>
                  <p className="txn-type">{t.type === "ADD" ? "Funds added" : "Withdrawal"}</p>
                  <p className="txn-date">{new Date(t.date).toLocaleString("en-IN")}</p>
                </div>
                <p className={t.type === "ADD" ? "txn-amt plus" : "txn-amt minus"}>
                  {t.type === "ADD" ? "+" : "-"}
                  {fmt(t.amount)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h4>{modal === "add" ? "Add funds" : "Withdraw funds"}</h4>
            {modal === "withdraw" && (
              <p className="modal-note">Available to withdraw: ₹{fmt(funds.availableMargin)}</p>
            )}
            <label>Amount (₹)</label>
            <input
              type="number"
              min="1"
              autoFocus
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError("");
              }}
            />
            {modal === "add" && (
              <div className="quick">
                {[500, 1000, 5000, 10000].map((v) => (
                  <button key={v} onClick={() => setAmount(String(v))}>
                    +{v}
                  </button>
                ))}
              </div>
            )}
            {error && <p className="modal-error">{error}</p>}
            <div className="modal-actions">
              <button className="btn btn-blue" disabled={busy} onClick={submit}>
                {busy ? "Please wait..." : modal === "add" ? "Add" : "Withdraw"}
              </button>
              <button className="btn cancel" onClick={() => setModal(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Funds;
// import React from "react";
// import { Link } from "react-router-dom";

// const Funds = () => {
//   return (
//     <>
//       <div className="funds">
//         <p>Instant, zero-cost fund transfers with UPI </p>
//         <Link className="btn btn-green">Add funds</Link>
//         <Link className="btn btn-blue">Withdraw</Link>
//       </div>

//       <div className="row">
//         <div className="col">
//           <span>
//             <p>Equity</p>
//           </span>

//           <div className="table">
//             <div className="data">
//               <p>Available margin</p>
//               <p className="imp colored">4,043.10</p>
//             </div>
//             <div className="data">
//               <p>Used margin</p>
//               <p className="imp">3,757.30</p>
//             </div>
//             <div className="data">
//               <p>Available cash</p>
//               <p className="imp">4,043.10</p>
//             </div>
//             <hr />
//             <div className="data">
//               <p>Opening Balance</p>
//               <p>4,043.10</p>
//             </div>
//             <div className="data">
//               <p>Opening Balance</p>
//               <p>3736.40</p>
//             </div>
//             <div className="data">
//               <p>Payin</p>
//               <p>4064.00</p>
//             </div>
//             <div className="data">
//               <p>SPAN</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Delivery margin</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Exposure</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Options premium</p>
//               <p>0.00</p>
//             </div>
//             <hr />
//             <div className="data">
//               <p>Collateral (Liquid funds)</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Collateral (Equity)</p>
//               <p>0.00</p>
//             </div>
//             <div className="data">
//               <p>Total Collateral</p>
//               <p>0.00</p>
//             </div>
//           </div>
//         </div>

//         <div className="col">
//           <div className="commodity">
//             <p>You don't have a commodity account</p>
//             <Link className="btn btn-blue">Open Account</Link>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Funds;