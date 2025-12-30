import {Component} from "react";
import Child from "./Child";
import {cardDetails} from "./data";
import { hotelCards } from "./data";
import Cards from "./Cards";

export default class App extends Component{
  render(){
    // console.log(cardDetails);
    return (
      <>
          {/* <Child ename="deepa" age={21} />
          <Child ename="aparna" age={22} />
          <Child ename="prasanth" age={27} />
          <Child ename="anil Kumar" age={30} /> */}
          {/* <Cards imgSrc={cardDetails[0].imgSrc} 
          imgAlt={cardDetails[0].imgAlt} 
          title={cardDetails[0].title} 
          description={cardDetails[0].description} />
          <Cards imgSrc={cardDetails[1].imgSrc}
          imgAlt={cardDetails[1].imgAlt} 
          title={cardDetails[1].title}
          description={cardDetails[1].description} />
          <Cards imgSrc={cardDetails[2].imgSrc} 
          imgAlt={cardDetails[2].imgAlt}
          title={cardDetails[2].title} 
          description={cardDetails[2].description} /> */}

            {/* {cardDetails.map(res=>(
              <Cards imgSrc={res.imgSrc} imgAlt={res.imgAlt} title={res.title} description={res.description} />
            ))} */}
          {/* <Child ename="aparna" 
                 age={22} 
                 present={true} 
                 otherDetails={null}
                 skills={["java","python"]}
                 empAddress={{area:"kphb",street:"brandFactory"}}
                 empData={function() {console.log("hello")}}
                 />    */}
                 <Cards/>
      </>
    );
  }
}