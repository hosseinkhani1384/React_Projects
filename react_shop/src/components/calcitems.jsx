import {useSelector,useDispatch} from "react-redux"
import Table from 'react-bootstrap/Table';

const styles = {
  card: {
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
    borderRadius: '12px',
    padding: '10px',
    backgroundColor: '#fff',
    width: '80%',
    margin: '20px auto',
    position: 'relative',
  },
  image: {
    width: '150px',
    height: '150px',
    objectFit: 'contain',
    borderRadius: '8px',
  },
  info: {
    marginLeft: '20px',
    flexGrow: 1,
  },
  name: {
    marginbottom: "30px",
    fontSize: '18px',
  },
  price: {
    margin: 0,
    color: 'gray',
    fontSize: '14px',
  },
  deleteButton: {
    border: 'none',
    background: 'transparent',
    fontSize: '24px',
    cursor: 'pointer',
    position: 'absolute',
    top: '10px',
    right: '15px',
  }
};
export function Calcitems(){
  const dispatch = useDispatch()
  const items = useSelector((item)=>item.cardState)
  const Sumprice = useSelector((data)=>data.cardState).reduce((acc, cur) => acc + Number(cur.price* cur.count), 0);
  console.log(items)
  return (
    <>
    <Table style={{width:"80%",margin:"70px auto",borderLeft: "none",
    borderRight: "none"}}>
      <thead>
        <tr>
          <th>Plant List</th>
          <th>Quantity</th>
          <th>Price $</th>
          <th>Stars</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item)=>{
          return (
            <tr key={item.name}>
              <td>{item.name}</td>
              <td>{item.count}</td>
              <td>{item.price}</td>
              <td>{item.stars}</td>
            </tr>
          )
        })}
        <tr>
          <td>Total</td>
          <td> </td>
          <td>{Sumprice.toFixed(2) || "0.00"}</td>
          <td></td>
        </tr>
      </tbody>
    </Table>
    {items.map((item)=>{
      return (
        <div style={styles.card} key={item.name}>
          <img src={item.imgsrc} alt={item.name} style={styles.image} />
          <div style={styles.info}>
            <h5 style={styles.name}>{item.name}</h5>
            <p style={styles.price}>{item.count} × {Number(item.price).toFixed(2)}</p>
          </div>
          <button style={styles.deleteButton} onClick={()=>{
            dispatch({type:"removecard",payload : item})
            dispatch({type:"decrement"})
          }}>×</button>
        </div>
      )
    })}
    </>
  )
}
export function Madespace(){
    return(
        <div style={{height:"150px"}}></div>
    )
}