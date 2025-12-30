import { Component } from "react";
// import cardDetails from "./data";
import { hotelCards} from "./data";
import { cardDetails } from "./data";
import{foodCards} from "./data";
import { movieCards } from "./data";
import { MovieCards } from "./components/cards/MovieCards";
import { FoodCards } from "./components/cards/FoodCards";
import HotelCards from "./components/cards/HotelCards";
export default class Cards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(hotelCards);
        console.log(cardDetails);
        console.log(foodCards);
        console.log(movieCards);
        console.log(this.props);
        return (
            <>
                {/* <img src={this.props.imgSrc} alt={this.props.imgAlt} style={{width:"200px"}}/>
                <h1>{this.props.title}</h1>
                <p>{this.props.description}</p>  */}
                <div style={{border:" 3px solid gray",display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px"}}>
                    {hotelCards.map(hotelCard =>{
                        return  <HotelCards title={hotelCard.title} src={hotelCard.imgSrc} description={hotelCard.description} price={hotelCard.pricePerNight} rating={hotelCard.rating} location={hotelCard.location} amenities={hotelCard.amenities}/>
                    }

                    )}
                </div>
                <div style={{border:" 3px solid gray",display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px"}}>
                    {foodCards.map(foodCard =>{
                        return  <FoodCards title={foodCard.title} src={foodCard.imgSrc} description={foodCard.description} price={foodCard.pricePerNight} rating={foodCard.rating} location={foodCard.location} amenities={foodCard.amenities}/>
                    }

                    )}
                </div>
                <div style={{border:" 3px solid gray",display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px"}}>
                    {movieCards.map(MovieCard =>{
                        return  <FoodCards title={movieCards.title} src={movieCards.imgSrc} description={movieCards.description} price={movieCards.pricePerNight} rating={movieCards.rating} location={movieCards.location} amenities={movieCards.amenities}/>
                    }

                    )}
                </div>
            </>
        )
    }
}