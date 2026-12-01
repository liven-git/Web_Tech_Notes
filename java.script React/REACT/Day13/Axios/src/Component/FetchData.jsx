import React, { useEffect, useState } from 'react'
import axios from 'axios'

function FetchData() {
    const [products, setProducts] = useState([])

    useEffect(() => {
        axios.get("https://dummyjson.com/products")
            .then((response) => {
                setProducts(response.data.products)
            })
            .catch((error) => {
                console.log(error)
            })
    }, []) // Empty dependency array prevents infinite API calls

    return (
        <>
            {
                products.map((item) => (
                    <div key={item.id} >
                        <p>{item.title}</p>
                        <p>${item.price}</p>
                        <p>{item.category}</p>
                    </div>
                ))
            }
        </>
    )
}

export default FetchData