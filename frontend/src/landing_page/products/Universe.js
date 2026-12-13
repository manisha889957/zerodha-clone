import React from "react";
import { Link } from "react-router-dom";
function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-5 mt-5">
          <img src="media/image/images/smallcaseLogo.png" style={{ width: "100%", height: "50%", display: "block" }} alt="Smallcase Logo"/>
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-5 mt-5 ">
          <img src="media/image/images/streakLogo.png" style={{ width: "100%", height: "50%", display: "block" }} alt="Streak Logo"/>
          <p className="text-small text-muted">Algo and strategy platform</p>
        </div>
        <div className="col-4 p-5 mt-5">
          <img src="media/image/images/sensibullLogo.svg" style={{ width: "100%", height: "50%", display: "block" }} alt="Sensibull Logo"/>
          <p className="text-small text-muted">Options trading platform</p>
        </div>
        <div className="col-4 p-5 mt-5">
          <img src="media/image/images/zerodhaFundhouse.png" style={{ width: "100%", height: "50%", display: "block" }} alt="Zerodha Fundhouse Logo"    />
          <p className="text-small text-muted">Asset management platform</p>
        </div>
        <div className="col-4 p-5 mt-5">
          <img src="media/image/images/goldenpiLogo.png" style={{ width: "100%", height: "50%", display: "block" }} alt="GoldenPi Logo"  />
          <p className="text-small text-muted">Brand trading platform</p>
        </div>
        <div className="col-4 p-5 mt-5">
          <img src="media/image/images/dittoLogo.png" style={{ width: "100%", height: "50%", display: "block" }}   alt="Ditto Logo"/>
          <p className="text-small text-muted">Insurance</p>
        </div>
        {/* <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button> */}
        <Link
          to="/signup"
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Universe;