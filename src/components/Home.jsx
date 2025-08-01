import React, { useState } from 'react'
import './style.css';
import Carddata from './Carddata';
import Card from 'react-bootstrap/Card';
import { Button } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/features/cartSlice';
import toast from 'react-hot-toast';


const Home = () => {
    const dispatch = useDispatch();
    const [cardData, setcardData] = useState(Carddata);
    const saveData = (index) => {
        dispatch(addToCart({ ...index, type: "plus" }));
        toast.success("Successfully added to cart")
    }

    return (
        <section className='w-[80%] mx-auto mt-2'>
            <h2 className='m-2 ' style={{ fontWeight: '400' }}>Restaurants in Faisalabad open now</h2>
            <div className='row mt-4 d-flex justify-content-around align-items-center box'>
                {cardData.map((element, index) => {
                    return (
                        <Card key={element.id} style={{ width: '22rem', border: "none", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }} className='mb-4 hove'>
                            <Card.Img variant="top" className='cd' src={element.imgdata} />
                            <div className="card_body">
                                <div className="upper_data d-flex justify-content-between align-items-center">
                                    <h4 className='mt-2'>{element.dish}</h4>
                                    <span>3.8&nbsp;{element.rating}</span>
                                </div>
                                <div className="lower_data d-flex justify-content-between ">
                                    <h5>{element.address}</h5>
                                    <span>{element.price}</span>
                                </div>
                                <div className="extra"></div>
                                <div className="last_data d-flex justify-content-between align-items-center">
                                    <img src={element.arrimg} className='limg' alt="" />
                                    <Button style={{ width: "150px", background: "#ff3053db" }} variant='outline-light' className='mt-2 mb-2' onClick={() => saveData(element)}>
                                        Add to Cart
                                    </Button>
                                    <img src={element.delimg} className='laimg' alt="" />

                                </div>
                            </div>
                        </Card>
                    )
                }
                )}

            </div>
        </section>
    )
}

export default Home
