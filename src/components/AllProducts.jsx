import React, { useEffect, useState } from 'react'
import { API_URI } from '../data/ApiPath';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const AllProducts = () => {
    const [products, setProducts] = useState([]);

    const productHandler = async() =>{
        const firmId = localStorage.getItem('firmId');
        try {
            const response = await fetch(`${API_URI}/product/${firmId}/products`)
            const newProductsData = await response.json();
            setProducts(newProductsData.products);
            console.log(newProductsData)
        } catch (error) {
            console.error("failed to fetch products", error)
            // alert('failed to fetch products')
            toast.error("Failed to fetch products");
        }
    }

    useEffect(()=>{
        productHandler();
        console.log("this ie useEffect")
    },[])

    const deleteProductById = async (productId) =>{
      try {
        const response = await fetch(`${API_URI}/product/${productId}` ,{method: 'DELETE'})

        if(response.ok){
          setProducts(products.filter(product=>product._id !== productId));
          // confirm("Are you sure, you want to delete?");
          // alert("Product Deleted Successfully");
          // toast.confirm("Are you sure you want to delete?");
          toast.success("Product Deleted Successfully");
        }
      } catch (error) {
          console.error("Failed to delete product");
          alert("Failed to delete product");
          // toast.success("Failed to delete product");
      }
    }

  return (
    <div className="flex justify-center items-center min-h-screen">
        
    <div className="overflow-x-auto mt-5">
  {!products ? (
    <p className="text-center text-gray-500">No product added</p>
  ) : (
    
   <>
   <Link to="/add-product" className="btn btn-info text-white font-bold mb-2">Add Product</Link>
    <table className="table table-zebra w-full">
      <thead className="bg-primary text-white">
        <tr>
          <th className="w-10 text-center">S.No</th>
          <th className='w-20'>Product Name</th>
          <th className='w-20'>Price</th>
          <th className='w-40'>Image</th>
          <th className='w-30'>Delete</th>
        </tr>
      </thead>

      <tbody>
        {products.map((item, index) => (
          <tr key={item._id} className="hover">
            <td className="text-center w-10 font-semibold">{index + 1}</td>
            <td className="font-medium w-20">{item.productName}</td>
            <td className='w-20'>₹{item.price}</td>
            <td className='w-40'>
              {item.image && (
                <img
                  src={`${API_URI}/uploads/${item.image}`}
                  alt={item.productName}
                  className="w-30 h-30  object-cover rounded-lg border"
                />
              )}
            </td>
            <td className='w-20'>
              <button className="btn btn-error btn-sm text-white" onClick={()=>deleteProductById(item._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
   </>
  )}
</div>

    </div>
   
  )
}

export default AllProducts
