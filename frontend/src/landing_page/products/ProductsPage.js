import React from 'react';
import Hero from './Hero';
// import Products from './Products';
// import OpenAccount from "../OpenAccount";
import LeftSection from './LeftSection';
import RightSection from './RightSection';
import Universe from './Universe';

function ProductsPage() {
  return (
    <>
      <Hero />
      <LeftSection 
       imageURL="media/image/images/kite.png" 
       productName="Kite"
       productDescription="our ultra-fast flagship trading platform, designed for both beginners and experienced traders. With a sleek interface and powerful tools, Kite makes trading seamless and efficient."
       tryDemo=""
       learnMore=""
       googlePlay=""
       appStore=""
       />
      <RightSection
      imageURL="media/image/images/console.png" 
       productName="Console"
       productDescription="Zerodha Console is a comprehensive reporting and analytics platform that provides traders and investors with detailed insights into their trading activities. It offers a wide range of features, including portfolio tracking, trade analysis, tax reports, and performance metrics. With Zerodha Console, users can easily monitor their investments, analyze their trading strategies, and make informed decisions to optimize their financial outcomes."
       tryDemo=""
       learnMore=""
      /> 
      <LeftSection 
       imageURL="media/image/images/coin.png" 
       productName="Coin"
       productDescription="Buy direct mutual funds online, commission-free. Zeroddha Coin is a direct mutual fund platform that allows you to invest in mutual funds online without any commission. With a wide range of mutual funds to choose from, Zeroddha Coin makes it easy for you to invest in the right mutual fund for your financial goals."
       tryDemo=""
       learnMore=""
       googlePlay=""
       appStore=""
       />
      <RightSection 
      imageURL="media/image/images/kiteconnect.png"
      productName="Kite Connect API"
      productDescription="Kite Connect is a set of REST-like APIs that provide a simple and efficient way to access market data, place orders, and manage portfolios programmatically. It is designed for developers and traders who want to build their own trading applications or integrate trading functionality into existing platforms. With Kite Connect, users can automate trading strategies, access real-time market data, and execute trades seamlessly."

      tryDemo=""
      learnMore=""/> 
      <LeftSection 
       imageURL="media/image/images/varsity.png" 
       productName="Versity Mobile"
       productDescription="Versity is a comprehensive learning management system (LMS) designed to facilitate online education and training. It provides a user-friendly platform for educators to create, manage, and deliver courses, while offering students an engaging and interactive learning experience. With features like course creation, assessments, progress tracking, and collaboration tools, Versity empowers both instructors and learners to achieve their educational goals effectively."
       tryDemo=""
       learnMore=""
       googlePlay=""
       appStore=""
       />  
       <p className="text-center mt-5 mb-5">
        Want to learn more about our technology stack? Visit our <a href="/">Zerodha.tech</a> for detailed information and resources.
       </p>

    
      
      <Universe />
      {/* <OpenAccount />  */}
    </>
  );
  
}

export default ProductsPage;