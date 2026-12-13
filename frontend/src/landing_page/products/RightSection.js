import React from 'react';
function RightSection({ imageURL,
    productDescription,
    productName,
    tryDemo,
    learnMore,
    googlePlay,
    appStore}) {
    return (  
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-6 p-5">
                    <h2>{productName}</h2>
                    <p>{productDescription}</p>
                    <a href={learnMore} style={{  textDecoration:"none" }}> Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    
                </div>
                <div className="col-1"></div>
                <div className="col-md-5">
                    <img src={imageURL} alt={productName} className="img-fluid" />
                </div>

            </div>
        </div>
    );
}

export default RightSection;