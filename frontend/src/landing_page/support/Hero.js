// import React from 'react';
// function Hero() {
//     return (  
//         <section className="container-fluid" id="supportHero">
            
            
//             <div className="p-5 mt-5 mb-5 " style={{justifyContent:"space-between"}}>
//                     <h4>Support Portal</h4>
//                     <a href=""> Track Tickets</a>
//                 <div>
//                 <div className="row p-5">
//                     <div className="fs-3">
//                          <h1>Search for an answer or browse help topics</h1>
//                     <h1>to create a ticket</h1>
//                     <input placeholder='Eg:how do i activate F&O, why is my order getting rejected...'></input>
//                     <a href="">Track account opening</a>
//                     <a href="">Track segment activation</a>
//                     <a href=""> Integrity margins</a>
//                     <a href="">Kite user manual</a>
//                     </div>
//                 </div>    
//                  <div className='col-6 p-5 '>  
//                     <h1 className='fs-3' >Featured</h1>
//                     <li>
//                         <ol>
//                     <a href="">Current Takeover and Delisting - January 2024</a>
//                     <a href="">Track segment activation</a>
//                     </ol>
//                     </li>
//                 </div>
                
//                 </div>
                
//             </div> 
//         </section>       
//     );
// }

// export default Hero;
import React from 'react';

function Hero() {
    return (
        <section className="container-fluid" id="supportHero">
           
           
            <div className='p-5 mb-5 mt-5' >
                 <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="mb-0 ms-4">Support Portal</h4>
                   

                {/* Header row: Support Portal (left) | Track Tickets (right) */}
                
                    <a href="" className='me-4 pe-4'>Track Tickets</a>
                </div>

                {/* Content row: search area (left) | featured listing (right) */}
                <div className="row p-5 m-5">
                    <div className="col-md-6 pe-md-5">
                        <h1 className="fs-3">
                            Search for an answer or browse help topics to create a ticket
                        </h1>

                        <input
                            className="form-control my-3"
                            placeholder="Eg: how do I activate F&O, why is my order getting rejected..."
                        />

                        <div className="d-flex flex-column gap-2">
                            <a href="">Track account opening</a>
                            <a href="">Track segment activation</a>
                            <a href="">Integrity margins</a>
                            <a href="">Kite user manual</a>
                        </div>
                    </div>
                  
                   
                    <div className='col-md-1'></div>

                    <div className="col-md-5 ps-md-5">
                        <h1 className="fs-3 ">Featured</h1>
                        <ol className="ps-3">
                            <li>
                                <a href="">Current Takeover and Delisting - January 2024</a>
                            </li>
                            <li>
                                <a href="">Track segment activation</a>
                            </li>
                        </ol>
                    </div>
                </div>
                
 </div>
          
        </section>
    );
}

export default Hero;