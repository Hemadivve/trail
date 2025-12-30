import {Component} from "react";
import Child from "./Child";
import {cardDetails} from "./data";
import Cards from "./Cards";
import DefaultProps from "./DefaultProps";
export default class App extends Component{
  render(){
    // console.log(cardDetails);
    return (
      <>
          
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
                 {/* <Cards/> */}
                 <defaultProps mobileNo={8010791945} userName="princebabu"/>
      </>
    );
  }
}