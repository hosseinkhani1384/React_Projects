import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch } from "react-redux";

function Checkstar(number) {
  const numberfull = number;
  const numberempty = 5 - number;
  const full = "★";
  const empty = "☆";
  return <span style={{ color: "gold" }}>{full.repeat(numberfull) + empty.repeat(numberempty)}</span>;
}

export default function Plantcard({ imgsrc, stars, type, price, offPrice = price, name }) {
  const newprice = offPrice == price ?price : offPrice
  const dispatch = useDispatch();
  return (
    <Card style={{ width: '14rem', marginTop: "10px" }}>
      <Card.Img variant="top" src={imgsrc} />
      <Card.Body>
        <Card.Text style={{ color: "gray" }}>{type}</Card.Text>
        <Card.Title style={{ fontSize: "15px" }}>{name}</Card.Title>
        <Card.Text>{Checkstar(stars)}</Card.Text>

        <Card.Text>
          {offPrice == price ? (
            <span style={{ fontWeight: "bold" }}>${price}</span>
          ) : (
            <>
              <span style={{ textDecoration: "line-through", color: "gray" }}>${price}</span>
              <span style={{ marginLeft: "5px", color: "black", fontWeight: "bold" }}>${offPrice}</span>
            </>
          )}
        </Card.Text>

        <Button variant="primary" onClick={() => {
          dispatch({ type: "increment" });
          {offPrice == price ?
          dispatch({type:"addcard",payload:{price:newprice,imgsrc,stars,name}}):
          dispatch({type:"addcard",payload:{price:newprice,imgsrc,stars,name}})}
          
        }}>buy</Button>

      </Card.Body>
    </Card>
  );
}
