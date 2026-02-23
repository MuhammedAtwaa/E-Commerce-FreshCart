// import { faStarHalfStroke , faStar as faStarReguler } from "@fortawesome/free-regular-svg-icons";
// import { faStar } from "@fortawesome/free-solid-svg-icons";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// export default function Ratings({ rating = 0 }: { rating: number }) {
//   const getStarIcon = (index: number) => {
//     const starPosition = index + 1;

//     if (rating >= starPosition) {
//       return faStar;
//     } if else(rating >= starPosition - 0.5){
//         return faStarHalfStroke
//     } else {
//         return faStarReguler
//     }
//   };
//   return <> <div className="text-yellow-400">
//     {Array.from({length:5} , (_, index)=>{
//         <FontAwesomeIcon key={index} icon={getStarIcon(index)} />
//     })}
//      </div></>;
// }
import {  faStar as faStarRegular } from "@fortawesome/free-regular-svg-icons";
import { faStar , faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Rating({ rating = 0 }: { rating?: number }) {
  const getStarIcon = (index: number) => {
    const starPosition = index + 1;

    if (rating >= starPosition) {
      return faStar;
    } else if (rating >= starPosition - 0.5) {
      return faStarHalfStroke;
    } else {
      return faStarRegular;
    }
  };

  return (
    <div className="text-yellow-400">
      {Array.from({ length: 5 }, (_, index) => (
        <FontAwesomeIcon key={index} icon={getStarIcon(index)} />
      ))}
    </div>
  );
}