import React from 'react';
//inside the {} we can pass the props that we want to use in this component. 
// For example if we want to use a prop called title then we can write it as function LeftSection({title}) 
// and then we can use it inside the component as {title}
//imageURL, productDescription, productName, tryDemo, learnMore, googlePlay, appStore are the 
// props that we are passing to this component from ProductsPage.js
//destructuring the props that we are passing to this component from ProductsPage.js
function LeftSection({
    imageURL,
    productDescription,
    productName,
    tryDemo,
    learnMore,
    googlePlay,
    appStore
}) {
    return (  
        <div className="container border-bottom">
            <div className="row">
                <div className="col-5 p-5">
                    <img src={imageURL} style={{width: '100%', height: 'auto', display: 'block'}} />{/*img-fluid class is used to make the image responsive and we are usng {} bracket to make it dynamic and reusableinstead of "" */}
                </div>
                <div className="col-1"></div>
                <div className="col-6 p-5">
                    <h1>{productName}</h1>
                    <p >{productDescription}</p>
                    
                <div>
                   
                    <a href={tryDemo} style={{ textDecoration:"none" }}> Try Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    <a href={learnMore} style={{ marginLeft: '50px', textDecoration:"none" }}> Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                    
                <div >
                    <a href={googlePlay}><img src="media\image\images\googlePlayBadge.svg" alt="Google Play" />
                    </a>
                    <a href={appStore}><img src="media\image\images\appStoreBadge.svg" alt="App Store" />
                    </a>
                </div>      
                </div>
                 
                    
                
                </div> 
            </div>   
                   
    );
}

export default LeftSection;