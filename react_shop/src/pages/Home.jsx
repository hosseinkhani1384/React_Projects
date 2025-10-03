import data from '../data/data.json';
import Plantcard from '../components/plantcard';

export default function HomePage(){
  return (
    <div style={{display:"flex",justifyContent:"space-around",width:"70%",margin:"0 auto",marginTop:"20px",flexWrap:"wrap"}}>
      {data.map((card) => (
        <Plantcard
          key={card.name}
          name={card.name}
          stars={card.stars}
          type={card.type}
          price={card.price}
          offPrice={card.offPrice}
          imgsrc={card.src}
        />
      ))}
    </div>
  );
}
