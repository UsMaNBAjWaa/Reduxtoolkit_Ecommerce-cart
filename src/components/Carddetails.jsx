import React, { useEffect, useState } from 'react'
import './cartstyle.css';
import { MdDelete } from "react-icons/md";
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { addToCart, removeAllCart } from '../redux/features/cartSlice';
import { removeToCart } from '../redux/features/cartSlice';
import toast from 'react-hot-toast';

const Carddetails = () => {
  const [count, setcount] = useState(0)
  const [total, settotal] = useState(0)
  const dispatch = useDispatch();
  const cartdata = useSelector((state) => state.allcart.carts);
  const handleplus = (item) => {
    dispatch(addToCart({ ...item, type: "plus" }));
  }
  const handleminus = (item) => {
    dispatch(addToCart({ ...item, type: "minus" }));

  }
  const handledelete = (item) => {
    dispatch(removeToCart(item));
    toast.success("Item removed from cart successfully!")
  }
  const handlealldeletee = () => {
    dispatch(removeAllCart());
    toast.success("All items removed from cart successfully!")
  }

  useEffect(() => {
    // Calculate total price
    let sum = 0;
    cartdata.forEach((item) => {
      sum += item.qnty * item.price;
    });
    settotal(sum);

    // Calculate total quantity
    let num = 0;
    cartdata.forEach((item) => {
      num += item.qnty;
    });
    setcount(num);
  }, [cartdata]); // Only re-run when cartdata changes



  return (
    <div className='row justify-content-center m-0'>
      <div className="col-md-8 mt-5 mb-5 cardsdetails">
        <div className="card">
          <div className="card-header bg-dark p3">
            <div className='card-header-flex'>
              <h5 className='text-white m-0'>Cart Calculation{cartdata.length > 0 ? `(${cartdata.length})` : ""}</h5>
              {
                cartdata.length > 0 ? <button className='btn btn-danger d-flex align-items-center justify-content-center rounded' onClick={() => handlealldeletee()}>
                  <MdDelete size={18} /> EmptyCart
                </button>
                  : ""
              }
            </div>
          </div>
          <div className='card-body p-0'>
            {
              cartdata.length === 0 ? <table className='table cart-table mb-0'>
                <tbody>
                  <tr>
                    <td colSpan={6}>
                      <div className='cart-empty'>
                        <span className='fa-2x text-secondary'>
                          <FontAwesomeIcon icon={faCartShopping} />
                        </span>
                        <p>Your Cart is Empty</p>
                      </div>
                    </td>
                  </tr>
                </tbody>

              </table> :
                <table className='table cart-table mb-0 table-responsive-sm'>
                  <thead>
                    <tr>
                      <th>Action</th>
                      <th>Product</th>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Qty</th>
                      <th className='text-right'> <span id='amount' className='amount'>Total Amount</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartdata.map((item) => {
                      return (
                        <tr key={item.id}>
                          <td>
                            <button className='btn fa-2x d-flex align-items-center justify-content-center rounded' onClick={() => handledelete(item)}> <MdDelete size={30} /></button>
                          </td>
                          <td>
                            <div className='product-img'>
                              <img src={item.imgdata} alt="" />
                            </div>
                          </td>
                          <td>
                            <div className='product-name'>
                              <p>{item.dish}</p>
                            </div>
                          </td>
                          <td>{item.price}</td>
                          <td>
                            <div className="prdct-qty-container">
                              <button className='prdct-qty-btn' type='button' onClick={() => handleminus(item)}><i className='fa fa-minus'></i>  </button>
                              <input type="text" className='qty-input-box' value={item.qnty} disabled name="" id="" />
                              <button className='prdct-qty-btn' type='button' onClick={() => handleplus(item)} > <i className='fa fa-plus'></i></button>
                            </div>
                          </td>
                          <td className='text-right'>
                            {item.qnty * item.price}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th colSpan={4}>&nbsp;</th>

                      <th>Items In Cart <span className='ml-2 mr-2'>:</span><span className='text-danger'>{count}</span></th>
                      <th className='text-right'>Total Amount <span className='ml-2 mr-2'>:</span><span className='text-danger'>{total}</span></th>
                    </tr>
                  </tfoot>

                </table>
            }

          </div>
        </div>
      </div>
    </div>
  )
}

export default Carddetails
